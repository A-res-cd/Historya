# HISTORYA — Planned Test and Evidence Strategy

**CR-001: OWNER APPROVED — ACTIVE ACCEPTANCE SPECIFICATION (2026-10-30).** Active tests/traceability follow the historical record. All CR-001 results remain NOT RUN; test execution is NOT AUTHORIZED. Prior TASK-004/005 evidence is preserved for its original build/baseline only.

<details>
<summary>SUPERSEDED HISTORICAL BASELINE — approved 2026-10-27, superseded 2026-10-30</summary>

The former tests, totals, traceability rows and original no-tests-executed assertions below are historical, not active release acceptance.

**Status:** Owner-accepted test strategy under G2; TEST DESIGN ONLY, zero tests executed. Accessibility baseline accepted; performance targets provisionally accepted pending actual target-hardware verification. Runtime acceptance requires a later, separately authorized implementation/testing phase. Tester must record actual machine, browser/version, test date, build/hash and result.

## 1. Acceptance test matrix

| Test ID | Test action / precondition | Expected result | Requirements |
|---|---|---|---|
| AT-01 | Open menu; separately activate Start and Chapters; open/return from Instructions and Credits | Four correct entries; both Start and Chapters reach selection; readable Filipino-first instructions and return | FR-01, FR-02, FR-16 |
| AT-02 | Open chapter selection on fresh page | Exactly three accessible chapters, no locks | FR-03 |
| AT-03 | Start each chapter | Correct period/theme, context, situation and dialogue appear | FR-04 |
| AT-04 | Next/Back through each pre-decision boundary; first dialogue Back and Introduction Back; inspect post-confirm controls | First dialogue → Introduction → Chapters; Decision Back → final dialogue retains pending highlight (approved MD-001); no skipped learning stage or post-confirm choice editing | FR-05 |
| AT-05 | Open decision without selecting, then choose one option | Exactly three choices; cannot proceed with none; selected option clearly indicated | FR-06, FR-07 |
| AT-06 | Cancel confirmation; inspect preserved highlight; change option; confirm; rapidly repeat Confirm/Enter | Cancel retains highlight; selected response commits once, one transition, immutable until new run | FR-07 |
| AT-07 | Replay all three chapters for choices A, B, C | Nine correct mappings; three distinct consequences within each chapter, all labeled hypothetical | FR-08 |
| AT-08 | Compare historical explanation after A/B/C for each chapter | Same factual segment for all three branches; 3 chapters have approved sources | FR-09, FR-10 |
| AT-09 | Disconnect network and inspect local source text | Source title/author/reference metadata readable offline | FR-10 |
| AT-10 | Reach Reflection; inspect UI/state; attempt completion from earlier phases, then select Finish | Prompt displayed before award; no text field/answer state/scoring; entering prompt alone does not complete; Finish awards once | FR-11, FR-12 |
| AT-11 | Finish Chapter 2 first, then navigate Menu/Chapters, switch, replay, abandon replay and recover from error | Badge retained across every action, other chapters unlocked; no early badge for unfinished run | FR-12, FR-14 |
| AT-12 | Restart before/after confirmation; cancel and confirm restart; exit at dialogue/consequence/reflection; re-enter; replay completed chapter | Cancel restores unchanged run; restart/re-entry begins Introduction; old choice cleared; valid badges retained; no implicit resume | FR-13, FR-14 |
| AT-13 | Complete chapter then refresh/reopen file | In-memory completion resets; no persistent save | FR-15 |
| AT-14 | View instructions and credits entirely offline | Clear how-to-play, simulation caveat, source/asset attribution | FR-16, FR-17 |
| AT-15 | Keyboard-only all screens; inspect transitions, confirmation cancellation, restart and errors; try tabbing hidden controls | Essential actions operable, visible transferred focus, no hidden-screen focus/reading exposure, no trap; selection conveyed beyond color | FR-18, NFR-05 |
| AT-16 | Resize to representative small viewport; test touch where available | Text/buttons reflow, no clipped essential text or forced horizontal content scroll | FR-18, NFR-04–05 |
| AT-17 | Controlled developer-only cases: invalid ID/period, missing/duplicate choice, orphan/missing outcome, empty dialogue/history/source/reflection, missing or unapproved/version-mismatched required content; separately remove optional media | Clear recoverable chapter error; unsafe run cleared, valid badges retained; unaffected chapters usable; media failure preserves text; never fabricate facts. Final release has three approved playable chapters | FR-19, FR-14, NFR-07, NFR-10 |
| AT-18 | Clean ZIP extraction, rename folder, disable network **before first launch**, open `index.html` in Win Chrome and Edge, traverse all chapters | No installation/server; no missing files/network dependency; all outcomes and assets render | FR-20, NFR-01–03, NFR-12 |
| AT-19 | Check UI text, approved scripts, offline asset credits and source licensing | Filipino-first; English terms explained; appropriate validated content and attribution | FR-17, FR-21, NFR-10–11 |
| AT-20 | Inspect controls/state/source for absence of reflection entry and storage/network APIs; navigate/reload while inspecting storage and attempted network activity | No reflection input/state, identities, surveys, analytics or persistent student data; no automatic network attempts. Optional online links only on deliberate user action, never required | FR-15, FR-22, NFR-08 |
| AT-21 | Record actual school PC/browser baseline; measure repeated scene/choice/restart transitions against owner-accepted threshold | Record timings, method and pass/fail against accepted criterion; no benchmark result assumed | NFR-06 |
| AT-22 | Developer-only failure: disable JS, remove entry/dependency script or force failed initialization; then restore and test success | Static readable startup fallback remains without relying on JS; success initializes once and replaces fallback; chapter failure instead uses in-app Error | FR-19, NFR-07 |
| AT-23 | Enable reduced motion; zoom text; complete each chapter without optional images/audio | No essential animation/audio dependency; motion reduced, meaningful text sufficient; no clipped essential content | NFR-04, NFR-05 |
| AT-24 | Manual architecture/content-version/packaging review under future authorization | Ordered classic scripts, initialization after elements/data, no imports/fetch/storage/build requirement, reusable renderer, readable functions/paths; bundled content versions match human records; final artifact identified | NFR-09, NFR-10, NFR-12 |

