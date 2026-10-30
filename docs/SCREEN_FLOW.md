# HISTORYA — Screens, Interactions, and State Transitions

**CR-001: OWNER APPROVED — ACTIVE TECHNICAL BASELINE (2026-10-30).** Active six-Yugto flow follows the historical record. Existing TASK-002–005 work is preserved; future mechanics/corrections and test execution remain NOT AUTHORIZED.

<details>
<summary>SUPERSEDED HISTORICAL BASELINE — approved 2026-10-27, superseded 2026-10-30</summary>

The former flow and original status assertions below are historical, not active scenario-count requirements.

**Phase C accepted UX flow (G2).** P-001–P-007, additional interaction refinements and MD-001–MD-003 are OWNER APPROVED for technical planning. Application implementation remains NOT AUTHORIZED; no application is implemented/tested.

## 1. Main screen map (textual wireflow)

**Main Menu**
- `Start Game` → Chapter Selection (approved **P-001**).
- `Chapters` → Chapter Selection.
- `Instructions` → How to Play → Main Menu.
- `Credits` → Asset/reference credits → Main Menu.

**Chapter Selection**
- Always show exactly 3 chapter entries and current-page completion badges. Development-only unavailable content shows a notice; final release requires all three approved chapters selectable/playable.
- Choose any chapter → Chapter Introduction; `Back to Menu` → Main Menu.

**Per-chapter narrative**

1. **Introduction:** named period + theme and short learning context; Next → first dialogue scene.
2. **Story/Dialogue:** one image/background plus speaker and short text (when assets exist); Next advances; Back returns to previous pre-decision slide.
3. **Situation/Decision:** present one historically contextualized dilemma and exactly three responses; selecting highlights a pending option. Must choose before Continue.
4. **Confirm Choice (P-002):** recap selected option; `Confirm` commits once and locks it; `Change Choice` returns to Decision with the highlighted choice preserved.
5. **Simulated Consequence:** display only the outcome matching the choice. Prominent label **`Simuladong Bunga / Posibleng Nangyari`** and note that it is a fictional learning simulation; Next → factual history.
6. **Ano ang Totoong Nangyari?:** show one fixed, evidence-grounded account and source text; this is invariant under the player's choice; Next → Reflection.
7. **Reflection:** display one non-graded prompt with `Finish Chapter`; no text field, answer submission, response state or assessment. Reading/thinking/discussion is optional; viewing this step is required before Finish can award completion.
8. **Chapter Complete:** show completed indicator for current session; `Replay Chapter`, `Choose Chapter`, or `Main Menu`.

**Fallback/Error state:** readable reason for unavailable/broken content + `Back to Chapters`; no source claims should be synthesized on the fly.

## 2. Transition table

| Current view | Action | Next view | Active playthrough state | Session badges | Focus rule |
|---|---|---|---|---|---|
| Main Menu | Start or Chapters | Chapter Selection | None | Preserve | Selection heading |
| Main Menu | Instructions/Credits | Auxiliary view | None | Preserve | View heading |
| Auxiliary | Return | Main Menu | None | Preserve | Invoking menu control (MD-003) |
| Chapter Selection | Select valid chapter | Introduction | Fresh chapter ID; reset dialogue and choices | Preserve | Introduction heading |
| Chapter Selection | Select unavailable chapter | Error/notice | Clear unsafe active state | Preserve valid badges | Error heading |
| Chapter Selection | Back | Main Menu | None | Preserve | Chapters control (MD-003) |
| Introduction | Next | First Dialogue | Keep chapter; first index | Preserve | Dialogue heading/speaker |
| Introduction | Back | Chapter Selection | Clear active run | Preserve | Chapter control (MD-003) |
| Dialogue | Next, more slides remain | Next Dialogue | Increment index | Preserve | New dialogue heading/speaker |
| Final Dialogue | Next | Decision | Keep chapter/index; no confirmed choice | Preserve | Decision heading |
| Dialogue after first | Back | Previous Dialogue | Decrement index | Preserve | New dialogue heading/speaker |
| First Dialogue | Back | Introduction | Keep chapter, no confirmed choice | Preserve | Introduction heading |
| Decision | Select A/B/C | Decision | Update pending choice only | Preserve | Selected choice |
| Decision | Continue with none | Decision | No change; show selection message | Preserve | Choice group/message |
| Decision | Continue with valid choice | Confirm | Preserve pending; do not commit | Preserve | Confirmation heading |
| Decision | Back (MD-001) | Final Dialogue | Preserve pending highlight; no commit | Preserve | Dialogue heading |
| Confirm | Cancel/Change Choice | Decision | Preserve pending highlight | Preserve | Previously selected choice |
| Confirm | Confirm | Consequence | Commit valid pending ID once; further Confirm ignored | Preserve | Consequence heading/label |
| Consequence | Next | Historical Explanation | Keep committed choice; fixed chapter history | Preserve | Historical heading |
| Historical Explanation | Next | Reflection | Keep run; display prompt | Preserve | Reflection heading |
| Reflection | Finish Chapter | Complete | Allowed only after prompt displayed; completion action once | Add chapter, retain others | Completion heading |
| Complete | Replay | Introduction | Fresh run for same chapter | Preserve, including replay badge | Introduction heading |
| Complete | Menu/Chapters | Requested view | Clear active run | Preserve | Destination heading |
| Active run | Restart request | Restart confirmation | Preserve run while awaiting decision | Preserve | Restart confirmation heading |
| Restart confirmation | Cancel | Previous view | Restore unchanged run | Preserve | Invoking Restart control |
| Restart confirmation | Confirm | Introduction | Clear old run, initialize same chapter | Preserve | Introduction heading |
| Active run | Exit to Menu/Chapters | Requested view | Discard run; no implicit resume | Preserve | Destination heading |
| Any chapter view | Invalid required content | Error | Clear chapter/index/choices and unsafe temporary state | Preserve valid badges | Error heading |
| Error | Back to Chapters | Chapter Selection | None | Preserve | Selection heading |
| Any view | Full reload/reopen | Startup → Main Menu on success | Fresh state | Empty | Main heading |
| Startup | Initialization failure | Static fallback | No usable run assumed | Fresh session, no award | Readable without JavaScript |

