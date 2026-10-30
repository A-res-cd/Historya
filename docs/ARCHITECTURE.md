# HISTORYA — Technical Architecture and Offline Delivery Design

**CR-001: OWNER APPROVED — ACTIVE TECHNICAL BASELINE (2026-10-30).** The active six-Yugto architecture follows the collapsed historical record. TASK-002–005 foundations are preserved; CR-001-C1/C2/V1 and all other future implementation/testing remain NOT AUTHORIZED. No runtime registry is changed by this document.

<details>
<summary>SUPERSEDED HISTORICAL BASELINE — approved 2026-10-27, superseded 2026-10-30</summary>

The former design and original status assertions below are historical, not current scenario requirements.

**Phase C technical design OWNER APPROVED (G2); not implemented or tested.** Product stack, offline objective, interaction refinements and MD-001–MD-003 are accepted. Accessibility baseline accepted; performance targets provisional pending target-hardware verification. Application implementation is NOT AUTHORIZED.

## 1. Architecture recommendation

One static client-side browser application using vanilla HTML5, CSS3 and JavaScript. There is no server, database, build-time dependency, runtime API, installer or online service. All runtime data and media are bundled with the ZIP. The project should have **one reusable scenario engine** instead of separate handwritten pages for each chapter.

### Responsibilities (conceptual, not code files)

| Layer | Responsibility | What it must NOT do |
|---|---|---|
| Document/screen shell | Semantic menu/dialogue/choice/reflection layout, focus targets, credits | Fetch external resources |
| Theme/style | Responsive layout, typography using bundled/system fonts, focus/contrast, reduced motion | Become a game engine |
| Screen controller | Switch named states and update visible content from current model | Contain historical script text |
| Story controller | Advance pre-choice dialogue, enforce choice confirmation, map answer to approved consequence, reconverge | Modify the factual historical outcome |
| Session state | Current chapter, current phase, pre-choice scene position, selected response, in-memory completed set | Persist learner text, ID, analytics or user data |
| Chapter data | Three bundled, validated scenarios with IDs, content, outcome mapping, sources and status | Include unreviewed text in student release |
| Asset/credit catalog | Relative illustration/audio paths and attribution | Depend on remote CDNs |
| Error/fallback handling | Explain unavailable content and allow safe navigation | Silently replace missing historical facts |

### Proposed folder map (PLANNING ONLY; do not create now)

- Project root → `index.html`, `styles/`, `scripts/`, `assets/`, `README`.
- `scripts/` → content data scripts, simple state/controller/rendering scripts, entry/initialization script.
- `assets/` → `images/` (and optional `audio/`), all local.
- `docs/` → retained specs, approvals, test logs and historical source/asset registers (developer/reference artifacts, not required runtime assets).

Avoid assuming these exact folder names already exist. **Do not scaffold during Phase C.**

## 2. First-launch offline strategy

The owner's contract is specific: distribute ZIP, extract anywhere on a Windows machine, double-click `index.html`, and play offline **on the very first launch** without running `localhost` or preinstalling software.

Recommended constraints for later implementation:

1. Use ordinary/classic external `<script>` inclusion semantics with **deterministic source order**; do not depend on ES module imports loaded from `file://`.
2. Package chapter content as **local JavaScript data scripts** executed in the page context, not JSON loaded through `fetch()` or `XMLHttpRequest`.
3. Use local relative references for backgrounds, portraits, icons, CSS and optional audio. Avoid CSS `@import` of remote content.
4. Use built-in or packaged fonts; no Google Fonts or CDNs.
5. Do not use PWA/service worker as the required offline mechanism; `file://` is not the same as HTTPS and a service worker is unnecessary for this distribution.
6. No runtime network, API access, account login, content download, licensing verification, cloud save or ads.
7. Keep all chapter citations as text readable while offline; if links appear, they cannot be essential to gameplay.
8. Test after unzipping into a new/randomly named local folder (including spaces), moving the folder, launching separately in Chrome and Edge with airplane mode/network off, and visiting every branch.

### Loading and startup contract

Use classic external scripts in document order at the end of the document body: chapter-data definitions first, reusable state/validation/rendering/controller definitions next, initialization last. Required screen elements therefore exist before initialization. Do not use async loading, module imports, dynamic dependency downloads or remote/local JSON fetch. No loader framework is needed.

The static document contains a readable Filipino-first startup fallback explaining extraction, local files and supported browsers. It is visible without JavaScript and remains visible if scripts are missing or initialization fails. Hide it only after initialization succeeds; a broken controller cannot be relied on to render its own startup error. This fallback does not promise interactive recovery if JavaScript never starts.

