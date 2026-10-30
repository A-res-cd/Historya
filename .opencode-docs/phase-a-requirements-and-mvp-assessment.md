# HISTORYA — Phase A Assessment

**Document status:** Analysis and proposals for discussion; not an approved scope or technology decision.

**Authorization:** The owner authorized creation of this planning document and `.opencode-docs/`. This is Phase B documentation permission only; implementation remains unauthorized.

## Executive assessment

**A Philippines-only HISTORYA is plausible within 6–8 weeks if it uses a small, tightly bounded narrative-choice format, simple visuals, and promptly reviewed historical content.** A movement-based game, deep branching, or extensive custom artwork would make that schedule substantially less dependable.

**PROPOSED recommendation:** a story-based historical simulation using **HTML/CSS/vanilla JavaScript**, with short choice-dependent hypothetical outcomes followed by a fixed, source-grounded historical explanation and reflection. This recommendation remains subject to owner approval.

Reviewed: `AGENTS.md`, `OPENCODE_PLANNING.md`, `CODEX_IMPLEMENTATION.md`, and the text of `Historyav9-2.docx`. Manuscript references below use section names and extracted paragraph numbers rather than page numbers.

## 1. Confirmed requirements, proposals, and unresolved decisions

“Confirmed” manuscript items below mean **established research intent**, not approval of a final implementation scope.

| ID | Requirement / issue | Source | Status | Why it matters | Approval action |
|---|---|---|---|---|---|
| R1 | Philippines-only geographical scope | Current owner/client instruction | **CONFIRMED** | Supersedes the manuscript’s multi-country promises | Researchers reconcile manuscript wording |
| R2 | Grade 7 Araling Panlipunan; supplementary learning resource | Manuscript, Background and Conceptual Framework | **CONFIRMED** | Determines reading level and instructional purpose | Verify actual classroom context |
| R3 | Context → problem → choice → hypothetical consequence → documented explanation → reflection | Manuscript, Historical Simulation and Game Design | **CONFIRMED** | Defines the educational experience | Approve its specific interaction design |
| R4 | Simulated outcomes must remain distinct from documented history | Manuscript, P139 and P214 | **CONFIRMED** | Prevents misleading historical conclusions | Review both hypothetical and factual content |
| R5 | Spanish colonial, American colonial, and Japanese occupation content | Manuscript, P47 and P175 | **UNRESOLVED** as final coverage | Research intent names these areas, but exact playable coverage is unapproved | Select periods, events, and minimum count |
| R6 | MATATAG Grade 7 competency alignment | Manuscript, P46 and P208 | **UNRESOLVED** at scenario level | No verified scenario-to-competency mapping is supplied | Educator verifies applicable curriculum and objectives |
| R7 | Narrative interface, shallow branching, simple visuals | This assessment | **PROPOSED** | Limits authoring and technical workload | Owner approves gameplay |
| R8 | Reflection type, assessment, scoring, restart, and saving | Planning brief; manuscript lacks detailed mechanics | **UNRESOLVED** | Changes interface, state, privacy, and testing requirements | Define required behavior |
| R9 | Screens, onboarding, language, and accessibility targets | Manuscript, interface/accessibility requirements | **UNRESOLVED** in detail | Essential for Grade 7 usability | Approve screen flow and language |
| R10 | Stack, devices, offline behavior, distribution, and hardware baseline | Owner instruction and planning brief | **UNRESOLVED** | Determines deployment and compatibility work | Select one delivery environment |
| R11 | Agile development and three separate evaluation areas | Manuscript, Chapters I–III | **CONFIRMED** | Requires iteration records and distinct evaluation evidence | Assign evidence and review responsibilities |
| R12 | Team experience, weekly availability, assets, and reviewer turnaround | Not established in reviewed materials | **UNRESOLVED** | Prevents a defensible delivery commitment | Confirm capacity before fixing a deadline |

## 2. Manuscript gaps and inconsistencies

### Geographical scope needs consistent revision

The manuscript is partly updated already:

- **Still Southeast Asia-focused:** title; Background, P33 and P37; Conceptual Framework introduction, P45; Statement of the Problem, P58; Significance, P88–P95.
- **Explicitly promises country comparisons:** P90 names the Philippines, Indonesia, Vietnam, and Myanmar.
- **Literature synthesis still claims a comparative Southeast Asian contribution:** P127–P128.
- **Already Philippines-focused:** historical inputs, P47; definitions, P99; Philippine history discussion, P175; later synthesis and methodology.

**Recommendation:** researchers should reconcile the title, objectives, significance, claimed contribution, framework, and evaluation materials with Philippines-only coverage. Broader regional literature can remain relevant background; it should not imply additional playable countries.

