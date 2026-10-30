# AGENTS.md — HISTORYA AI Agent Rules

> **CR-001 SIX-YUGTO SCOPE: OWNER APPROVED — ACTIVE 2026-10-30.**
> **REVISED TECHNICAL PLANNING BASELINE: OWNER ACCEPTED. MARKDOWN CLOSEOUT ONLY.**
> **CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION OR TEST EXECUTION.**
> Applies to OpenCode, Codex, Claude Code, Cursor, GitHub Copilot, and other agents. Read this file first.

## 1. Permission gates: do not confuse scope approval with permission to code

- **Phase A — analysis:** finished. Its report is background evidence, not the latest authority.
- **Phase B — original scope:** approved 2026-10-27, superseded by CR-001 coverage on 2026-10-30. Preserve dated history in `docs/` and unchanged reports.
- **Phase C — technical planning (CURRENT AUTHORITY):** CR-001 scope and nine revised specifications accepted 2026-10-30. Current permission covers promotion/reconciliation of thirteen named existing Markdown files only; not code, assets, executable tests/evidence, reference DOCX or manuscript.
- P-001–P-007 and MD-001–MD-003 remain approved, with P-006 now requiring six reviewed playable Yugto. Accessibility accepted; performance targets provisional pending actual hardware. G1/G2 accepted; G3–G6/G8 PENDING.
- **Preserved history:** TASK-001 completed read-only readiness audit as reported; TASK-002–005 completed/reported complete against former baseline. Preserve code/evidence; do not restart them or claim revised six-Yugto acceptance.
- **Future implementation/testing (NOT AUTHORIZED):** CR-001-C1/C2/V1, TASK-006–022 and all other unexecuted work need separate explicit named authorization. Dependencies, approved scope/design and handoff documents are not permission.

### Allowed during Phase C
- Read project manuscript, current decisions, prior analyses and planning materials.
- Create or improve authorized Markdown planning files, requirement matrices, textual wireframes, pseudocode-free flow descriptions, acceptance/test checklists, risk and schedule registers.
- Critique feasibility and surface unresolved details without broadening the agreed MVP.
- Describe future task definitions, but do not generate a Codex implementation prompt unless separately requested.

### Forbidden during Phase C
- Create or edit application `.html`, `.css`, `.js`, `.json`, assets, sample prototypes, executable tests, package manifests, build configurations, Unity projects, or source-code directories.
- Initialize a repository; install dependencies; invoke scaffolding, generators, builds, dev servers, or tests that mutate files.
- Begin app implementation, simulate approval, commit, push, deploy, or publish.
- Change previously approved scope or technology without owner authorization.
- Treat AI-generated historical scenarios, curricular mappings, or QA outcomes as human-validated facts.

**Future task activation requires:** (1) active accepted CR-001 specifications, (2) a subsequent owner instruction naming that task, and (3) blockers resolved or acknowledged. Record actual authorization date/scope, never infer it. Prior completion does not authorize corrections, repetition or successors. Test execution also needs separate named authorization.

## 2. Owner-approved CR-001 baseline (authoritative, 2026-10-30)

- **Product:** HISTORYA; supplementary historical simulation for Grade 7 Araling Panlipunan; Philippines only.
- **Format:** 2D narrative-choice experience; not a combat, movement, platformer, or quiz-first game.
- **Exactly six independently accessible unlocked Yugto:**
  1. `ph-yugto-01-arrival` — **Pagdating ng mga Espanyol (1521)**.
  2. `ph-yugto-02-policies` — **Patakarang Kolonyal**.
  3. `ph-yugto-03-economy-society` — **Epekto sa Ekonomiya at Lipunan**.
  4. `ph-yugto-04-responses` — **Pagtugon ng mga Mamamayan**.
  5. `ph-yugto-05-nationalism` — **Pag-usbong ng Nasyonalismong Pilipino**.
  6. `ph-yugto-06-japanese-imperialism` — **Imperyalismong Hapones (1941–1945)**.
- **Yugto 4:** Version A — Broad Forms of Resistance only; `word/media/image8.jpeg`, `rId12`, seven panels. Never combine B/C. Exact transcription/validation PENDING.
- **Each Yugto:** context; narration and/or character dialogue (narration-only permitted, no invented speech required); one decision; exactly three choices/three distinct hypothetical consequences with explicit confirmation; one common fixed sourced **“Ano ang Totoong Nangyari?”**; one prompt-only non-graded reflection; Finish/completion/replay. Overall **six decisions/eighteen mappings/six explanations/six prompts**. Chronological numbering does not lock progression or create permanent cross-Yugto branching.
- **Superseded history:** former Polo y Servicios / Education Under American Rule / Japanese daily-life scope was approved 2026-10-27 and superseded 2026-10-30. American education is removed from active release, never a seventh scenario. Do not silently relabel old runtime IDs as new stories.
- **UX:** Main Menu (Start, Chapters, Instructions, Credits); all chapters available immediately; Next and Back for suitable pre-decision dialogue; explicit choice confirmation; replay to change a confirmed decision; chapter completion status only for the current open page/session.
- **Approved refinements:** Start opens Chapter Selection; reflection is prompt-only with Finish Chapter and no text input. Finish alone awards completion after the prompt is displayed. Completion badges survive menu navigation, chapter switches, replay, and error recovery; reload/reopen resets them. Exit discards only the active playthrough; re-entry starts at Introduction. Restart requires confirmation when discarding a playthrough. Confirmation cancellation preserves the highlighted choice; repeated confirmation commits once. Application Back does not promise browser-history integration.
- **Student data:** no accounts, database, scores, leaderboard, persistent saves, or uploaded/saved reflection answers. Formal research questionnaires remain outside normal gameplay.
- **Language:** Filipino-first; explain English historical terms where necessary; no bilingual toggle.
- **Platform:** Windows laptop/desktop Chrome and Edge primary; responsive mobile layout secondary (not guaranteed equivalent offline local-file launch).
- **Runtime/distribution:** first-launch **fully offline** ZIP of local files; extract; directly open `index.html` on Windows without server, installation, or internet. All app resources bundled, relative paths, no CDN/API/network dependency.
- **Selected stack:** HTML5, CSS3, **vanilla JavaScript**, browser only; no required framework or backend. Prefer classic externally linked script files and bundled JS scenario data instead of `fetch()` of separate JSON or ES-module imports under `file://`.
- **Quality:** readable type, keyboard navigation, focus indicators, responsive layout, graceful failures, modest transitions/reduced motion, sensible credits and asset licenses.
- **Schedule:** provisional remaining **172–332 combined person-hours**, not a delivery commitment; staffing/content/review/art/hardware assumptions need verification. Preserve separate historical review, final visuals and QA/stabilization. Old 6–8-week target is historical.
- **Final visuals:** TASK-022 deferred final UI/art integration via existing hooks, licensing/attribution and affected regression before acceptance; no feature/menu expansion.

