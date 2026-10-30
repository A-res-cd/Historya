# HISTORYA — Historical Content Contract, Scenario Slots and Review

**CR-001: OWNER APPROVED — ACTIVE SIX-YUGTO CONTRACT (2026-10-30).** Approved identities/structure and six unvalidated content records follow the historical section. Scope approval does not approve exact scripts, claims, objectives or curriculum matches. All script material remains DRAFT — NOT APPROVED FOR STUDENT RELEASE. No runtime content is changed.

<details>
<summary>SUPERSEDED HISTORICAL BASELINE — approved 2026-10-27, superseded 2026-10-30</summary>

The former three content slots, blank approval ledger and review instructions below are retained as historical records, not active release slots.

**Status:** Three themes approved; **no complete historical scripts or competency matches approved yet**. These are empty planning slots, not game content. This file is an authoring/review checklist—not an instruction for an AI to fabricate history.

## 1. Approved scenario slots

| ID | Period | Approved theme | Precise historical event / objective / competency | Content approval |
|---|---|---|---|---|
| `spanish-polo` | Spanish colonial era | Polo y Servicios | **TO BE REVIEWED** with AP educator | PENDING |
| `american-education` | American colonial era | Education Under American Rule | **TO BE REVIEWED** with AP educator | PENDING |
| `japanese-daily-life` | Japanese occupation | Daily Life During the Japanese Occupation | **TO BE REVIEWED** with AP educator | PENDING |

**Critical curriculum note:** A Philippines-only simulation may support selected Grade 7 discussions without covering every Southeast Asian comparison competency. Do not manufacture a Grade 7 competency code or misattribute the American/Japanese topics to a Grade 7 standard without inspecting the applicable MATATAG guide and obtaining an educator's explicit mapping/justification.

## 2. Per-scenario content contract (fields, not code)

| Field | Requirement | Review need |
|---|---|---|
| Scenario ID | Stable unique ID from the table | Technical validation |
| Display title and historical period | Filipino-first and grade-appropriate | Educational review |
| Learning objective | One clear what-students-should-examine statement | Educator approves |
| Competency mapping | Verbatim competency/reference where applicable; otherwise transparent supplementary-position explanation | Educator verifies |
| Historical scope | Time/place/policy/actors with sufficient source support | Historian/AP review |
| Sources | Full title/author/date/publisher and relevant page/section or credible reference; optional URL | Source verification |
| Intro/context | Historically accurate setup (short) | Content review |
| Dialogue slides | Fictional scenario clearly framed as illustrative where characters/events are fictional | Historical plausibility & age appropriateness |
| Decision question | One dilemma that demands reasoning, not basic memorization | Educational review |
| Choice A/B/C | Three plausible distinct responses | Content/ethics review |
| Consequence A/B/C | Exactly three different labeled **hypothetical** outcomes corresponding to options | Plausibility, consistency and separation check |
| Documented explanation | **One fixed** source-grounded account; same no matter choice | Factual verification |
| Reflection | One optional, non-graded question supporting reflection | Age and clarity review |
| Asset IDs/credits | Background/character images with licensing and captions | Permissions review |
| Review state | DRAFT / NEEDS_REVIEW / APPROVED_FOR_RELEASE | Recorded by humans, with dated approval |
| Content version and approval reference | Unique reviewed version, approval record identifier, reviewer name/role and date | Bundled version must match actual human approval |

## 3. Script-writing constraints

- One decision per chapter and exactly three responses. Avoid added hidden decisions, quests, scoring or permanently diverging timelines.
- Intro and dialogue must give enough context to consider the choices while not imposing the outcome in advance.
- **Every consequence explicitly says it is hypothetical**; make clear a child's choice does not change the established past.
- The `Ano ang Totoong Nangyari?` explanation describes documented history supported by checkable claims, not speculative alternatives.
- Use original fictional dialogue rather than unsupported quotes attributed to named historical figures.
- Cite sources for factual dates, policies and claims; explain controversial interpretations responsibly and avoid flattening complex communities into caricatures.
- Protect student safety and age-appropriateness: occupation, coercion and wartime harms deserve careful non-sensational treatment.
- Filipino text is preferred, with explained English history terms when suitable; use consistent spelling/terminology.
- One reflection prompt per chapter; no grades or implied correct moral answer from a single choice.
- Reflection is prompt-only, with Finish Chapter; no typed-response field or state.
- No external web/media dependencies during gameplay. Reference metadata must remain visible offline.