### Test count planning

Nine branch walkthroughs are the **minimum distinct choice paths** to verify: 3 chapters × 3 responses each. Regression should repeat changed paths after bug fixes. There may be more checks if scenarios include more narrative slides, accessibility states, or device combinations.

## 2. Offline acceptance protocol (critical release gate)

1. Use a **new, clean extracted ZIP before any online visit**, in a fully available local folder (not cloud-only placeholder storage). Include spaces and Filipino/other non-ASCII characters in the path. Do not use a server, prior hosted visit or cached resources to satisfy startup.
2. Disconnect all network interfaces before opening the game. Record actual state (e.g., Wi-Fi disconnected).
3. Double-click `index.html` so address begins with `file://`.
4. Explicitly open the extracted file using **Google Chrome** and separately **Microsoft Edge** on actual Windows machines (do not rely only on the OS default browser). Record Windows/hardware, installed browser version, date, ZIP identity and location. Open Instructions, Credits, all three chapters, all nine mappings, history/reflection/completion and replay.
5. Check broken links, images, stylesheets and local script restrictions; record console errors and attempted network requests, including failed requests while offline. No automatic external request is acceptable. Optional source links are not activated during offline completion.
6. Move/rename extracted folder and repeat smoke checks to catch absolute/developer-path errors.
7. Treat any failure as **BLOCKER** for this selected delivery contract. Do not replace double-click operation with `localhost`, PWA installation, or online hosting unless the owner approves a formal change request.

## 3. Accessibility and student usability

- Keyboard-only walkthrough: accessible menus, discernible three-option choice, focus visible, confirmation and replay.
- Zoom/text-scale tests: readable long Filipino labels and dialogue without clipping.
- Reduced motion: animations unnecessary for understanding/advancing.
- Secondary mobile UI check: narrow width with finger-friendly controls; **equivalent first-launch offline opening on mobile is outside the approved primary acceptance contract**.
- Ask reviewers to assess whether scenarios are comprehensible for Grade 7, but distinguish informal usability feedback from formal research participant data.

## 4. Defects and retest record template

