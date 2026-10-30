# HISTORYA — Approved Release Scope — CR-001

**CR-001: OWNER APPROVED — ACTIVE SIX-YUGTO SCOPE (2026-10-30).** Revised technical planning specifications are accepted. The active scope follows the historical record below. TASK-001 is a completed read-only audit as reported; TASK-002–005 are completed/reported complete against the former baseline. No further application changes or test execution are authorized.

<details>
<summary>SUPERSEDED HISTORICAL BASELINE — approved 2026-10-27, superseded 2026-10-30</summary>

The following records the former release scope and its original status assertions; it is not the active specification.

**Product scope:** OWNER APPROVED (2026-10-27)  
**Phase C technical baseline:** Revised artifacts accepted under G2, including P-001–P-007, additional interaction rules, MD-001–MD-003 and accessibility baseline. Performance targets provisionally accepted pending target-hardware verification.  
**Implementation:** NOT AUTHORIZED.

## Purpose and audience

A Filipino-first, story-led 2D historical decision simulation supporting Grade 7 Araling Panlipunan. The game encourages contextual reasoning about Philippine experiences of colonial rule. It supplements rather than replaces history lessons and does not claim measurable learning gains without an additional study.

## Historical coverage

Exactly three independently selectable playable stories:

1. **Spanish period — Polo y Servicios**.
2. **American period — Education Under American Rule**.
3. **Japanese occupation — Daily Life During the Japanese Occupation**.

These are approved **topics**, not factual storylines, character biographies, dates, quotes, decisions, or learning-competency mappings. Each needs verified source material and an appropriate educator's content review before release.

## Minimum complete chapter

Historical introduction/context → illustrated dialogue and situation/problem → one major decision → three response options → explicit choice confirmation → **one of three unique, visibly labeled hypothetical consequences** → shared, fixed and documented **“Ano ang Totoong Nangyari?”** explanation → one optional non-graded reflection → completion/replay.

Three chapters × one decision each = **3 decision points**. Three choices each = **9 possible consequences** overall. Different consequences do not create persistent branches or different factual history.

## Included application functions

- Main Menu: Start Game, Chapters, Instructions, Credits.
- All chapters unlocked at start.
- Simple illustrated narrative with readable character/dialogue labels, Next/Back for appropriate pre-decision scenes.
- Selection and confirmation of one of three responses.
- Correct matching outcome; documented history independent of selected option.
- Prompt-only reflection, no text field or response collection; Finish Chapter is available after displaying the prompt and alone awards completion.
- Chapter finished state, restart/replay, menu/chapters navigation.
- Current-page in-memory completion indicators; browser refresh/closure resets progress.
- Badges persist during menu navigation, chapter switching, replay and recovery, including abandoning a replay. Exit clears the active run; re-entry starts at Introduction. Restart returns to Introduction and requires confirmation if discarding a run.
- Canceling choice confirmation preserves its highlight. Confirm commits only once; a confirmed decision changes only through replay/restart. Back from first dialogue returns to Introduction; Back from Introduction returns to Chapters. Application Back is separate from browser history.
- Keyboard operation, visible focus, responsive layout, clear error states and reduced-motion respect.
- Local images/illustrations and credits/licenses. Decorative audio optional, not required for instructional completion.

## Technical environment and distribution

- Windows desktop/laptop Chrome and Edge are the required browsers.
- Responsive mobile browser layout is a secondary objective; equivalent local-file offline launch on Android/iOS is **not** guaranteed.
- Delivery ZIP contains all assets and source. Extracted `index.html` launches directly via `file://` and plays every scenario **without a server or network from the first launch**.
- Vanilla HTML/CSS/JS only; no required framework, build step, API, CDN, cloud database, login or backend.
- Runtime must avoid ESM imports / local fetch-based JSON loads that can fail under `file://`.
- Offline references/credits must be readable even when external links are unreachable.

## Excluded from this release

Movement maps, combat, inventory, quizzes/scored answers, permanent saves, student profiles, leaderboards, achievements, multiplayer, online collaboration, live generated AI dialogue, external APIs, downloadable asset packs, additional countries or scenarios, full language toggle, and in-game formal research questionnaires.

## Non-negotiable quality conditions

