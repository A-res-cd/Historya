# HISTORYA — Decisions, Permissions and Verification Gates

**As of 2026-10-30: CR-001 OWNER APPROVED — ACTIVE SIX-YUGTO SCOPE.** The revised nine technical specifications are ACCEPTED AS NEW ACTIVE BASELINE. The active decision/gate register follows the superseded record below. **CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION.**

<details>
<summary>SUPERSEDED HISTORICAL BASELINE — approved 2026-10-27, superseded 2026-10-30</summary>

Original approval and status assertions are retained as history. They do not override the current register or reported task completion.

**As of 2026-10-27**. These records reflect user decisions in the current conversation. They are not evidence that client educators, validators or school personnel have signed off on historical/curricular content.

## Stage register

| Stage | Status | Permitted work |
|---|---|---|
| A — requirements assessment | Completed | Historical Phase A report available |
| B — gameplay/scope/stack selection | **Approved by owner** | Product baseline frozen for Phase C planning |
| C — technical specification and AI handoff | **Technical planning baseline OWNER APPROVED (G2); documentation closeout authorized** | Existing Markdown planning/instruction closeout only; no implementation tasks authorized |
| D — implementation and verification | **NOT AUTHORIZED** | No development until separate owner instruction |

**Important:** Earlier drafts of AGENTS.md used different phase letters for planning and implementation. This record is the current phase naming. A previous Codex brief containing implementation instructions is superseded.

## Approved decision log

| Decision ID | Approved baseline | Status |
|---|---|---|
| D-001 | Philippines-only historical coverage | OWNER APPROVED |
| D-002 | Grade 7 Araling Panlipunan supplementary game | OWNER APPROVED as game intent; curriculum mapping pending |
| D-003 | Narrative-choice/visual-novel-like 2D gameplay | OWNER APPROVED |
| D-004 | Three chapters, one each Spanish, American, Japanese | OWNER APPROVED |
| D-005 | Themes: Polo y Servicios; Education Under American Rule; Daily Life During Japanese Occupation | OWNER APPROVED as themes, not scripts |
| D-006 | One major decision + exactly three choices + three distinct consequences per chapter | OWNER APPROVED |
| D-007 | Choice paths reconverge at a fixed historical explanation, then optional reflection | OWNER APPROVED |
| D-008 | All chapters open; dialogue navigation; confirmation, completion, replay, session-only progress | OWNER APPROVED |
| D-009 | Main Menu: Start, Chapters, Instructions, Credits | OWNER APPROVED |
| D-010 | Filipino-first, English historical terminology when suitable | OWNER APPROVED |
| D-011 | Primary Windows Chrome/Edge; responsive mobile UI secondary | OWNER APPROVED |
| D-012 | Fully offline from first launch, ZIP → extract → double-click index.html, no server | OWNER APPROVED as required delivery, real-device verification pending |
| D-013 | Vanilla HTML5/CSS3/JavaScript; no required backend/database/framework | OWNER APPROVED |
| D-014 | No scoring, accounts, inventory, multiplayer, leaderboard, achievements, persistent saves or embedded research questionnaires | OWNER APPROVED |
| D-015 | Original/licensed assets, keyboard accessibility, readable layout, simple transitions and optional audio | OWNER APPROVED MVP boundaries |
| D-016 | 6–8 weeks target, 8 preferred, contingent on capacity/review | OWNER APPROVED target, not guarantee |

## Approved Phase C interpretations (not implementation authorization)

| ID | Approved interpretation | Authority/status |
|---|---|---|
| P-001 | Start Game opens Chapter Selection | OWNER APPROVED |
| P-002 | Separate confirmation locks a choice; cancel preserves highlight; repeated Confirm commits once | OWNER APPROVED |
| P-003 | Pre-decision Back; first dialogue → Introduction; Introduction → Chapters; no confirmed-choice editing or browser-history promise | OWNER APPROVED |
| P-004 | Prompt-only reflection displayed before Finish Chapter; Finish alone awards completion; no text field | OWNER APPROVED |
| P-005 | Historical source metadata readable offline; external references optional | OWNER APPROVED |
| P-006 | Unavailable notices permitted during development; final release requires three approved playable chapters | OWNER APPROVED |
| P-007 | Audio optional and cannot delay mandatory work | OWNER APPROVED |

Authority: owner's **Phase C Documentation Revision Authorization**, recorded 2026-10-27, approved the refinements before revised-package acceptance. The owner's subsequent **Phase C technical planning closeout** accepts the revised baseline (G2), MD-001–MD-003 and accessibility baseline, with performance targets provisional pending hardware verification. Neither instruction authorizes implementation. Prior drafts' pending statuses are superseded by this explicit owner acceptance.

### Additional approved refinements