Initialization verifies the registry and expected IDs, validates required fields and marks each chapter available/unavailable. A chapter failure does not blank the menu or block other valid chapters. Revalidate the selected chapter at entry; missing/changed required content enters Error. Startup/registry failure affecting the whole application retains the static fallback. Development unavailable notices are permitted; final release requires three valid approved chapters.

### Required validation and version linkage

- Exactly the three specified scenario IDs, unique and matched to their assigned periods.
- Nonempty objective and educator-approved competency reference or supplementary justification; context, dialogue, one decision, factual explanation, sources and one reflection.
- Exactly three unique choice IDs, each with exactly one nonempty hypothetical consequence; no missing, duplicate or orphan mappings. Three consequences distinct within each chapter.
- Recognized review state, content version and approval reference. Release data version must match the named human review record and date; an APPROVED flag alone is not proof.
- Relative asset paths with available attribution. Missing optional media receives text-compatible fallback; missing required history is a blocking chapter error.

The bundled data records review metadata; a human compares it with approval records before packaging. No remote approval verification or elaborate versioning service is needed. Material changes to context, choices, consequences, explanation or imagery reopen the appropriate review. Keep historical text in data, not screen/controller logic; render text as text rather than interpreting arbitrary content as markup.

**Browser caveat:** Direct `file://` operation must be **verified**, not assumed. Official MDN documentation notes local ES module security issues and undefined local-storage behavior (reference URLs in root `README.md`). If a technical blocker is discovered, raise it as a **scope/deployment change request**, not a silent switch to an HTTP local server or PWA.

## 3. Simple state model

### Screen states

`MAIN_MENU` → `CHAPTER_SELECT` → `INTRO` → `DIALOGUE` → `DECISION` → `CONFIRM` → `CONSEQUENCE` → `HISTORICAL_FACT` → `REFLECTION` → `COMPLETE`

Additional independent views: `INSTRUCTIONS`, `CREDITS`, `ERROR`, and approved MD-002 `RESTART_CONFIRM`, which retains the prior screen/run until cancel/confirm.

### Session fields (conceptual)

- `currentChapterId` — chosen approved scenario; null when not in a chapter.
- `currentScreen` — one of the above named states.
- `dialogueIndex` — current pre-choice scene/dialogue slide index.
- `pendingChoiceId` — highlighted choice awaiting confirmation; none until picked.
- `confirmedChoiceId` — immutable for this playthrough once confirmed; cleared when the run ends, exits, errors or restarts/replays.
- `completedChapters` — in-memory set of completed chapter IDs; no persistence.
- No reflection-response field or text input exists. Reflection contains the question and Finish Chapter only.

Avoid unnecessary game-wide state, arbitrary event buses, network syncing, or persistent database abstractions.

### State invariants

- Menu exit, chapter switching and error clear active chapter/dialogue/pending/confirmed state, never valid completed-chapter indicators. Re-entry starts at Introduction.
- No consequence state without a confirmed choice.
- Each confirmed option maps to exactly one configured outcome.
- Every consequence leads to the same documented historical explanation for that chapter.
- Completion occurs only on Finish Chapter after the reflection prompt is displayed (approved P-004). Merely entering Reflection does not award it; repeated Finish is idempotent.
- Replay/restart begins a fresh run at Introduction and retains existing badges, even if the replay is abandoned. Restart requires confirmation where an active run would be discarded. Cancel restart leaves all active state unchanged.
- Cancel choice confirmation preserves the highlighted pending choice. Confirm is accepted only in Confirm with a valid pending choice and commits once; subsequent activations cannot duplicate transitions or alter the committed response.
- A reloaded tab creates a fresh game state; no storage API is required.
- Invalid chapter, missing outcome, malformed content or absent mandatory explanation navigates to an understandable error screen, not a fabricated answer.

## 4. Simplified data flow

1. Browser opens bundled `index.html` from a local directory.
2. Classic scripts register the approved scenario data and initialize application state.
3. User selects a chapter; chapter data is checked (ID, review state and required fields).
4. A single view renderer displays stage-specific content, including current speaker and dialogue.
5. User chooses an option and confirms; the story controller looks up the corresponding **hypothetical** outcome.
6. After user proceeds, controller displays that chapter's **single factual explanation** and offline source text.
7. User sees the required reflection prompt; answering/discussion is optional, with no input field. Only Finish Chapter awards the in-memory completion indicator.
8. User can replay chapter or select any other unlocked chapter.

There is no response text input or state. No backend receives user choices, and no automatic network calls or storage APIs are used. Optional online reference links require deliberate user navigation and are never required for the learning cycle.