| Bug ID | Build | Requirement/test | Steps to reproduce | Expected vs actual | Severity | Owner | Fix reference | Retest result |
|---|---|---|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | TBD | TBD | TBD | NOT RUN |

Use severity **BLOCKER** for broken offline startup, incorrect factual/hypothetical labeling, missing reviewed history or unapproved content, choice/outcome mix-ups, inaccessible basic navigation, or student-data persistence/transmission. Other defects prioritized after impact and evidence are assessed.

## 5. Research quality evaluation: not the same as QA

The manuscript uses the **nine ISO/IEC 25010:2023 product quality characteristics**; five educational-game experience dimensions; and four educational-acceptability criteria. This test plan provides functional and technical QA evidence that *may support* evaluator decisions. It does **not** generate survey ratings, participant counts, content validity, educational acceptance scores, improved grades, or learning-effectiveness data.

- **IT experts:** conduct designated quality evaluation according to institution-approved instruments.
- **Grade 7 users:** complete game-experience instrument only after required school approvals, guardian consent and age-appropriate assent.
- **AP/history educators:** independently review curricular/historical content and acceptability.

All test evidence is future work; nothing here asserts tests have been run.

## 6. Owner-accepted accessibility baseline and provisional performance targets

Owner closeout accepts the accessibility baseline below and provisionally accepts the performance targets pending actual target-hardware verification. Still identify lowest target Windows hardware (CPU/RAM/display), OS, installed Chrome/Edge versions, browser restrictions, test availability, longest approved Filipino text and actual desktop viewport. Acceptance of criteria is not a compatibility guarantee or observed result:

- Accessibility/layout — OWNER ACCEPTED: essential controls/text usable at 360 CSS px and at the agreed desktop viewport; no required horizontal scrolling. Check 200% desktop zoom with the browser window size recorded. Keyboard/focus, hidden-screen control prevention, reduced-motion and text-only completion checks remain mandatory.
- Readability — OWNER ACCEPTED: contrast of at least 4.5:1 for ordinary text and 3:1 for large text; visible keyboard focus and no color-only selection indication.
- Performance — PROVISIONALLY ACCEPTED: visible response within 500 ms for each of 10 consecutive normal chapter transitions on the target baseline PC, and usable menu within 3 seconds of local first load. Future authorized verification must record hardware, measurement method and observations; any target adjustment requires an explicit owner decision, not an assumed waiver.
- All mandatory branch/navigation checks must pass; zero unresolved blocking defects; both primary browsers required. Mobile checks cover responsive layout only, not equivalent local-file launch.

Accessibility criteria are settled, but verification is NOT RUN. Performance targets remain provisional until actual target-hardware verification and owner resolution of any necessary adjustment. G6 remains PENDING and G7 NOT AUTHORIZED; this closeout does not authorize measurement or browser testing now. Failed mandatory offline behavior requires a change request, not a silent deployment substitution.

## 7. Bidirectional requirement/task/test/evidence register

Use this register in both directions: each FR/NFR has an implementation task and acceptance method; each AT in section 1 links back through the rows below. Task acceptance details are in `ROADMAP_AND_BACKLOG.md`. Record actual result/evidence by build only after authorized execution. All entries currently **NOT RUN**; review documents are not software test results.