## 4. Content creation and review workflow

1. **Assign author and qualified AP/history reviewer**. Capture names/roles in the school's internal records; no invented approvals.
2. **Select exact situation** within each approved theme. Confirm its relevance to intended lesson and actual curriculum (or explain supplementary status).
3. **Build a source ledger** pairing each factual claim with a reliable reference and locator. Online-only hyperlinks are inadequate for offline learners; include text metadata.
4. **Draft scenario**: context, short narrative slides, dilemma, three choices, three hypothetical consequences, one sourced factual segment, one reflection.
5. **Run educator review** of factual accuracy, plausibility, Grade 7 readability, sensitivity, objective alignment and alternatives.
6. **Revise, then record human sign-off** (name/role/date/version/source ledger). AI may summarize changes but cannot self-approve content.
7. **Only approved scripts become student-facing release data** once Phase D implementation is authorized. A draft used in a developer-only test must be visibly marked placeholder and never represented as approved history.
8. **If material changes**, reopen review; previous approval does not automatically cover changed history/choice consequences.

### Technical validation versus historical approval

Startup and chapter-entry validation check the three unique scenario IDs and assigned periods; nonempty objective, curriculum reference or approved supplementary justification, context and dialogue; one decision; exactly three unique choice IDs; exactly one nonempty consequence per choice with no duplicates/orphans; one factual explanation with references; one reflection prompt; recognized review state, content version and approval reference. Consequences must differ within each chapter. These structural checks do not establish truth or educator approval.

Before release, compare each bundled content version with its actual signed review record. The record must cover source-to-claim verification, objective/curriculum relevance, fictional responses, hypothetical consequences, factual explanation, language/readability, images and attribution. Record reviewer name or accountable role, date and approval identifier. No AI may fabricate the record or set approval merely to satisfy validation.

Missing/unapproved required content enters a recoverable unavailable/error view during development; all three must be approved and playable in the release. Developer fixtures must remain isolated and visibly labeled `DRAFT — NOT APPROVED FOR STUDENT RELEASE`; they cannot satisfy TASK-009 or release acceptance. Missing optional media may fall back to readable text, but a missing factual segment cannot be replaced with invented history.

| Scenario ID | Bundled content version | Reviewed version | Approval reference | Reviewer name/role | Date | Result |
|---|---|---|---|---|---|---|
| `spanish-polo` | PENDING | PENDING | PENDING | Unassigned | PENDING | REQUIRES EDUCATOR VALIDATION |
| `american-education` | PENDING | PENDING | PENDING | Unassigned | PENDING | REQUIRES EDUCATOR VALIDATION |
| `japanese-daily-life` | PENDING | PENDING | PENDING | Unassigned | PENDING | REQUIRES EDUCATOR VALIDATION |

## 5. Suggested human review checklist

- [ ] The named theme and time period correspond to the proposed story.
- [ ] Exact curricular objective and scope are approved or their limitations are plainly stated.
- [ ] Every historical claim is traceable to reputable evidence with readable source metadata.
- [ ] The fictitious situation is clearly not presented as a verbatim historical record.
- [ ] Each choice is meaningful, distinct and plausible within the historical constraints.
- [ ] Each outcome is hypothetical and not misleading about what actually occurred.
- [ ] The fixed explanation is accurate and identical across all branches.
- [ ] Wording, images and consequences suit Grade 7 learners.
- [ ] Reflection prompts understanding without grading or blame.
- [ ] Licenses, attributions and copyright restrictions are documented.
- [ ] Reviewer name/role/date/version recorded; release approval is explicit.

## 6. Example review/claim register (blank template, not populated evidence)

| Scenario ID | Claim ID | Claim to verify | Source metadata + locator | Reviewer | Status | Date |
|---|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | UNVERIFIED | TBD |