### Other issues requiring researcher review

1. **ISO edition mismatch.** “Software Quality” in the Definition of Terms, P109, cites **ISO/IEC 25010:2011**, while the research questions, literature, and methodology use **2023 and its nine characteristics**.
2. **Research Question 1 analysis structure differs across sections.** The Statement of the Problem, P60–P65, organizes development around five Agile activities. The analysis section, P307, instead organizes it around five product components. These can coexist, but the methodology should explain their relationship—for example, using Agile activities as the primary structure and product components as traceable outputs.
3. **Research intent is not a playable content specification.** The manuscript does not supply approved scenario scripts, complete decision maps, verified competency mappings, or final assessment behavior.
4. **Evaluation logistics remain partly open.** The manuscript specifies **ten IT experts** as its planned technical evaluator group, P230. Student and educational-evaluator counts remain to be determined, P236 and P242. These are manuscript plans, not evidence that recruitment or approvals have occurred.
5. **Language and session length are unspecified.** A Filipino section title does not establish the language of the whole game. The intended classroom play duration also needs agreement.

## 3. Gameplay alternatives

These are relative planning judgments, assuming comparable content coverage.

| Format | Educational fit and replayability | Production and technical workload | Explainability / accessibility | 6–8-week risk |
|---|---|---|---|---|
| **Story-based / visual novel** | Strong fit for contextual decisions; replay can compare responses | Low–moderate; reusable screens and limited illustrations | Straightforward logic; text and keyboard interaction are comparatively easy to support | **Lowest** |
| **Point-and-click situation** | Useful when examining evidence or scene details supports reasoning | Moderate; hotspots, scene artwork, interaction states, and discoverability checks | Manageable, but hotspots need labels and keyboard alternatives | **Medium** |
| **Simple 2D movement** | Useful only if movement contributes to the learning objective | Highest; movement, collision, scenes, animation, camera/input, and additional testing | More systems to explain; additional motor/input barriers | **Highest**, especially for beginners |

### Recommended format — PROPOSED

Use a **story-based simulation with shallow branches that rejoin**:

> Historical context → situation → meaningful response → response-specific hypothetical outcome → shared documented-history explanation → reflection.

This supports historical decision-making when learners must consider constraints, perspectives, and implications. The choices should not simply disguise factual recall questions.

A meaningful choice does not require a large branching story. Different consequences can be educationally valuable while all paths still reach the same documented historical record. Unity does not automatically improve learning quality, and point-and-click interaction does not inherently require Unity.

## 4. HTML/CSS/JavaScript versus Unity/C#

**Team experience with both options is UNKNOWN.** The comparison assumes a narrative-focused MVP and must be revisited if actual experience strongly favors Unity.

| Criterion | HTML/CSS/vanilla JavaScript | Unity/C# |
|---|---|---|
| Learning curve | Smaller toolchain for a screen-based game; depends on existing web skills | Requires editor, UI, C#, project, asset, and build familiarity |
| First runnable slice | Likely faster for a narrative interface | More setup unless the team is already proficient |
| Context, choices, consequences, reflection | Natural fit for document-style interfaces | Feasible, but adds engine/UI setup |
| Native 2D movement and effects | Possible, with additional work | Strong built-in scene and animation workflows |
| Debugging and handoff | Browser tools and text-based files are relatively accessible | Editor/runtime/build knowledge required; scene and asset merging needs care |
| Deployment | Static hosting or a deliberately designed local delivery method | Platform-specific builds; browser export is a separate deployment target |
| Device compatibility | Promising for modest hardware and responsive layouts; actual browsers must be checked | Depends on build target and hardware; browser export is not equivalent to a lightweight webpage |
| Accessibility | Semantic HTML, text reflow, and keyboard controls offer a strong starting point | Requires more deliberate UI and accessibility work |
| Dependencies and testing | Can avoid package/build dependencies; choice mapping and navigation are easy to isolate | Editor/modules/build toolchain plus scene and target-build checks |
| Offline use | Feasible, but must be designed and verified explicitly | Desktop build can operate offline if required resources are bundled |
| Late changes | Narrative content/layout changes are comparatively inexpensive | Narrative changes are manageable; scene-heavy redesign adds rework |
| Best justification | UI-focused historical simulation | Approved movement/scene mechanics, strong existing Unity skills, or a firm C# requirement |

**Recommendation — PROPOSED:** select the web stack if the owner chooses narrative gameplay and the team has sufficient web capability.

**Important deployment dependency:** “runs in a browser” does not automatically mean “double-click a file and everything works offline.” Browsers can restrict loading separate JSON through `file://`. Hosting, local delivery, and content-loading design must be settled together. Offline-after-first-visit is also different from first-use-without-internet.