- Historical explanation is fixed per scenario, never altered by player choice.
- Distinguish visibly and verbally between **simulated consequences** and **documented history**.
- All student-facing history is sourced and reviewed; historical plausibility and historical evidence are different labels.
- No reflection answers or personal student details persist or leave the browser.
- Keyboard controls and plain text must allow progress even when images/audio are unavailable.
- Final ZIP must be verified offline on actual Windows target browsers, including all nine outcomes and all three explanatory segments.
- Development-only missing/unapproved chapters may show unavailable notices. Release requires all three approved chapters playable; an unavailable chapter fails acceptance. Startup failures must retain a visible fallback; chapter errors clear unsafe active state and preserve valid completion badges.

## Separate study responsibilities

Manuscript Chapter III calls for Agile development documentation, ISO/IEC 25010:2023 product quality evaluation, Grade 7 user game-experience evaluation, and educational acceptability review. These are separately conducted and documented; the game does not collect or fabricate formal questionnaire results. School permissions, consent/assent and evaluator selection remain the researchers' responsibility.

---

</details>

## Active CR-001 release scope — approved 2026-10-30

**OWNER APPROVED — ACTIVE TECHNICAL BASELINE. CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION.**

The owner formally approved the six-Yugto replacement and accepted the nine CR-001 specification amendments on 2026-10-30. Original three-scenario approval dated 2026-10-27 remains recorded above as superseded history. Exact historical scripts and educational validation remain pending.

### Approved release coverage

| Order | Scenario ID | Title |
|---|---|---|
| 1 | `ph-yugto-01-arrival` | Pagdating ng mga Espanyol (1521) |
| 2 | `ph-yugto-02-policies` | Patakarang Kolonyal |
| 3 | `ph-yugto-03-economy-society` | Epekto sa Ekonomiya at Lipunan |
| 4 | `ph-yugto-04-responses` | Pagtugon ng mga Mamamayan |
| 5 | `ph-yugto-05-nationalism` | Pag-usbong ng Nasyonalismong Pilipino |
| 6 | `ph-yugto-06-japanese-imperialism` | Imperyalismong Hapones (1941–1945) |

These six Yugto replace the original three release slots. Education Under American Rule is removed from active release scope and must not become a seventh scenario. Yugto 4 uses Version A — Broad Forms of Resistance only; do not combine Versions B/C. Polo y Servicios and Japanese daily-life material may inform reviewed content where appropriate, but the former scenario IDs must not be silently relabeled as new stories. Reference: `Reference Materials.docx`; provenance and unresolved text are in `SCENARIO_CONTENT_SPEC.md`.

### Required minimum release and retained boundaries

- All six Yugto accessible without locking; numbering gives recommended order, not prerequisites.
- Each: context → narration/character dialogue → one decision → exactly three choices → explicit confirmation → one of three distinct labeled hypothetical consequences → one fixed sourced historical explanation → one prompt-only reflection → Finish → completion/replay.
- Total: six decisions, eighteen mappings, six fixed explanations, six reflection prompts. No persistent or cross-Yugto branching.
- Preserve P-001–P-007 and MD-001–MD-003, with P-006's release count now six. Preserve cancellation/highlight, single commit, bounded Back, in-page restart confirmation, fresh re-entry, session badge retention, reload reset, focus/accessibility, privacy and recovery rules. Start opens selection; Decision Back returns to the last narrative slide with pending highlight retained. Finish alone awards completion after reflection display; replay/restart alone can change a confirmed choice.
- Permit narration and character dialogue; Filipino-first, with suitable explained English terminology. Do not invent conversations to satisfy a speaker field.
- Keep vanilla HTML5/CSS3/JavaScript, classic scripts, bundled local data/resources, no backend/database/network dependency, first-launch Windows Chrome/Edge `file://` operation, desktop-first responsive layout and secondary mobile-layout acceptance.
- Keep final visual artwork integration deferred. Text-compatible placeholders/fallbacks support development; approved final asset selection, licensing, and affected regression precede release acceptance.
- Do not adopt additional countries, cross-country comparison objectives, expanded menu features, reflection input/state, scores, achievements, accounts, persistence, or mandatory audio from the reference.
- Development unavailable notices are allowed; final acceptance requires all six reviewed scenarios playable. Reference selection is not historical/curriculum approval. The common factual segment is titled “Ano ang Totoong Nangyari?” and is identical across a Yugto's three paths.

Active decisions and gates: `DECISIONS_AND_GATES.md`. Remaining effort is provisionally 172–332 combined person-hours in `ROADMAP_AND_BACKLOG.md`; the old 6–8-week target is historical, not a six-Yugto commitment. The product remains a Grade 7 supplementary resource, not evidence of improved learning outcomes. Formal research permissions, instruments and results remain separate from gameplay and technical QA.