The original `Historyav9-2.docx` contains research rationale, not finished gameplay scripts. It also retains multi-country text that must be reconciled by the researchers; do not treat those passages as game content requirements.

---

</details>

## 7. Active CR-001 six-record content contract — approved 2026-10-30

**OWNER APPROVED — ACTIVE TECHNICAL CONTRACT. CR-001 APPROVAL DOES NOT AUTHORIZE CODE IMPLEMENTATION.**

**All six scripts/records: DRAFT — NOT APPROVED FOR STUDENT RELEASE; REQUIRES EDUCATOR VALIDATION.** These are documentation records with reference-derived summaries, not finished scripts. Missing exact text stays pending. The original slots/ledger above are superseded historical records. American education is removed from active release and is not a seventh scenario.

| Chronological position | Approved scenario ID | Approved title |
|---|---|---|
| 1 | `ph-yugto-01-arrival` | Pagdating ng mga Espanyol (1521) |
| 2 | `ph-yugto-02-policies` | Patakarang Kolonyal |
| 3 | `ph-yugto-03-economy-society` | Epekto sa Ekonomiya at Lipunan |
| 4 | `ph-yugto-04-responses` | Pagtugon ng mga Mamamayan |
| 5 | `ph-yugto-05-nationalism` | Pag-usbong ng Nasyonalismong Pilipino |
| 6 | `ph-yugto-06-japanese-imperialism` | Imperyalismong Hapones (1941–1945) |

All six independently accessible/unlocked. Numbering is recommended order, not mandatory progression. Yugto 4 narrative basis: Version A — Broad Forms of Resistance only. Total six decisions/eighteen mappings/six explanations/six prompts, no permanent cross-Yugto branches.

### 7.1 Reference provenance and transcription rules

Source: client-provided `Reference Materials.docx` in project root. Its narrative screens are embedded images. Locators below refer to internal DOCX ZIP entries, not extracted application assets or stable printed page numbers. Relationship IDs are from `word/_rels/document.xml.rels`; image links occur in `word/document.xml`.

| Purpose / Yugto | Internal image locator | Relationship | Panel locator |
|---|---|---|---|
| Six-Yugto campaign overview | `word/media/image4.jpeg` | `rId8` | Campaign's six-item Yugto list |
| 1 | `word/media/image5.jpeg` | `rId9` | Numbered screens 1 event, 2 decision, 3 A consequence, 4 B consequence, 5 C consequence, 6 history, 7 reflection |
| 2 | `word/media/image6.jpeg` | `rId10` | Same numbered 1–7 sequence for Patakarang Kolonyal |
| 3 | `word/media/image7.jpeg` | `rId11` | Same numbered 1–7 sequence for economic/social effects |
| 4 Version A | `word/media/image8.jpeg` | `rId12` | Seven panels for Pagtugon ng mga Mamamayan; event heading Pag-usbong ng Paglaban |
| 5 | `word/media/image9.jpeg` | `rId13` | Only panels labeled Yugto 5 / Pag-usbong ng Nasyonalismong Pilipino; numbered 1–7 |
| 6 | `word/media/image10.jpeg` | `rId14` | Only panels labeled Yugto 6 / Imperyalismong Hapones; numbered 1–7 |

Images 9/10 also contain alternative Yugto 4 panels. Do not import them into Version A, Yugto 5 or Yugto 6. Whole-image OCR can interleave adjacent stories; transcription must follow identified panel labels.

#### Version A approved narrative basis — exact text unconfirmed

Selected source: `word/media/image8.jpeg` (1431 × 477 pixels), `rId12`. Locate:

1. **Historical Event Screen:** Pagtugon ng mga Mamamayan / Pag-usbong ng Paglaban.
2. **Decision Making Screen:** broad responses; A armed struggle, B writing/education, C dialogue/petitions.
3. **Simulated Consequence Screen A:** armed-struggle branch.
4. **Simulated Consequence Screen B:** writing/education branch.
5. **Simulated Consequence Screen C:** reform through dialogue/petitions branch.
6. **Historical Explanation Screen:** Ano ang Totoong Nangyari?
7. **Reflection Screen:** Pag-isipan Natin.