| Requirement | Development tasks | Acceptance tests/review | Expected evidence | Result |
|---|---|---|---|---|
| FR-01 | TASK-003 | AT-01 | Menu/routing walkthrough | NOT RUN |
| FR-02 | TASK-003 | AT-01, AT-02 | Separate Start/Chapters routes | NOT RUN |
| FR-03 | TASK-003, TASK-004, TASK-009–011 | AT-02 | Three available release entries | NOT RUN |
| FR-04 | TASK-004, TASK-005, TASK-009–011 | AT-03 | Per-chapter text/period walkthrough | NOT RUN |
| FR-05 | TASK-005, TASK-012 | AT-04 | Boundary/state record | NOT RUN |
| FR-06 | TASK-006, TASK-009–011 | AT-05 | Exactly three choices per chapter | NOT RUN |
| FR-07 | TASK-006, TASK-012 | AT-05, AT-06 | Cancel/single-commit record | NOT RUN |
| FR-08 | TASK-006, TASK-009–011 | AT-07 | Nine-mapping matrix | NOT RUN |
| FR-09 | TASK-007, TASK-009–011 | AT-08 | Same history for A/B/C per chapter | NOT RUN |
| FR-10 | TASK-007, TASK-015 | AT-08, AT-09 | Offline citations/source ledger | NOT RUN |
| FR-11 | TASK-007, TASK-009–011 | AT-10 | Prompt-only UI/state inspection | NOT RUN |
| FR-12 | TASK-007, TASK-008 | AT-10, AT-11 | Finish-only award evidence | NOT RUN |
| FR-13 | TASK-008, TASK-012 | AT-12 | Restart/cancel/exit/re-entry record | NOT RUN |
| FR-14 | TASK-008, TASK-012 | AT-11, AT-12, AT-17 | Badge retention/error evidence | NOT RUN |
| FR-15 | TASK-008, TASK-016 | AT-13, AT-20 | Reload/storage inspection | NOT RUN |
| FR-16 | TASK-003, TASK-017 | AT-01, AT-14 | Offline how-to instructions | NOT RUN |
| FR-17 | TASK-003, TASK-015, TASK-017 | AT-14, AT-19 | Bundled credits/rights ledger | NOT RUN |
| FR-18 | TASK-003, TASK-005, TASK-006, TASK-012, TASK-014 | AT-15, AT-16 | Keyboard/focus/touch record | NOT RUN |
| FR-19 | TASK-002, TASK-004, TASK-005, TASK-008, TASK-012 | AT-17, AT-22 | Startup/chapter/media failure evidence | NOT RUN |
| FR-20 | TASK-002, TASK-009, TASK-013, TASK-017 | AT-18 | Both-browser final ZIP offline record | NOT RUN |
| FR-21 | TASK-003, TASK-009–011, TASK-015 | AT-19 | Filipino/terms review | NOT RUN |
| FR-22 | TASK-003, TASK-016 | AT-20 | No-surveys/privacy inspection | NOT RUN |
| NFR-01 | TASK-001, TASK-002, TASK-009, TASK-013, TASK-017 | AT-18 | First-use offline extraction record | NOT RUN |
| NFR-02 | TASK-002, TASK-013, TASK-017 | AT-18 | Moved/renamed non-ASCII path checks | NOT RUN |
| NFR-03 | TASK-002, TASK-013, TASK-017 | AT-18 | Windows/browser version matrix | NOT RUN |
| NFR-04 | TASK-002, TASK-003, TASK-005, TASK-014 | AT-16, AT-23 | Width/zoom evidence | NOT RUN |
| NFR-05 | TASK-002, TASK-003, TASK-005, TASK-006, TASK-012, TASK-014 | AT-15, AT-16, AT-23 | Focus/keyboard/motion/text-only record | NOT RUN |
| NFR-06 | TASK-016 | AT-21 | Agreed baseline/timing observations | NOT RUN |
| NFR-07 | TASK-004–006, TASK-008, TASK-012 | AT-12, AT-17, AT-22 | Repeat/reset/recovery checks | NOT RUN |
| NFR-08 | TASK-007, TASK-008, TASK-016 | AT-20 | No reflection state/network/persistence | NOT RUN |
| NFR-09 | TASK-001, TASK-004, TASK-016, TASK-017 | AT-24 | Readable architecture/path/handoff review | NOT RUN |
| NFR-10 | TASK-004, TASK-007, TASK-009–011, TASK-015 | AT-08, AT-19, AT-24 + human sign-off | Exact-version approval/source comparison | NOT RUN |
| NFR-11 | TASK-004, TASK-009–011, TASK-015 | AT-19 + human review | License/sensitivity/age review | NOT RUN |
| NFR-12 | TASK-001, TASK-002, TASK-013, TASK-017 | AT-18, AT-24 | Local dependency/packaging inspection | NOT RUN |

Technical evidence and human approval records are separate artifacts. A successful structural check cannot substitute for an educator's source/version approval. Optional TASK-018 has conditional AT-14/18/19/23 and affected regression, not new mandatory gameplay requirements.

---

</details>

## 8. Active CR-001 acceptance and evidence strategy — approved 2026-10-30

