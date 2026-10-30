# HISTORYA — Phase C Owner Review & Implementation Readiness Checklist

**CR-001: OWNER APPROVED — ACTIVE SIX-YUGTO SCOPE (2026-10-30).** Revised technical planning specifications accepted as active. Current closeout/validation status follows the historical records. **CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION OR TEST EXECUTION.**

<details>
<summary>SUPERSEDED HISTORICAL RECORDS — original approval 2026-10-27 and pre-promotion CR-001 draft review, superseded by owner promotion 2026-10-30</summary>

Earlier requirements, proposed instruction text, status assertions and future templates below are retained solely as history, not current permission or acceptance. The active closeout follows this collapsed section.

**Overall:** Phase B scope and revised Phase C technical planning baseline OWNER APPROVED (G2). MD-001–MD-003 approved; accessibility baseline accepted; performance targets provisionally accepted pending actual target-hardware verification. **APPLICATION IMPLEMENTATION NOT AUTHORIZED.** G7 and all Codex tasks remain NOT AUTHORIZED; no backlog item started.

## 1. Owner acceptance of Phase C technical planning

The owner's closeout accepts the detailed functional/technical design, the test approach, and prioritized development sequence. It does **not** begin implementation or constitute factual approval of the three unfinished historical scripts. Checked planning items below record owner acceptance, not executed QA.

### Design sign-off checklist

- [x] Accepted `APPROVED_SCOPE.md`; content and exclusions preserve owner decisions.
- [x] Accepted SRS requirement IDs `FR-01..FR-22` and nonfunctional requirements `NFR-01..NFR-12`.
- [x] Accepted `ARCHITECTURE.md`: no server, classic scripts, bundled local JS data, no storage/network dependency.
- [x] Accepted `SCREEN_FLOW.md` transitions, including MD-001–MD-003 and replay/fact-vs-simulation distinction.
- [x] Accepted `TEST_PLAN.md`: **first-launch offline `file://` Windows Chrome AND Edge**, nine mappings, accessibility and privacy checks; no test execution implied.
- [x] Accepted `ROADMAP_AND_BACKLOG.md` priorities, dependencies and conditional review buffers.
- [x] Accepted technical baseline retains secondary mobile layout without equivalent offline mobile file-launch guarantee.
- [x] Accepted 6–8-week target remains conditional on people, hardware, content approval and assets; not a delivery guarantee.

### Interaction refinements already approved by owner

- [x] **P-001** Start Game → Chapter Selection — OWNER APPROVED.
- [x] **P-002** Explicit confirmation; cancel retains highlight; repeated Confirm commits once — OWNER APPROVED.
- [x] **P-003** First dialogue Back → Introduction; Introduction Back → Chapters; no confirmed-choice editing or browser-history promise — OWNER APPROVED.
- [x] **P-004** Prompt-only reflection; Finish alone awards completion after prompt displayed — OWNER APPROVED.
- [x] **P-005** Source metadata available offline; links optional — OWNER APPROVED.
- [x] **P-006** Development unavailable notice allowed; final three reviewed chapters must be playable — OWNER APPROVED.
- [x] **P-007** Audio optional; cannot delay mandatory requirements — OWNER APPROVED.
- [x] **D-017–D-019** Badge retention, fresh re-entry, confirmed restart and safe error recovery — OWNER APPROVED.
- [x] **D-020–D-021** TASK-009 closes first reviewed slice, early accessibility/recovery and eight-week checkpoints — OWNER APPROVED planning baseline.

These entries record the owner's explicit revision authorization and subsequent technical planning acceptance, not AI self-approval or executed tests. G2 is OWNER APPROVED; content and release gates remain separate.

## 2. Historical/educational approvals (independent work)

- [ ] Exact script and factual source ledger for `spanish-polo` reviewed.
- [ ] Exact script and factual source ledger for `american-education` reviewed.
- [ ] Exact script and factual source ledger for `japanese-daily-life` reviewed.
- [ ] Each scenario has a verified applicable curriculum reference or clear supplementary-role justification approved by AP educator.
- [ ] Human historical/content reviewer and turnaround times assigned.
- [ ] Images/audio (if any) have legal licensing and attribution.
- [ ] Research team assigned responsibility for manuscript's geography and ISO-edition discrepancies.

These are **release-content gates**. They may progress in parallel with later, authorized core-engine work if developer-only placeholder content is visibly distinguished from approved student content; no unreviewed history may be presented as final.