All forward chapter transitions require valid chapter data and the expected current state. No post-confirm Back control may reopen a choice; the fixed explanation cannot be skipped to award completion. Direct browser-history integration is not promised. No data is fetched or persisted during these transitions.

## 3. Readability/age appropriateness

- Use Filipino-first concise paragraphs with speaker identification and simple, understandable instructions.
- Avoid long scrolling decision choices: three distinctly labeled alternatives that remain readable at small viewport sizes.
- Never label hypothetical outcomes as actual historical events or the player's decision as a proven real-world truth.
- Keep historical references within the factual-history segment and/or Credits; textual citation details are required offline even if URLs are displayed.
- Do not show score/grades, achievement notifications, timed pressure, ranking or moral judgment of player.

## 4. Navigation edge decisions

**Back button:** approved P-003 includes first-dialogue → Introduction and Introduction → Chapters. Confirmed choices can change only through a new playthrough (Replay/Restart). Application controls are separate from browser history.

**Completion:** approved P-004 requires `Tapusin ang Kabanata / Finish Chapter` after prompt display. No earlier action awards completion. Badges persist through exits, switches, replay/abandoned replay and error; refresh/reopen resets them.

**Restart mid-chapter:** approved explicit action returns to Introduction after confirmation when a run would be discarded. Cancellation preserves all run state. Exiting instead discards the run while retaining badges; re-entry always starts at Introduction.

**Reflection:** prompt-only; no text area or temporary response state. Do not turn it into an assessment.

### Minor navigation defaults — OWNER APPROVED

- **MD-001:** offer Decision Back to final dialogue before commitment and preserve the pending choice when returning. Confirmed-choice rules remain unchanged.
- **MD-002:** use a separate in-page restart confirmation view, with the prior screen/run retained until confirmed. Exit uses the selected destination immediately, without adding an unapproved exit-confirmation step.
- **MD-003:** on auxiliary/selection return, restore focus to the invoking menu/chapter control when available; otherwise focus the destination heading. For ordinary new screens focus their heading, and for cancel choice restore the selected response.

### Keyboard and hidden-screen contract

Use semantic buttons and a discernible choice group/selection state, not color alone. Tab/Shift+Tab and Enter/Space operate required controls with visible focus. On transition, old-screen controls are removed/hidden from keyboard and accessibility navigation before focus moves to the new screen. Confirmation is a separate view rather than an implicit modal trap. Errors have readable text and keyboard recovery; no decorative image/audio is needed to finish. Verify focus transfer and reduced-motion behavior, not only button clickability.

## 5. Screen acceptance checklist (planned)

- [ ] Main menu options correct (FR-01, FR-16–17)
- [ ] Exactly three unlocked chapter entries (FR-03)
- [ ] Context, dialogue, and situation understandable (FR-04)
- [ ] Pre-choice navigation consistent (FR-05)
- [ ] Exactly three response buttons, clear pending selection, confirmation (FR-06–07)
- [ ] Three different choice-specific hypothetical outcomes per chapter (FR-08)
- [ ] Fixed fact text and local source metadata independent of choice (FR-09–10)
- [ ] Optional non-graded reflection, no persistence (FR-11, FR-15)
- [ ] Completion, chapter replay, and session-only badges work (FR-12–14)
- [ ] Usable entirely offline with keyboard (FR-18, FR-20)

This is a wireflow specification, not a UI prototype or created application.

---

</details>

## 6. Active CR-001 screen flow — approved 2026-10-30

**OWNER APPROVED — ACTIVE TECHNICAL BASELINE. CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION.**

### Six-Yugto selection

