# HISTORYA — Active CR-001 Roadmap and Task Backlog

**CR-001: OWNER APPROVED — ACTIVE TECHNICAL PLAN (2026-10-30).** Current task status, six-Yugto assignments and dependencies follow the historical record. TASK-001 audit completed as reported; TASK-002–005 preserved against the former baseline. All unexecuted tasks, including corrective regression, remain NOT AUTHORIZED. Remaining effort: provisional 172–332 combined person-hours, not a delivery commitment.

<details>
<summary>SUPERSEDED HISTORICAL BASELINE — approved 2026-10-27, superseded 2026-10-30</summary>

The former schedule, original task definitions and then-current NOT STARTED assertions below are preserved historical planning/evidence context, not active scope, status or permission.

**Status:** Phase C technical planning baseline OWNER APPROVED (G2), including task sequence and milestones. **Implementation NOT AUTHORIZED, including TASK-001 and every other Codex task.** Capacity/equipment/content checks remain pending; accessibility baseline accepted, performance targets provisional pending target-hardware verification; no application tests executed.

## 1. Delivery strategy

- One **vertical slice** completed end-to-end before adding the other two chapters.
- One reusable dialogue/choice/outcome/history/reflection engine; chapter content supplies data rather than duplicated code.
- Respect script review lead times. No release of student-facing unreviewed historical claims.
- Prefer Windows `file://` fresh-launch verification early rather than discovering browser loading restrictions near delivery.
- Reserve Weeks 7–8 for feedback and stabilization. Optional art/audio must not consume this buffer.

## 2. Eight-week target plan

| Week | Planning target / later implementation milestone | Evidence or gate | Dependencies |
|---|---|---|---|
| 1 | G2 technical planning approval recorded; confirm team hours/skills, equipment and reviewer assignments | G2 OWNER APPROVED; capacity estimate, script-owner matrix and target machines still pending | Owner/research team |
| 2 | First complete reviewed chapter script; remaining scripts in review; assets/credits and visual plan | G3/G4 for first scenario | Educator and source availability |
| 3 | **If separately authorized:** shell, reusable flow and first approved playable vertical slice | TASK-009 closes M1; early `file://` smoke evidence | TASK-001–009 and first approved chapter |
| 4 | Remaining scripts approved; foundational controller, keyboard flow, validation and recovery stable | G3/G4 remaining scripts; navigation/branch evidence | First slice and reviewers |
| 5 | Integrate second/third reviewed scenarios through same renderer | Three playable scenarios, no custom engine duplication | Two more approved scripts/assets |
| 6 | Feature/content freeze; all nine mappings verified; offline ZIP dry run | Branch matrix, content/asset ledger | All required features |
| 7 | Educational/technical/usability feedback and corrections | Review comments, defect list and retests | Actual Windows PCs, reviewers; formal participant work only with research permissions |
| 8 | Final regression, contents/credits sign-off, offline packaging, release notes | G6/G8 release candidate | Blockers resolved |

**Important:** Week 3 onward describes *future conditional work*, not activity permitted by the current Phase C authorization. Formal research participant recruitment, permissions and statistical analysis may extend beyond the game's six-to-eight-week production window.

## 3. Six-week compression (only with available team capacity)

- **Week 1:** approve Phase C design and first historical script, screen flow, release baseline.
- **Week 2:** if authorized, create first complete playable vertical slice and test direct offline launch.
- **Week 3:** integrate remaining approved content and reusable presentation logic.
- **Week 4:** complete required mechanics, all nine consequence mappings and core QA.
- **Week 5:** educator/technical review, corrections, desktop/mobile-layout checks.
- **Week 6:** retest, final ZIP verification, credits, handoff and buffer.

Reduce **optional soundtrack, unique background art, decorative transitions and secondary mobile polish first**. Do not reduce the owner's approved three scenario count without a change request, or compromise source review, fact-vs-simulation distinctions, keyboard accessibility, or offline-first testing.