These panel descriptors are locators/paraphrases, not a verbatim approved transcription. Version A is OWNER APPROVED AS NARRATIVE BASIS under CR-001, not historically validated or word-for-word confirmed. Versions B (tax-revolt/secret-society framing, image 9) and C (alternative uprising/reform/neutrality framing, image 10) are excluded; do not consolidate them.

#### Transcription issue register

| Gap | Affected material | Required resolution | Status |
|---|---|---|---|
| TXT-01 | All six exact event/decision/choice/consequence/history/reflection texts | Client-confirmed text or clearer source; panel-by-panel comparison | PENDING |
| TXT-02 | Version A fine text, especially consequence bullets, named examples/dates in history, reflection questions | Confirm each of image 8's seven panels; do not repair uncertain OCR by guessing | PENDING |
| TXT-03 | Image 9/10 interleaved alternative Yugto 4 and intended Yugto 5/6 | Separate panels by title/number before confirmation | PENDING |
| TXT-04 | Reference reflection fields and potentially multiple reflection questions | Confirm one prompt per Yugto, retain prompt-only UI; no field/input/state imported | PENDING |
| TXT-05 | Title variation for Yugto 3; exact settings/date spans for Yugto 2–5 | Use owner-specified title; obtain reviewed script-specific settings | PENDING |

OCR was used only as an inspection aid. No OCR paragraph is approved release text. Client narrative confirmation and educator historical/curricular validation are separate records. Required corrections need a tracked client/reviewer disposition; no unsourced factual repair or invented quotation.

### 7.2 Shared record requirements

Each record has one major decision; exactly three distinct responses with unique IDs; three corresponding distinct labeled hypothetical consequences; one shared fixed explanation; one prompt-only reflection. Each needs source-to-claim locators, approved objective/curriculum reference or supplementary justification, version-specific human review, and optional local assets/credits. Narration and character dialogue are both permitted; a narrator label may fill the existing speaker role without invented speech. Preserve established confirmation/navigation/session rules.

| Required field | Active contract / validation |
|---|---|
| Identity/title/order/period | Exactly the six approved unique IDs above, matching slot/theme/period; exact setting metadata human-reviewed |
| Objective/curriculum | Nonempty approved objective, verified competency reference or explicit supplementary justification; no invented code |
| Historical scope/sources | Time/place/actors/policies, source title/author/date/publisher/locator and claim linkage; URLs optional, offline metadata mandatory |
| Introduction/narrative | Nonempty context and one or more narration/dialogue slides; stable slide IDs; narrator or speaker label, no fabricated quotation |
| Decision/choices/outcomes | One question; three unique responses; one distinct nonempty labeled hypothetical consequence per choice; no missing/duplicate/orphan mapping |
| Fixed history | One common “Ano ang Totoong Nangyari?” record with valid source references, independent of choice |
| Reflection | One prompt only; no text-entry, answer state, submission, assessment or score |
| Assets/credits | Optional local background/portrait references, alt text and creator/source/license attribution; no external runtime dependency |
| Review/version | DRAFT / NEEDS_REVIEW / APPROVED_FOR_RELEASE; content version, genuine approval reference, reviewer/accountable role and date matching actual signed record |

Before student release, obtain client-confirmed transcription, source-to-claim review, outcome plausibility/sensitivity/readability review, educator mapping or supplementary justification, then exact-version human sign-off. Reopen relevant reviews after material edits. Structural validation only checks completeness/linkage, not truth, curriculum fit, licensing or authenticity. All six reviewed versions must be playable at release; unavailable notices are development-only. Isolated synthetic fixtures cannot satisfy integration/release gates. Never replace missing history with invented text or set approval flags merely to pass validation.

The objectives below are planning proposals, not confirmed competencies. Historical descriptions are reference-derived framing requiring review. No bibliography or competency code is asserted. Do not assign APPROVED_FOR_RELEASE or create matching approval metadata merely to pass validation.

### 7.3 Record 1 — `ph-yugto-01-arrival`