Start and Chapters continue to open the same selection view. Display the six Filipino titles/IDs in `APPROVED_SCOPE.md` in recommended chronological/thematic order, all accessible without locks. Do not add a country-selection screen, mandatory campaign sequence, settings, accomplishments or expanded menu features. A sixth entry is accessible on fresh launch even when the first five have not been completed.

Development-only missing/unapproved content opens the established notice with Back to selection; controls must not falsely imply an approved playable story. Final release requires all six reviewed and playable. Match control IDs to registry entries in coordinated CR-001-C1; preserve heading focus, invoking-control restoration and safe fallback focus when unavailable.

### Per-Yugto flow and retained behavior

Introduction → one or more narration/dialogue slides → Decision → Confirm → selected hypothetical consequence → fixed sourced history → prompt-only reflection → Finish → Complete.

- Expository event text may use a narrator heading; character dialogue may identify a speaker. Both use existing bounded Next/Back and readable text/media fallback.
- One decision; exactly three visible responses; none selected means no Continue/commit. Cancel retains pending highlight and focuses the selected response; repeated Confirm commits once.
- Decision Back returns to the last pre-decision slide and preserves pending selection. No post-confirm choice editing via Back; replay/restart begins a fresh run.
- Each A/B/C consequence is distinctly hypothetical and reconverges to that Yugto's single documented explanation and offline source text.
- Reflection shows one prompt and Finish, no input, response state, grading or submission. Prompt display alone awards nothing; Finish awards once only after required earlier stages.
- Replay retains existing completion. Restart asks confirmation when discarding an active run; cancellation restores unchanged run/focus. Exit goes directly to requested destination, clears active run only, and re-entry starts Introduction.
- Valid badges survive switching, menus, replay/abandonment and error recovery; reload/reopen clears them. No history-stack integration or persistence is added.
- Hide old-screen controls from keyboard/assistive reading order before focusing the destination heading. Preserve MD-001–MD-003, accessible choice state, reduced motion, 360 CSS px reflow and 200% zoom baseline.

The retained transition semantics are restated in the active table below; “Dialogue” also covers narration. There is no automatic next-Yugto dependency. The current TASK-005 temporary boundary remains until decision handling is separately authorized; it must never award completion. Yugto 4 content is Version A only, with exact transcription/validation still pending.

### Required flow acceptance

Six selection controls and registry entries agree; all eighteen mappings follow the same safe flow; six explanations are branch-invariant; six reflections are prompt-only; final assets can fail without blocking essential text. Test variants and explicit NOT RUN status are in `TEST_PLAN.md`. Version A selection changes content, not these transition rules.

### Active transition table

| Current view / action | Destination / active state | Badges / focus |
|---|---|---|
| Menu Start or Chapters | Selection; no active run | Preserve; selection heading |
| Menu Instructions/Credits; auxiliary Return | Auxiliary heading; return to Menu | Preserve; restore invoking menu control |
| Selection valid Yugto | Fresh Introduction, reset slide/choices | Preserve; Introduction heading |
| Selection unavailable/invalid | Notice/Error; clear unsafe run | Preserve valid badges; Error heading |
| Selection Back | Menu | Preserve; Chapters control, otherwise heading |
| Introduction Next / Back | First narrative slide / selection, clearing run on exit | Preserve; destination heading or invoking chapter control |
| Narrative Next / Back | Next/previous slide; first Back → Introduction; last Next → Decision | Preserve; narrator/speaker heading |
| Decision select / Continue without selection | Update pending only / remain with readable message | Preserve; selected choice or choice-group message |
| Decision Back / Continue valid | Last narrative slide retaining pending / Confirm | Preserve; destination heading |
| Confirm cancel / Confirm valid | Decision retaining pending / commit once to mapped consequence | Preserve; selected choice on cancel, consequence heading on commit |
| Consequence Next | Fixed “Ano ang Totoong Nangyari?” and offline sources | Preserve; history heading |
| History Next | One prompt-only Reflection | Preserve; reflection heading |
| Reflection Finish | Complete only after prompt display and required history; award once | Add current ID once; completion heading |
| Complete Replay | Fresh same-Yugto Introduction | Preserve including replay badge; Introduction heading |
| Active Restart request / cancel | In-page restart confirmation retaining run / unchanged prior view | Preserve; confirmation heading / invoking Restart control |
| Restart Confirm | Fresh same-Yugto Introduction | Preserve; Introduction heading |
| Active exit or Complete Menu/Chapters | Requested destination, clear active run; no implicit resume | Preserve; destination heading |
| Invalid required content; Error recovery | Clear unsafe run, Error → selection | Preserve valid badges; destination heading |
| Reload/reopen | Fresh startup → Menu; fallback on initialization failure | Empty; readable static fallback or Menu heading |

All transitions require expected current state and valid data. No post-confirm Back reopens a choice; no skipped history/reflection can award completion. Application Back makes no browser-history promise. Main Menu remains Start, Chapters, Instructions, Credits. No score, reflection text input, assessment, country selector or persistence is added.
