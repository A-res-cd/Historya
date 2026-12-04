# HISTORYA - Phase 2 Historical-Content Pilot

**Paglalakbay sa Panahon ng Kolonyalismo at Imperyalismo sa Pilipinas** is a supplementary learning game for Grade 7 Araling Panlipunan. This project uses plain HTML, CSS, JavaScript modules, chapter JSON, and browser localStorage. No frameworks, packages, build tools, backend, or database are needed.

Spanish Yugto 1 now contains a researched historical-content draft about early contact at Homonhon and the Battle of Mactan in 1521, with Filipino and English versions. Its player characters, decisions, and possible outcomes remain fictional simulations. The other eight yugto still use mock content and placeholder explanations. No qualified teacher or history educator has approved the pilot yet. Official curriculum/lesson PDF access was limited, so curriculum alignment remains supplementary and provisional. Artwork, animation, and audio remain future work.

## Run with VS Code Live Server

1. Open VS Code and choose **File > Open Folder > HISTORYA**.
2. Install **Live Server** by Ritwick Dey from Extensions if needed.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Play in the browser tab. Keep Live Server running.

Opening `index.html` directly with `file://` may fail because the game uses JavaScript module imports and fetches chapter JSON. Live Server serves the files over a local HTTP address. There is no build step. Node is not needed to play.

## Project structure

```text
HISTORYA/
|-- index.html
|-- README.md
|-- docs/
|   |-- curriculum-alignment.md
|   |-- historical-sources.md
|   `-- historical-content-review.md
|-- css/
|   `-- style.css
|-- js/
|   |-- game.js
|   |-- navigation.js
|   |-- gameplay.js
|   |-- save.js
|   `-- language.js
|-- data/
|   |-- chapters.json
|   `-- yugto/
|       |-- spanish/
|       |   |-- yugto1.js
|       |   |-- yugto2.js
|       |   |-- yugto3.js
|       |   |-- yugto4.js
|       |   `-- yugto5.js
|       |-- american/
|       |   |-- yugto1.js
|       |   |-- yugto2.js
|       |   `-- yugto3.js
|       `-- japanese/
|           `-- yugto1.js
`-- assets/
    |-- backgrounds/
    |-- buttons/
    |-- characters/
    `-- audio/
```

The asset folders can stay empty. Git does not track empty folders; recreate them when adding artwork. During the earlier refactor, all ten original mock scenarios were moved unchanged from `scenarios.json` into nine yugto files. Phase 2 replaces only the two scenarios inside Spanish Yugto 1. The old scenarios JSON was removed after checking every migrated field and reference.

## Understanding HISTORYA's Code

| File | What it does | When to edit it |
| --- | --- | --- |
| `index.html` | Contains the reusable game screens and accessible buttons. Screen comments identify each section. | Change interface text or screen structure. |
| `css/style.css` | Styles every screen. Thirteen labeled sections group existing styles. | Change colors, spacing, buttons, or responsive layout. |
| `js/game.js` | Imports content, holds current selections, loads chapters, validates data, and connects the other files. | Add a yugto import and registry entry, or change startup. |
| `js/navigation.js` | Shows and hides screens, draws chapter/yugto cards, and handles back buttons. | Change navigation or selection displays. |
| `js/gameplay.js` | Handles scenarios, choices, effects, explanations, reflections, and completion. | Change game mechanics. |
| `js/save.js` | Loads, checks, saves, and resets progress. Checks unlocking and continuation. | Change progress rules or save behavior. |
| `js/language.js` | Keeps English translations and the saved language choice. | Update translations when source text changes. |
| `data/chapters.json` | Lists chapters, yugto, and scenario IDs in play order. | Add or reorder content references. |
| `data/yugto/.../yugtoN.js` | Exports an array containing scenario content only. | Edit stories, choices, effects, and questions. |

### HTML, CSS, and JavaScript: the three jobs

**HTML** contains the screens, headings, buttons, and reflection textarea. Its IDs let JavaScript find a particular element. For example, `id="story"` identifies the paragraph that receives the current story.

**CSS** controls how those elements look: colors, sizes, spacing, layout, and keyboard focus outlines. A class can be shared by many elements. `.game-screen` styles every game screen, while `#menu` selects just the main menu.