## 4. Capacity and risk assumptions

OpenCode Phase A estimated approximately **120–220 combined person-hours** for a very small two-scenario web MVP, excluding formal research administration and major art creation. The approved **three-scenario** product may exceed that earlier estimate: **do not reuse 120–220 hours as a reliable commitment** without re-estimating content/art/review/testing workload and confirming team weekly availability.

Unknown: developer proficiency, number of people, weekly availability, existing assets, educator turnaround, baseline school PC/browser versions and research-calendar constraints. Log these before committing to a six-week date.

Estimate engine/UI, three scripts/nine consequences, source/curriculum review, artwork/licensing, two-browser checks, accessibility/privacy, correction and handoff separately. Name owners and weekly hours. If first-script approval slips beyond Week 2, remaining approvals beyond Week 4, or integration beyond Week 5, reforecast immediately; do not silently spend Weeks 7–8 or cut chapters. The six-week alternative needs earlier/overlapping reviews and confirmed capacity, not skipped approvals or QA.

## 5. Proposed prioritized backlog (Codex tasks remain LOCKED)

Priorities: P0 = required for a functioning release; P1 = required quality/handoff; P2 = optional if schedule allows. Listed dependencies are prerequisites in this revised planning baseline; owner must separately authorize each task later.

| Task | Priority | Deliverable WHEN AUTHORIZED | Dependencies | Requirements | Done / acceptance evidence |
|---|---|---|---|---|---|
| TASK-001 | P0 | Read-only readiness audit; report files, approvals, hardware, content/assets and task blockers in chat | G2; separate named-task authorization | NFR-01, NFR-09, NFR-12 | Manual document/environment review, AT-24 readiness portion; audit records gaps, no edits/code; NOT STARTED |
| TASK-002 | P0 | Offline shell, static startup fallback, ordered classic scripts; basic reflow/focus/reduced-motion foundation | TASK-001; separate authorization | FR-19–20, NFR-01–05, NFR-12 | AT-22 and early AT-18 smoke in both browsers; retain readable fallback on failed startup; machine/version and screenshots; NOT STARTED |
| TASK-003 | P0 | Menu, Instructions, Credits, Chapter Selection; semantic keyboard controls, focus transfer and hidden-control handling | TASK-002 | FR-01–03, FR-16–18, FR-21–22, NFR-04–05 | AT-01/02/14/15; correct routing/three entries/Filipino labels, no surveys; focus walkthrough evidence; NOT STARTED |
| TASK-004 | P0 | Registry/schema/version checks and early chapter recovery; three IDs, required cardinalities and readiness states | TASK-002–003; contract approved; developer fixtures isolated if needed | FR-03–04, FR-19, NFR-07, NFR-09–11 | AT-17/24 structural portions; malformed/unapproved data fails safely, version reference checked; validation checklist; NOT STARTED |
| TASK-005 | P0 | Reusable intro/dialogue with bounded Next/Back and text-compatible media fallback | TASK-003–004 | FR-04–05, FR-18–19, NFR-04–05, NFR-07 | AT-03/04/15/17; first dialogue Back → Introduction → Chapters; walkthrough evidence; NOT STARTED |
| TASK-006 | P0 | Decision, pending/confirm/cancel, single-commit consequence lookup | TASK-005 | FR-06–08, FR-18, NFR-05, NFR-07 | AT-05–07; preserve cancel highlight, prevent duplicate Confirm, correct mapping; branch/state record; NOT STARTED |
| TASK-007 | P0 | Reusable fixed-history, offline-source and prompt-only reflection/Finish views | TASK-006; content contract; reviewed text or isolated draft fixtures | FR-09–12, NFR-08, NFR-10 | AT-08–10 structural checks; no text field, fixed history, no premature award; developer evidence is not historical acceptance; NOT STARTED |
| TASK-008 | P0 | Session badges, completion, replay/restart confirmation, exits and fresh re-entry; preserve badges on recovery | TASK-007 | FR-12–15, FR-19, NFR-07–08 | AT-11–13/17/20; badges persist through replay/exit/error, reload resets; state walkthrough; reusable-flow checkpoint only; NOT STARTED |
| TASK-009 | P0 | Integrate first reviewed Spanish/Polo y Servicios scenario and close M1 | TASK-004–008; versioned first script/objective/curriculum and asset approvals | FR-04–15, FR-18–21, NFR-01, NFR-05, NFR-10–11 | AT-03–13/15/17/19 for first chapter plus early AT-18; 3 correct branches, full learning cycle offline; approval/branch evidence; NOT STARTED |
| TASK-010 | P0 | Integrate reviewed American/Education Under American Rule scenario | TASK-009; versioned script 2, curriculum and asset approvals | FR-03–15, FR-18–21, NFR-10–11 | AT-03–13/15/17/19 chapter 2; three mappings/fixed history and approval evidence; NOT STARTED |
| TASK-011 | P0 | Integrate reviewed Japanese/Daily Life During Occupation scenario | TASK-009; versioned script 3, curriculum and asset approvals | FR-03–15, FR-18–21, NFR-10–11 | AT-03–13/15/17/19 chapter 3; three mappings/fixed history and approval evidence; NOT STARTED |
| TASK-012 | P0 | Harden cross-chapter error/navigation and keyboard behavior, building on early foundations | TASK-008–011 | FR-05, FR-07, FR-13–14, FR-18–19, NFR-05, NFR-07 | AT-04/06/11/12/15/17/22; focus/recovery/retention records; NOT STARTED |
| TASK-013 | P0 | Clean first-launch offline ZIP release candidate, not final release | TASK-009–012 | FR-20, NFR-01–03, NFR-12 | AT-18 both Windows browsers, spaces/non-ASCII paths, no prior online visit/network; candidate identity/results; NOT STARTED |
| TASK-014 | P1 | Responsive/zoom/reduced-motion/text-only/fallback hardening | TASK-009–012; agreed viewport baseline | FR-18–19, NFR-04–05 | AT-15–17/23; layout/focus/motion/media records, no desktop regressions; NOT STARTED |
| TASK-015 | P1 | Final source/version/license and Filipino reconciliation, not first content approval | TASK-009–011; all scripts/assets reviewed before integration | FR-10, FR-17, FR-21, NFR-10–11 | AT-09/19/24; compare exact bundled versions and approvals; signed ledgers and language checklist; NOT STARTED |
| TASK-016 | P1 | Full regression/privacy/performance review and defect/retest evidence | TASK-012–015; accepted equipment/threshold baseline | FR-01–22, NFR-01–12 | AT-01–24; all required tests/reviews recorded, no blocking defects; traceability results/evidence updated; NOT STARTED |
| TASK-017 | P1 | Final packaging, user instructions, release notes and technical handoff | TASK-013/015/016; G3–G6; final release approval G8 before publication | FR-16–17, FR-20, NFR-01–03, NFR-09–12 | AT-18/24 on final artifact; repeat affected checks after changes; ZIP identity, instructions, approvals and known limits; NOT STARTED |
| TASK-018 | P2 | Optional local audio/extra polish; never prerequisite to release | All mandatory tasks; separate approval and time available | NFR-05, NFR-11–12 | AT-14/18/19/23 + affected regression; licensed/controllable, no network/audio dependency; NOT STARTED |

