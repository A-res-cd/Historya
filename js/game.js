import { initializeLanguage, translate } from "./language.js";
import { createNavigation } from "./navigation.js";
import { createGameplay, hasText, validScenario } from "./gameplay.js";
import { loadProgress, validateSavedProgress, storageMessage, continueGame,
  emptyProgress, resetProgress } from "./save.js";
import { spanishYugto1Scenarios } from "../data/yugto/spanish/yugto1.js";
import { spanishYugto2Scenarios } from "../data/yugto/spanish/yugto2.js";
import { spanishYugto3Scenarios } from "../data/yugto/spanish/yugto3.js";
import { spanishYugto4Scenarios } from "../data/yugto/spanish/yugto4.js";
import { spanishYugto5Scenarios } from "../data/yugto/spanish/yugto5.js";
import { americanYugto1Scenarios } from "../data/yugto/american/yugto1.js";
import { americanYugto2Scenarios } from "../data/yugto/american/yugto2.js";
import { americanYugto3Scenarios } from "../data/yugto/american/yugto3.js";
import { japaneseYugto1Scenarios } from "../data/yugto/japanese/yugto1.js";

// This lookup table connects each yugto ID to the scenarios in its content file.
// chapters.json decides which scenario IDs to play and in what order.
const scenarioRegistry = {
  "sp-y1": spanishYugto1Scenarios,
  "sp-y2": spanishYugto2Scenarios,
  "sp-y3": spanishYugto3Scenarios,
  "sp-y4": spanishYugto4Scenarios,
  "sp-y5": spanishYugto5Scenarios,
  "am-y1": americanYugto1Scenarios,
  "am-y2": americanYugto2Scenarios,
  "am-y3": americanYugto3Scenarios,
  "jp-y1": japaneseYugto1Scenarios
};

// One plain object holds the current game. Modules share this same object.
const state = {
  chapters: [],
  scenarios: [],
  // Read saved progress once. Validate it after chapters.json has loaded.
  progress: loadProgress(),
  currentChapter: null,
  currentYugto: null,
  currentScenario: null,
  selectedChoice: null,
  phase: 'menu'
};

// Load the language before drawing any interface text.
initializeLanguage();

// Both modules receive this same state object, so selections stay in sync.
// This function runs later when a player selects a yugto, not during startup.
/**
 * Forward a selected yugtoId to gameplay after the modules have been connected.
 */
function startSelectedYugto(yugtoId) {
  gameplay.startYugto(yugtoId);
}
const navigation = createNavigation(state, { startYugto: startSelectedYugto });
const gameplay = createGameplay(state, navigation);

/**
 * Check all IDs and required data before enabling gameplay; receives the
 * loaded lists.
 */
function validateGameData(chapterList, scenarioList) {
  if (!Array.isArray(chapterList) || chapterList.length === 0) {
    throw new Error('chapters: kailangan ng chapters array.');
  }
  if (!Array.isArray(scenarioList)) {
    throw new Error('scenarios: kailangan ng scenarios array.');
  }
  const chapterIds = [];
  const stageIds = [];
  const scenarioIds = [];

  for (const scenario of scenarioList) {
    let id = scenario;
    if (scenario) {
      id = scenario.id;
    }
    if (!scenario || !hasText(id) || scenarioIds.includes(id)) {
      throw new Error('Scenario ID nawawala o duplicate: ' + id);
    }
    if (!validScenario(scenario)) {
      throw new Error('Scenario ' + id + ': suriin ang teksto, 3 choices, 4 effects, at 3 tanong.');
    }
    scenarioIds.push(id);
  }

  for (const chapter of chapterList) {
    let chapterId = chapter;
    if (chapter) {
      chapterId = chapter.id;
    }
    if (!chapter || !hasText(chapterId) || chapterIds.includes(chapterId)) {
      throw new Error('Chapter ID nawawala o duplicate: ' + chapterId);
    }
    chapterIds.push(chapterId);
    if (!hasText(chapter.title) || !Array.isArray(chapter.yugto) || chapter.yugto.length === 0) {
      throw new Error('Chapter ' + chapterId + ': suriin ang title at yugto array.');
    }

    for (const stage of chapter.yugto) {
      let stageId = stage;
      if (stage) {
        stageId = stage.id;
      }
      if (!stage || !hasText(stageId) || stageIds.includes(stageId)) {
        throw new Error('Chapter ' + chapterId + ': yugto ID nawawala o duplicate: ' + stageId);
      }
      stageIds.push(stageId);
      if (!hasText(stage.title) || !Array.isArray(stage.scenarios) || stage.scenarios.length === 0) {
        throw new Error('Yugto ' + stageId + ': suriin ang title at scenario references.');
      }
      const references = [];
      for (const id of stage.scenarios) {
        if (!hasText(id) || !scenarioIds.includes(id) || references.includes(id)) {
          throw new Error('Yugto ' + stageId + ': nawawala o duplicate scenario reference ' + id);
        }
        references.push(id);
      }
    }
  }
}