**JavaScript** reacts to clicks, reads story content, updates HTML text, checks answers, and saves progress. Changing text on the page is a DOM update: JavaScript edits the browser's representation of the HTML.

```text
HTML > JavaScript > Scenario Data > DOM Updates > CSS Styling > Browser Display
```

Follow one button as an example: clicking a yugto calls `startYugto()`, which finds its next unfinished scenario. `startScenario()` writes the story and builds A/B/C buttons. A choice displays its own consequence and four effects. Reflection submission records a completed scenario. Only the final required reflection completes the yugto and unlocks its next stage.

### How the modules connect

`index.html` loads only `<script type="module" src="js/game.js"></script>`. The browser follows the imports automatically.

- `game.js` imports navigation, gameplay, saving, language, and the nine content files.
- `gameplay.js` imports button creation from navigation and progress helpers from saving.
- `navigation.js` imports the unlocking check from saving. Both navigation and gameplay import translated text updates from language.
- `save.js`, `language.js`, and the content files import no other game modules.

There are no circular imports. `export` makes a value available to another file; `import` brings that value into the file that needs it. Modules run once, so button listeners are connected once at startup.

`game.js` creates one plain `state` object. It holds chapters, scenario content, saved progress, current selections, and the current gameplay step. `createNavigation(state, actions)` and `createGameplay(state, navigation)` connect functions to that same object. The returned functions handle later button clicks. An action is simply a function to call, such as starting the selected yugto; no classes or extra state system are used.

At page load, `game.js` reads browser progress, initializes the language preference, and connects navigation and gameplay using the same plain object. `initializeGame()` connects named button handlers and calls `loadGameData()`. The chapter file is read with `fetch()`. `async` and `await` let the function wait for that file while the browser remains responsive. Required data and saves are checked before play is enabled.

The `scenarioRegistry` in `game.js` links each stable yugto ID to its imported array. Chapter JSON controls the order; no chapter or yugto count is hardcoded in the mechanics. Startup checks IDs, references, three choices, four effects, and three reflection questions before enabling play.

### Read the functions step by step

The modules now use ordinary loops and named event functions instead of array chains and dense callbacks. `validScenario()` checks story fields, then choices A/B/C, then four effects, then the explanation and three questions. Each failed check returns `false` immediately. No required validation was removed.

`save.js` uses loops to check completed IDs in order. `isUnlocked()` stops when it reaches an earlier unfinished stage. `validateSavedProgress()` keeps valid records and applies the same existing save-recovery rules. Neither storage key nor save fields changed.

The language dictionary is unchanged. `translate()` first checks whether the entire text has an English entry. For a combined label, it reads left to right and chooses the longest matching dictionary phrase, copying unknown characters unchanged. This preserves the old matching behavior without a regular expression. `setText()` stores Filipino source wording in `data-fil`, then displays the selected translation. A language change only refreshes these marked labels; it never edits a reflection answer or progress.

Some browser features remain because they solve real needs: modules separate files, `async`/`await` waits for chapter JSON, and `try`/`catch` handles file or storage errors. `for...in` reads keys from the plain registry and dictionary objects. Function parameters such as `state` and `navigation` let the existing modules share information. Named click functions created inside a loop remember that iteration's `const` value, so every generated button opens the correct chapter, yugto, or choice.

### Classes on generated buttons

`makeButton()` creates a real `<button>` and assigns `button.className`. A choice gets `choice-button game-button`, so it receives shared button styling plus choice styling. Effect list items get `effect-positive`, `effect-mixed`, or `effect-negative`. Changing those CSS rules changes the display without rewriting story logic. The `.hidden` class uses `display: none`; `showScreen()` hides all screens, reveals the selected ID, focuses its heading, and resets scrolling.

### Gameplay flow

```text
Main Menu > Chapter Selection > Yugto Selection
                                      |
                                      v
Scenario > Choice A/B/C > Consequence + 4 Effects
                                      |
                                      v
Historical Explanation > Reflection (3 questions, one answer)
                                      |
                    +-----------------+-----------------+
                    |                                   |
            More scenarios?                       Final scenario?
                    |                                   |
          Scenario completed                     Yugto completed
                    |                                   |
          Continue to next                     Unlock next yugto
```