### Suggested implementation stages (future only)

- **Reusable-flow checkpoint:** TASK-002–008; working technical learning flow may use isolated draft fixtures under future authorization. This is not an approved historical scenario or release.
- **Milestone M1:** TASK-001–009; first approved historical vertical slice, including reflection, completion/replay, keyboard/recovery and early offline evidence. TASK-009 closes M1 only with the reviewed first chapter.
- **Milestone M2:** TASK-010–011; all three approved chapters, all nine hypothetical consequences.
- **Milestone M3:** TASK-012–017; accessibility, compatibility, testing, delivery/handoff.
- **Optional M4:** TASK-018 only if time and risk permit.

Every row specifies purpose/deliverable, task and non-task prerequisites, linked requirements, acceptance/verification and expected evidence. Dependencies are prerequisites, not permission: each task needs separate named authorization. Quality checks begin within each task and are expanded by TASK-012–016. TASK-018 changes must be incorporated into a newly identified candidate and affected regression before handoff; it cannot silently alter a previously accepted artifact.

## 6. Task execution protocol (only after Phase D authorization)

For any future task, Codex must: read `AGENTS.md` and linked requirement IDs; inspect existing files; stay within the named task; use approved historical content; conduct allowable checks; summarize changed files/test results/limitations; stop before any next task. A coding agent cannot grant itself the next task.

