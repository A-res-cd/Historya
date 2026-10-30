# HISTORYA — CR-001 Six-Yugto Scope Revision Impact Assessment

**Date:** 2026-10-30  
**Role:** Lead technical planner  
**Status:** **DESIGN PROPOSAL — awaiting formal scope approval**  
**Authorization for this artifact:** Owner requested documentation in `.opencode-docs/` following the read-only CR-001 assessment. This authorizes recording the assessment, not changing the approved baseline or implementing its recommendations.

## Executive recommendation

Adopt the six Philippine Yugto as a revised content baseline, subject to the approval decisions in section 9. Preserve TASK-002–005 and adapt their scenario-specific assumptions through small corrective tasks.

The offline-first vanilla HTML/CSS/JavaScript architecture remains suitable. The principal changes concern historical coverage, scenario identity, content preparation, selection-screen capacity, and acceptance coverage. Preserve the plan to integrate final visual assets later.

**TASK-006 remains NOT AUTHORIZED.** Approval of this report or CR-001 does not authorize corrective implementation or any subsequent task.

## 1. Review basis and evidence limits

Reviewed during the preceding read-only assessment:

- `AGENTS.md`, `OPENCODE_PLANNING.md`, and `CODEX_IMPLEMENTATION.md`.
- All nine Phase C documents in `docs/`, including the SRS, architecture, flow, content contract, test plan, backlog, and decision register.
- Owner-confirmed final reference: `Reference Materials.docx` in the project root.
- Existing application files relevant to TASK-003–005, including `index.html`, `scripts/navigation.js`, `scripts/scenario-registry.js`, `scripts/scenario-validation.js`, `scripts/scenario-data.js`, and `scripts/story.js`.
- Existing TASK-004/005 browser-result records in `tests/evidence/`.

### Evidence and authority distinctions

1. **The planning documents are stale regarding implementation status.** They say every task is unstarted and no application exists. The owner's latest instruction establishes TASK-002–005 as completed or reported complete; source files and existing test reports support preserving that work. This report does not reconstruct or grant historical implementation permission.
2. **The reference is image-based.** It contains ten embedded images rather than searchable narrative text. Its campaign structure and scenario patterns were inspected using in-memory OCR. Small text is inconsistently legible. Exact dialogue, consequences, and reflection wording require a client-confirmed transcription before integration.
3. **The reference includes broader features than the requested Philippine campaign.** Multi-country selection, comparison objectives, reflection text entry, and additional menu items require explicit reconciliation rather than automatic adoption.
4. **Existing test reports are historical evidence, not newly executed verification.** TASK-004/005 records report Chrome and Edge passes using isolated synthetic content and offline emulation. They exclude final historical approval and physical-network-disconnected final-ZIP verification on school hardware.
5. Client confirmation establishes the reference's intended narrative/format authority. It does not automatically approve the revised release scope, authenticate historical claims, establish curriculum alignment, or authorize implementation.

## 2. Original specification versus final reference

| Area | Approved three-scenario baseline | Final reference | CR-001 assessment |
|---|---|---|---|
| Scenario count | Three independent scenarios | Six Philippine campaign Yugto | Direct scope conflict; formal replacement needed |
| Spanish coverage | Polo y Servicios | Arrival, colonial policies, economic/social effects, responses, nationalism | Substantial expansion and redistribution |
| American coverage | Education Under American Rule | No corresponding Yugto in the six-item Philippine campaign | Proposed removal requires explicit approval |
| Japanese coverage | Daily Life During the Japanese Occupation | Imperyalismong Hapones, 1941–1945 | Related period, broader framing |
| Learning sequence | Context/dialogue → decision → consequence → fixed history → reflection | Historical event → decision → consequence → historical explanation → reflection | Core learning pattern retained |
| Choice count | Three choices and three distinct consequences per scenario | Illustrated layouts show A/B/C and three consequence panels | Retain, subject to final text confirmation |
| Dialogue | Character/speaker dialogue required | Some screens use expository event narration | Accommodate narration without inventing conversations |
| Choice confirmation | Explicit confirmation | No separate confirmation apparent in illustrated sequence | Retain safeguard unless explicitly changed |
| Reflection | Prompt-only; no input or response state | Written-response fields depicted | Direct conflict; recommend retaining prompt-only reflection |
| Access/progression | All scenarios available immediately | Campaign framing and numbered Yugto | Numbering alone does not establish unlocking rules |
| Geography | Philippines only | Indonesia, Myanmar, and Vietnam also depicted | Retain Philippines-only scope; resolve authority boundary |
| Main menu | Start, Chapters, Instructions, Credits | Additional country, accomplishments, settings, exit items | Separate feature decisions, not automatic additions |
| Presentation | Illustrated narrative with text fallback | Illustrated screen mockups | Preserve later visual-asset integration |
| Delivery/stack | Offline ZIP, direct `file://`, vanilla web | No replacement runtime established | Retained by owner's explicit instruction |