**OWNER APPROVED — ACTIVE TECHNICAL BASELINE. CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION OR TEST EXECUTION.**

### 8.1 Evidence separation

Use `AT-nn/CR-001` to identify the active six-Yugto variants of the retained acceptance IDs. An unqualified AT reference in active documents means this CR-001 variant; historical evidence retains its original baseline/build context. No old PASS is copied forward. Every active result below is **NOT RUN**; approved test definitions do not authorize execution.

Existing evidence retained unchanged:

- `tests/evidence/task004-browser-results.json` and `task004-structural.tap`.
- `tests/evidence/task005-browser-results.json` and `task005-structural.tap`, plus their screenshots.
- Browser reports record Chrome/Edge passes for original foundations using isolated synthetic content and offline emulation. Their task/build/hash/method limitations remain authoritative for those artifacts, not proof of six approved scenarios.
- Actual final-ZIP school-hardware testing with physically disconnected network, authentic historical/curriculum approval and TASK-006 onward behavior are not established by those reports.

Do not rewrite historical fixtures/results or present synthetic review metadata as human validation. Future fixtures stay isolated, visibly synthetic and unavailable as student-release content.

### 8.2 Active acceptance matrix

| Test variant | Procedure / precondition | Expected result | FR/NFR and future tasks (NOT AUTHORIZED) | Result |
|---|---|---|---|---|
| AT-01/CR-001 | Fresh menu; separately activate Start/Chapters; auxiliary return | Same four menu items/routes, focus restoration and revised instructions; no country/expanded-feature screens | FR-01/02/16; C1/V1 | NOT RUN |
| AT-02/CR-001 | Fresh selection before completing anything; compare six controls with registry; select Yugto 6 first | Exactly six accessible entries and six unique matching approved IDs/titles; no locks, undefined labels or initialization break | FR-03/14, NFR-09; C1/V1, all integrations | NOT RUN |
| AT-03/CR-001 | Enter each Yugto; separately exercise narration-only and mixed narration/dialogue developer cases | Correct period/title/context, approved narrator/speaker headings and text; no invented required speech | FR-04, NFR-10; C2/V1, all integrations | NOT RUN |
| AT-04/CR-001 | Traverse first/last narration/dialogue and decision boundaries for each ID | Bounded Next/Back; first slide → Introduction → selection; Decision Back preserves pending highlight; no post-confirm edit | FR-05/07; C2/V1, TASK-006/012 | NOT RUN |
| AT-05/CR-001 | Each decision with no selection then A/B/C | One decision and three distinct choices per Yugto; no commit without selection | FR-06/07; TASK-006, all integrations | NOT RUN |
| AT-06/CR-001 | Cancel, change selection, confirm repeatedly/held activation; repeat across IDs | Preserve pending highlight/focus; commit once; immutable until new run | FR-07, NFR-07; TASK-006/012 | NOT RUN |
| AT-07/CR-001 | Complete A/B/C branch walkthroughs for all six reviewed scenarios | Eighteen correct one-to-one mappings; three distinct outcomes within each Yugto, all explicitly hypothetical | FR-08; TASK-006, all integrations | NOT RUN |
| AT-08/CR-001 | Compare explanation and source references after each A/B/C path | Six fixed explanations, each identical across its three branches and matched to approved exact version | FR-09/10, NFR-10; TASK-007/015, all integrations | NOT RUN |
| AT-09/CR-001 | Inspect six sets of source metadata offline | Human-checked title/author/date/publisher/locator details readable; no required online citation lookup | FR-10; TASK-007/015 | NOT RUN |
| AT-10/CR-001 | Reach each reflection, inspect UI/state, attempt early award, activate Finish repeatedly | Six prompts, no entry/answer state; no earlier award; Finish after prompt awards once | FR-11/12, NFR-08; TASK-007/008, all integrations | NOT RUN |
| AT-11/CR-001 | Finish out of order; navigate/switch/replay/abandon/error; inspect all six badges | No unlock dependency or early badge; valid badges retained, unrelated completion unchanged | FR-12/14; TASK-008/012 | NOT RUN |
| AT-12/CR-001 | Restart cancel/confirm before/after choice; exit at narrative/consequence/reflection; replay | Cancel restores run/focus; fresh Introduction on restart/re-entry; choice reset, badges retained | FR-13/14; TASK-008/012 | NOT RUN |
| AT-13/CR-001 | Complete several Yugto then reload/reopen | Entire in-memory progress reset; no persistent save | FR-15, NFR-08; TASK-008/016 | NOT RUN |
| AT-14/CR-001 | Read instructions/credits offline after final assets | Six-Yugto wording and current attribution, same menu/privacy boundaries; no scores/input/country features | FR-16/17; C1, TASK-015/017/022 | NOT RUN |
| AT-15/CR-001 | Keyboard-only all six entries and all shared screens; inspect old hidden controls | Discernible labels/selection, visible focus, correct return focus, no hidden focus/traps | FR-18, NFR-05; V1, TASK-006/012/014/022 | NOT RUN |
| AT-16/CR-001 | Six-entry selection/long Filipino text at 360 CSS px, desktop and 200% zoom; touch where available | Essential content reflows without forced horizontal scroll/clipping; usable controls | FR-18, NFR-04/05; V1, TASK-014/022 | NOT RUN |
| AT-17/CR-001 | Isolated cases for missing/duplicate/unknown IDs, period mismatch, missing control, malformed choices/outcomes/history/sources/reflection, draft/version mismatch, optional-media loss | App-wide startup failure retains static fallback; chapter failures isolate safely and preserve valid badges; text survives optional-media failure. Development notices permitted; final unavailable chapter fails release | FR-14/19, NFR-07/10; V1, TASK-012/016 | NOT RUN |
| AT-18/CR-001 | Clean final ZIP, physical network off before first open; Windows Chrome and Edge; six scenarios/all branches; moved/renamed spaces/non-ASCII folder | First-use `file://`, no installation/server/cache/network dependency; all eighteen paths and bundled resources usable | FR-20, NFR-01/02/03/12; TASK-013/017 after TASK-022 | NOT RUN |
| AT-19/CR-001 | Compare all scripts to confirmed panels, sources/reviews and bundled assets/credits | Version A only for Yugto 4; no B/C contamination; six reviewed Filipino scripts, appropriate terms and valid licenses | FR-17/21, NFR-10/11; all integrations, TASK-015/022 | NOT RUN |
| AT-20/CR-001 | Inspect UI/state/storage/network and navigate/reload | No reflection input/state, identity, survey, analytics or persistence; no automatic external requests | FR-15/22, NFR-08; TASK-016 | NOT RUN |
| AT-21/CR-001 | Measure 10 normal transitions and first local menu on recorded target PC after final content/assets | Record timings against provisional 500 ms / 3 sec targets; any adjustment needs owner resolution | NFR-06; TASK-016 after TASK-022 | NOT RUN |
| AT-22/CR-001 | Isolated disabled/missing JS and initialization-failure cases; restore success | Static readable fallback; successful init once; invalid chapter alone does not blank valid menu | FR-19, NFR-07; V1, TASK-012 | NOT RUN |
| AT-23/CR-001 | Reduced motion, text-only flow and final-media failure across six Yugto | Complete without essential image/audio/animation dependency; contrast/zoom/reflow retained | NFR-04/05; TASK-014/022 | NOT RUN |
| AT-24/CR-001 | Manual architecture/package/source-version review | Six correct slots, local classic scripts/data, no imports/fetch/storage/backend/build need, exact human approval linkage and final artifact identity | NFR-09/10/12; V1, TASK-015/016/017 | NOT RUN |

