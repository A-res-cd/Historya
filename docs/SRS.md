# HISTORYA — Software Requirements Specification (SRS)

**Version: CR-001 active technical baseline, OWNER APPROVED 2026-10-30.** Active requirements follow the collapsed v1.1 historical record. TASK-001 audit is completed as reported; TASK-002–005 are preserved against the former baseline. All CR-001 acceptance results are NOT RUN and all future implementation/testing remains NOT AUTHORIZED.

<details>
<summary>SUPERSEDED HISTORICAL BASELINE — v1.1 approved 2026-10-27, superseded 2026-10-30</summary>

The following original requirements, totals and status assertions are historical; current requirements are in section 9 below.

**Version:** Phase C revision v1.1 — owner-accepted technical planning baseline; documentation closeout  
**Source:** Phase B owner-approved product scope; `Historyav9-2.docx` research/learning-cycle intent; Phase A assessment for risks  
**Approval:** G2 OWNER APPROVED for technical planning, including P-001–P-007, additional refinements and MD-001–MD-003. Accessibility baseline accepted; performance targets provisionally accepted pending actual target-hardware verification. No implementation authorized.

## 1. Scope and intended use

HISTORYA is a static, offline-first, single-player Filipino-first narrative-choice historical game for Grade 7 Araling Panlipunan. It covers exactly one story each on Polo y Servicios, Education Under American Rule, and Daily Life During the Japanese Occupation. It is a **supplementary resource**, not a test of proven learning effectiveness.

### Actors

- **Student player:** reads short narrative and dialogue, chooses a response, reviews simulated outcome and historical record, reflects and replays.
- **Teacher/facilitator:** selects a chapter appropriate for the lesson, leads optional reflection separately; no teacher account or admin panel.
- **Content reviewer:** verifies script's historical claims, curricular relevance, consequence plausibility and appropriateness outside the application.
- **Developer/tester:** packages and manually verifies offline game; documents bugs and fixes. No live back-office service.

### User journeys

- **UJ-01 First launch:** Extract ZIP → open `index.html` while offline → instructions or chapter selection → play one complete chapter without network.
- **UJ-02 Replay:** Open any chapter, try another choice, observe different *hypothetical* consequence but same historical explanation.
- **UJ-03 Teacher-directed chapter:** From main menu, go straight to any of three unlocked chapters.
- **UJ-04 Accessibility:** Navigate menu and choices by keyboard only; understand context without relying on audio or illustrations.

## 2. Functional requirements

Statuses below: **B = behavior approved in Phase B**; **C = refinement approved in the Phase C Documentation Revision Authorization**. Acceptance-test IDs refer to `TEST_PLAN.md`; no evidence has been executed.

| ID | Status | Requirement | Acceptance evidence |
|---|---|---|---|
| FR-01 | B | Show Main Menu with Start Game, Chapters, Instructions, Credits | AT-01 |
| FR-02 | B/C | Start Game routes to Chapter Selection (P-001) | AT-01, AT-02 |
| FR-03 | B | Display exactly three independently playable, unlocked chapters with approved themes | AT-02 |
| FR-04 | B | Show local historical introduction, character/speaker dialogue and situation/problem | AT-03 |
| FR-05 | B/C | Bounded pre-decision Next/Back; first dialogue Back → Introduction; Introduction Back → Chapters; no browser-history promise | AT-04 |
| FR-06 | B | Provide one major decision per chapter with exactly three visible response options | AT-05 |
| FR-07 | B/C | Explicit confirmation; cancel preserves highlight; repeated Confirm commits once; confirmed response fixed until replay/restart | AT-05, AT-06 |
| FR-08 | B | Map each choice to one **distinct, correctly matched, visibly labeled hypothetical consequence** | AT-07 |
| FR-09 | B | Reconverge all choices to the same source-grounded "Ano ang Totoong Nangyari?" explanation for that chapter | AT-08 |
| FR-10 | B | Present readable historical sources or citations within locally bundled content | AT-08, AT-09 |
| FR-11 | B/C | Show one prompt-only, non-graded reflection with Finish Chapter; no text field or response state | AT-10 |
| FR-12 | B/C | Only Finish Chapter after displaying reflection marks completion; not entering the prompt or earlier screens | AT-10, AT-11 |
| FR-13 | B/C | Replay/restart begins at Introduction; confirm restart if discarding active run; exit clears run and re-entry starts fresh | AT-12 |
| FR-14 | B/C | All chapters unlocked; badges survive menus, switches, replay/abandonment and errors until page reload/reopen | AT-11, AT-12, AT-17 |
| FR-15 | B | Clear progress on reload/close; do not persist player identity, choices, or written reflections | AT-13, AT-20 |
| FR-16 | B | Instructions explain controls, simulation-vs-history difference, replay, and session-only progress | AT-01, AT-14 |
| FR-17 | B | Credits identify reused images/audio sources and historical references as applicable | AT-14, AT-19 |
| FR-18 | B | Keyboard and pointer/touch operation for primary interactive elements | AT-15, AT-16 |
| FR-19 | B/C | Visible static startup fallback and chapter error recovery; clear unsafe active state but preserve valid badges; optional-media failure cannot block text | AT-17, AT-22 |
| FR-20 | B | All three chapters and required assets playable from extracted local files with zero network | AT-18 |
| FR-21 | B | Filipino-first instructions, choices, narrative, and reflection; English historical terms contextualized | AT-19 |
| FR-22 | B | Formal questionnaires and collected survey data are NOT part of gameplay | AT-20 |