## 7. Risk register

| Risk | Likelihood (provisional) | Impact | Mitigation and trigger |
|---|---|---|---|
| Historical source/competency mismatch | Medium–high | High | Obtain educator approval before script integration; stop if source mapping absent |
| Late change to scope (more scenarios, features) | Medium | High | Formal change request; protect target date and approved scope |
| Windows offline `file://` restriction | Unknown | High | Early clean extraction test; don't silently switch delivery model |
| Art/audio production and licensing | Medium–high | Medium–high | Reuse layouts, source legal assets early; optional effects dropped first |
| More narrative branching requested | Medium | High | Keep one decision/three reconverging outcomes per scenario |
| Too little beginner developer time | Unknown | High | Confirm combined weekly hours, assign chapter owner and QA owner |
| Reviewer delays | Unknown | High | Approve first script early; parallel source review for remaining scripts |
| Low-end school PC/browser differences | Unknown | Medium–high | Test on real Windows target devices and versions |
| Grade 7 usability and Filipino readability | Medium | High | Educator readability review, keyboard/mobile-layout checks |
| Formal research schedule exceeds game build | Medium | High | Separate permissions/validation/recruitment from software milestone |

## 8. Defensible evidence for student developers

Maintain (when authorized): a small requirement-to-feature table; branch map; named screen states; reviewed content ledger; week-by-week changes; screenshots of test steps; bug/fix/retest record; and offline extraction instructions. Avoid introducing architecture terms that a beginner team cannot explain.

**No backlog item has been implemented or tested.**

---

</details>

## 9. Active CR-001 roadmap/backlog — approved 2026-10-30

**OWNER APPROVED — ACTIVE TASK DEFINITIONS. CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION.**

### 9.1 Preserved task status and evidence

| Task | Current planning status | Preserved work / evidence |
|---|---|---|
| TASK-001 | Completed read-only readiness audit, as previously reported and confirmed by owner | Retain prior report; no new audit run, completion date or software test result invented |
| TASK-002 | Completed/reported complete against original baseline | Offline shell, ordered scripts, static startup fallback; earlier foundation coverage referenced in TASK-004/005 browser reports |
| TASK-003 | Completed/reported complete against original baseline | Menu/three-entry selection, semantic controls/focus/navigation; earlier coverage in TASK-004/005 reports |
| TASK-004 | Completed/reported complete against original baseline | Registry/validation and safe gating; `tests/evidence/task004-browser-results.json`, `task004-structural.tap`, screenshots |
| TASK-005 | Completed/reported complete against original baseline | Intro/dialogue, navigation/version/media fallback; `tests/evidence/task005-browser-results.json`, `task005-structural.tap`, screenshots |

Owner's current instruction establishes reported completion status; documentation promotion does not re-certify/reopen whole tasks or claim revised six-Yugto acceptance. Keep earlier files/evidence intact. Stored results are build-specific, synthetic-content/headless offline-emulation evidence, not final content approval or physical-network-off final-ZIP acceptance. TASK-006–022 and CR-001-C1/C2/V1 remain NOT AUTHORIZED.

