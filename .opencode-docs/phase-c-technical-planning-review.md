# HISTORYA — Phase C Technical Planning Review

**Status:** Review findings and proposed revisions for owner consideration. This document does not approve design changes, validate historical content, or authorize implementation.

**Document authorization:** Created at the owner's explicit request to save the preceding review in `.opencode-docs/`.

## Executive finding

**The proposed architecture is suitable for the approved MVP, but the Phase C package needs several clarifications before final design sign-off.** The main issues are incomplete navigation rules, an ambiguous first-vertical-slice dependency chain, quality work scheduled too late, and acceptance criteria that are not yet measurable.

Reviewed: `AGENTS.md`, `OPENCODE_PLANNING.md`, `README.md`, and **all nine files in `docs/`**.

**Recommended owner disposition:** accept the architectural direction, request the targeted planning revisions below, and keep implementation authorization pending. These findings do not justify reopening the approved stack or reducing the three-chapter scope.

### Current status

| Category | Finding |
|---|---|
| **APPROVED BY OWNER** | Philippines-only; three named chapters; one decision/three choices/three hypothetical consequences per chapter; fixed historical explanation; optional reflection; vanilla web; direct offline Windows launch |
| **DESIGN PROPOSAL** | Detailed state transitions, controller boundaries, task sequence, P-001–P-007, and acceptance thresholds |
| **REQUIRES EDUCATOR VALIDATION** | Scripts, factual claims, objectives, competency references or supplementary-role justification, hypothetical outcomes, and imagery |
| **BLOCKED** | Phase D execution without separate authorization; student release without content approvals and actual acceptance evidence |
| **IMPLEMENTED/TESTED** | No application implementation or executed test evidence was reviewed |

## 1. Requirement consistency

### What is consistent

The scope, SRS, architecture, and content specification agree on the important invariants:

- Exactly **three chapters**, **three decision points**, and **nine choice-to-consequence mappings**.
- No persistent narrative branching beyond the selected hypothetical consequence.
- One fixed factual explanation per chapter, shared across its three paths.
- All chapters available immediately.
- No scores, accounts, database, analytics, saved reflections, or persistent progress.
- Filipino-first content.
- Windows Chrome and Edge as primary acceptance targets.
- First-use offline operation from extracted local files.

The earlier Phase A recommendation of two scenarios is correctly treated as historical background. `ROADMAP_AND_BACKLOG.md:41` explicitly warns against using its old estimate as a commitment for the approved three-scenario product.

### Required clarifications

**1. “All chapters unlocked” versus unavailable content**

`SCREEN_FLOW.md:14` requires three accessible chapters, while P-006 permits an unavailable state for missing or unapproved content.

These are compatible only if the documents distinguish:

- **Development behavior:** all three entries remain visible; incomplete content may show an unavailable notice.
- **Release acceptance:** all three chapters must contain approved, playable content. An unavailable chapter fails release acceptance.

An error screen is a recovery mechanism, not fulfillment of the three-chapter requirement.

**2. Optional reflection versus required completion step**

The intended behavior is reasonable but should be explicit:

> The reflection prompt is displayed; answering is optional. Finish Chapter works without entering or submitting an answer.

This avoids implementing an answer requirement or accidentally bypassing the reflection stage.

**3. Completion badge retention remains ambiguous**

`ARCHITECTURE.md:70` says switching chapters does “not necessarily” clear completion indicators; `SCREEN_FLOW.md:47` says replay may “optionally” retain a badge.

**Recommendation:** retain completed badges for the lifetime of the current page, including during replay. Reset only the active chapter’s playthrough state. Reload creates a new session.

This best matches the approved session-only completion behavior, but it needs owner confirmation.

**4. Reflection interface is still an open design choice**

The documents permit either discussion-only reflection or an optional text box.

**Recommendation:** use a prompt with Finish Chapter for the initial release. It satisfies the approved learning cycle and removes unnecessary transient-input handling. If a text box is selected, specify and test clearing it on every exit, restart, error, and completion path.

## 2. Blockers requiring resolution

These are blockers to the relevant gate, not a claim that every issue prevents a later, narrowly authorized read-only audit.