## 3. Technical/environment information still needed

- [ ] Actual Windows machines and Chrome/Edge versions available for testing.
- [ ] Lowest expected screen resolution and baseline performance hardware identified.
- [ ] Team size, availability per week, relevant HTML/CSS/JS skill, and review capacity measured.
- [ ] Asset design responsibility, format, and source licensing agreed.
- [x] MD-001–MD-003 in `SCREEN_FLOW.md` OWNER APPROVED: Decision Back, restart-confirmation view and focus restoration details.
- [x] Accessibility layout/zoom/contrast and keyboard/focus/reduced-motion baseline in `TEST_PLAN.md` OWNER ACCEPTED; implementation verification remains NOT RUN.
- [x] Performance targets provisionally accepted by owner, subject to actual target-hardware verification.
- [ ] Actual target-hardware measurements and any owner-approved performance target adjustment recorded under future verification authorization.
- [ ] Named person permitted to approve acceptance criteria, artifacts and final release.

Reflection is settled: prompt-only, with no response field/state. Do not reopen it as an undecided requirement.

### Revision coverage and remaining gates

| Approved decision/refinement | Updated artifacts |
|---|---|
| P-001 Start routing | SRS FR-02, SCREEN_FLOW matrix, TEST_PLAN AT-01/02, TASK-003 |
| P-002 confirmation/cancel/single commit | SRS FR-07, ARCHITECTURE invariants, SCREEN_FLOW, AT-05/06, TASK-006 |
| P-003 Back boundaries | SRS FR-05, SCREEN_FLOW, AT-04, TASK-005/012 |
| P-004 prompt/Finish | SRS FR-11/12, ARCHITECTURE, SCENARIO_CONTENT_SPEC, AT-10, TASK-007/008 |
| P-005 offline sources | SRS FR-10, ARCHITECTURE, SCENARIO_CONTENT_SPEC, AT-08/09, TASK-007/015 |
| P-006 development versus release | APPROVED_SCOPE, SRS FR-03/19/20, SCENARIO_CONTENT_SPEC, AT-17/18, TASK-004/009–011 |
| P-007 optional audio | APPROVED_SCOPE, DECISIONS_AND_GATES, TASK-018, AT-23 |
| Badge/restart/exit/recovery rules | SRS FR-13–15/19, ARCHITECTURE state, SCREEN_FLOW matrix, AT-11–13/17/22 |
| Approved version linkage | SCENARIO_CONTENT_SPEC ledger, ARCHITECTURE validation, AT-19/24, TASK-004/009–011/015 |
| Revised sequence/schedule | ROADMAP_AND_BACKLOG milestones and weekly gates; agent handoff and README |
| Requirement/task/test/evidence/result | TEST_PLAN section 7; SRS section 7; backlog task acceptance |
| G2 and MD-001–MD-003 acceptance | DECISIONS_AND_GATES, SCREEN_FLOW, SRS, ARCHITECTURE and agent instructions |
| Accessibility accepted / performance provisional | TEST_PLAN section 6, SRS thresholds, DECISIONS_AND_GATES D-023/024 |

All 22 FR and 12 NFR IDs are retained. Tests AT-01–AT-21 are expanded, AT-22–AT-24 added; all results NOT RUN. Existing TASK-001–TASK-018 identities retained, with dependencies clarified. Earlier reports under `.opencode-docs/` remain historical snapshots and do not override the approved revision authorization.

G2 is OWNER APPROVED for technical planning. Remaining external gates: G3 historical scripts, G4 curriculum, G5 assets, G6 real-device offline verification and G8 release acceptance are PENDING. G7 and every Codex task are NOT AUTHORIZED, including TASK-001. Approved accessibility criteria and provisional performance targets are not verified results; no shell or audit task is activated.

### Documentation-only consistency review record

Review scope: authorized existing Markdown specifications/instructions, identifier continuity, decision status, session/flow invariants, dependencies, test coverage and gates. This is a planning inspection, not application execution. The revised baseline has now been owner-accepted for technical planning; no build, browser test, source implementation or historical approval is claimed.

Documentation inspection outcome: retained 22 FR and 12 NFR definitions, 34 traceability rows, 24 acceptance specifications, 18 task definitions and seven approved P-decisions. Owner closeout settles MD-001–MD-003 and accessibility criteria and provisionally accepts performance targets. Environmental/content dependencies and actual verification remain open. Technical planning is accepted, not implementation or release; all application test results remain NOT RUN.