/**
 * Enable or disable the three data-dependent buttons after loading chapter
 * data.
 */
function setGameButtonsEnabled(enabled) {
  for (const id of ['start', 'chapters-button', 'intro-next']) {
    document.getElementById(id).disabled = !enabled;
  }
}

/**
 * Load chapter configuration once at startup.
 * async allows await to pause this function while fetch reads the JSON file.
 * Other interface buttons remain responsive while the file is loading.
 */
async function loadGameData() {
  try {
    const response = await fetch('data/chapters.json');
    if (!response.ok) {
      throw new Error('chapters.json unavailable');
    }
    const data = await response.json();

    const allScenarios = [];
    for (const yugtoId in scenarioRegistry) {
      for (const scenario of scenarioRegistry[yugtoId]) {
        allScenarios.push(scenario);
      }
    }
    validateGameData(data.chapters, allScenarios);

    // Each reference must belong to the correct yugto content file.
    for (const chapter of data.chapters) {
      for (const stage of chapter.yugto) {
        const content = scenarioRegistry[stage.id];
        let referencesValid = true;
        if (!content) {
          referencesValid = false;
        } else {
          for (const id of stage.scenarios) {
            let found = false;
            for (const scenario of content) {
              if (scenario.id === id) {
                found = true;
                break;
              }
            }
            if (!found) {
              referencesValid = false;
              break;
            }
          }
        }
        if (!referencesValid) {
          throw new Error('Yugto ' + stage.id + ': suriin ang registry at scenario references.');
        }
      }
    }

    state.chapters = data.chapters;
    state.scenarios = allScenarios;
    validateSavedProgress(state.chapters, state.progress);
    setGameButtonsEnabled(true);
    navigation.updateStartLabel();
    navigation.notify(storageMessage);
  } catch (error) {
    console.error(error);
    setGameButtonsEnabled(false);
    navigation.notify('Hindi mabasa ang game data. ' + error.message + ' Suriin ang data files at patakbuhin sa Live Server.');
  }
}

/**
 * Clear progress only after a Settings confirmation; called by the reset
 * button.
 */
function resetGame() {
  const confirmed = window.confirm(translate('Burahin ang lahat ng progreso? Hindi ito maibabalik.'));
  if (!confirmed) {
    return;
  }
  const sound = state.progress.soundEnabled;
  if (!resetProgress()) {
    navigation.notify('Hindi mabura ang save. Suriin ang browser storage settings.');
    return;
  }
  state.progress = emptyProgress();
  state.progress.soundEnabled = sound;
  state.currentChapter = null;
  state.currentYugto = null;
  state.currentScenario = null;
  state.selectedChoice = null;
  state.phase = 'menu';
  document.getElementById('answer').value = '';
  gameplay.updateCharacterCount();
  gameplay.persistProgress();
  navigation.showScreen('menu');
}

/**
 * Continue from the Start button using the screen functions from the other
 * modules.
 */
function startOrContinue() {
  const actions = {
    notify: navigation.notify,
    showChapters: navigation.showChapters,
    showYugto: navigation.showYugto,
    startYugto: gameplay.startYugto
  };
  continueGame(state, actions);
}

/**
 * Toggle the stored sound preference when its Settings button is clicked.
 */
function toggleSound() {
  state.progress.soundEnabled = !state.progress.soundEnabled;
  navigation.updateSound();
  gameplay.persistProgress();
}

/**
 * Connect menu buttons once, update preferences, then start loading chapter
 * data.
 */
function initializeGame() {
  document.getElementById('start').addEventListener('click', startOrContinue);
  document.getElementById('sound').addEventListener('click', toggleSound);
  document.getElementById('reset').addEventListener('click', resetGame);
  navigation.updateSound();
  loadGameData();
}

initializeGame();