- **Position/title:** 1 — Pagdating ng mga Espanyol (1521).
- **Provenance:** image 5 / rId9, panels 1–7; overview image 4.
- **Period/setting:** proposed arrival/contact-period label; reference places a local-leader dilemma around 1521. Exact location, actor relationships and dates require source review.
- **Proposed learning objective:** examine different local responses to arriving foreigners and distinguish possible consequences from documented events.
- **Context/narration/dialogue:** event context from panel 1; exact text and any narrator label PENDING client confirmation. No invented dialogue.
- **Decision/responses:** panel 2; planning summary only: A alliance, B neutrality, C refusal/resistance. Exact question/wording PENDING.
- **Consequences:** panels 3/4/5 supply separate A/B/C hypothetical branches; all three exact texts PENDING confirmation and plausibility review.
- **Fixed history:** panel 6; exact account, dates, named actors and source locators PENDING factual review; shared across all choices.
- **Reflection:** one prompt selected/confirmed from panel 7, text PENDING; no input.
- **Source-to-claim needs:** arrival date/place, local encounters/alliances and historical explanation; bibliographic evidence/locators NOT PROVIDED.
- **Curriculum/review/version approval:** PENDING educator mapping or supplementary justification; DRAFT; proposed documentation record `CR-001-record-01-draft-1`, not a runtime approved content version. Reviewer/date/approval reference/bundled version all PENDING.

### 7.4 Record 2 — `ph-yugto-02-policies`

- **Position/title:** 2 — Patakarang Kolonyal.
- **Provenance:** image 6 / rId10, panels 1–7.
- **Period/setting:** Spanish-colonial policies; exact locality/date and learner role PENDING. Do not equate encomienda, tribute and forced labor without reviewed distinctions.
- **Proposed learning objective:** examine how colonial institutions shaped obligations and available responses.
- **Context/narration/dialogue:** panel 1's policy framing; exact text/terms PENDING confirmation and review.
- **Decision/responses:** panel 2 centers on encomienda; summary A accept, B negotiate, C reject/resist. Exact role, dilemma and three option texts PENDING.
- **Consequences:** panels 3/4/5, mapped A/B/C; exact separate hypothetical texts PENDING; review depiction of coercion/benefits and who holds which rights.
- **Fixed history:** panel 6; policy definitions, chronology and claims PENDING verification; one shared explanation.
- **Reflection:** one prompt from panel 7, wording PENDING; no input.
- **Source-to-claim needs:** institutional definitions, obligations, chronology, power relationships and claimed effects; sources/locators NOT PROVIDED.
- **Curriculum/review/version approval:** PENDING educator mapping or supplementary justification; DRAFT; `CR-001-record-02-draft-1`; reviewer/date/approval reference/bundled version PENDING.

### 7.5 Record 3 — `ph-yugto-03-economy-society`

- **Position/title:** 3 — Epekto sa Ekonomiya at Lipunan (owner-approved title).
- **Provenance:** image 7 / rId11, panels 1–7; overview uses a shorter title.
- **Period/setting:** Spanish-colonial economic/social context; exact time/place and affected community PENDING. Reference mentions labor/trade/products; avoid collapsing separate institutions/eras.
- **Proposed learning objective:** examine unequal economic/social effects of colonial policies using sourced examples.
- **Context/narration/dialogue:** panel 1; exact narration/terms PENDING client and historical review.
- **Decision/responses:** panel 2; summary A cooperate/engage, B seek change, C oppose policy. Exact learner role, policy and option texts PENDING.
- **Consequences:** panels 3/4/5, three distinct hypothetical texts PENDING; review whether claimed reforms/results are plausible rather than guaranteed.
- **Fixed history:** panel 6; trade chronology, product relationships and effects PENDING evidence; shared across branches.
- **Reflection:** one prompt from panel 7, wording PENDING; no input.
- **Source-to-claim needs:** trade routes/periods, product exports, forced-labor relations and social effects; sources/locators NOT PROVIDED. Separate this analytical focus from Yugto 2's policy definitions.
- **Curriculum/review/version approval:** PENDING educator mapping or supplementary justification; DRAFT; `CR-001-record-03-draft-1`; reviewer/date/approval reference/bundled version PENDING.

