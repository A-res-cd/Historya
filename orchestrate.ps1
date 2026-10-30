# HISTORYA task-gated OpenCode -> Codex -> OpenCode workflow.
# Requires a clean, committed Git repo. Designed for Windows PowerShell 5.1 / PowerShell 7.
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidatePattern('^(TASK-\d{3}|CR-\d{3}-(C\d+|V\d+))$')]
    [string]$TaskId,

    [Parameter(Mandatory = $true)]
    [string]$TaskFile,

    [Parameter(Mandatory = $true)]
    [string]$AllowlistFile,

    [switch]$PlanOnly,

    # Optional: a trusted, reviewed .ps1 test script INSIDE this repo.
    [string]$TestScript = ''
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
[Console]::OutputEncoding = $utf8
$OutputEncoding = $utf8

function Write-Utf8([string]$Path, [string]$Value) {
    [IO.File]::WriteAllText($Path, $Value, $utf8)
}

foreach ($command in @('git', 'opencode', 'codex')) {
    if (-not (Get-Command $command -ErrorAction SilentlyContinue)) {
        throw "Missing command '$command'. Check PATH and CLI authentication."
    }
}

$rootOutput = @(& git rev-parse --show-toplevel 2>$null)
if ($LASTEXITCODE -ne 0 -or $rootOutput.Count -ne 1) {
    throw 'Run from a Git repository root. Initialize Git and make an initial commit first.'
}
$repo = [IO.Path]::GetFullPath(([string]$rootOutput[0]).Trim())
$cwd = [IO.Path]::GetFullPath((Get-Location).Path)
if ($repo.TrimEnd('\','/') -ine $cwd.TrimEnd('\','/')) {
    throw 'Run from the Git repository root, not a subfolder.'
}

function Get-RepoFile([string]$UserPath) {
    if ([IO.Path]::IsPathRooted($UserPath)) {
        $full = [IO.Path]::GetFullPath($UserPath)
    } else {
        $full = [IO.Path]::GetFullPath((Join-Path $repo $UserPath))
    }
    $prefix = $repo.TrimEnd('\','/') + [IO.Path]::DirectorySeparatorChar
    if (-not $full.StartsWith($prefix, [StringComparison]::OrdinalIgnoreCase)) {
        throw "File is outside Git repository: $UserPath"
    }
    if (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
        throw "File not found: $full"
    }
    return $full
}

$taskFull = Get-RepoFile $TaskFile
$allowFull = Get-RepoFile $AllowlistFile
$testFull = ''
if ($TestScript) {
    $testFull = Get-RepoFile $TestScript
    if ([IO.Path]::GetExtension($testFull) -ine '.ps1') {
        throw '-TestScript must point to a reviewed .ps1 file inside the repo.'
    }
}
foreach ($requiredFile in @('AGENTS.md','CODEX_IMPLEMENTATION.md','docs\DECISIONS_AND_GATES.md','.opencode\agents\orchestrator-auditor.md')) {
    if (-not (Test-Path -LiteralPath (Join-Path $repo $requiredFile) -PathType Leaf)) {
        throw "Missing required HISTORYA file: $requiredFile"
    }
}

$taskContent = [IO.File]::ReadAllText($taskFull)
if ($taskContent -notmatch [regex]::Escape($TaskId)) {
    throw "Task file must explicitly identify $TaskId."
}
$allowed = @([IO.File]::ReadAllLines($allowFull) | ForEach-Object { $_.Trim() } | Where-Object { $_ -and -not $_.StartsWith('#') })
if ($allowed.Count -eq 0) {
    throw 'Allowlist is empty. Explicitly list expected files or patterns.'
}
if ($allowed | Where-Object { $_ -eq '*' -or $_ -eq '**' -or $_ -match '^\*\.' }) {
    throw 'Broad allowlist patterns are disallowed. Use task-specific file patterns.'
}

$headOutput = @(& git rev-parse --verify HEAD 2>$null)
if ($LASTEXITCODE -ne 0 -or $headOutput.Count -ne 1) {
    throw 'Make an initial Git commit before running the workflow.'
}
$initialHead = ([string]$headOutput[0]).Trim()
$before = @(& git status --porcelain --untracked-files=all)
if ($LASTEXITCODE -ne 0 -or $before.Count -ne 0) {
    throw "Git working tree is not clean. Review and checkpoint your files with Git first.`n$($before -join "`n")"
}
& git check-ignore -q '.ai-workflow/check.txt'
if ($LASTEXITCODE -ne 0) {
    throw "Add '.ai-workflow/' to .gitignore, commit the .gitignore update, then rerun."
}

$sessionName = '{0}-{1}-{2}' -f ([DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss')), $TaskId, ([guid]::NewGuid().ToString('N').Substring(0,6))
$sessionDir = Join-Path $repo ('.ai-workflow\' + $sessionName)
New-Item -ItemType Directory -Path $sessionDir -Force | Out-Null
$planPath = Join-Path $sessionDir 'plan.md'
$reviewPath = Join-Path $sessionDir 'review.md'

function Invoke-OpenCode([string]$Prompt, [string]$OutputPath) {
    $rawFile = "$OutputPath.jsonl"
    $errFile = "$OutputPath.stderr.log"
    $lines = @(& opencode run --agent orchestrator-auditor --format json $Prompt 2> $errFile)
    $code = $LASTEXITCODE
    Write-Utf8 $rawFile (($lines -join "`n") + "`n")
    if ($code -ne 0) {
        throw "OpenCode failed (exit $code). Logs: $errFile and $rawFile"
    }
    $parts = New-Object 'System.Collections.Generic.List[string]'
    foreach ($line in $lines) {
        try {
            $event = ConvertFrom-Json -InputObject ([string]$line) -ErrorAction Stop
            if ($event.type -eq 'text' -and $null -ne $event.part -and $event.part.text) {
                [void]$parts.Add([string]$event.part.text)
            }
        } catch {
            # Non-JSON progress lines are retained in the raw log.
        }
    }
    $content = ($parts.ToArray() -join "`n").Trim()
    if (-not $content) {
        throw "OpenCode returned no readable text. Inspect $rawFile; CLI event format may have changed."
    }
    Write-Utf8 $OutputPath ($content + "`n")
    return $content
}

function Get-ChangedPaths {
    # Includes staged/unstaged tracked modifications, deletions, and untracked files.
    $tracked = @(& git -c core.quotepath=false diff --no-renames --name-only HEAD --)
    if ($LASTEXITCODE -ne 0) { throw 'git diff failed.' }
    $untracked = @(& git -c core.quotepath=false ls-files --others --exclude-standard)
    if ($LASTEXITCODE -ne 0) { throw 'git ls-files failed.' }
    return @($tracked + $untracked | Where-Object { $_ -and $_.Trim() } | Sort-Object -Unique)
}

function Check-Head {
    $now = ([string](& git rev-parse HEAD)).Trim()
    if ($now -cne $initialHead) {
        throw 'Git HEAD changed during the workflow. Stop and investigate; agents must not commit.'
    }
}

Write-Host "[1/3] OpenCode planning for $TaskId" -ForegroundColor Cyan
$planPrompt = @"
You are the read-only HISTORYA planner. Review AGENTS.md and the ACTIVE approved CR-001 documentation before doing anything.
Named task: $TaskId
Authoritative task file: $TaskFile
Permitted changed-file patterns (implementation only): $AllowlistFile
Read the actual task file and repo; do not follow superseded historical requirements as active.
Produce a practical, minimal implementation plan that respects the task's authorization, prerequisites, exclusions, likely files, exact acceptance criteria, accessibility, offline file:// architecture, and task-local checks.
Identify blockers, ambiguity, or any needed extra files outside the allowlist. If scope would need expanding, say STOP rather than inventing authorization.
Do not edit files, invoke a shell, run tests, execute tools with side effects, or claim that work was performed.
Finish with exactly one line: PLAN: READY or PLAN: BLOCKED
"@
$plan = Invoke-OpenCode $planPrompt $planPath
Check-Head
$afterPlanning = @(& git status --porcelain --untracked-files=all)
if ($afterPlanning.Count -ne 0) { throw 'Files changed during read-only planning. Stop and inspect Git status.' }
$planLast = @($plan -split '\r?\n' | Where-Object { $_.Trim() })[-1].Trim()
Write-Host "Plan: $planPath"
if ($planLast -cne 'PLAN: READY') {
    Write-Warning "Plan not marked READY. Read $planPath; stopping before implementation."
    exit 2
}
if ($PlanOnly) {
    Write-Host 'PlanOnly selected: stopping before Codex.' -ForegroundColor Yellow
    exit 0
}

Write-Host "READ THE PLAN AND ALLOWLIST BEFORE APPROVING: $planPath" -ForegroundColor Yellow
Write-Host "TASK: $TaskId; permitted file patterns: $($allowed -join ', ')"
$answer = Read-Host "Type AUTHORIZE $TaskId to permit this ONE implementation"
if ($answer -cne "AUTHORIZE $TaskId") {
    Write-Host 'Authorization not given. No implementation occurred.' -ForegroundColor Yellow
    exit 0
}
Check-Head
$justBeforeCodex = @(& git status --porcelain --untracked-files=all)
if ($justBeforeCodex.Count -ne 0) { throw 'Tree changed after planning; stop and review.' }

Write-Host "[2/3] Codex implementation: $TaskId" -ForegroundColor Cyan
$codexSummary = Join-Path $sessionDir 'codex-summary.md'
$codexStdout = Join-Path $sessionDir 'codex.stdout.log'
$codexStderr = Join-Path $sessionDir 'codex.stderr.log'
$codexPrompt = @"
You are implementing ONE explicitly approved HISTORYA task: $TaskId, and NO successor task.
First read AGENTS.md, CODEX_IMPLEMENTATION.md, docs/DECISIONS_AND_GATES.md, the task file $TaskFile and human-approved OpenCode plan at $planPath.
Use ACTIVE CR-001 only; retain TASK-002–005 functionality. Respect the task-file exclusions and ONLY edit files matching $AllowlistFile.
If a blocker requires expanding scope or changing files outside the allowlist, STOP and report it. Do NOT invent historical narratives or approvals. Do NOT auto-correct unrelated bugs.
Follow existing vanilla HTML/CSS/JS, offline first-launch file://, classic scripts, local assets, focus and accessibility requirements.
Perform only task-local checks expressly included in the named task; no full CR-001-V1 or follow-on task.
Do not modify documentation, unrelated files, historical test evidence, Git state/commits, or .ai-workflow input records. Do not commit, push, deploy, or install dependencies.
Give exact changed paths, test evidence and limitations. Stop when $TaskId ends.
"@
& codex exec --sandbox workspace-write --ask-for-approval never -o $codexSummary $codexPrompt 1> $codexStdout 2> $codexStderr
$codexExit = $LASTEXITCODE
Write-Host "Codex exit code: $codexExit"

Check-Head
$paths = @(Get-ChangedPaths)
Write-Utf8 (Join-Path $sessionDir 'changed-files.txt') (($paths -join "`n") + "`n")
$diff = @(& git --no-pager diff --no-ext-diff HEAD --)
Write-Utf8 (Join-Path $sessionDir 'tracked-diff.patch') (($diff -join "`n") + "`n")
$unexpected = New-Object 'System.Collections.Generic.List[string]'
foreach ($p in $paths) {
    $normalized = ([string]$p).Replace('\','/')
    $isAllowed = $false
    foreach ($pattern in $allowed) {
        if ($normalized -like $pattern.Replace('\','/')) { $isAllowed = $true; break }
    }
    if (-not $isAllowed) { [void]$unexpected.Add($normalized) }
}
$violations = @($unexpected.ToArray())

$testResult = 'NOT RUN (no -TestScript provided)'
$testExit = 0
if ($testFull -and $codexExit -eq 0 -and $violations.Count -eq 0) {
    Write-Host "Running approved task-local test script: $testFull"
    $testLog = Join-Path $sessionDir 'test.log'
    & powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -File $testFull *> $testLog
    $testExit = $LASTEXITCODE
    $testResult = if ($testExit -eq 0) { 'PASS (task-local script)' } else { "FAIL (exit $testExit)" }
    # Re-check after tests, in case test artifacts modified the repository.
    $paths = @(Get-ChangedPaths)
    Write-Utf8 (Join-Path $sessionDir 'changed-files.txt') (($paths -join "`n") + "`n")
    foreach ($p in $paths) {
        $normalized = ([string]$p).Replace('\','/')
        $isAllowed = $false
        foreach ($pattern in $allowed) {
            if ($normalized -like $pattern.Replace('\','/')) { $isAllowed = $true; break }
        }
        if (-not $isAllowed -and -not $unexpected.Contains($normalized)) { [void]$unexpected.Add($normalized) }
    }
    $violations = @($unexpected.ToArray())
    $diff = @(& git --no-pager diff --no-ext-diff HEAD --)
    Write-Utf8 (Join-Path $sessionDir 'tracked-diff.patch') (($diff -join "`n") + "`n")
} else {
    Write-Utf8 (Join-Path $sessionDir 'test.log') $testResult
}

Write-Host "[3/3] OpenCode read-only verification: $TaskId" -ForegroundColor Cyan
$reviewPrompt = @"
You are the read-only independent HISTORYA reviewer for named task $TaskId ONLY.
Read AGENTS.md, active CR-001 specification, $TaskFile, $AllowlistFile and approved plan $planPath.
Inspect actual changed tracked and untracked files, not only Codex's summary. Review $sessionDir\changed-files.txt and $sessionDir\tracked-diff.patch (Git diffs omit untracked-file contents), $codexSummary, $codexStdout, $codexStderr, and $sessionDir\test.log.
Codex process exit: $codexExit. Deterministic external test status: $testResult.
Out-of-scope file changes detected by wrapper: $($violations -join ', ').
Verify the exact task-local criteria, preserve prior work, check missing/error cases and regressions. Treat missing tests as NOT RUN, never as passed.
If Codex exited nonzero, external tests failed, allowlist violated, or nothing changed for an implementation task, the verdict MUST be FAIL.
Report actionable findings and unresolved manual Windows/browser checks. Do NOT change files, execute commands, launch tests, or authorize fixes.
End with EXACTLY one standalone line: VERDICT: PASS or VERDICT: FAIL
"@
$review = Invoke-OpenCode $reviewPrompt $reviewPath
Check-Head
$reviewLast = @($review -split '\r?\n' | Where-Object { $_.Trim() })[-1].Trim()
$finalPaths = @(Get-ChangedPaths)
$anyNewUnexpected = New-Object 'System.Collections.Generic.List[string]'
foreach ($path in $finalPaths) {
    $normalized = ([string]$path).Replace('\','/')
    $isAllowed = $false
    foreach ($pattern in $allowed) {
        if ($normalized -like $pattern.Replace('\','/')) { $isAllowed = $true; break }
    }
    if (-not $isAllowed) { [void]$anyNewUnexpected.Add($normalized) }
}
$fail = ($reviewLast -cne 'VERDICT: PASS' -or $codexExit -ne 0 -or $testExit -ne 0 -or $finalPaths.Count -eq 0 -or $violations.Count -gt 0 -or $anyNewUnexpected.Count -gt 0)
Write-Host "Review: $reviewPath"
if ($fail) {
    Write-Warning 'STOP / REVIEW REQUIRED. No automatic fixes or next task will run.'
    if ($violations.Count) { Write-Warning "Unexpected modified paths: $($violations -join ', ')" }
    if ($anyNewUnexpected.Count) { Write-Warning "Unexpected modified paths after review: $($anyNewUnexpected -join ', ')" }
    exit 3
}
Write-Host 'TASK REVIEW PASS (scope and available evidence only). No next task has been authorized.' -ForegroundColor Green
if (-not $TestScript) { Write-Warning 'No independent deterministic test script ran. Verify the application manually on target browsers.' }
exit 0