### 9.2 Separate corrective tasks — future only

| Task | Priority / deliverable | Prerequisites (not permission) | Requirements / planned acceptance |
|---|---|---|---|
| CR-001-C1 | P0; coordinate six selection controls, registry slots/metadata, instructions/count labels and return-focus targets | CR-001 scope/design APPROVED; preserved TASK-002–005; approved six-ID contract; separate task authorization still REQUIRED | FR-01–03/16/19/21, NFR-04/05/07/09/12; AT-01/02/14/15/16/17/22/24/CR-001 foundation portions; six controls/IDs agree, safe draft notices, no startup regression |
| CR-001-C2 | P0; minimal narrator compatibility and reviewed period-label support, preserving controller/validation/media behavior | CR-001 narration contract APPROVED; exact metadata reviewed or isolated synthetic fixture; preserved TASK-005; separate authorization; coordinate with C1 | FR-04/05/18/19, NFR-04/05/07/09/10; AT-03/04/15/16/17/23/24/CR-001 foundation portions; narration/mixed slides, bounded navigation and recovery |
| CR-001-V1 | P0; regression evidence for corrected foundation, not later mechanics | C1/C2 completed under authorization; separately authorized regression; isolated synthetic fixtures and original evidence preserved | AT-01–04/14–17/22–24/CR-001 applicable foundation portions; Chrome/Edge, six slots, keyboard/reflow, startup/version/media failures; no premature completion/decision acceptance |

All three are NOT STARTED / NOT AUTHORIZED. C1/C2 may be coordinated in a single explicitly scoped authorization, but task boundaries/evidence stay identifiable. V1 does not require final scripts to exercise isolated fixtures; fixtures cannot satisfy integration/release gates.

### 9.3 Active reusable mechanics and integration assignments — execution locked

These assignments supersede former integration scope/dependencies while preserving task identities and historical evidence. All rows are NOT STARTED / NOT AUTHORIZED; acceptance evidence is NOT RUN. Priorities: mechanics and six integrations P0; final UI/art integration P1 mandatory release work. Narration-only scenes are valid; no invented dialogue is required.

| Task | Active deliverable when separately authorized | Dependencies / non-task gates | Done criteria and evidence (all NOT RUN) |
|---|---|---|---|
| TASK-006 | Retained reusable decision/confirm/cancel/single-commit mappings | TASK-005 preserved; C1/C2/V1; accepted revised contract; separate authorization | FR-06–08/18, NFR-05/07; AT-05–07/CR-001 structural cases; cancellation highlight, duplicate activation and matching outcome |
| TASK-007 | Retained fixed history/offline sources/prompt-only reflection | TASK-006; contract; reviewed text or isolated synthetic fixtures; separate authorization | FR-09–12, NFR-08/10; AT-08–10/CR-001 structural cases; fixed history, no answer field/state or early award |
| TASK-008 | Retained session completion/replay/restart/exits/recovery | TASK-007; separate authorization | FR-12–15/19, NFR-07/08; AT-10–13/17/20/CR-001; Finish-only/idempotent award and badge/reload invariants |
| TASK-009 | Integrate Yugto 1 `ph-yugto-01-arrival`; close first reviewed slice M1 | C1/C2/V1 and TASK-006–008; client-confirmed script, G3/G4 for exact version, any bundled asset approvals; separate authorization | FR-04–15/18–21, NFR-01/05/10/11; AT-03–13/15/17–19/24/CR-001 for Yugto 1; three mappings/full cycle and early offline proof |
| TASK-010 | Integrate Yugto 2 `ph-yugto-02-policies` | TASK-009; exact-version script/G3/G4 and bundled asset approval; separate authorization | Same applicable integration FR/NFR/AT as TASK-009; three reviewed branches, fixed history/prompt |
| TASK-011 | Integrate Yugto 3 `ph-yugto-03-economy-society` | TASK-009; exact-version script/G3/G4 and bundled asset approval; separate authorization | Same applicable integration coverage; distinction from Yugto 2 reviewed |
| TASK-019 | Integrate Yugto 4 `ph-yugto-04-responses`, Version A only | TASK-009; confirmed image 8 panels, G3/G4 for exact version, bundled asset approval; separate authorization | Same integration coverage; no B/C variant contamination; broad responses and three mappings |
| TASK-020 | Integrate Yugto 5 `ph-yugto-05-nationalism` | TASK-009; confirmed Yugto 5 panels only, G3/G4 and bundled asset approval; separate authorization | Same integration coverage; distinct scope from Yugto 4 |
| TASK-021 | Integrate Yugto 6 `ph-yugto-06-japanese-imperialism` | TASK-009; confirmed Yugto 6 panels only, G3/G4 and bundled asset approval; separate authorization | Same integration coverage; occupation chronology/sensitivity reviewed |
| TASK-022 | Final UI/visual asset integration through existing media hooks and attribution reconciliation; no expanded menu/features | All six integrations; agreed final asset inventory, licensing/age review/alt text; separate authorization | FR-04/17–21, NFR-01–07/10–12; affected AT-03/14–19/21/23/24/CR-001; local files, readable fallback, credits and no accessibility/offline regression |