Unity becomes a stronger candidate if movement is educationally necessary or the team is demonstrably much more productive with it.

## 5. Recommended achievable MVP — PROPOSED

### A. Core educational behavior established by the manuscript

Every complete scenario should contain:

1. Historical context and a situation/problem.
2. A meaningful player decision.
3. A visibly labeled **hypothetical consequence**.
4. **“Ano ang Totoong Nangyari?”** with a fixed, source-grounded explanation.
5. Reflection.
6. Coherent completion and navigation.

### B. Proposed implementation scope

- One reusable narrative interaction flow.
- Home/scenario selection, short instructions, context, decision, consequence, historical explanation, reflection, completion, and sources/credits views.
- Simple licensed/original imagery and a consistent visual style.
- Keyboard operation, visible focus, readable contrast, text reflow, and understandable controls.
- Restart and return-to-menu behavior.
- Session-only completion state initially.
- One short reflection response with an educator-reviewed discussion guide; no automatic grading or saved response collection initially.
- Clear handling of unavailable or invalid content.

**Proposed content baseline:** **two reviewed scenarios within one approved period**, with one completed first as the vertical slice.

**Proposed stretch target:** a third reviewed scenario using the same mechanics. If the owner prioritizes breadth, one scenario per candidate period could be considered instead, but this expands historical research and review coverage.

These counts are recommendations, not approved requirements. One polished scenario demonstrates the system; whether it is sufficient for the intended study must be agreed with the research team.

**Candidate coverage only:** Spanish colonial, American colonial, and Japanese occupation slots remain available for discussion. Exact events and competencies should be selected with an educator rather than invented here.

### Conditional content workload

Assume each scenario has **one decision with three responses**, three short outcomes, and no persistent branching:

| Item | Per scenario | Two-scenario baseline |
|---|---:|---:|
| Player responses | 3 | 6 |
| Hypothetical outcomes | 3 | 6 |
| Content panels: context, situation, outcomes, history, reflection | 7–8 | 14–16 |
| Illustrations, allowing reuse | 1–2 | 2–4 |
| Source references, as an initial planning allowance | 2–4 | 4–8 |
| Reviewed objective, reflection, and approval record | One set | Two sets |

The source allowance is **not an evidence sufficiency rule**: actual claims determine how much sourcing is needed. All choices and hypothetical outcomes also need review for plausibility and age appropriateness.

Three choices across three fully branching decisions produce **27 possible choice sequences**. Reconverging branches avoid much of that authoring and verification growth.

### C. Optional / outside the proposed MVP

Persistent saves, scores, quizzes, achievements, profiles, voice acting, cutscenes, advanced animation, free-roaming maps, accounts, databases, and leaderboards remain **unapproved**. Non-Philippine playable content conflicts with the confirmed geographical scope.

### Content approval and structure

Each future scenario should identify its title/ID, period, objective, verified competency reference where applicable, sources, context, options, hypothetical outcomes, fixed historical explanation, reflection, reviewer, and approval state.

Unreviewed drafts should be excluded from the student-facing release. If web is selected, keep scenario content and review metadata separate from display and navigation logic so historical corrections do not require rewriting the interaction system.

## 6. Feasibility and provisional schedule

### Assessment

- **Eight weeks:** plausible for the proposed narrative MVP with stable requirements, sufficient team availability, and timely content review.
- **Six weeks:** plausible only with reduced breadth, reusable visuals, early approvals, and an already usable skill base.
- **Movement-heavy gameplay or deep branching:** high risk without experienced developers and ready assets.
- **Development plus the entire formal research process:** cannot be guaranteed within this window. School permissions, instrument validation, recruitment, and evaluator availability have their own dependencies.

### Proposed eight-week roadmap

| Week | Focus | Gate / evidence |
|---|---|---|
| 1 | Settle gameplay, platform, stack, minimum coverage, capacity, and review ownership | Owner-approved scope and technology decision |
| 2 | Approve screen flow and first script; source and asset review | First scenario ready for implementation |
| 3 | Build first complete vertical slice **only after separate implementation authorization** | Full learning cycle demonstrated |
| 4 | Refine navigation, accessibility, consequence mapping, and device delivery | Internal walkthrough on actual target equipment |
| 5 | Integrate remaining approved minimum content | Complete agreed content set playable |
| 6 | Finish features and verify all branches, restart, and deployment | Feature-complete MVP and defect record |
| 7 | Obtain available feedback; correct historical, usability, and technical issues | Review evidence and retest results |
| 8 | Stabilize, document, prepare demonstration and handoff | Release candidate; contingency buffer |

Formal participant evaluation fits only where research prerequisites are already satisfied.