## 4. Suggested next interaction with OpenCode (documentation review only)

> Read AGENTS.md and all Phase C docs. Audit cross-file consistency, check the FR/NFR-to-AT mapping, and flag any unsupported assumptions, overly complex tasks or offline `file://` risks. Return a prioritized review report. Do not modify files until I explicitly identify documentation filenames to edit. Do not create source code or scaffold the app.

## 5. Suggested next interaction with Codex (read-only critique)

> Review AGENTS.md, CODEX_IMPLEMENTATION.md, and docs/*.md for implementation readiness. Identify architectural blind spots, task dependencies, acceptance ambiguities and expected failure modes for direct Windows file:// launch. Do not write code, alter docs or execute build/test commands. Report blockers and stop.

## 6. Explicit separate release to implement later

G2 is already accepted. Any future named-task authorization must be a separate instruction. The following remains **NOT FOR EXECUTION YET**:

> I approve the HISTORYA Phase C SRS, architecture, screen flow, testing plan and prioritized backlog. **I separately authorize Phase D implementation of TASK-001 only** according to AGENTS.md. Do not proceed beyond TASK-001 without another instruction.

This is only a **future template**. It is not authorization contained in this file.

## 7. Phase C status statement

Planning documentation is owner-accepted for technical planning (G2), with performance verification provisional as stated above. **No HISTORYA implementation, browser testing, compilation, deployment or historical content sign-off is claimed.**

### Next proposed read-only activity — not started

Review owner-supplied script/source/approval records, asset licenses and target-device information against G3–G6; report evidence gaps and responsibilities in chat without creating files, changing gates, running browser/build tests or executing TASK-001. This is a proposed evidence-gap review for a later instruction, not an activated backlog task.

---

## 8. CR-001 proposed owner-review package — draft 2026-10-30

**PROPOSED — CR-001 FINAL OWNER APPROVAL PENDING**

### 8.1 Draft package and preserved history

Owner authorized Markdown drafting/revision and selected Yugto 4 Version A as the planning basis. The nine documents below have isolated CR-001 amendments and reading guides. Original approved three-scenario requirements/decisions and old result placeholders are preserved, with explicit current-status reconciliation. No application code, executable tests, evidence files, source DOCX or earlier historical reports are modified.

| Changed Markdown document | Draft review focus |
|---|---|
| `docs/APPROVED_SCOPE.md` | Six titles/IDs, proposed removal of American education, retained boundaries |
| `docs/DECISIONS_AND_GATES.md` | Current authorization/task status, proposed replacements, approval/promotion gates |
| `docs/SRS.md` | Baseline-qualified FR/UJ/cardinality changes and retained NFR/interaction invariants |
| `docs/ARCHITECTURE.md` | C1 controls/registry coordination, C2 narration/labels, reused controller/recovery/local architecture |
| `docs/SCREEN_FLOW.md` | Six unlocked entries and unchanged safe shared learning flow |
| `docs/SCENARIO_CONTENT_SPEC.md` | Six draft records, exact internal image/panel provenance, text/source/approval gaps |
| `docs/TEST_PLAN.md` | AT-01–24/CR-001 variants, eighteen-path ledger, prior-evidence separation; all new results NOT RUN |
| `docs/ROADMAP_AND_BACKLOG.md` | Completed TASK-002–005 retained; C1/C2/V1, six integrations and deferred artwork; effort/risk reforecast |
| `docs/PHASE_C_REVIEW.md` | This review package, proposed instruction amendments and final sign-off checklist |

Historical `.opencode-docs/cr-001-six-yugto-impact-assessment.md` is unchanged. Its previously unresolved design choices are updated by the new directions in the decision-register amendment; the earlier report is not rewritten to imply those choices were already made.

### 8.2 Planning basis specified by owner

- Six Philippine Yugto, all unlocked; one decision, three responses/consequences per Yugto; six decisions/eighteen mappings/six explanations/six prompts.
- Yugto 4 Version A: broad armed struggle, writing/education, dialogue/petitions. No consolidation with B/C.
- Narration and character dialogue permitted; Filipino-first and suitable explained English terminology.
- Preserve confirmation/cancel/single commit, Back, replay/restart, session badges, accessibility, privacy and recovery rules.
- No additional country campaigns, reflection entry/state, expanded menus, new stack or online dependency.
- Preserve TASK-002–005, vanilla local-file architecture and deferred final artwork.

These are settled drafting instructions, not final promotion or historical content acceptance. Do not ask the owner to resolve them as though unspecified.

### 8.3 Version A transcription and content dependencies

Selected source is `Reference Materials.docx` → `word/media/image8.jpeg` → `rId12`, seven labeled event/decision/A/B/C/history/reflection panels. This identifies the Version A layout precisely, not an approved verbatim transcription. Exact small text remains PENDING client confirmation, particularly consequences, history examples/dates and reflection. `SCENARIO_CONTENT_SPEC.md` sections 7.1/7.6 contain provenance, exclusions and issue tracking.

All six proposed records are DRAFT — NOT APPROVED FOR STUDENT RELEASE and REQUIRES EDUCATOR VALIDATION. Sources, claim locators, applicable curriculum references or supplementary justification, reviewers, dates and release approvals are not invented. Images 9/10 require panel-by-panel separation from alternative Yugto 4. Review objective/chronology boundaries between Yugto 2/3 and 4/5, and sensitive representations of colonial coercion, armed resistance and wartime collaboration.

### 8.4 Proposed amendments to instruction and entry documents

The following text is a **proposal for later authorized application**, not a new instruction in those files. `AGENTS.md`, `OPENCODE_PLANNING.md`, `CODEX_IMPLEMENTATION.md` and `README.md` were reviewed and remain unchanged in this draft package. Before executing any future task, reconcile their stale blanket status assertions through separately authorized Markdown amendments.

#### Proposed `AGENTS.md` amendment

> Current permission: CR-001 Markdown drafting only. TASK-002–005 are completed/reported complete against the original approved three-scenario baseline; preserve their work/evidence. No new implementation or test execution is authorized. The original baseline remains recorded; isolated six-Yugto amendments are PROPOSED — CR-001 FINAL OWNER APPROVAL PENDING. Version A is owner-selected for planning, not client-confirmed verbatim or historically validated. Refer to the current amendment in `docs/DECISIONS_AND_GATES.md` before interpreting older task-status assertions. After explicit scope promotion, named task authorization remains independently required, including CR-001-C1/C2/V1 and TASK-006.

Upon later promotion, propose replacing the active scenario-list/count clauses with the approved six-ID list while retaining a dated original-baseline record. Do not apply that replacement now. Preserve all offline, history/privacy and simplicity invariants.

#### Proposed `OPENCODE_PLANNING.md` amendment

> Review the original approved baseline and isolated CR-001 amendments separately. Read `Reference Materials.docx` and the unchanged impact assessment as source evidence; use image 8 Version A only for Yugto 4. Maintain six draft content records and source/transcription/approval gaps. Preserve completed TASK-002–005. Revise only named Markdown documents; do not promote CR-001, invent missing text, modify software or authorize any Codex task. Forecast from actual capacity and retain stabilization rather than promising the prior 6–8 weeks.

#### Proposed `CODEX_IMPLEMENTATION.md` amendment

> Existing TASK-002–005 work is preserved; do not restart or regenerate it because old briefs say unstarted. CR-001 is a proposed baseline and provides no execution permission. Until explicit promotion and subsequent named authorization, perform only an owner-requested read-only review. If later authorized, scope C1/C2/V1 separately, use the approved contract and preserve original evidence. TASK-006–008 remain reusable mechanics; integrations would be TASK-009/010/011/019/020/021, with final visuals at TASK-022. Neither this task list nor content approval activates implementation.

#### Proposed `README.md` amendment

> This workspace contains existing application foundations and test artifacts for TASK-002–005, completed/reported complete against the original three-scenario baseline. Original Phase B/G2 approval is retained. Proposed six-Yugto CR-001 amendments are in the final sections of the nine `docs/` planning files; start with `docs/DECISIONS_AND_GATES.md` and `docs/PHASE_C_REVIEW.md`. CR-001 is PROPOSED — CR-001 FINAL OWNER APPROVAL PENDING; no further implementation is authorized. Reference-based content remains unvalidated and is not bundled by the documentation revision. Prior reports under `.opencode-docs/` remain historical evidence.

Also propose updating the README file map to describe both the original slots and six draft records, revised conditional backlog and actual evidence limits. Root instruction/README changes are not necessary to promote scope automatically and must not imply that promotion occurred.

### 8.5 Effort and delivery review

The proposed remaining-work estimate is **172–332 combined person-hours**, with explicit assumptions/exclusions and separate workstreams in `ROADMAP_AND_BACKLOG.md` section 9.5. It excludes elapsed client/reviewer waits, major historical rewrites, advanced original-art production and formal research administration. It is a planning range, not measured team throughput or a commitment.

Keep the 32–48-hour V1/final-QA/stabilization allocation and a calendar review/retest window. The original rough correction allowance is disaggregated, not added again. Confirm team hours, first/all-script review dates, target hardware/browser access and final asset inventory before giving a delivery date. Reforecast if approval, transcription, content review or integration gates slip; do not consume testing silently.

### 8.6 Pending final CR-001 decisions and release dependencies

#### Needed to promote the proposed scope/design baseline

- [ ] Owner explicitly approves the identified nine-document CR-001 draft revision and promotes six-Yugto scope.
- [ ] Owner confirms the original three-scenario approval remains historical, and American education is removed from active release without creating a seventh scenario.
- [ ] Owner accepts proposed ID/title/order contract, replacement decisions, corrective task boundaries, six integrations and deferred final-art checkpoint.
- [ ] Owner acknowledges unresolved exact transcription/content/curriculum/asset/equipment/capacity dependencies; identifies correction approval process and final acceptance authority.
- [ ] Owner accepts a capacity-based reforecast process rather than treating the original 6–8 weeks as guaranteed.
- [ ] Named Markdown instruction/README amendments are authorized before any future execution handoff.

No item is checked as final owner acceptance by this drafting exercise. Acknowledging content blockers at scope promotion does not waive release gates.

#### Needed before reviewed integration / final release

- [ ] Client-confirmed text for each required panel, including Version A; tracked corrections and one reflection prompt per Yugto.
- [ ] Six exact-version historical/source and curriculum/supplementary sign-offs by accountable humans.
- [ ] Approved actual bundled visuals, licenses, attribution and accessibility text; final artwork integration and affected regression.
- [ ] Actual target Windows hardware/browser availability, performance observations and accepted resolution of any threshold changes.
- [ ] Eighteen mappings/six fixed explanations/six prompts verified, session/navigation/privacy/accessibility passed; physical-network-off clean-ZIP Chrome/Edge verification.
- [ ] All mandatory results recorded for final artifact; zero blockers; G8 final release approval.

#### Separate task permission

CR-001 promotion does not authorize CR-001-C1/C2/V1, TASK-006, integrations or any other Codex work. Each requires a later explicit named instruction. This report contains no executable implementation prompt.

### 8.7 Drafting closeout

Nine authorized Markdown files changed; no new files created. Only reading guides and isolated proposed amendments were added; original approved-baseline bodies preserved. Earlier historical reports, root instruction/README files, source DOCX, application code/assets and executable tests/evidence remain unchanged. No CR-001 execution result is marked passed. Stop for owner review; no promotion, corrective implementation or TASK-006 execution.

Planning documents only. No application code, assets, installation, builds, tests, or deployment were performed.

</details>

## 9. Active CR-001 documentation closeout — 2026-10-30

### 9.1 Owner decisions and permission boundary

The owner formally approved CR-001 and accepted the nine previously drafted Markdown amendments as the revised active technical baseline on 2026-10-30. The final promotion instruction and subsequent “apply the authorized edits” authorize only thirteen existing Markdown files. Scope/design acceptance is complete, not pending. Exact scripts, sources/curriculum and release validation are separate and remain pending.

- Six Philippine Yugto, approved IDs/titles in `APPROVED_SCOPE.md`, independently unlocked with no mandatory chronological progression or permanent cross-Yugto branching.
- Six decisions/eighteen choice-to-consequence mappings/six fixed “Ano ang Totoong Nangyari?” explanations/six prompt-only reflections; explicit confirmation, Finish/completion/replay required.
- Yugto 4 Version A — Broad Forms of Resistance only; no B/C consolidation. Narration-only and character dialogue permitted without invented historical speech.
- P-001–P-007 and MD-001–MD-003 retained, P-006 count now six. Confirmation/cancel/highlight/single commit, Back, in-page restart confirmation, fresh re-entry, session badges/reload reset, keyboard/focus/privacy/accessibility/recovery unchanged.
- Original three-scenario approval superseded, retained historically. American education removed from active release, not a seventh scenario. No added countries, reflection entry, scores/assessments or expanded menus.
- Vanilla local-file architecture unchanged; first-launch offline Windows Chrome/Edge `file://`, classic scripts, bundled local data/assets, no network/backend/database/framework/build dependency; desktop-first/mobile layout secondary.

TASK-001 completed read-only readiness audit as reported. TASK-002–005 completed/reported complete against former baseline, preserved with prior evidence and no claim of revised acceptance. CR-001-C1/C2/V1 and TASK-006–022, including optional work, remain NOT AUTHORIZED. No new implementation prompt is generated or embedded in the active handoff.

### 9.2 Exact thirteen-file closeout inventory

| Existing Markdown file modified | Promotion/reconciliation |
|---|---|
| `AGENTS.md` | Active scope/authority, preserved task history, future permission gates and invariant six-ID list |
| `OPENCODE_PLANNING.md` | Active planner instructions, six content records, Version A, dependencies, validation/forecast boundaries |
| `CODEX_IMPLEMENTATION.md` | Locked future contract for corrections/mechanics/six integrations/final art and release; no implementation prompt |
| `README.md` | Actual existing foundations versus pending content/corrections, six-ID overview and updated file map/status |
| `docs/APPROVED_SCOPE.md` | Six approved titles/IDs, removed American scenario, retained boundaries and historical original scope |
| `docs/ARCHITECTURE.md` | Six-slot corrections and narration/metadata support, active loading/state/accessibility invariants, preserved foundation |
| `docs/DECISIONS_AND_GATES.md` | Dated formal promotion, superseded/retained decisions, accurate TASK-001–005 status and active G1–G8 register |
| `docs/PHASE_C_REVIEW.md` | This closeout and read-only consistency record; original/draft review preserved historically |
| `docs/ROADMAP_AND_BACKLOG.md` | Active correction/integration/downstream definitions/dependencies, locked execution, provisional effort/risk assumptions |
| `docs/SCENARIO_CONTENT_SPEC.md` | Active identity/content contract with six still-unvalidated scripts, provenance and pending source/version approval ledgers |
| `docs/SCREEN_FLOW.md` | Six unlocked selection flow and active transition table preserving navigation/focus/session rules |
| `docs/SRS.md` | Active FR-01–22/NFR-01–12/UJ/invariants, six-Yugto totals and historical v1.1 preservation |
| `docs/TEST_PLAN.md` | Active AT-01–24/CR-001, full 34-row traceability, eighteen-branch ledger and clean offline protocol; NOT RUN |

No new file is created. Root instruction/README reconciliation is applied in this closeout, replacing the earlier draft-only proposed text. Original approved bodies in the nine specifications remain inside clearly labeled superseded historical sections. `.opencode-docs/` reports, source DOCX/manuscript, application files/assets and executable tests/evidence are not changed.

### 9.3 Corrective and remaining dependencies

Separate named permission is still required for every row in the active backlog. Approved plan: C1 coordinated six-control/registry/labels/navigation correction + C2 minimal narration/period compatibility → V1 targeted foundation regression → TASK-006 decision/confirmation → TASK-007 history/reflection → TASK-008 completion/replay/session → TASK-009 reviewed Yugto 1 slice. TASK-010/011/019/020/021 then integrate Yugto 2/3/4 Version A/5/6 independently after individual reviews. TASK-022 final UI/art uses existing hooks and licenses/credits with affected regression.

TASK-012 hardening follows six integrations/mechanics/corrected foundation. TASK-013 candidate, TASK-014 final layout/accessibility and TASK-015 source/version reconciliation follow required integrations/hardening/final art. TASK-016 full regression follows TASK-012–015/022; TASK-017 final package/handoff follows TASK-013/015/016 and G3–G6, G8 before publication. TASK-018 remains optional local audio/polish after mandatory work with separate permission and affected retesting. This graph has no task dependency cycle; task numbering does not imply execution order or authority.

### 9.4 Unresolved validation, staffing and scope risks

- **Client transcription:** exact text of six sets of panels, especially small consequences/history/reflection text, remains pending confirmation. Version A provenance is `Reference Materials.docx` → `word/media/image8.jpeg` → `rId12`, seven panels; images 9/10's alternative Yugto 4 excluded. OCR is an inspection aid, not approved text.
- **History/education:** sources/claim locators, dates/roles/chronology, outcome plausibility/sensitivity/age appropriateness, objectives and educator competency mapping or explicit supplementary justification; six genuine exact-version approvals required.
- **Content overlap:** distinguish Yugto 2 policy definitions from Yugto 3 effects, and Yugto 4 broad responses from Yugto 5 nationalism. Correct unclear or disputed reference material through tracked client/reviewer decisions, not invention.
- **Assets:** final inventory, creator/source/license/alt text and affected UI/art regression remain pending. Reference screenshots are not automatically licensed release assets.
- **Hardware/quality:** actual Windows hardware/browser versions/desktop viewport and physical-network-off clean-ZIP availability; accepted accessibility still needs CR-001 execution; performance thresholds remain provisional pending measurements and owner resolution.
- **Staffing/schedule:** provisional remaining **172–332 combined person-hours**, not a date promise; 32–48-hour V1/QA/stabilization allocation protected. Confirm available role-hours, reviewer turnaround, content readiness and art scope. Excludes waiting, major historical rewrites, advanced original art and formal research administration. Historical 6–8-week target is not a current commitment.
- **Accountability:** named reviewers, correction/transcription approval process and final artifact acceptance authority still need confirmation. Scope approval acknowledges, but does not waive, these release dependencies.

### 9.5 Current gates and remaining acceptance checklist

G1 CR-001 scope OWNER APPROVED; G2 revised specifications ACCEPTED AS NEW ACTIVE BASELINE, both 2026-10-30. G3 scripts, G4 curriculum, G5 assets, G6 actual offline verification and G8 release remain PENDING. G7 for every future named task is NOT AUTHORIZED. Earlier passes verify only their prior artifact/baseline.

- [ ] Client-confirmed panel text and tracked corrections; one approved prompt per Yugto.
- [ ] Six exact-version historical/source and educator/curriculum/supplementary sign-offs.
- [ ] Actual bundled asset approvals/licenses/attribution; final UI/art integration and affected retests.
- [ ] All eighteen mappings, six fixed explanations, six prompts and complete navigation/session/privacy/accessibility verified on recorded artifacts.
- [ ] Actual Windows Chrome/Edge first-launch physical-network-off clean-ZIP evidence, moved/renamed local paths, zero automatic network requests.
- [ ] Performance evidence/owner disposition on target hardware; no blocking defects; final version reconciliation and G8 approval.

No checkbox above is satisfied by technical planning acceptance. All CR-001 execution results remain NOT RUN/PENDING.

### 9.6 Mandatory read-only documentation consistency record

This is a document inspection, not executable application testing. Scope: thirteen authorized Markdown files and explicit distinction between active sections and superseded history.

| Check | Documentation disposition |
|---|---|
| Exactly six matching IDs/titles, unlocked | Active scope, SRS, content contract, entry/instruction files agree; selection has no progression locks |
| Six decisions/eighteen mappings/six explanations/six prompts | Active SRS/content/flow/acceptance totals agree |
| Yugto 4 Version A only | Image 8/rId12 provenance preserved; B/C excluded, exact text still pending |
| American education removal | Excluded from active release; original approval/old task identity retained historically |
| Narration permitted | Narration-only valid; no required invented dialogue |
| Confirmation/reflection/state/navigation | P-001–P-007/MD-001–MD-003 retained, P-006 release count updated to six |
| Offline vanilla architecture | Classic local scripts/data, no required network/server/backend/framework/build; Windows first-use `file://` contract retained |
| Completed work preserved | TASK-001 status and TASK-002–005 original-baseline completion recorded; no new software acceptance claimed |
| Future dependencies and permissions | C1/C2/V1, TASK-006–022 documented/acyclic and NOT AUTHORIZED |
| Human and release gates | Scripts/curriculum/assets/offline/release approval remain pending, no invented content approvals |
| Historical isolation | Old three-scenario requirements/status assertions confined to clearly marked historical records or descriptions of unchanged software |
| Execution boundary | Markdown promotion only; no application code/assets/tests/evidence/reference/manuscript changes, installation/build/browser tests or deployment |

No unresolved active-scope contradiction is retained. Outstanding content/equipment/schedule questions are dependencies, not scope-approval uncertainty. Stop after this closeout; await a separate named authorization for any further application or test work.

Planning documents only. No application code, assets, installation, builds, tests, or deployment were performed.