## 5. Usability, mobile, accessibility

- Desktop Chrome and Edge on Windows define the acceptance baseline. Prefer straightforward centered story panel that reflows vertically at smaller widths.
- Buttons/choice cards must be real, focusable controls with discernible labels, not mouse-only clickable pictures.
- Keyboard navigation and Enter/Space activation must work; visible focus style on all actionable controls.
- On screen changes move focus to the new heading/initial relevant control; restore it to the selected response after confirmation cancellation. Hidden screens and their descendants must not remain in the keyboard order or assistive-technology reading flow. Selected state must be available beyond color alone. Specific defaults are in `SCREEN_FLOW.md`.
- Text remains legible and can be resized; avoid fixed-height containers clipping Filipino paragraphs.
- Ensure labels explicitly identify `Simulated na Bunga / Hypothetical Consequence` and `Ano ang Totoong Nangyari? / Historical Record`.
- Prefer a simple illustration with meaningful alt text where informative; decorative images need not carry the learning objective.
- Avoid auto-playing sound; if optional audio is added, provide controls and retain fully text-based game completion.
- Honor `prefers-reduced-motion` or equivalent straightforward reduction of animations.
- Mobile responsiveness is secondary to Windows-first reliability; local opening on mobile is not guaranteed. Record target Android/iOS/browser conditions if client later demands parity.

## 6. Quality architecture and likely risk points

| Risk | Design control | Verification |
|---|---|---|
| `file://` module or fetch issues | No module imports or runtime local JSON fetch | Offline fresh-extraction test |
| Story data deviates from approved history | Separate human-reviewed chapter content | Content approval ledger |
| Incorrect decision-to-outcome mapping | Stable chapter and choice IDs; 1-to-1 mapping | Nine-outcome branch matrix |
| Historical explanation changes across branches | Single explanation record shared by all choices | Same-text comparison across each path |
| Choice accidentally changed after confirming | Lock state until a new run through explicit Replay/Restart | Navigation/replay tests |
| Unreliable localStorage under file origin | Completion in memory only; no reflection-response state | Reload and privacy checks |
| Missing illustrations | Fallback text/story remains readable | Remove asset simulation |
| Unavailable mandatory scenario fact panel | Fail safely and report missing approved content | Invalid-content test |
| Complex art costs | Reuse common layouts and limited backgrounds | Weekly art/license review |

## 7. Approval boundaries

G2, P-001–P-007, session/restart/recovery refinements, MD-001–MD-003 and the accessibility baseline are OWNER APPROVED/ACCEPTED; see `DECISIONS_AND_GATES.md`. Performance targets are provisionally accepted pending actual target-hardware verification. Target equipment and content/asset approvals remain external dependencies; G3–G6 and G8 remain PENDING. G7 and every Codex task remain NOT AUTHORIZED. Direct `file://` launch is designed, not verified.

**No implementation files have been authored under this architecture.**

---

</details>

## 8. Active CR-001 architecture — approved 2026-10-30

**OWNER APPROVED — ACTIVE TECHNICAL BASELINE. CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION.**

### Preserve the existing foundation

Keep one static vanilla HTML5/CSS3/JavaScript application, ordered classic scripts, local bundled scenario data, relative resources, no required framework/build system/runtime server, backend, database, API, network or persistence. Keep existing validation, narrative controller, startup fallback, per-chapter error isolation, active-version checking, navigation-event protections and text-compatible optional-media handling. The active state/focus invariants are restated below and in `SCREEN_FLOW.md`; historical sections do not impose old counts.

TASK-001 is a completed read-only audit as reported by the owner; TASK-002–005 are completed/reported complete for the original baseline. Small compatibility corrections are defined, not a shell/controller rewrite. Existing source and evidence remain unchanged by promotion; original passes do not verify CR-001.

### Coordinated six-slot transition — CR-001-C1

Observed implementation gap: `index.html` has three selection controls, `scripts/scenario-registry.js` has three old slots, and `scripts/navigation.js` expects a matching control when refreshing registry labels. This is existing software status, not active scope. Merely changing the registry can fail initialization. Only after separate CR-001-C1 authorization:

1. Amend six slots and six matching semantic controls in one coordinated change. Use exactly the approved IDs in `SCENARIO_CONTENT_SPEC.md`; no runtime aliases that silently relabel original stories.
2. Align title, period/theme, order, control identity, return-focus target, notices, instructions and count text. Prefer explicit small definitions over a new navigation framework.
3. Keep controls available without progression locks. Missing/unreviewed content opens an understandable development notice, not a blank screen or invented content.
4. Preserve static startup fallback on application-wide failure and isolate a malformed chapter from valid siblings.
5. Match local review metadata by scenario ID and exact content version. Preserve structural checks for 1 decision/3 unique choices/3 distinct mapped hypothetical consequences, fixed history/sources, prompt-only reflection and known review state.