| ID | Decision | Status |
|---|---|---|
| D-017 | Badges survive menu, switches, replay/abandoned replay and error recovery; reload/reopen clears all | OWNER APPROVED |
| D-018 | Exit clears active run; re-entry starts at Introduction; restart asks confirmation when discarding a run | OWNER APPROVED |
| D-019 | Error clears unsafe active state, preserves valid badges, shows recovery; startup must never be blank | OWNER APPROVED |
| D-020 | TASK-005–008 establish reusable flow; TASK-009 integrates first reviewed chapter and closes M1; early keyboard/recovery foundations | OWNER APPROVED planning baseline |
| D-021 | Eight-week checkpoints: approvals/team W1; first script W2; slice W3; remaining scripts W4; all integrated W5; freeze W6; feedback/regression/handoff W7–8 | OWNER APPROVED target, conditional |

### Final technical planning closeout decisions

| ID | Decision | Status |
|---|---|---|
| MD-001 | Decision Back returns to final dialogue before commitment and preserves pending highlight | OWNER APPROVED |
| MD-002 | Separate in-page restart confirmation retains prior screen/run until confirmation; exit goes directly to selected destination | OWNER APPROVED |
| MD-003 | Restore invoking control on auxiliary/selection return where available, otherwise destination heading; cancel choice focuses selected response | OWNER APPROVED |
| D-022 | Revised SRS, architecture, screen flow, test strategy and backlog accepted for technical planning (G2) | OWNER APPROVED |
| D-023 | Accessibility baseline in TEST_PLAN section 6, including layout/zoom/contrast, focus and reduced motion | OWNER ACCEPTED; implementation verification NOT RUN |
| D-024 | Response within 500 ms across 10 normal transitions; usable menu within 3 seconds of first local load | PROVISIONALLY ACCEPTED pending actual target-hardware verification; no measured results |

Authority: owner's explicit acceptance and Markdown closeout instruction. `SCREEN_FLOW.md` and `TEST_PLAN.md` retain the full accepted details. Provisional performance acceptance does not close G6 or establish compatibility/performance evidence.

## Verification and content gates

| Gate | Required proof | Status |
|---|---|---|
| G1 Scope | Owner-approved Phase B scope | DONE |
| G2 Phase C design | Owner accepts revised SRS, flow, architecture, test strategy and backlog | **OWNER APPROVED — technical planning only** |
| G3 Historical scripts | Reviewed scripts, claims, plausible choices/outcomes, sources | **PENDING** |
| G4 Curriculum | Qualified educator maps scenario objectives to applicable Grade 7 competencies, or explicitly documents supplementary focus/limitations | **PENDING** |
| G5 Assets | Original/public-domain/licensed sources, attribution | **PENDING** |
| G6 Offline verification | Extract ZIP and complete all paths disconnected from network in Windows Chrome and Edge | **PENDING** (Phase D QA) |
| G7 Implementation | Owner expressly authorizes named `TASK-*` after reviewing Phase C | **NOT AUTHORIZED** |
| G8 Release | All critical checks passed; reviewed contents; remaining limitations documented | **PENDING** |

Unknowns remain: team hours/skills, target Windows hardware/browser versions, reviewer identities/availability, script/asset approvals, reading time, and final acceptance authority. See `PHASE_C_REVIEW.md`. G3–G5 need not block a narrowly authorized shell task; they do block final historical integration/release. G6 is future verification, not a Phase C test result. G7 remains NOT AUTHORIZED, including TASK-001.

## Change control

Record each proposed modification as `CR-[number]` with requested change, reason, impacts on scope/story/stack/timing/research, owner approval status, and timestamp. Never silently accept a change based only on an AI suggestion. This is a planning rule; no application or manuscript modifications are authorized by this register.

---

</details>

## Active CR-001 decision register — approved 2026-10-30

**OWNER APPROVED — ACTIVE TECHNICAL BASELINE.** Authority: owner's “CR-001 Final Scope Promotion and Documentation Closeout” instruction, followed by “apply the authorized edits”. Authorization covers only the thirteen existing Markdown files named there; no code, assets, executable tests, historical evidence, reference materials or manuscript edits.

### Authority and current status

| Item | Current status / basis |
|---|---|
| Documentation promotion | OWNER AUTHORIZED 2026-10-30; thirteen named Markdown files only; no application or test execution |
| Yugto 4 narrative basis | OWNER APPROVED: Version A — Broad Forms of Resistance; armed struggle, writing/education, petitions; exclude Versions B/C |
| Six-Yugto structure | OWNER APPROVED: all unlocked, narration/dialogue, 1 decision/3 choices/3 outcomes each, fixed history, prompt-only reflection; totals 6 decisions/18 mappings/6 explanations/6 prompts |
| CR-001 scope and technical design | OWNER APPROVED — ACTIVE 2026-10-30; nine prior CR-001 amendments accepted; original baseline superseded historically |
| Historical/curricular approval | PENDING for each exact script; Version A selection and client reference authority do not establish approval |
| TASK-001 | Completed read-only readiness audit, as previously reported and confirmed by owner; no invented completion date/test evidence |
| TASK-002–005 | Completed/reported complete against original three-scenario baseline per owner; preserve artifacts and prior evidence |
| All unexecuted work | NOT AUTHORIZED, including CR-001-C1/C2/V1 and TASK-006–022; task definitions/dependencies are not permission |

Do not infer historical permission dates from this register. Existing TASK-004/005 evidence reports authorization dates 2026-10-28/29 respectively; these are artifact-reported metadata, not newly issued or reconstructed permission. Existing passes apply to their prior build/baseline only and do not verify the six-Yugto release.