### 7.6 Record 4 — `ph-yugto-04-responses` — Version A only

- **Position/title:** 4 — Pagtugon ng mga Mamamayan. **Narrative basis:** Version A — Broad Forms of Resistance only.
- **Provenance:** image 8 / rId12, seven panels identified in section 7.1; no text from images 9/10's alternative Yugto 4.
- **Period/setting:** responses to Spanish colonial rule across examples; precise chronological/geographic boundaries PENDING. Do not imply all examples occur in one contemporaneous community.
- **Proposed learning objective:** compare armed struggle, writing/education and petitions as historically contextualized responses, without presenting a single morally scored answer.
- **Context/narration/dialogue:** panel 1 / Pag-usbong ng Paglaban; exact narrative and any speaker label PENDING. Broad forms are the approved narrative basis, not a validated factual script.
- **Decision/responses:** panel 2; A armed struggle, B writing/education, C dialogue/petitions. Exact dilemma, roles and three texts PENDING client-confirmed transcription.
- **Consequences:** panels 3/4/5 respectively; all three exact texts/bullets PENDING confirmation, plausibility, sensitivity and age review. Do not borrow B/C variant outcomes or add another decision.
- **Fixed history:** panel 6; named people, events/dates and distinctions between revolt, propaganda and petitions PENDING evidence. One shared explanation, not a winner evaluation.
- **Reflection:** one prompt selected from panel 7; exact wording PENDING; no input or response state.
- **Source-to-claim needs:** causes/forms of resistance, named examples, chronology and relationship to independence; sources/locators NOT PROVIDED.
- **Curriculum/review/version approval:** PENDING educator mapping or supplementary justification; DRAFT; `CR-001-record-04A-draft-1`; reviewer/date/approval reference/bundled version PENDING. Version A selection is recorded separately from these approvals.

### 7.7 Record 5 — `ph-yugto-05-nationalism`

- **Position/title:** 5 — Pag-usbong ng Nasyonalismong Pilipino.
- **Provenance:** image 9 / rId13, only Yugto 5 panels 1–7, excluding adjacent Yugto 4 tax-revolt layout.
- **Period/setting:** nationalist awakening in Spanish-colonial context; exact dates/places/actors PENDING review.
- **Proposed learning objective:** examine how ideas, education, publication and organization contributed to nationalist consciousness.
- **Context/narration/dialogue:** panel 1; exact text about social groups/ideas PENDING. Keep analytical focus distinct from Yugto 4's comparison of response forms.
- **Decision/responses:** panel 2; summary A write/circulate works, B establish publication/educational activity, C organize a nationalist movement. Exact distinctions/wording PENDING; ensure choices remain distinct.
- **Consequences:** panels 3/4/5; three corresponding hypothetical texts PENDING client confirmation and plausibility review.
- **Fixed history:** panel 6; named figures, publication/education claims and chronology PENDING source verification; shared explanation.
- **Reflection:** one prompt from panel 7, wording PENDING; no input.
- **Source-to-claim needs:** actors, ideas, movements, dissemination and chronology; sources/locators NOT PROVIDED.
- **Curriculum/review/version approval:** PENDING educator mapping or supplementary justification; DRAFT; `CR-001-record-05-draft-1`; reviewer/date/approval reference/bundled version PENDING.

### 7.8 Record 6 — `ph-yugto-06-japanese-imperialism`