The three old runtime slots remain untouched now. Their replacement is an approved technical requirement awaiting separately authorized implementation, not permission to destroy historical documentation/evidence. Six-slot count alone does not require a schema-version bump; decide it only for incompatible field/semantic changes, and cover acceptance/rejection behavior explicitly.

### Narration and period labels — CR-001-C2

- Retain the current reusable introduction/narrative controller and existing `DIALOGUE` state name; narration can use that view. No separate narration engine is necessary.
- Prefer the existing speaker field with a client/educator-confirmed narrator label for expository slides where compatible. Do not fabricate a speaking historical figure. If a genuinely optional speaker field is needed, document and approve that contract change before altering validation/view behavior.
- Permit mixed narration/dialogue sequences of variable length. Retain first-slide Back → Introduction, Introduction Back → selection, and Decision Back → final pre-decision slide with pending choice retained.
- Period-label basis: Yugto 1 arrival/contact, Yugto 2–5 Spanish-colonial context, Yugto 6 Japanese occupation. Exact metadata wording/date/place ranges await content review; display human-reviewed labels, not an undefined lookup result or inferred date.
- Keep optional background and portrait hooks, plain-text rendering and readable absence/failure fallbacks. Narrative completeness must not rely on illustrations.

### State, assets and release

Keep the same conceptual screen/state sequence, one active Yugto and an in-memory set of completed scenario IDs. Six slots do not require unlocking flags, campaign-global choice state, storage or response fields. Badges survive menu/switch/replay/error and reset on reload/reopen; only Finish after prompt display adds completion.

Final visual/UI artwork integration is a later defined task, TASK-022, still NOT AUTHORIZED. Use existing hooks for local reviewed/licensed assets; reconcile versions/credits and repeat affected accessibility, media, layout, offline and performance checks before candidate acceptance. No artwork is generated or extracted for runtime use by this closeout.

CR-001-V1 is the future corrected-foundation verification task. TASK-006–008 subsequently provide reusable mechanics only when separately authorized. The six integrations TASK-009/010/011/019/020/021 feed TASK-012–017. Final release requires six reviewed playable scenarios, eighteen verified mappings, six branch-invariant explanations, six prompt-only reflections and actual Windows Chrome/Edge offline evidence. No architecture approval authorizes implementation or test execution.

### Active loading, state and accessibility contract

- Direct first-launch `file://`: classic scripts in deterministic document order after required elements, data first and initialization last; no async dependency race, ES-module requirement, JSON fetch/XHR, CDN/API or service-worker prerequisite. Bundle local relative assets/fonts or use system fonts. No required installation/server/build.
- Static readable Filipino-first startup fallback stays visible without JS or on failed initialization; hide only on success. Registry-wide failure retains fallback. Revalidate at chapter entry and protect against content-version changes during a run; invalid chapter isolates safely and clears unsafe state, never invents history.
- Reusable states: `MAIN_MENU`, `CHAPTER_SELECT`, `INTRO`, `DIALOGUE` (including narration), `DECISION`, `CONFIRM`, `CONSEQUENCE`, `HISTORICAL_FACT`, `REFLECTION`, `COMPLETE`; auxiliary `INSTRUCTIONS`, `CREDITS`, `ERROR`, in-page `RESTART_CONFIRM`.
- Session fields: current chapter/screen, pre-decision slide index, pending/confirmed choice and in-memory completed-ID set. No response field, storage, campaign-global branching, unlock flags or learner identity.
- Confirm only in valid confirmation state, once; cancel preserves pending highlight/focus. Consequence requires confirmed mapping and always reconverges to one fixed history. Finish only after reflection display awards once. Restart confirmation retains prior run until confirmed; cancellation preserves it. Exit/error clears active run, preserves valid badges; re-entry starts Introduction; replay preserves badge; reload/reopen resets all.
- Semantic buttons, visible non-color-only focus/selection, hidden-screen focus exclusion, destination-heading focus and invoking-control restoration per MD-003. Reduced motion, text-only completion, 360 CSS px reflow, 200% zoom, contrast 4.5:1 ordinary / 3:1 large text. Windows Chrome/Edge primary; mobile responsive layout secondary, not guaranteed equivalent local-file launch.
- Performance targets remain provisional: each of ten normal transitions within 500 ms and menu usable within three seconds on recorded target hardware. Actual hardware evidence and G6/G8 remain pending.