Final artwork is deferred from foundation/mechanics and script-first integrations, not from final release. Every asset actually bundled earlier still needs its own approval. Six integrations remain independent after M1; content readiness may determine their delivery order without locking learner access. No task is activated by a dependency table.

### 9.4 Active downstream dependencies and acceptance

Let **I6** mean TASK-009/010/011/019/020/021; **F** mean C1/C2/V1. These abbreviations do not create task IDs.

| Task / priority | Prerequisites and deliverable | Requirements / acceptance evidence (NOT RUN) |
|---|---|---|
| TASK-012 / P0 | TASK-008 + I6 + F; cross-Yugto navigation/error/keyboard hardening; final-media effects revisited after TASK-022 | FR-05/07/13/14/18/19, NFR-05/07; AT-04/06/11/12/15/17/22/CR-001; focus/recovery/retention record |
| TASK-013 / P0 | I6 + TASK-012 + TASK-022; clean six-Yugto offline release candidate, not final release | FR-20, NFR-01–03/12; AT-18/CR-001; all eighteen paths, actual Windows Chrome/Edge, spaces/non-ASCII moved paths and artifact identity |
| TASK-014 / P1 | I6 + TASK-012 + TASK-022; final-content/UI reflow, zoom, reduced-motion and fallback hardening | FR-18/19, NFR-04/05; AT-15–17/23/CR-001; layout/focus/media evidence, no desktop regression |
| TASK-015 / P1 | I6 + TASK-022; final exact-version source/client/educator/license/Filipino reconciliation, not first content approval | FR-10/17/21, NFR-10/11; AT-09/19/24/CR-001 and human records; exact versions/credits match |
| TASK-016 / P1 | TASK-012/013/014/015 + TASK-022; full regression/privacy/performance | FR-01–22/NFR-01–12; AT-01–24/CR-001; recorded target hardware, defects/retests, zero blockers |
| TASK-017 / P1 | TASK-013/015/016; G3–G6 for all six and G8 before publication; final packaging/instructions/handoff | FR-16/17/20, NFR-01–03/09–12; AT-18/24/CR-001; final ZIP identity, known limits and affected retests after changes |
| TASK-018 / P2 | All mandatory tasks; optional local audio/polish only with separate authorization/time | NFR-05/11/12; AT-14/18/19/23/CR-001 and affected regression; licensed, controllable, no new runtime dependency |

All downstream work is NOT STARTED / NOT AUTHORIZED. Dependencies are prerequisites, not permission. Inspect existing files, stay within the named task, use reviewed content or authorized isolated fixtures, record honest results and stop before another task. No commit/publication/deployment is authorized here.