C1/C2/V1 abbreviate CR-001-C1/CR-001-C2/CR-001-V1. “All integrations” means TASK-009/010/011/019/020/021. V1 covers only corrected foundation portions; it cannot claim confirmation/history/reflection/completion checks before their mechanics exist.

### 8.3 Active bidirectional requirement/task/test/evidence register

I6 = TASK-009/010/011/019/020/021; C1/C2/V1 = CR-001-C1/C2/V1. TASK-001–005 references identify preserved foundations, not permission to repeat them. All AT references in this active table have `/CR-001` qualification. Each test maps back to requirements through this register and the matrix above. Evidence must be identified by artifact/build/content version; all 34 active rows remain NOT RUN.

| Requirement | Development / verification tasks | AT / human review | Expected evidence | Result |
|---|---|---|---|---|
| FR-01 | TASK-003, C1/V1 | AT-01 | Four menu routes/focus record | NOT RUN |
| FR-02 | TASK-003, C1/V1 | AT-01/02 | Separate Start/Chapters routes | NOT RUN |
| FR-03 | TASK-003/004, C1/V1, I6 | AT-02/17/18 | Six controls/registered IDs, all unlocked/playable at release | NOT RUN |
| FR-04 | TASK-004/005, C2/V1, I6, TASK-022 | AT-03/19 | Six reviewed context/narration/dialogue/period walkthroughs | NOT RUN |
| FR-05 | TASK-005/006/012, C2/V1 | AT-04 | Pre-decision boundaries and pending-highlight retention | NOT RUN |
| FR-06 | TASK-006, I6 | AT-05 | Six decisions with three choices each | NOT RUN |
| FR-07 | TASK-006/012 | AT-05/06 | Cancel/highlight/focus/single-commit record | NOT RUN |
| FR-08 | TASK-006, I6 | AT-07 | Eighteen correct distinct hypothetical mappings | NOT RUN |
| FR-09 | TASK-007, I6, TASK-015 | AT-08 | Six branch-invariant reviewed explanations | NOT RUN |
| FR-10 | TASK-007/015, I6 | AT-08/09/24 + source review | Offline metadata and claim/approval ledger | NOT RUN |
| FR-11 | TASK-007, I6 | AT-10/20 | Six prompt-only reflections, no response state | NOT RUN |
| FR-12 | TASK-007/008 | AT-10/11 | Finish-only idempotent award | NOT RUN |
| FR-13 | TASK-008/012 | AT-12 | Restart/cancel/exit/re-entry/replay records | NOT RUN |
| FR-14 | TASK-008/012 | AT-02/11/12/17 | Unlock/badge preservation across all six IDs | NOT RUN |
| FR-15 | TASK-008/016 | AT-13/20 | Reload reset and no persistence | NOT RUN |
| FR-16 | TASK-003/017, C1/V1 | AT-01/14 | Current six-Yugto offline instructions | NOT RUN |
| FR-17 | TASK-003/015/017/022 | AT-14/19 | Actual bundled asset/source attribution | NOT RUN |
| FR-18 | TASK-003/005/006/012/014/022, C2/V1 | AT-15/16 | Keyboard/pointer/touch, focus/hidden-control evidence | NOT RUN |
| FR-19 | TASK-002/004/005/008/012/022, C1/C2/V1 | AT-17/22 | Static fallback, isolated chapter/version/media failure recovery | NOT RUN |
| FR-20 | TASK-002/013/017/022, I6, V1 | AT-18 | Final six-Yugto physical-network-off clean-ZIP evidence in both browsers | NOT RUN |
| FR-21 | TASK-003/015/022, C1, I6 | AT-19 | Filipino/terminology and approved version reconciliation | NOT RUN |
| FR-22 | TASK-003/016 | AT-20 | No formal surveys or collected responses | NOT RUN |
| NFR-01 | TASK-001/002/013/017/022, I6 | AT-18 | First-use offline final artifact record | NOT RUN |
| NFR-02 | TASK-002/013/017/022 | AT-18 | Moved/renamed spaces/non-ASCII path evidence | NOT RUN |
| NFR-03 | TASK-002/013/017/022 | AT-18 | Actual Windows hardware/browser-version matrix | NOT RUN |
| NFR-04 | TASK-002/003/005/014/022, C1/C2/V1 | AT-16/23 | 360 CSS px/200% zoom/final-media reflow record | NOT RUN |
| NFR-05 | TASK-002/003/005/006/012/014/022, C1/C2/V1 | AT-15/16/23 | Focus/keyboard/contrast/motion/text-only evidence | NOT RUN |
| NFR-06 | TASK-016/022 | AT-21 | Recorded target-PC timings/method and owner disposition | NOT RUN |
| NFR-07 | TASK-004/005/006/008/012/022, C1/C2/V1 | AT-12/17/22 | Repeated navigation/restart/startup/content recovery | NOT RUN |
| NFR-08 | TASK-007/008/016 | AT-20 | No reflection entry/state, network or persistence | NOT RUN |
| NFR-09 | TASK-001/004/016/017, C1/C2/V1 | AT-24 | Simple reusable architecture/data/version review | NOT RUN |
| NFR-10 | TASK-004/007/015/022, C2/V1, I6 | AT-08/19/24 + human sign-off | Exact-version claim/source/client/educator approval match | NOT RUN |
| NFR-11 | TASK-004/015/022, I6 | AT-19 + human review | Source/license/age/sensitivity approval records | NOT RUN |
| NFR-12 | TASK-001/002/013/017/022, C1/V1 | AT-18/24 | Bundled local classic scripts/data/assets and final ZIP identity | NOT RUN |