### Proposed supersession boundary

If CR-001 is approved:

- Supersede D-004/D-005 and the three original release content slots.
- Revise totals attached to D-006 while retaining one decision and three outcomes per Yugto.
- Revise P-006 from three reviewed release scenarios to six.
- Revise scenario-specific integration tasks, milestones, and acceptance totals.
- Preserve the earlier baseline as a dated historical record rather than erasing its approval history.

Until approval, these are proposed replacements, not an approved six-scenario specification.

## 3. Proposed six-Yugto scenario-content contract

Identifiers below are proposed, not assigned or implemented. Image numbers refer to embedded `word/media/imageN.jpeg` entries in the reference; they are review locators, not proposed runtime assets.

| Yugto | Reference title/theme | Proposed ID | Proposed content mapping | Original-scope relationship |
|---|---|---|---|---|
| 1 | Pagdating ng mga Espanyol (1521) | `ph-yugto-01-arrival` | Arrival context; local-leader dilemma; alliance, neutrality, or resistance; three hypothetical consequences; shared documented explanation | New scenario |
| 2 | Patakarang Kolonyal | `ph-yugto-02-policies` | Colonial-policy context; illustrated decision centers on encomienda; acceptance, negotiation, or rejection/resistance | Replaces narrow Polo-only slot; Polo may remain contextual content |
| 3 | Ekonomiya at Lipunan / Epekto sa Ekonomiya at Lipunan | `ph-yugto-03-economy-society` | Economic/social context; cooperation, seeking change, or opposing policy; consequences and fixed explanation | New scenario; overlaps Polo and colonial policies |
| 4 | Pagtugon ng mga Mamamayan | `ph-yugto-04-responses` | Responses to colonial rule; one selected version of the dilemma, choices, consequences, and explanation | New scenario; competing versions need resolution |
| 5 | Pag-usbong ng Nasyonalismong Pilipino | `ph-yugto-05-nationalism` | Nationalist awakening; writing/publication, educational or press activity, and organizing appear among choices | New scenario |
| 6 | Imperyalismong Hapones (1941–1945) | `ph-yugto-06-japanese-imperialism` | Invasion/occupation context; resistance, collaboration, or neutrality; consequences and shared explanation | Reframes original Japanese daily-life scenario |

**Historical status:** These describe the client reference, not endorsed historical claims or approved student-release scripts. Overview: image 4. Detailed scenario layouts: images 5–10.

### Material ambiguity: Yugto 4

The reference presents multiple Yugto 4 versions across images 8–10:

- Overview of resistance using armed struggle, writing/education, and petitions.
- Tax-revolt framing with secret organization, reform, and uprising.
- Another resistance framing with uprising, reform, and neutrality.

Do not combine these automatically. That could create extra decisions, duplicate scenarios, or inconsistent historical context. The client must select the authoritative version or approve one consolidated replacement.

### Revised per-Yugto contract — proposed

| Element | Rule |
|---|---|
| Identity | Unique scenario ID, Yugto number/order, Filipino display title, historical period |
| Reference provenance | Exact reference image/panel and client-confirmed transcription/version |
| Educational metadata | Objective and educator-approved curriculum mapping or supplementary justification |
| Context | Event introduction plus one or more narrative/dialogue slides |
| Narration | Allow narrator/screen-heading presentation instead of requiring invented speech |
| Decision | Exactly one contextualized major decision |
| Choices/consequences | Exactly three unique choices; one distinct, explicitly hypothetical consequence per choice |
| Historical explanation | One fixed sourced explanation shared by all three paths |
| Reflection | One prompt; no input, response state, submission, or grading |
| Sources | Readable offline bibliographic metadata and claim locators |
| Review | Version, review state, accountable reviewer, date, approval reference |
| Visuals | Optional background/portrait references, alt text, attribution; final assets integrated later |