### Six-week compressed alternative

- **Week 1:** decisions, screen flow, first script approval.
- **Week 2:** authorized vertical slice.
- **Week 3:** approved minimum content integration.
- **Week 4:** feature completion and internal verification.
- **Week 5:** review, device/accessibility checks, corrections.
- **Week 6:** retesting, stabilization, documentation, and buffer.

Reduce content breadth, unique artwork, and secondary mechanics. Preserve historical validity, the complete learning cycle, accessibility basics, and verification.

### Capacity check

As a rough planning allowance, the small web MVP could require **120–220 person-hours**, including planning, reviewed content preparation, simple visuals, development, verification, corrections, and handoff. This excludes formal research administration and extensive original art.

With approximately 20% of available time reserved for setbacks, that implies roughly:

- **Eight weeks:** 19–35 combined available team-hours per week.
- **Six weeks:** 25–46 combined available team-hours per week.

These are **assumptions, not measured team capacity or a quotation**. Reviewer waiting time can delay delivery even when developer hours are sufficient.

## 7. Risks and dependencies

Probabilities are provisional judgments pending team and device information.

| Risk | Probability | Impact | Mitigation | Decision trigger |
|---|---|---|---|---|
| Scope changes after stack selection | Medium | High | Approve gameplay and minimum scope together | New movement, platform, or major mechanic request |
| Unsupported history or delayed review | Medium–high | High | Source scripts early; assign reviewer; approve before release | First script misses its review milestone |
| Manuscript contradicts Philippines-only scope | Existing | High | Researcher-led consistency revision | Before instruments and final research claims are finalized |
| Unity setup/learning/build difficulty | Unknown | High if selected | Verify experience and target-build feasibility early | Team cannot confidently support the chosen build target |
| Content/art exceeds coding workload | High | High | Limit bespoke assets; reuse layouts | Content misses integration checkpoint |
| Branching multiplies workload | High if unrestricted | High | One shallow decision; reconverge | Additional persistent branches requested |
| Browser restrictions or device incompatibility | Unknown | High | Set delivery mode and inspect actual school equipment | Offline/install restrictions or unsupported hardware emerge |
| Small-screen readability/accessibility | Medium | High | Choose minimum viewport; verify text and controls | Long text or controls fail on target screens |
| Capacity shortfall or late QA squeeze | Unknown | High | Verify hours; reserve final stabilization period | Slice slips or feature completion consumes buffer |

**Scope-cut order:** optional decoration and secondary mechanics first, then unique assets and scenario breadth by agreement. Do not trade away historical accuracy, the fact/simulation distinction, the learning cycle, or verification.

### Research evidence must remain separate

| Area | Appropriate proposed evidence |
|---|---|
| **Software quality — nine ISO/IEC 25010:2023 characteristics** | Functional branch checks; response/resource observations; target-device compatibility; interaction/accessibility walkthroughs; reliability/restart checks; relevant security review; maintainable content structure; adaptation checks; safety review appropriate to intended use |
| **Educational game experience — five dimensions** | Student evaluation of engagement/immersion, control, challenge/motivation, feedback/support, and enjoyment/satisfaction |
| **Educational acceptability — four areas** | Educator review of historical/curricular content, instructional relevance, engagement/interactivity, and usability/accessibility |
| **Agile development documentation** | Requirement-to-feature traceability, iteration demonstrations, review comments, defects, corrections, and retest records |

Development checks support technical evidence; they do not replace the research instruments. Student research requires the manuscript’s school permissions, parental/guardian consent, and age-appropriate assent. Favorable engagement or usability ratings do not establish improved learning outcomes.

## 8. Decisions requiring approval and next step

### Top three decisions

1. **Gameplay:** accept the proposed narrative-choice format with shallow, reconverging outcomes, or require point-and-click/movement?
2. **Learning scope:** select the period/events, verified objectives, minimum scenario count, and named content reviewer.
3. **Technology and delivery:** choose web or Unity together with target devices, distribution, and offline requirements.

### Remaining decision register

- Game language and intended classroom session length.
- Reflection and assessment behavior.
- Save/restart expectations.
- Actual developer skills, hours, equipment, and asset availability.
- Review turnaround, research schedule, and final sign-off responsibility.

**Recommended next discussion:** settle gameplay first—does the client accept an illustrated narrative-choice simulation as the minimum experience? That decision most directly clarifies the stack and schedule.

## Record of the earlier response

The earlier assessment was presented in Phase A, with the closing statement: **“No project files were created or modified. No implementation was started.”** That statement describes the earlier analysis session. This Markdown document was subsequently created with explicit owner permission for planning documentation. No implementation has been started.