## Play and test Spanish Yugto 1

### Filipino / English language switch

Open **Mga Setting / Settings**, then use **Wika / Language** to choose **Filipino** or **English** at any time. The switch translates menus, chapter and stage titles, all ten scenarios, choices, effects, historical explanations, reflection questions, and messages. It preserves the current gameplay step, progress, and any typed reflection. Original Filipino content and stable save IDs remain unchanged.

The preference is saved separately as `historya-language-v1`, so resetting game progress keeps your chosen language. If browser storage is unavailable, the switch still works for the current session. Filipino is the default. New or edited Filipino content needs a matching English entry in `js/language.js`; untranslated text falls back to its original wording.

`js/language.js` holds the translation dictionary and helpers. Static HTML text uses `data-fil` to retain its Filipino wording. Dynamic interface text uses `setText(element, sourceText)`. Both allow switching without restarting or changing saved content. Reflection answers are never translated.

Language-switch verification passed **379 automated assertions**, including all 30 decision branches, content translation coverage, switching during reflection, saved preference on reload, multi-scenario resume, unlocking, reset confirmation, and storage failure handling. These used a DOM stub and native module execution; real-browser rendering remains unverified.

The three chapters retain five Spanish yugto, three temporary American yugto, and one Japanese yugto. Every chapter is independently selectable. Its first yugto starts Available; later ones are Locked. Completed yugto remain replayable.

1. Open **Pumili ng Kabanata**, select the Spanish chapter, and open Yugto 1.
2. Play `sp-y1-s1`: choose A, B, or C; read its hypothetical consequence and four effects.
3. Continue to **Ano ang Totoong Nangyari?**, then **Pag-isipan Natin**.
4. Read the three questions and submit one answer of 1 to 500 characters. Whitespace-only answers do not count. Answers are not graded.
5. The **Scenario completed!** screen confirms Scenario 1. Yugto 1 is still unfinished and Yugto 2 stays locked.
6. Choose **Magpatuloy sa Susunod na Scenario** to play `sp-y1-s2`.
7. Submit its reflection. Now Yugto 1 completes, the save updates, and Yugto 2 unlocks.

Green effects mean potentially positive, orange means mixed or uncertain, and red means potentially negative. Text labels accompany the colors. These are hypothetical effects, not historical judgments.

Use Replay to try a completed yugto again. Replay requires its scenarios again while keeping permanent completions. The last yugto displays a chapter completion message and hides the next-yugto button. Settings store a sound preference only; no audio plays yet. Exit explains how to close the browser tab.

## Edit a yugto without changing mechanics

Open its content file, for example `data/yugto/spanish/yugto1.js`. Keep its export name and IDs unchanged. Edit `title`, `setting`, `story`, or `question` inside a scenario object.

Each scenario must keep:

- Exactly three choices with IDs `a`, `b`, and `c`.
- Different `consequence` text for each choice.
- Exactly four effects per choice, each with `text` and a `type` of `positive`, `mixed`, or `negative`.
- A separate `historicalExplanation`.
- Exactly three strings in `reflectionQuestions`.

Keep mock content labeled as fictional and retain its PLACEHOLDER explanations until researched. For a historical draft, document the factual claims, distinguish fictional choices, and require educator review before declaring it validated. Content files contain arrays and objects only. Never add navigation or saving code there. Refresh the browser after editing.

### Add a scenario to an existing yugto

1. Copy one full scenario object inside that yugto's exported array.
2. Give it a new unique ID, for example `sp-y1-s3`.
3. Edit its content, retaining all required fields.
4. Add the ID to that yugto's ordered `scenarios` list in `chapters.json`:

```json
"scenarios": ["sp-y1-s1", "sp-y1-s2", "sp-y1-s3"]
```

No gameplay JavaScript changes are needed. The existing import already loads the entire yugto array. The stage completes only after all assigned scenario reflections are submitted.

### Add a new yugto