| Finding | Evidence | Required revision | Gate affected |
|---|---|---|---|
| Detailed design lacks owner sign-off | G2; `PHASE_C_REVIEW.md` unchecked items | Resolve P-001–P-007 and record acceptance of revised SRS, architecture, flow, and backlog | Phase C approval |
| Navigation/state rules are incomplete | `SCREEN_FLOW.md:38,47–49,62–68` | Add explicit boundary, exit, restart, and re-entry rules | Flow approval |
| First vertical slice has ambiguous content dependencies | TASK-004, TASK-007, TASK-009; M1 | Identify when the first reviewed chapter is integrated and what M1 actually demonstrates | Backlog approval |
| Accessibility and basic recovery are deferred | TASK-012 depends on TASK-003–011 | Move minimum keyboard, focus, and error behavior into the first slice | Backlog approval |
| Acceptance environment and thresholds remain open | `SRS.md:69–79`; AT-21 | Identify target hardware/browser versions and owner-approved measurable checks | Acceptance baseline |
| No approved scripts or curriculum justification supplied | Content slots and G3/G4 pending | Complete versioned source review and human approval | Student-facing content/release |
| Offline compatibility has no executed evidence yet | G6 pending | Verify under later authorization, beginning with an early shell smoke check | Technical verification/release |

**Separate authorization remains mandatory.** Approval of the revised documents would not itself activate Phase D.

## 3. Architecture and offline compatibility

### Architectural feasibility: sound

A reusable static application with classic scripts and locally bundled JavaScript scenario data is appropriate for this product.

The architecture correctly avoids the main sources of unnecessary complexity:

- Runtime JSON fetching.
- ES-module loading under `file://`.
- Backend services and authentication.
- Build tools and framework dependencies.
- Service workers as an offline prerequisite.
- Browser persistence.

### Revisions recommended before implementation

**A. Specify the script-loading contract**

“Deterministic source order” is correct but underspecified. Document:

1. The chosen classic-script execution approach.
2. Content definitions available before initialization.
3. Controllers initialized only after required document elements exist.
4. No asynchronous loading that can reorder dependencies.
5. The startup check for missing content registrations.

This is a small implementation contract, not a reason to add a loader framework.

**B. Define startup failure separately from chapter failure**

Runtime chapter validation cannot recover if the application’s own entry script fails to load.

Specify a static startup message in the document shell that successful initialization replaces. If initialization fails, the user should retain understandable offline instructions rather than a blank page. Chapter-specific failures should then use the normal Error view.

**C. Make content validation concrete**

The schema should check at least:

- Exactly three approved scenario IDs.
- One decision and exactly three uniquely identified choices per chapter.
- Exactly one corresponding nonempty consequence per choice.
- Nonempty required context, dialogue, factual explanation, sources, and reflection.
- Recognized review status and approval reference.
- No broken or duplicate choice mappings.

A release approval flag is not sufficient evidence by itself: it must refer to the human-approved content version.

**D. Distinguish required media from optional media**

The test plan currently expects all assets to render, while the scope also requires graceful missing-image behavior.

Specify two checks:

- **Clean release:** every referenced bundled asset is present.
- **Deliberate failure test:** unavailable optional media does not prevent textual completion.

Missing mandatory historical content remains a blocking error.

**E. Tighten the offline protocol**

The existing clean-extraction protocol is strong. Add:

- A local, fully available folder outside cloud-only/online-placeholder storage.
- A renamed path containing spaces and Filipino/non-ASCII characters.
- Actual browser/version and Windows details.
- Inspection for unexpected network attempts, not merely successful playback while disconnected.
- No dependency on an earlier hosted visit or cached resource.
- The documented method for opening the file separately in Chrome and Edge.

Optional external source links should be identified as online references and never opened automatically.

**Assessment:** direct offline launch is architecturally credible, but remains **unverified** until authorized testing on real machines.

## 4. Screen transitions and session state

The main learning sequence is complete. The edge transitions need a small explicit transition matrix.

### Missing decisions to specify