Proposed game totals: **6 decisions, 18 consequence mappings, 6 fixed historical explanations, and 6 reflection prompts**. These are reconverging scenarios, not eighteen continuing timelines.

## 4. Retained and unresolved requirements

### Retain

- Philippines-only, Filipino-first Grade 7 supplementary intent.
- Narrative-choice gameplay without combat, movement, scoring, accounts, or persistent saves.
- Explicit confirmation, cancellation preserving selection, and single commitment.
- Pre-decision Next/Back and replay-based choice changes.
- Fixed history independent of selected consequence.
- Prompt-only reflection and Finish-only completion.
- In-memory completion badges and established exit/restart/recovery behavior.
- Keyboard accessibility, focus management, reflow, reduced motion, and readable text fallback.
- Classic scripts, bundled JavaScript content, relative paths, no runtime network dependency.
- Windows Chrome/Edge first-launch offline `file://` delivery.
- Later integration of final visual assets through existing media hooks.

### Resolve before baseline approval

- Independent selection versus mandatory sequential campaign.
- Explicit removal of the American education scenario.
- Authoritative Yugto 4 variant.
- Final wording and boundaries of Yugto 2/3 and Yugto 4/5.
- Narration compatibility with the narrative requirement.
- Reflection text-entry conflict.
- Whether broader reference menus/country screens are illustrative or requested features.
- Narrative authority versus authority to override existing interaction rules.

## 5. Impact on completed work

### TASK-002 — Offline shell

**Impact: Low. Preserve.** Local startup, ordered scripts, fallback, and layout remain useful. Six scenarios do not justify replacing the stack or delivery model. Expanded content/assets require later packaging/performance checks.

### TASK-003 — Menu and selection

**Impact: Moderate, localized correction. Preserve routing and accessibility.**

- `index.html:50–72` contains three hard-coded scenario buttons; instructions/selection text also refer to three topics.
- `scripts/navigation.js:31–43` expects a matching button for every registry entry and throws when absent.
- Adding six registry entries alone could therefore break initialization or selection refresh.

Recommended correction: update the six controls and registry together; revise titles/instructions/count wording; preserve focus restoration and keyboard semantics; verify six-entry narrow-width and 200% zoom behavior. Prefer a small explicit amendment over a navigation framework.

### TASK-004 — Registry and validation

**Impact: Moderate; highest content-contract dependency. Preserve validation foundations.**

- `scripts/scenario-registry.js:8–12` fixes the three original slots.
- `scripts/scenario-validation.js:63–66` requires schema version 1 and matching slot ID/period/theme.
- Existing validation enforces one decision, three choices, three distinct mapped consequences, sources, reflection, and review/version metadata.

Recommended correction: replace active release slots only after approval; retain error isolation, review gating, version linkage, and optional-media handling; preserve old fixtures/reports as earlier-baseline evidence and add six-Yugto coverage separately. Scenario count alone does not require a schema-version increment; incompatible field/semantic changes may.

### TASK-005 — Introduction/dialogue

**Impact: Low–moderate. Preserve controller and media fallback.**

Retain variable-length dialogue, bounded navigation, fresh entry, safe recovery, active-version protection, background/portrait fallback, and stale/repeated event protections.

- `scripts/story.js:126–132` has a three-period label map; new period values need matching labels.
- The current contract requires a speaker per slide. Use approved narration labels or explicitly allow narration-only slides.
- Retain the temporary end boundary until a separately authorized task adds decision handling.

Do not rebuild TASK-005 or invent historical speech merely to fit existing fields.

### Task-status treatment

Retain TASK-002–005 as **completed/reported complete against the original baseline**. Record CR-001 adjustments as new work with new evidence. Earlier results remain valid for their documented artifact/scope, not six-Yugto acceptance.