1. Copy a content file into the matching chapter folder and use a unique descriptive export, such as `japaneseYugto2Scenarios`.
2. Add a yugto object to the chapter's `yugto` array in `chapters.json`, with a unique ID, title, and nonempty scenario list.
3. Add one static import and one registry entry in `game.js`:

```javascript
import { japaneseYugto2Scenarios } from "../data/yugto/japanese/yugto2.js";

// Inside scenarioRegistry:
"jp-y2": japaneseYugto2Scenarios
```

Keep commas between objects and registry entries. Existing IDs connect saved progress to the content, so avoid renaming them. Chapter JSON requires double quotes and no trailing commas. Yugto files are JavaScript modules; their existing format is a safe starting point.

## Saves, refreshing, and reset

The existing key remains **`historya-ph-progress-v1`**. This refactor does not introduce a new save format or reset existing progress. It preserves the existing version 2 fields: completed scenario IDs, completed yugto IDs, current chapter/yugto/scenario IDs, sound preference, and the current attempt's completed scenarios. Earlier Philippine-game saves use the existing validation and migration rules.

A scenario completion means its reflection was submitted. A yugto completion means all its assigned scenarios were finished. Returning to a screen never grants completion credit. Sequential checks keep later yugto locked until earlier ones are completed. Chapter progress is independent.

Before play, saved IDs are checked against current content, duplicate records are removed, and invalid selections recover safely. Valid older completions are preserved by the existing migration. For version 2 saves, missing required scenario evidence can invalidate a completion after content changes; use a disposable test save when restructuring content. Manually edited localStorage is not a secure record of learning.

Refresh before choosing, after choosing, or while writing a reflection restarts the current incomplete scenario. No completion is awarded. Refresh after Scenario 1 resumes Scenario 2; refresh after the final scenario preserves the yugto completion and unlock. Partial scenario completion records also survive selecting another chapter. Only one replay attempt is stored at a time. Reflection text and the selected decision are not permanently saved.

Saves belong to the browser profile and origin, including port. A different browser or Live Server port may show a separate save. Storage failures show a warning and allow in-memory play; refreshing then may lose that session's progress.

To reset, open **Mga Setting > I-reset ang Progreso** and confirm. Cancel keeps progress. Confirm clears this game's completion records and selections while retaining the sound preference. Old multi-country prototype saves remain untouched under their earlier key.

## Styling and future assets

The CSS keeps the existing selectors, property values, layout, focus outlines, and effect indicators. Its twelve labeled sections make styles easier to find. Screen comments in HTML help match a selector or ID to its screen. All original IDs, labels, and reflection accessibility attributes are retained.

Future images belong in `assets/backgrounds/`, `assets/buttons/`, and `assets/characters/`; audio belongs in `assets/audio/`. CSS comments identify image insertion points. Keep semantic buttons, readable text, and focus indicators when adding assets.

## Change one screen background

Open `css/style.css` and find the screen layout section. The comments include future image examples. For a solid color, add a simple ID rule:

```css
#menu {
  background-color: #fffdf7;
}
```

A future image would use `background-image: url("../assets/backgrounds/menu.png");` on the same screen ID. No image is loaded by the prototype. Keep the shared `.game-screen` rules and `.hidden` rule so other screens and navigation keep working.

## Debug a basic JavaScript error

1. Run the project through Live Server, not `file://`.
2. Open browser developer tools with **F12** and choose **Console**.
3. Read the first red error and click its file name/line number.
4. Check that line for missing commas, quotes, braces, or a misspelled ID. Start with the first error because later messages may be caused by it.
5. If a module cannot be loaded, check the import path and file name. If a scenario reference fails validation, compare its ID in chapter JSON and its yugto file.
6. Save the correction, refresh, and try the same action again. `console.log()` can show a variable while testing; never log private reflection answers.

A `SyntaxError` usually points to punctuation or module syntax. An error about `null` often means an HTML ID is missing. JSON must use double quotes and cannot have a trailing comma. A storage warning means the game can play in memory but may not retain that session after a refresh.

## Verification for this simplification

The old implementation was saved outside the project before editing. A dependency-free Node VM test compared old and simplified modules side by side in Filipino and English. It passed **13,006 assertions**. Both versions followed the same navigation, all 30 choice branches per language, consequences, four effects, explanations, reflection checks, two-scenario Spanish Yugto 1 progression, completion, unlocking, replay, and reset.