### Story-specific cardinality invariant

For scenario IDs `spanish-polo`, `american-education`, and `japanese-daily-life`: exactly **1 decision**, **3 choices**, **3 corresponding hypothetical outcomes**, **1 fixed factual explanation**, and **1 reflection prompt**. Across game: 3 decisions and 9 distinct consequence mappings. Do not treat total consequences as nine simultaneously visible scenes; each playthrough follows one path.

### Content status invariant

Do not ship unreviewed historical text as verified. Exact scripts/citations and relevant curriculum objectives are **not yet provided**. The three themes being approved does not validate particular historical facts or learning outcomes. Chapter availability for release is gated by a human reviewer (see `SCENARIO_CONTENT_SPEC.md`).

## 3. Non-functional requirements

| ID | Requirement | Proposed acceptance threshold/strategy | Evidence |
|---|---|---|---|
| NFR-01 | **Offline first-launch** | Windows ZIP extract, Chrome and Edge, network disconnected before first open; no setup/server/remote fetch; complete all scenarios | AT-18 |
| NFR-02 | Portability | Use relative local paths; folder may be moved and renamed before launch | AT-18 |
| NFR-03 | Supported browsers | Latest available installed Chrome and Edge on target Windows machines, actual version recorded | AT-18 |
| NFR-04 | Responsive | Desktop viewport primary; readable/control-usable mobile widths such as ~360 CSS px, without forced horizontal scrolling of essential content | AT-16, AT-23 |
| NFR-05 | Accessibility | Semantic controls, visible focus transfer, hidden-screen focus prevention, keyboard/zoom/reduced-motion/text-only completion | AT-15, AT-16, AT-23 |
| NFR-06 | Performance | Provisional owner-accepted targets: each of 10 normal transitions responds within 500 ms; menu usable within 3 seconds of local first load; actual target-hardware verification pending | AT-21 |
| NFR-07 | Reliability | Back/restart/replay can be repeated; invalid choice, missing asset and failed startup handled without blank terminal failure | AT-12, AT-17, AT-22 |
| NFR-08 | Privacy | No identifying data, analytics, automatic network requests or browser persistence; no reflection input or response state | AT-20 |
| NFR-09 | Maintainability | Concise readable JS; simple versioned schema; reusable renderer; documented local paths and deterministic initialization | AT-24 design/code review when authorized |
| NFR-10 | Content integrity | Factual explanation independent of selected branch; exact bundled version matches approved script/source ledger | AT-08, AT-19, AT-24 + educator sign-off |
| NFR-11 | License/safety | Bundled assets have legal reuse basis and suitable credits; age-appropriate depictions, no unexpected harmful or exploitative rewards | AT-19 + human review |
| NFR-12 | No external runtime dependencies | All fonts/assets/code bundled or system-provided; zero API/CDN/network requirements | AT-18, AT-24 |