## 3. Authority and consistency

Authority: (1) newest explicit owner directions; (2) active CR-001 scope/decision register and retained interactions; (3) accepted revised technical specifications; (4) final client `Reference Materials.docx` for narrative/format within scope/privacy and human-validation boundaries; (5) manuscript educational/research intent; (6) superseded reports/baselines; (7) AI recommendations. Record later changes explicitly. Do not import extra countries, reflection fields or expanded menus from the reference.

The manuscript still contains Southeast Asia-wide claims and an ISO 25010:2011 typo in its Definition of Terms. Researchers must reconcile these outside the game implementation. The approved game is Philippine-only; **do not edit the manuscript unless separately requested**.

Distinguish **OWNER APPROVED SCOPE/DESIGN**, **REQUIRES EDUCATOR VALIDATION**, **BLOCKED**, **COMPLETED/REPORTED COMPLETE against former baseline**, and **IMPLEMENTED/TESTED for a specific artifact**. Planning acceptance, synthetic metadata and earlier passes are not current software/historical verification.

## 4. History, learning, and privacy invariants

- Preserve: **context → historical situation → learner's choice → clearly labeled simulated consequence → fixed sourced historical explanation → reflection → completion**.
- Player choice changes only a **hypothetical consequence**; it never changes the historical record.
- The six themes/IDs and Version A basis are approved, but exact transcription/scripts, dates, competency codes, quotes, facts, decisions, outcomes and images still need human review. Do not invent text/citations/curriculum codes/reviewer signatures or approval dates.
- Use culturally sensitive, Grade 7-appropriate language and avoid depicting harmful conduct as a rewarding gameplay optimization.
- Any unreviewed script must be tagged `DRAFT — NOT APPROVED FOR STUDENT RELEASE` and kept out of release content.
- No collection, analytics, transmission, or persistence of student identities or reflection responses.
- No reflection field or response state. Development unavailable notices are allowed; release requires all six reviewed chapters playable. Error clears unsafe run, preserves valid badges. Exact bundled versions must match genuine source/client/educator records.
- Do not claim the game improves grades/learning outcomes merely because student experience or software ratings are positive.

## 5. Simplicity and engineering policy for future implementation

No implementation is allowed now. When it is later authorized:
- Prefer semantic HTML, uncomplicated CSS, small readable JavaScript functions, and data-driven reusable chapter screens.
- Avoid React, game engines, transpilers, bundlers, heavy state libraries, network libraries, runtime npm requirements, service workers, and PWA setup unless separately approved.
- Prefer classic scripts for direct local-file operation; use no required server or CDN.
- Keep content separate from logic while keeping it available to locally opened pages.
- Error handling should protect against invalid scenario IDs, missing choices, broken images, and empty content.
- Avoid premature overengineering. Changes should be demonstrable and explainable by beginner developers.

## 6. Research evaluation (distinct from app QA)

The manuscript specifies software product quality using **nine ISO/IEC 25010:2023 characteristics**; educational game experience using **five dimensions**; and educational acceptability using **four criteria**. Technical test results are not research questionnaire results. School permission, parental consent, student assent, and expert review are separate research responsibilities. Do not fabricate participants, data, validation, or scores.

## 7. Roles, artifacts, and next handoff

- **OpenCode — technical planner:** read `OPENCODE_PLANNING.md`, review active CR-001 specs, reconcile ONLY owner-authorized Markdown; stop before code/testing.
- **Codex — implementation specialist, PAUSED:** read `CODEX_IMPLEMENTATION.md`; owner-requested read-only review only; do not start corrections, TASK-006 or other work.
- **Other AI agents:** inherit same restrictions and source/approval hierarchy, regardless of default autonomous behavior.

Read `docs/DECISIONS_AND_GATES.md` before interpreting current status. Prefer small, traceable requirements and named acceptance tests. See `README.md` for the file map.

## 8. Agent safety check before each action

1. Is this work purely documentation/planning? If not, stop.
2. Did the owner authorize the precise file edit? If not, do not write.
3. Does this preserve every approved MVP constraint?
4. Is a historical/curriculum statement sourced and correctly marked as unreviewed or reviewed?
5. Does the proposal preserve direct Windows `file://` offline launch?
6. Has this future implementation/testing task been separately authorized? **Currently NO for all unexecuted work.** Preserve prior completed artifacts.

**Closing statement required for Phase C reports:** `Planning documents only. No application code, assets, installation, builds, tests, or deployment were performed.` State exceptions honestly.