### 8.4 Active branch ledger

| Scenario ID | A mapping | B mapping | C mapping | Shared history / prompt / approved version |
|---|---|---|---|---|
| `ph-yugto-01-arrival` | NOT RUN | NOT RUN | NOT RUN | PENDING / PENDING / PENDING |
| `ph-yugto-02-policies` | NOT RUN | NOT RUN | NOT RUN | PENDING / PENDING / PENDING |
| `ph-yugto-03-economy-society` | NOT RUN | NOT RUN | NOT RUN | PENDING / PENDING / PENDING |
| `ph-yugto-04-responses` | NOT RUN | NOT RUN | NOT RUN | PENDING / PENDING / PENDING |
| `ph-yugto-05-nationalism` | NOT RUN | NOT RUN | NOT RUN | PENDING / PENDING / PENDING |
| `ph-yugto-06-japanese-imperialism` | NOT RUN | NOT RUN | NOT RUN | PENDING / PENDING / PENDING |

Eighteen paths × two primary browsers = at least 36 browser/path combinations, plus navigation, failures, accessibility, packaging and retests. Record each by build/ZIP identity, content version, machine/browser/date, method, result and evidence locator. Move/rename checks and zero automatic network requests remain mandatory.

Final artwork integration precedes candidate acceptance. Repeat affected branch/media/layout/focus/offline/performance tests after asset changes; approval records must match the final artifact. Zero unresolved blockers; historical and curriculum sign-off remain human gates, not test-generated facts.