The checks compared refresh-style continuation at each checkpoint, 35 old/corrupt/invalid save fixtures, duplicate completion handling, exact save serialization, stored sound and language, switching while writing a reflection, every existing translation and composed labels, validation failures, fetch/storage errors, and focus/scroll calls. Normal simulated gameplay produced no console errors. Error-path tests deliberately generated and handled errors. Chapter and story data, all HTML tags/attributes, and effective CSS selector/property values matched the baseline. Module parsing checked JavaScript syntax; JSON was parsed during loading.

Tests also confirmed that all five logic files no longer use array chains such as `map`, `filter`, `every`, `some`, or `forEach`, arrow callbacks, `Set`, or regular-expression translation. The test script is temporary and outside the project; no game dependency or extra source folder was added.

**Real-browser tests remain unverified:** Live Server launch, browser console, actual refresh/restart persistence, native textarea enforcement, desktop/tablet rendering, and keyboard navigation. DOM tests record heading focus and scroll calls but cannot prove browser focus behavior or visual appearance. Prior browser automation stopped because it could not verify the current Chrome URL; this task does not claim a browser test.

Remaining prototype limitations: eight mock yugto, provisional curriculum alignment and pending educator review for the historical pilot, no final artwork or audio, no saved reflection answers, and no cloud or cross-device saves. If an imported module file is missing or has a syntax error, inspect the browser console and restore that file; static module loading may fail before startup can display its own error message.


## Phase 2: researched Spanish Yugto 1

Only `data/yugto/spanish/yugto1.js` has new historical content. The stable IDs remain `sp-y1-s1` and `sp-y1-s2`; chapter JSON, registry entries, navigation, gameplay, reflection rules, and saves are unchanged.

- Scenario 1 follows arrival and early contact, distinguishing the 1521 expedition from later continuous colonial administration.
- Scenario 2 addresses political relationships and the Battle of Mactan, using evidence without attributing invented dialogue or a private motive to a named historical figure.
- Players take fictional noncombatant local roles. Every consequence uses possibility language, and every choice retains four effects.
- Both explanations distinguish the historical record from simulation and identify their sources. English equivalents are added to the existing dictionary.

Preparation and review records:

- [Curriculum alignment](docs/curriculum-alignment.md): exact competency wording and page locations in the inspected alternate guide, a two-scenario matrix, and limits of a Philippine-only case.
- [Historical sources](docs/historical-sources.md): inspected references, supported facts, evidence cautions, and unavailable documents.
- [Historical-content review](docs/historical-content-review.md): an unchecked checklist for a qualified AP teacher/history educator. Approval is pending.

The supplied official Grades 4/7 MATATAG guide and LAS12 could not be downloaded (HTTP 403). The matching TN12 also failed. The official Ligtas Aral index was inspected; its listing is not a substitute for reading its PDFs. A DepEd-authored Grades 4-10 guide hosted on a third-party mirror supplied provisional wording and page locations. It has not been certified as the same version as the requested inaccessible PDF. Obtain the current official files and have a teacher review alignment before claiming curriculum validation. The pilot is not a complete Southeast Asian comparison and does not directly establish Q3 mastery.

Small supporting edits correct the global labels that formerly called all content mock/placeholder. CSS adds only paragraph-break preservation for the story and explanation, so the new text remains separated into readable paragraphs. No screen mechanics, effect indicators, save rules, backgrounds, or assets changed.

### Phase 2 checks actually run

Temporary dependency-free module/DOM tests passed **8,930 assertions**. They tested all nine A/B/C combinations across the two pilot scenes in both languages (18 complete attempts), all corresponding consequences and four effects, both sourced explanations, three reflection questions, whitespace rejection, 500-character acceptance, over-limit rejection, in-place language switching with answer preservation, next-scenario navigation, and refresh-style reloads before/after decisions and between scenarios.