**Notes on thresholds:** The accessibility baseline is owner-accepted: 360 CSS px reflow, 200% desktop zoom, ordinary-text contrast 4.5:1 and large-text contrast 3:1, plus keyboard/focus/reduced-motion requirements. Performance targets (500 ms across 10 normal transitions; menu usable within 3 seconds) are provisionally accepted pending actual target-hardware verification. Actual Windows hardware, installed browser versions and desktop viewport remain to be recorded. See TEST_PLAN section 6; no timings or compatibility results are claimed.

## 4. Business rules and edge cases

- No chapter locks; completing any one has no effect on access to others.
- A decision cannot be committed without a selected choice. Cancellation preserves the highlighted option; repeated confirmation causes one transition only.
- The outcome label must say it is **simulated/hypothetical**, while the history panel must unambiguously identify documented events.
- The same historical explanation must display regardless of the 3 options, with readable citation text available offline.
- Back-navigation through *pre-decision narrative* is allowed; once a choice is confirmed, do not allow silently changing history by going Back. Replay resets only the selected chapter's in-progress state.
- Reflection is prompt-only; no text field, answer state, submission, grading or automatic assessment.
- Completion badges persist for the page lifetime through exit, switching, replay and error. Exit/error clears active chapter/dialogue/choice state; re-entry starts at Introduction. Restart clears active state after confirmation when discarding progress; badge remains.
- Development may show unavailable notices, but final acceptance requires all three approved chapters playable. Review flags must match the exact human-approved content version.
- External links, if shown in Sources/Credits, are strictly optional and may be unreachable offline; printed source metadata remains visible.
- Missing original illustration should not hide critical text; missing approved historical explanation is a **blocking error** and may not fall back to invented text.
- Error states use understandable Filipino-first messaging and a safe Back to Chapters option.

## 5. Interfaces and deployment

- **Inputs:** on-screen buttons/touch/keyboard only; no reflection response input.
- **Outputs:** chapter screens, choice consequences, fixed explanations, completion indicator, credits.
- **Data:** packaged static chapter content/metadata loaded without network; no save files, backend API or database.
- **Files:** final delivery ZIP containing `index.html`, local stylesheet(s), classic JS scripts, locally bundled chapter data (in JavaScript form), licensed assets, simple user instructions and attribution. Exact names/folder layout are design recommendations, not existing code.
- **Delivery method:** direct local `file://` launch as an explicit release acceptance gate, never silently substituted with localhost/PWA/online hosting.

## 6. Out-of-scope

No quiz grading, test scores, achievements, persistent branch tree, combat, character movement, multiplayer, profile, analytics, AI content generation at runtime, study questionnaires, API calls, database, additional scenarios or countries, full dual-language toggle, cloud save, deployment requiring internet, or mandatory audio.

## 7. Traceability and acceptance

`TEST_PLAN.md` defines planned tests `AT-01..AT-24` and the bidirectional FR/NFR → TASK → AT → evidence → result register. The final implementation shall not be marked accepted unless all critical tests, offline checks and human content approvals pass. The owner has accepted the revised technical planning baseline (G2), approved MD-001–MD-003, accepted accessibility criteria and provisionally accepted performance targets subject to hardware verification; **passing Phase C is not permission to implement**. All test results remain NOT RUN.

## 8. Research framing and references

Manuscript `Historyav9-2.docx`: Chapters I–III, Agile SDLC, learning cycle and three evaluations. Phase A review `phase-a-requirements-and-mvp-assessment.md`: scope contradictions, content-validation risk, offline/browser risk. Owner's sequential Phase B decisions dated 2026-10-27 supersede speculative feature counts and older technology proposals.

---

</details>

## 9. Active CR-001 SRS — approved 2026-10-30

**OWNER APPROVED — ACTIVE TECHNICAL BASELINE. CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION.**

HISTORYA is a Filipino-first, single-player, offline-first Grade 7 Araling Panlipunan supplementary narrative-choice game. Exactly six approved IDs/titles are defined in `APPROVED_SCOPE.md` and `SCENARIO_CONTENT_SPEC.md`; Yugto 4 uses Version A only. American education is excluded from active release, not a seventh story. `Reference Materials.docx` supplies narrative/format intent, not verified facts or curriculum matching. Existing FR/NFR IDs are retained with active meanings below; historical variants are superseded, not additional requirements.