### 8.5 Active offline protocol and thresholds

1. Use a clean final ZIP extracted into fully local available storage, before any online visit; include spaces/non-ASCII path characters. Record artifact identity, machine/Windows/browser versions, date and method.
2. Physically disconnect all network interfaces before first launch; open extracted `index.html` as `file://` separately in Windows Chrome and Edge. No localhost, prior hosted cache, service-worker setup or installation substitutes.
3. Traverse Instructions/Credits, all six scenarios/all eighteen mappings, fixed history, reflection/Finish, completion/replay/restart/switching. Sources and licensed final assets remain bundled/readable.
4. Inspect attempted requests, console errors and missing resources; zero automatic external requests, including failed offline attempts. Optional reference links are never needed and not activated to complete the offline checks.
5. Move/rename folder and repeat smoke checks. Failure of mandatory offline behavior is a blocker, not permission to substitute deployment.

Accepted accessibility: 360 CSS px reflow, 200% desktop zoom, visible focus and no hidden-screen exposure/trap, contrast 4.5:1 normal/3:1 large text, reduced motion and text-only completion. Record actual desktop viewport/target hardware. Provisional performance: each of ten normal transitions responds within 500 ms; menu usable within three seconds of first local load. Owner must resolve adjustments after actual measurements; no result is presumed.

Keep build/requirement/test/steps/expected-vs-actual/severity/owner/fix/retest evidence for defects. Blockers include broken offline launch, mislabeled/incorrect facts or mappings, unreviewed content, inaccessible basic navigation, persistent/transmitted student data or missing required history. Final acceptance needs zero blockers and all six reviewed/playable, not development notices.

Technical QA does not generate research scores, participants, learning-effectiveness findings or educator approval. The manuscript's nine ISO/IEC 25010:2023 characteristics, five game-experience dimensions and four acceptability criteria remain separate human research responsibilities, with school/guardian/assent requirements where applicable. No executable testing is performed or authorized by this closeout.