The tests confirmed no premature yugto completion, Yugto 2 unlocking only after both reflections, save continuation, replay preservation, legacy-save compatibility, retention of all older dictionary translations, unchanged engine files, unchanged chapter JSON, and unchanged other eight yugto. The Filipino narrative lengths are 148/157 words for setting plus story; explanations are 180 words each. Module loading checked JavaScript syntax and chapter JSON parsed successfully. Normal simulated gameplay produced no unexpected console errors.

These are automated module/DOM tests, not actual browser gameplay or expert validation. Still manually check Live Server, real browser refresh/restart persistence, long text layout and paragraph spacing, keyboard focus, native textarea limits, and both languages. All educator-review checkboxes remain pending.


## HISTORYA Phase 3A — Understanding the Layout

The five reference drawings in `sketch/` were inspected and used for composition:

| Screen | Local sketch | Main CSS section |
| --- | --- | --- |
| Main Menu | `sketch/Main menu.png` | 3. Main Menu Layout |
| Choose a Chapter | `sketch/chapter select.png` | 4. Chapter Selection Layout |
| Yugto Selection | `sketch/yugto select.png` | 5. Yugto Selection Layout |
| Gameplay / Decisions | `sketch/gameplay.png` | 6. Gameplay / Decision Layout |
| Reflection | `sketch/reflection.png` | 10. Reflection Layout |

Only these five sections have the `wireframe-screen` class. Other screens keep their existing controls and content; their backgrounds also fill the viewport. The main container and game screens now fill the browser viewport without an outer header, footer, or global Return to Main Menu button. Each screen keeps its own necessary Back or Main Menu controls. Section 2 contains shared layout/placeholder rules; section 13 contains responsive adjustments. `.hidden` still uses `display: none !important`, so it overrides a screen's Grid or Flexbox layout.

### Where the components go

- **Main Menu:** `.menu-layout` uses two Grid columns. The left 58% holds Credits at the top and a dashed future-art region. The logo, title, subtitle, and four main buttons share a narrower right column. Their order is Start, Choose a Chapter, Settings, How to Play. Exit remains a smaller secondary action below them.
- **Chapter Selection:** `.chapter-main` contains the centered heading/subtitle, an artwork region, and `#chapter-list`. JavaScript still creates the three chapter cards from the JSON. The cards form three equal columns with rounded borders and keep their progress and selection buttons. `.chapter-disclaimer` is a separate lower block with a dark gradient; it states that teacher review is pending and makes no school-approval claim. It cannot overlap the cards because it stays in ordinary document flow.
- **Yugto Selection:** `.yugto-layout` places `.yugto-panel` on the left at approximately 28% width. The chapter title and description are above the right artwork region. `#yugto-list` displays the existing generated buttons vertically and scrolls if needed. A keyboard user can focus the list itself to scroll it. The same list handles five, three, one, or more stages without changing gameplay code.
- **Gameplay:** `.scenario-layout` places Back at the upper left, the scene placeholder below it, and A/B/C near the lower left. `.scenario-panel` takes about one third of the desktop width on the right and scrolls internally for long narratives. The panel includes context, title, setting, story, and the decision question. Buttons keep natural heights so translated text can wrap. The story comes before choices in HTML reading order; desktop Grid changes its visual position without changing game behavior.
- **Reflection:** Back sits at the upper left. An open artwork region occupies the space above `.reflection-panel`, which uses 94% of the width near the bottom. Within the panel, questions and the answer area use two columns on desktop. Longer questions expand the panel instead of being clipped. The existing answer label, textarea, 500-character counter, validation message, and submit button remain connected to the same form.

### Small screens and long text

At widths of 1000px or less, menu title/buttons appear first and the left art area moves below; chapter cards stack; the chapter summary moves above the yugto list; and gameplay becomes Back, story, artwork, then choices. Reflection changes to one column and shrinks the empty artwork space. Fixed desktop panel heights are removed so normal vertical page scrolling works. Below 600px, panel padding becomes smaller. Text size is not reduced to force content into a drawing's proportions.

Desktop gameplay and yugto panels use `100dvh` (the full available viewport height), with no space reserved for an outer header or footer. The minimum height keeps them usable on short displays; vertical page scrolling may still be necessary on a short or zoomed viewport. The scenario panel and yugto list have independent vertical scrolling on desktop.

### Where future artwork belongs