TASK-012, TASK-022 and then TASK-013/014/015 can be scheduled without dependency cycles. Early foundation QA is not postponed until these hardening tasks.

Active milestone definitions: **F** corrected foundation; **M1** first reviewed Yugto via TASK-009 after mechanics; **M2** all six reviewed integrations (18 mappings, six explanations/prompts); **M3** final visuals, hardening, offline acceptance and handoff via TASK-012–017/022. No six-Yugto milestone is marked complete by scope promotion.

### 9.5 Revised effort assumptions — provisional, not a delivery commitment

Estimate remaining work only; do not re-estimate completed TASK-002–005 as a rebuild. Assumptions: six short one-decision narratives, reusable screens, timely decisions, basic legally reusable artwork adapted to existing hooks, no engine changes, experienced-enough supervision and no major historical rewrites. Units are combined person-hours across developer/content/reviewer roles, not elapsed hours or promised capacity.

| Workstream | Provisional person-hours | Assumptions / exclusions |
|---|---:|---|
| Client-confirmed transcription/reconciliation | 8–16 | Seven panels per Yugto, variant separation; client waiting time excluded |
| Six script preparations | 36–72 | 6–12 per script; source ledger drafting and one revision; not invented factual completion |
| Historical/curriculum review | 18–36 | 3–6 per scenario, qualified reviewer; major rework/approval waiting excluded |
| Technical compatibility C1/C2 | 12–24 | Small controls/registry/labels/narrator corrections, not controller rewrite |
| Remaining TASK-006–008 mechanics | 24–48 | Reuse established state/UI approach; task-local checks included |
| Six integrations | 18–36 | 3–6 each after approvals; task-local checks included |
| Final assets/licensing/TASK-022 | 16–40 | Small reusable asset set; original illustration commissions/complex animation excluded |
| V1 and expanded final QA/stabilization | 32–48 | Dedicated regression, two browsers, offline candidate, correction/retest buffer beyond task-local checks |
| Packaging/handoff | 8–12 | Final instructions, artifact identity and handoff |
| **Total remaining planning range** | **172–332** | No commitment; validate with actual owners/capacity and script/asset inventory |

This disaggregates the earlier rough 3–6 developer-day correction/reconciliation/regression allowance; do not add that allowance again. Reviewer/client turnaround and research administration are separate elapsed-time dependencies. Severe defects, major source corrections, advanced art and additional review rounds require re-estimation.

Illustrative capacity only: 20 combined person-hours/week implies about 9–17 effort-equivalent weeks; 40 implies about 5–9, before waiting/sequencing. These are not delivery dates. Obtain named owners, available hours, target hardware and review turnaround before forecasting. Do not reaffirm the old 6–8-week target or compress approvals/testing to fit it.

Protect the 32–48-hour QA/stabilization allocation and an explicit calendar review/retest window. Scope/design promotion is complete. Remaining forecast gates: confirmed first script → separately authorized corrected foundation/mechanics → first reviewed slice → all six approvals/integrations → final assets → content freeze/offline candidate → stabilization/final acceptance. Parallel content review may shorten elapsed time but cannot bypass dependencies.

### 9.6 CR-specific risks and triggers

- Uncertain transcription/variant contamination: require confirmed panel text; stop integration if Yugto 4 B/C appears in Version A or adjacent Yugto.
- Yugto 2/3 and 4/5 overlap: agree learning-objective and chronology boundaries before historical sign-off.
- Selection/registry mismatch: C1 is coordinated and V1 covers initialization, all six IDs and focus targets.
- Review delays or corrections: reforecast at missed first-script/all-script gates, do not spend stabilization silently.
- Final art changes layout/license/performance: complete TASK-022 and affected regression before release acceptance.
- Target hardware or team capacity unknown: record actual baseline before committing dates/performance results.

No corrective implementation, gameplay task, integration, artwork creation or test execution is authorized by this approved technical plan. CR-001 approval does not grant G7 permission.