### Active user journeys and actors

Student reads context/narration/dialogue, chooses, confirms, compares hypothetical consequence with documented history, reflects and replays. Teacher selects material without an account/admin panel; content reviewer validates outside the app; developer/tester packages and verifies only under separate authorization.

- UJ-01: extract ZIP → open `index.html` offline → menu/instructions/selection → complete a Yugto with no network.
- UJ-02: replay with a different response, distinct hypothetical consequence and same fixed history.
- UJ-03: directly select any of six unlocked Yugto; chronological numbering is not mandatory progression.
- UJ-04: keyboard/text-only completion without essential image/audio dependency.

### Active functional requirements

All rows are OWNER APPROVED technical requirements. Test IDs below mean the active `AT-nn/CR-001` definitions, all NOT RUN.

| ID | Active requirement | Acceptance tests |
|---|---|---|
| FR-01 | Main Menu contains Start Game, Chapters, Instructions, Credits only | AT-01 |
| FR-02 | Start Game opens Chapter Selection | AT-01/02 |
| FR-03 | Exactly six visible accessible selection entries match approved IDs/titles; all independently unlocked | AT-02 |
| FR-04 | Local historical introduction/context and situation with narration and/or character dialogue; narration-only scenes require no invented speech | AT-03 |
| FR-05 | Bounded pre-decision Next/Back; first slide Back → Introduction → selection; Decision Back → final slide retaining pending highlight; no browser-history promise | AT-04 |
| FR-06 | One major decision and exactly three response choices per Yugto | AT-05 |
| FR-07 | Explicit confirmation; no commit without selection; cancel preserves highlight/focus; repeated Confirm commits once; committed choice changes only through replay/restart | AT-05/06 |
| FR-08 | Each response maps to one correctly matched distinct visibly hypothetical consequence; three per Yugto/eighteen overall | AT-07 |
| FR-09 | All three paths reconverge to one fixed sourced “Ano ang Totoong Nangyari?” per Yugto; six overall | AT-08 |
| FR-10 | Historical source metadata/citations remain readable offline | AT-08/09 |
| FR-11 | One prompt-only non-graded reflection per Yugto; six total; no entry/answer state, submission or assessment | AT-10 |
| FR-12 | Only Finish after reflection display and required prior stages awards completion; repeated Finish awards once | AT-10/11 |
| FR-13 | Replay/restart begins Introduction; in-page restart confirmation preserves run until Confirm, cancel restores it; exit clears active run and re-entry starts fresh | AT-12 |
| FR-14 | All six unlocked; valid badges survive menus, chapter switches, exits, replay/abandonment and error recovery | AT-11/12/17 |
| FR-15 | Reload/reopen resets session progress; no persistent identity, choices or reflection responses | AT-13/20 |
| FR-16 | Offline instructions explain controls, confirmation, simulation/history, reflection/Finish, replay and session-only progress | AT-01/14 |
| FR-17 | Credits identify actual bundled assets and historical references with legal reuse/attribution | AT-14/19 |
| FR-18 | Keyboard and pointer/touch primary controls, semantic labels, visible focus and hidden-control exclusion | AT-15/16 |
| FR-19 | Static startup fallback and chapter recovery; clear unsafe active state, preserve valid badges; optional-media failure leaves essential text readable | AT-17/22 |
| FR-20 | All six reviewed scenarios and required bundled resources work from extracted local files without network from first launch | AT-18 |
| FR-21 | Filipino-first UI/narrative/reflection; suitable English historical terminology explained | AT-19 |
| FR-22 | Formal research questionnaires/data collection remain outside gameplay | AT-20 |

“Six integrations” means TASK-009/010/011/019/020/021 in the active backlog, not authorization to execute them. `TEST_PLAN.md` contains the active 34-row requirement → task → test → evidence/result register. Prior evidence is not renamed or carried forward as a CR-001 pass.

### Retained interaction and quality rules