Every art area is a plain `.artwork-placeholder` div with a visible translated label. These regions are not buttons, do not overlap controls, and contain no external images. Add future art to `.menu-artwork`, `.chapter-artwork`, `.yugto-artwork`, `.scenario-artwork`, or `.reflection-artwork`. `.logo-placeholder` reserves the title area for a later logo. Keep readable labels or suitable alternative text when adding actual images; do not turn placeholders into interactive controls.

### Change spacing and panel widths

Open `css/style.css` and find the matching numbered section. Change `.menu-buttons` or `#scenario #choices` `gap` to alter button spacing. Change `grid-template-columns` in `.menu-layout`, `.yugto-layout`, or `.scenario-layout` to adjust the split. Use `minmax(0, 1fr)` for flexible columns so long text can wrap instead of forcing horizontal overflow. Change `.reflection-panel` `width` to adjust the lower panel. Avoid fixed button heights, absolute positioning, or changing `.hidden`.

### Small JavaScript compatibility change

`navigation.js` now writes the selected chapter's existing description to the new `chapter-description` paragraph. This is a display-only addition. `language.js` adds English translations for the new placeholders, headings, subtitle, and disclaimer. Its translation logic and all older entries remain unchanged. No changes were made to `game.js`, `gameplay.js`, `save.js`, chapter JSON, scenario IDs, or historical-content files.

### Checks actually run

Temporary dependency-free module/DOM tests passed **8,375 assertions**. They compared the earlier and updated logic in both languages, including all 30 decision branches per language, generated chapter/yugto buttons, static menu links, choices/effects, explanations, reflections, 500-character validation, switching language during reflection, multi-scenario continuation, unlocking, replay, legacy/corrupt saves, reset confirmation, sound, focus/scroll calls, and one-screen-at-a-time visibility. The new chapter subtitle was checked against the existing data. Protected engine/data files and older dictionary entries matched the baseline. Static checks confirmed ID preservation, four-button menu order, disclaimer order, Grid areas, responsive breakpoints, scroll rules, and `.hidden` priority.

These tests do not calculate browser layout. Browser discovery reported **the browser access host is unavailable**, so no browser screenshots or viewport tests were captured. The five source sketches were viewed locally; they are references, not screenshots of the implementation.

| Requested viewport | Expected layout | Actual browser verification |
| --- | --- | --- |
| 1366 x 768 | Desktop split layouts; internal story/list scrolling | Pending |
| 1920 x 1080 | Desktop split layouts with larger empty art regions | Pending |
| 768 x 1024 | Stacked cards and story-first gameplay | Pending |
| 390 x 844 | Single columns, reduced padding, normal page scrolling | Pending |

Before artwork integration, manually verify all five screens at these sizes in Filipino and English. Check wrapping, panel/card placement, scrollbar access with keyboard, disabled labels, long historical paragraphs, and reflection submission. Also verify actual browser save/refresh persistence. No real-browser layout, pixel similarity, or screenshot result is claimed by the automated module tests.


### Full-screen layout follow-up

The outer header and duplicate global Return to Main Menu button were removed. The existing language selector (same ID and saved preference) now lives inside Settings. The global footer note was moved into Credits so it no longer consumes game space. Screens use the full viewport width and height, with padding inside the screen rather than margins around it. The scenario panel and yugto list keep their desktop scrolling; narrow layouts still expand vertically for readable content. Necessary screen-specific Back and Main Menu buttons remain available.


### Chapter preview toggles

Chapter selection also fills the viewport, with no outer header. Each chapter card is now a semantic toggle button: clicking it changes the selected label, `aria-pressed` state, preview title, and background color without leaving the screen or changing saved progress. Only one chapter is selected at a time. The separate Continue button opens that chapter's yugto. Returning to chapter selection retains the preview during the current session; the saved game checkpoint remains independent.

`selectChapterPreview()` in `navigation.js` sets `data-preview-chapter` on the chapter screen. The matching CSS selector sets `--chapter-background`, which colors both the main area and the transition into the disclaimer. These are neutral placeholder colors until artwork is supplied; future chapter background images can be added to the same selectors. Space/Enter activate focused cards using normal button behavior. Selection and Continue work in Filipino and English.