## 6. Minimal corrective work — proposed, not authorized

| Proposed item | Deliverable | Acceptance condition |
|---|---|---|
| CR-001-P1 — Baseline reconciliation | Approved change record, confirmed transcription, resolved variants, revised requirements/status register | Six slots and exceptions approved; completed-task history preserved |
| CR-001-C1 — Selection/registry alignment | Coordinated amendment to TASK-003/004 outputs | Six matching controls/slots; no startup regression; safe unavailable notices; focus/keyboard/reflow retained |
| CR-001-C2 — Narrative compatibility | Only necessary TASK-005 amendments for narration/period labels | Event narratives render without invented speech; navigation/media behavior preserved |
| CR-001-V1 — Foundation regression | Targeted evidence for revised shell, selection, registry, intro/dialogue | Six-slot coverage, invalid-content isolation, startup/navigation protections retained |

C1/C2 may be delivered together to avoid inconsistent intermediate application states.

### Backlog preservation

- Keep TASK-002–005 identities and original evidence.
- Keep TASK-006–008 as reusable-flow tasks, revising prerequisites as needed.
- Rebaseline TASK-009–011 rather than silently treating three integrations as six.
- Prefer TASK-009 for first approved Yugto vertical slice, TASK-010/011 for the next two, and new unique task IDs for the remaining three.
- Add a later final-visual-asset integration checkpoint and affected regression before final packaging.

Approval of CR-001 does not authorize these tasks or TASK-006.

## 7. Recommended document changes

These are recommendations only; this artifact does not apply them.

| Document | Revision needed after authorization |
|---|---|
| `docs/APPROVED_SCOPE.md` | Approved six-Yugto list, reference-feature exclusions, totals, release conditions |
| `docs/SRS.md` | Scope, UJ-03, FR-03/20, cardinality/content-status invariants, scenario-count exclusions; clarify FR-04 narration; retain interaction/privacy rules |
| `docs/ARCHITECTURE.md` | Six-slot registry, period metadata, eighteen mappings, narration compatibility, later assets; retain classic scripts/in-memory state |
| `docs/SCREEN_FLOW.md` | Six selection entries, campaign access/order, event/narration presentation; retain confirmation/prompt-only reflection unless changed explicitly |
| `docs/SCENARIO_CONTENT_SPEC.md` | Six slots, panel provenance, chosen Yugto 4, overlap boundaries, text/source ledgers, six approval records |
| `docs/TEST_PLAN.md` | Expand AT-02/03/07/08/17/18/19/24 and traceability; preserve prior evidence by artifact; add six-entry/period/narration checks |
| `docs/ROADMAP_AND_BACKLOG.md` | Correct reported task status; corrective tasks, three extra integrations, dependencies, milestones, workload/review dates |
| `docs/DECISIONS_AND_GATES.md` | CR decision, superseded decisions, exceptions, task-specific authorization history, revised gate coverage |
| `docs/PHASE_C_REVIEW.md` | Revised baseline checklist and six content/curriculum sign-offs |
| `AGENTS.md`, `README.md`, `OPENCODE_PLANNING.md`, `CODEX_IMPLEMENTATION.md` | Reconcile obsolete application/task-status claims; approved six-Yugto rules and precise authorization boundaries |

Preserve requirement/test/task IDs where practical. Record baseline versions and changed meanings rather than renumbering the project. Manuscript revisions remain a separate responsibility requiring separate authorization.

## 8. Time, content validation, and acceptance impact

### Development time

No architectural restart is required. A schedule reforecast is required.

| Work unit | Original | Proposed |
|---|---:|---:|
| Scenarios | 3 | 6 |
| Decisions | 3 | 6 |
| Consequence mappings | 9 | 18 |
| Fixed explanations | 3 | 6 |
| Reflection prompts | 3 | 6 |
| Scenario approval/version records | 3 | 6 |

Scenario-specific preparation approximately doubles, while shared shell/renderer work is reusable. Total development time does not necessarily double. The original 6–8-week target cannot be reaffirmed without re-estimation.