### Approved replacements and retained decisions

| Decision ID | Active CR-001 interpretation | Status / history |
|---|---|---|
| D-004 | Exactly six independently accessible unlocked Philippine Yugto | OWNER APPROVED 2026-10-30; former three-chapter scope superseded |
| D-005 | Six exact IDs/titles below; Yugto 4 Version A only; American education removed, not a seventh | OWNER APPROVED 2026-10-30; former themes retained as history |
| D-006 | Retain 1/3/3 per Yugto; six decisions/eighteen mappings overall | OWNER APPROVED 2026-10-30; count updated |
| D-008 / D-010 | Unlocked/session-only Filipino-first narrative; narration-only and character dialogue permitted | OWNER APPROVED; retained/refined under CR-001 |
| P-006 | Development notices allowed; final six reviewed scenarios must be playable | OWNER APPROVED 2026-10-30; old count superseded |
| D-020 | TASK-009 integrates reviewed Yugto 1 after corrective foundation/mechanics; first vertical slice | OWNER APPROVED technical plan; execution locked |
| D-016 / D-021 | Old 6–8-week checkpoints superseded; provisional 172–332 remaining combined person-hours; capacity/review-based forecast and protected stabilization | OWNER ACCEPTED as provisional estimate, not date commitment |
| D-022 | Nine revised CR-001 specifications accepted as active G2 technical baseline | OWNER APPROVED 2026-10-30; former approval preserved historically |

D-001–003, D-007, D-009, D-011–015, D-017–019, D-023/024, P-001–005/P-007 and MD-001–003 retain their relevant boundaries. P-002 confirmation and P-004 reflection are not waived by missing confirmation or visible text fields in the reference.

### Approved scenario identity contract

| Yugto | Scenario ID | Title |
|---|---|---|
| 1 | `ph-yugto-01-arrival` | Pagdating ng mga Espanyol (1521) |
| 2 | `ph-yugto-02-policies` | Patakarang Kolonyal |
| 3 | `ph-yugto-03-economy-society` | Epekto sa Ekonomiya at Lipunan |
| 4 | `ph-yugto-04-responses` | Pagtugon ng mga Mamamayan |
| 5 | `ph-yugto-05-nationalism` | Pag-usbong ng Nasyonalismong Pilipino |
| 6 | `ph-yugto-06-japanese-imperialism` | Imperyalismong Hapones (1941–1945) |

Chronological numbering does not lock progression or create permanent cross-Yugto branching. Exactly one common “Ano ang Totoong Nangyari?” and one prompt-only non-graded reflection per Yugto; Finish alone awards completion. Final client `Reference Materials.docx` is the narrative/format reference subject to retained scope/privacy constraints and independent human validation.

### Disposition of historical impact-assessment decisions

The earlier impact assessment remains an unchanged historical report. Current owner directions update its decision status as follows:

- CR-001-D1/D2: OWNER APPROVED 2026-10-30; six-Yugto scope promoted, American education removed from active release.
- CR-001-D3: Version A approved narrative basis; exact transcription/validation still pending.
- CR-001-D4–D9: OWNER APPROVED: unlocked, 1/3/3, narration permitted, prompt-only reflection, no additional countries/menu features, retained interactions/privacy.
- CR-001-D13: thirteen-file Markdown promotion authorized; corrective implementation/testing is not.
- CR-001-D10/D11/D12: correction/transcription approval process, accountable reviewers/acceptance authority and capacity-based schedule remain pending.
- CR-001-D14: TASK-006 remains NOT AUTHORIZED.

### Current verification and permission gates

| Gate | Current requirement | Status |
|---|---|---|
| G1 Scope | CR-001 replaces original release scope | OWNER APPROVED 2026-10-30 |
| G2 Technical planning | Nine CR-001 specifications and reconciled instruction baseline | ACCEPTED AS NEW ACTIVE BASELINE 2026-10-30 |
| G3 Historical scripts | Six exact versions, claims/sources, plausible age-appropriate outcomes and human approvals | PENDING |
| G4 Curriculum | Qualified educator confirms mapping or explicit supplementary justification for each Yugto | PENDING |
| G5 Assets | Actual bundled sources/licenses/attribution/appropriateness | PENDING |
| G6 Offline verification | Clean ZIP, physical network off before first `file://` open; all paths on actual Windows Chrome and Edge | PENDING; prior evidence does not close it |
| G7 Future implementation | Separate explicit owner instruction for each named unexecuted task; blockers resolved/acknowledged | NOT AUTHORIZED for all future work |
| G8 Release | Six reviewed playable Yugto, mandatory acceptance/evidence, final asset/version reconciliation, no blockers, owner release approval | PENDING |

G1/G2 acceptance records explicit owner decisions, not application QA or historical approval. G3–G6/G8 remain open. CR-001-C1/C2/V1, TASK-006–008, all six integrations, final UI/art and quality/packaging tasks remain locked. No current instruction authorizes coding, test execution, publication, commit or deployment. Future changes require a new recorded scope decision where applicable and separate named task permission.