- **Position/title:** 6 — Imperyalismong Hapones (1941–1945).
- **Provenance:** image 10 / rId14, only Yugto 6 panels 1–7; exclude alternative Yugto 4 panels in the same image.
- **Period/setting:** Japanese invasion/occupation, 1941–1945 as reference framing; exact dates/locality/learner role PENDING review.
- **Proposed learning objective:** examine constrained wartime responses and civilian consequences while distinguishing simulation from documented occupation history.
- **Context/narration/dialogue:** panel 1; exact invasion/occupation chronology PENDING confirmed transcription and factual review.
- **Decision/responses:** panel 2; A resistance, B collaboration, C neutrality/daily survival. Exact question/wording PENDING; review coercion and avoid rewarding harmful conduct.
- **Consequences:** panels 3/4/5; three separate hypothetical texts PENDING; no implication that neutrality guarantees safety or collaboration guarantees benefit.
- **Fixed history:** panel 6; invasion, occupation governance, resistance, wartime hardship and end-of-war claims PENDING evidence; one shared explanation.
- **Reflection:** one prompt from panel 7, wording PENDING; no input.
- **Source-to-claim needs:** dates, civilian experience, occupation institutions and resistance claims; sources/locators NOT PROVIDED.
- **Curriculum/review/version approval:** PENDING educator mapping or supplementary justification; DRAFT; `CR-001-record-06-draft-1`; reviewer/date/approval reference/bundled version PENDING.

### 7.9 Pending claim and version-specific approval registers

| Scenario ID | Claim-group locator | Evidence required | Source / locator | Reviewer / status |
|---|---|---|---|---|
| `ph-yugto-01-arrival` | image 5 panels 1/6 | Arrival/encounter chronology and named actors | NOT PROVIDED | Unassigned / UNVERIFIED |
| `ph-yugto-02-policies` | image 6 panels 1/6 | Policy definitions/obligations/chronology | NOT PROVIDED | Unassigned / UNVERIFIED |
| `ph-yugto-03-economy-society` | image 7 panels 1/6 | Trade/labor/products/social effects | NOT PROVIDED | Unassigned / UNVERIFIED |
| `ph-yugto-04-responses` | image 8 panels 1/6 | Forms/causes/examples of resistance | NOT PROVIDED | Unassigned / UNVERIFIED |
| `ph-yugto-05-nationalism` | image 9 Yugto 5 panels 1/6 | Nationalist ideas/actors/movements | NOT PROVIDED | Unassigned / UNVERIFIED |
| `ph-yugto-06-japanese-imperialism` | image 10 Yugto 6 panels 1/6 | Occupation chronology/experiences | NOT PROVIDED | Unassigned / UNVERIFIED |

Expand each group into individual claims only after text confirmation; also review factual assertions within context, choices and consequences. Reference-image provenance is not a substitute for historical sources.

| Scenario ID | Unvalidated record version | Client transcription version | Human-reviewed release version | Approval reference / reviewer / date | Bundled version | Status |
|---|---|---|---|---|---|---|
| `ph-yugto-01-arrival` | CR-001-record-01-draft-1 | PENDING | PENDING | PENDING / Unassigned / PENDING | NOT BUNDLED | REQUIRES EDUCATOR VALIDATION |
| `ph-yugto-02-policies` | CR-001-record-02-draft-1 | PENDING | PENDING | PENDING / Unassigned / PENDING | NOT BUNDLED | REQUIRES EDUCATOR VALIDATION |
| `ph-yugto-03-economy-society` | CR-001-record-03-draft-1 | PENDING | PENDING | PENDING / Unassigned / PENDING | NOT BUNDLED | REQUIRES EDUCATOR VALIDATION |
| `ph-yugto-04-responses` | CR-001-record-04A-draft-1 | PENDING | PENDING | PENDING / Unassigned / PENDING | NOT BUNDLED | REQUIRES EDUCATOR VALIDATION |
| `ph-yugto-05-nationalism` | CR-001-record-05-draft-1 | PENDING | PENDING | PENDING / Unassigned / PENDING | NOT BUNDLED | REQUIRES EDUCATOR VALIDATION |
| `ph-yugto-06-japanese-imperialism` | CR-001-record-06-draft-1 | PENDING | PENDING | PENDING / Unassigned / PENDING | NOT BUNDLED | REQUIRES EDUCATOR VALIDATION |

Material edits reopen relevant client/historical/curriculum review. Assets have separate original/licensed-source and attribution review; final UI/art integration is deferred to TASK-022, then exact bundled text/assets are reconciled before release. Neither an internal draft-record version nor passing technical validation is approval. TASK-022 and all content integration/corrective/testing tasks remain NOT AUTHORIZED.