| Situation | Recommended behavior |
|---|---|
| Back from first dialogue slide | Return to Introduction |
| Back from Introduction | Return to Chapter Selection |
| Back from Decision before confirmation | Return to final dialogue slide; specify whether pending selection is retained |
| Change Choice from confirmation | Return to Decision without committing; preserve the highlighted option |
| Repeated Confirm activation | Commit once and show one consequence |
| Navigate to Menu/Chapters mid-run | Discard active playthrough and transient reflection state; retain completed badges |
| Re-enter the same chapter | Start at Introduction; no implicit resume |
| Restart mid-chapter | Explicit restart action; confirm loss of current run; reset only active playthrough |
| Leave a previously completed chapter during replay | Retain its existing completed badge |
| Enter Error | Clear unsafe active/transient state; allow return to Chapters |
| Reload | Fresh application session |

The current table does not explicitly connect first-dialogue Back to Introduction, and “Any non-blocking view” is too vague for implementation.

Also distinguish **application Back controls** from the browser’s Back button. A simple screen-switching app need not promise browser-history navigation unless the owner explicitly approves that behavior.

### Accessibility should be part of transitions

Specify:

- Focus moves to the new screen’s heading or appropriate initial control.
- Hidden screens do not retain keyboard-focusable controls.
- Confirmation cancellation restores focus predictably.
- Selected choice is conveyed without relying on color.
- Errors are discoverable to keyboard and assistive-technology users.

These are refinements of approved accessibility requirements.

## 5. Backlog dependencies and milestones

### Main dependency problem

M1 is TASK-001–007 and promises a complete first scenario. However:

- TASK-007 already requires a first approved script.
- TASK-009 later integrates the Spanish script.
- TASK-004 references historical review without identifying the required content maturity.

This is not a literal dependency cycle, but it leaves two competing interpretations of the first slice.

### Recommended sequence

1. **TASK-001:** read-only readiness audit.
2. **TASK-002:** minimal offline shell and startup recovery.
3. **TASK-003–004:** menu, chapter registry, basic validation, keyboard foundation.
4. **TASK-005–008:** complete reusable learning flow, completion, replay, and state reset.
5. **TASK-009:** integrate the first reviewed chapter and close M1.
6. **TASK-010–011:** integrate the remaining reviewed chapters.
7. **TASK-012–016:** hardening and full acceptance, with basic quality already present.
8. **TASK-017:** final packaging/handoff of the tested artifact.

Alternatively, integrate the first chapter during TASK-007 and redefine TASK-009 as its formal content/branch acceptance. Choose one interpretation.

### Other dependency revisions

- **TASK-012:** split into foundational accessibility/recovery and later hardening. Do not wait for all chapters before making the engine keyboard-operable.
- **TASK-014:** implement basic reflow and reduced-motion support with the shell; keep final responsive verification later.
- **TASK-015:** licensing and historical review must precede asset/content integration. Retain a final reconciliation task, but do not make it the first approval checkpoint.
- **TASK-013:** clearly label its output a candidate, not final release.
- **TASK-017:** if packaging changes after regression, repeat the relevant final-ZIP checks.
- All tasks should state an acceptance method, explicit prerequisites, and the applicable FR/NFR/AT IDs.

## 6. Requirement-to-test traceability

**Coverage is broadly good:** all 22 functional requirements have acceptance references. The remaining gaps are mainly test precision and reverse traceability.

| Gap | Recommended correction |
|---|---|
| FR-02 cites AT-01/02, but neither explicitly exercises both Start and Chapters routing | Test both entry actions and their destinations |
| FR-13 includes replay/restart; AT-12 does not fully define mid-run restart | Add restart before and after confirmation, cancellation, and state-reset cases |
| Confirmed-choice immutability lacks explicit adversarial navigation checks | Test application Back boundaries, repeated confirmation, menu exit, and re-entry |
| AT-15 tests focus visibility but not focus transfer or hidden-screen focus | Add transition-focus and hidden-control checks |
| AT-17 combines many failure modes | Enumerate invalid ID, missing choice/outcome/history, unapproved content, and missing media |
| NFR-05 reduced motion and nonvisual comprehension lack explicit pass steps | Add reduced-motion and text-only completion checks |
| NFR-09 has only a future review note | Add a named manual architecture/code-review checklist |
| NFR-06 / AT-21 lack a measurable pass threshold | Agree a timing/interaction budget after hardware identification, before acceptance |
| Privacy test could be read as “offline means no transmission” | Inspect attempted network access and persistence APIs as well as observed storage |
| AT-07 says all nine outcomes are different | Clarify three distinct outcomes **within each chapter**, with nine correct mappings overall |

Use one compact bidirectional register:

> Requirement → task → acceptance test/review → evidence → result.

No new automated test framework is needed to close these documentation gaps.

## 7. Historical content approval

The content workflow is appropriately cautious and preserves the distinction between historical evidence and hypothetical plausibility.

Before student release, require a versioned approval package for each scenario containing:

- Source-to-claim ledger with locators.
- Exact approved script and translation/wording.
- Review of all choices and hypothetical consequences.
- Factual explanation and offline citations.
- Objective and verified competency reference, or approved supplementary-role justification.
- Image/caption review and licensing.
- Reviewer role, date, content version, and release approval.

**Recommended addition:** tie the approved manuscript/script version to the bundled content reviewed during final acceptance. Material historical edits should invalidate the relevant content approval until re-reviewed.

Developer-only fixtures may support later authorized engine development, but must be isolated and visibly draft-only. A student release with unavailable chapters or unreviewed scripts cannot pass G8.

The manuscript’s geography and ISO-edition inconsistencies remain separate researcher responsibilities.

## 8. Six-to-eight-week feasibility

**Eight weeks remains a reasonable conditional target. Six weeks is a compressed scenario, not a reliable commitment with the current unknowns.**

The current roadmap correctly protects Weeks 7–8, but lacks deadlines for the second and third script approvals.

### Recommended milestone conditions

| Timing | Required condition |
|---|---|
| End of Week 1 | Phase C approval, named owners/reviewers, capacity and test-equipment availability confirmed |
| End of Week 2 | First script approved; other two scripts in review; core asset/license plan available |
| Week 3 | First complete slice and early direct-file verification |
| End of Week 4 | Remaining scripts approved; core interaction, accessibility, and recovery stable |
| Week 5 | All three chapters integrated |
| Week 6 | Feature/content freeze and complete release-candidate branch coverage |
| Weeks 7–8 | Feedback, correction, regression, final offline package and handoff |

If remaining content is not approved by Week 4, reforecast immediately rather than consuming the stabilization buffer.

Before committing to a date, estimate separately:

- Engine/UI work.
- Three scripts and nine consequences.
- Source/curriculum review.
- Artwork/licensing.
- Both-browser verification.
- Accessibility/privacy checks.
- Corrections and handoff.

The old **120–220-hour two-scenario estimate is not a validated estimate for this product**. Formal research recruitment, permissions, instrument validation, and analysis remain separate scheduling dependencies.

For six weeks, remove optional audio, decorative motion, and bespoke visual variation first. Do not reduce the approved chapter count or required quality without an owner-approved change request.

## 9. Revision priorities and next authorization boundary

### Blockers — resolve before relevant sign-off

1. Approve or amend P-001–P-007 and the reflection variant.
2. Complete navigation, reset, restart, and completion-retention rules.
3. Resolve the first-slice content/task ambiguity.
4. Bring foundational accessibility and recovery into M1.
5. Establish acceptance environment and measurable thresholds.
6. Assign content reviewers and approval deadlines.

### Should improve

- Startup failure behavior and script initialization contract.
- Explicit schema/readiness checks.
- Bidirectional traceability and expanded edge-case tests.
- Version linkage between human approval and release content.
- Final artifact identity and post-packaging verification.

### Optional

- Decorative audio and extra visual polish.
- Additional convenience navigation beyond the approved core flow.

### Proposed first task for later authorization — TASK-001 only

**NOT FOR EXECUTION YET.**

**Deliverable:** a read-only implementation-readiness audit, with findings returned in chat.

**Acceptance criteria:**

- Confirm approved planning versions and outstanding decisions.
- Inventory existing files without overwriting user work.
- Record available content, assets, approvals, target devices, and browsers.
- Confirm intended offline loading and packaging approach.
- Identify blockers specifically affecting TASK-002.
- Report findings without creating application files or proceeding to another task.

**Owner review requested:** approve the recommended design interpretations and identify which planning documents may be revised. Implementation should remain paused until the owner separately authorizes a named task.

## Review and document-creation record

The preceding review was performed without creating or modifying files. This document subsequently saves that response with explicit owner authorization. Its recommendations remain proposals; the reviewed files in `docs/` were not revised by saving this report.

**No implementation was started.**

Planning documents only. No application code, assets, installation, builds, tests, or deployment were performed.