P-001–P-007 and MD-001–MD-003 remain applicable, with P-006 now requiring six reviewed playable Yugto. No persistent progression, response state or browser-history promise is introduced.

Cancel preserves pending highlight; Decision Back returns to final narrative slide before commitment; Confirm commits once; confirmed choices change only on replay/restart. Restart cancellation preserves the run. Exit/error clears unsafe active state, not valid badges. Reload/reopen clears all progress. Completion cannot bypass fixed history/reflection. Narration and character dialogue share the bounded pre-decision navigation model.

### Active non-functional requirements

| ID | Requirement and acceptance basis | Tests / review |
|---|---|---|
| NFR-01 | First-launch offline ZIP extraction, no setup/server/network, all six scenarios | AT-18 |
| NFR-02 | Relative local paths; move/rename including spaces/non-ASCII characters | AT-18 |
| NFR-03 | Actual Windows Chrome and Edge versions recorded on target machines | AT-18 |
| NFR-04 | Desktop-first responsive layout; 360 CSS px reflow, 200% zoom, no clipped essential text/forced horizontal content scroll | AT-16/23 |
| NFR-05 | Semantic keyboard controls, visible focus/selection beyond color, hidden-screen exclusion, focus restoration, reduced motion, text-only completion; contrast 4.5:1 normal/3:1 large text | AT-15/16/23 |
| NFR-06 | Provisional target: each of ten normal transitions within 500 ms; menu usable within three seconds of local first load; actual hardware validation pending | AT-21 |
| NFR-07 | Reliable bounded navigation/replay/restart, invalid-data/media/startup recovery, no blank terminal failures | AT-12/17/22 |
| NFR-08 | No student identity, analytics, automatic network requests, browser persistence or reflection input/state | AT-20 |
| NFR-09 | Simple readable reusable renderer/controller and versioned data contract; deterministic local initialization | AT-24 |
| NFR-10 | Branch-invariant facts; exact bundled content versions match genuine human approvals/source ledgers | AT-08/19/24 + human review |
| NFR-11 | Age-appropriate content and legally reusable assets with attribution; no harmful/exploitative reward framing | AT-19 + human review |
| NFR-12 | All runtime data/fonts/assets/scripts bundled or system-provided; no API/CDN/build requirement | AT-18/24 |

### Cardinality, deployment and content invariants

For each of the six IDs: 1 decision, 3 choices, 3 corresponding distinct hypothetical consequences, 1 fixed explanation and 1 reflection. Overall: **6 / 18 / 6 / 6**. Outcomes need only be distinct within their Yugto; no simultaneous display of all outcomes or combinatorial campaign branching is required.

Retain vanilla HTML5/CSS3/JavaScript, ordered classic scripts, bundled local JavaScript data, first-use `file://`, no backend/database/network/storage dependency, Windows Chrome/Edge primary and mobile layout secondary. Final artwork remains deferred; readable fallback cannot substitute for missing factual text. Final asset integration requires licensing, version reconciliation and affected regression before acceptance. Performance targets remain provisional against actual target hardware; original accessibility criteria remain accepted.

No six-Yugto software acceptance or historical approval is established here. All CR-001 execution evidence remains NOT RUN/PENDING.

Missing/unreviewed required content may show notices only during development; release requires all six exact reviewed versions playable. Offline source metadata is mandatory; optional source links may require deliberate navigation but never gate completion. Missing optional illustration may fall back to text; missing fixed history is blocking, never fabricated. Fictional dialogue and consequences must be labeled appropriately and human-reviewed.

Delivery: ZIP containing `index.html`, local styles, ordered classic scripts, bundled JavaScript scenario data, licensed local assets, instructions and credits. No backend, database, required framework/build, local JSON fetch or ES-module requirement; mobile layout secondary without equivalent local-file launch guarantee.

Out of scope: seventh/additional scenarios or countries, expanded reference menus, scoring/assessments, reflection response fields/state, achievements, inventory/combat/movement, multiplayer, profiles, analytics, persistent saves, runtime AI generation, embedded research surveys, APIs/cloud/CDNs, mandatory audio or internet-based delivery. No claim of improved learning outcomes follows from technical QA or favorable ratings.