**Provisional technical allowance:** approximately **3–6 developer-days** for transcription/contract reconciliation, focused foundation amendments, and targeted regression, assuming prompt decisions and retention of the one-decision contract. This is a planning allowance, not a commitment. It excludes six-scenario script completion, educator review, later gameplay tasks, final art, and release QA.

Reforecast: corrective work + six-scenario preparation/review + remaining reusable flow + six integrations + assets + expanded acceptance/regression. Reviewer turnaround is a likely critical-path dependency. Retain dedicated stabilization time.

### Content validation

Client reference confirmation does not close G3 historical accuracy, G4 curriculum, or G5 asset licensing.

Required:

- Client-confirmed transcription of all panels.
- Source-to-claim review of dates, policies, economic relationships, named people, and quotations.
- Plausibility/age review of eighteen consequences, with care around coercion, collaboration, resistance, and benefits depicted from colonial structures.
- Explicit boundaries between overlapping Yugto.
- Six exact-version approval records.

Do not bundle reference screenshots as final visual assets without a separate asset/licensing decision. Unreviewed scripts remain `DRAFT — NOT APPROVED FOR STUDENT RELEASE`.

### Acceptance testing

- Distinct minimum choice paths increase from 9 to 18.
- Both-browser branch coverage yields 36 browser/path combinations before additional device/edge cases.
- Compare fixed history across A/B/C for all six Yugto.
- Expand switching, completion, replay, recovery, and reload checks to six identities.
- Check long Filipino text, narration, period labels, and six-entry selection.
- Repeat affected accessibility/media checks after final visuals.
- Final acceptance still requires clean ZIP extraction, physical network disconnection before first launch, and direct Windows Chrome/Edge `file://` operation.

Existing headless/offline-emulation reports remain foundation evidence, not final release-gate closure. No application tests were run for this assessment.

## 9. Explicit approval decisions

All decisions below await explicit owner/client resolution; recommendations are not approvals.

| ID | Decision | Recommendation |
|---|---|---|
| CR-001-D1 | Replace three-scenario release baseline with six Yugto? | Approve six-item list with confirmed titles |
| CR-001-D2 | Remove Education Under American Rule from this release? | Explicitly approve removal; do not create an unrequested seventh scenario |
| CR-001-D3 | Which Yugto 4 is authoritative? | Select one complete version or approve consolidation |
| CR-001-D4 | Unlocked scenarios or sequential campaign? | All six unlocked; numbering suggests reading order |
| CR-001-D5 | Retain one decision, three choices/consequences, shared explanation per Yugto? | Retain |
| CR-001-D6 | Does event narration satisfy narrative requirement? | Allow narration/dialogue without compulsory fictional conversation |
| CR-001-D7 | Is written reflection input required? | Explicitly retain prompt-only reflection and Finish-only completion |
| CR-001-D8 | Are countries/comparison objectives/additional menus required? | Exclude from CR-001; retain Philippine-only scope/existing menu |
| CR-001-D9 | Preserve confirmation, Back/restart, badges, privacy? | Retain approved behavior |
| CR-001-D10 | Is reference wording immutable or correctable? | Permit tracked corrections with client/content-review approval |
| CR-001-D11 | Who approves text, curriculum mapping, release? | Name accountable reviewers and acceptance authority |
| CR-001-D12 | Accept revised effort, review dates, delivery forecast? | Re-estimate after transcription/content inventory |
| CR-001-D13 | Authorize specific documentation revisions/corrective tasks? | Separate named authorizations; preserve TASK-002–005 history |
| CR-001-D14 | Authorize TASK-006? | No authorization granted by this report or CR approval |

## 10. Disposition and activity record

CR-001 is technically feasible with the existing architecture and mostly localized foundation changes. Formal scope approval should follow resolution of competing Yugto 4 versions, American-scenario removal, access rules, reflection conflict, and the boundary between narrative authority and broader reference UI features.

The preceding assessment was read-only. Following the owner's request to provide documentation in `.opencode-docs/`, this Markdown report was added. Approved planning files, application files, assets, tests, and existing evidence were not modified. No implementation was started. TASK-006 remains unauthorized.

Planning documents only. No application code, assets, installation, builds, tests, or deployment were performed.
