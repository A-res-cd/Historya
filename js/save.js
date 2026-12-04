// Keep the existing keys and fields so older Philippine-game saves still work.
const SAVE_KEY = 'historya-ph-progress-v1';
export let storageMessage = '';

/**
 * Create empty progress at startup or after a confirmed reset.
 */
export function emptyProgress() {
  return {
    version: 2,
    completedYugto: [],
    completedScenarios: [],
    currentChapter: null,
    currentYugto: null,
    currentScenario: null,
    soundEnabled: true,
    attempt: null
  };
}

/**
 * Copy only string IDs from a saved list; list may be missing or damaged.
 */
function readStringIds(list) {
  const ids = [];
  if (!Array.isArray(list)) {
    return ids;
  }
  for (const id of list) {
    if (typeof id === 'string') {
      ids.push(id);
    }
  }
  return ids;
}

/**
 * Read browser storage at startup. Bad JSON returns a fresh in-memory save.
 */
export function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (saved === null) {
      return emptyProgress();
    }
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
      throw new Error('Invalid save');
    }

    const result = emptyProgress();
    // Version 1 saves need the existing migration when chapter data is loaded.
    if (saved.version !== 2) {
      result.version = 1;
    }
    result.completedYugto = readStringIds(saved.completedYugto);
    result.completedScenarios = readStringIds(saved.completedScenarios);
    for (const field of ['currentChapter', 'currentYugto', 'currentScenario']) {
      if (typeof saved[field] === 'string') {
        result[field] = saved[field];
      }
    }
    if (typeof saved.soundEnabled === 'boolean') {
      result.soundEnabled = saved.soundEnabled;
    }
    if (saved.attempt && typeof saved.attempt.yugtoId === 'string') {
      if (Array.isArray(saved.attempt.completedScenarios)) {
        result.attempt = {
          yugtoId: saved.attempt.yugtoId,
          completedScenarios: readStringIds(saved.attempt.completedScenarios)
        };
      }
    }
    return result;
  } catch (error) {
    console.error(error);
    storageMessage = 'Hindi mabasa ang save. Maaari kang magsimula muli; walang binurang data.';
    return emptyProgress();
  }
}

/**
 * Find the first scenario not in completedIds; used when recovering a saved
 * selection.
 */
function firstUnfinishedScenario(stage, completedIds) {
  for (const id of stage.scenarios) {
    if (!completedIds.includes(id)) {
      return id;
    }
  }
  return null;
}

/**
 * Check a loaded save against chapter data before play. Preserve valid
 * progress.
 */
export function validateSavedProgress(chapters, saved) {
  const before = JSON.stringify(saved);
  const completedStages = [];
  const completedEvents = [];

  // Check each chapter separately. A missing earlier stage blocks later stages.
  for (const chapter of chapters) {
    for (const stage of chapter.yugto) {
      const wasComplete = saved.completedYugto.includes(stage.id);
      const legacyComplete = saved.version < 2 && wasComplete;
      let earlierScenariosFinished = true;

      for (const id of stage.scenarios) {
        let done = saved.completedScenarios.includes(id);
        if (legacyComplete) {
          // Old saves recorded only stage completion; keep that earned credit.
          done = true;
        }
        if (saved.version < 2 && saved.attempt) {
          if (saved.attempt.yugtoId === stage.id) {
            if (saved.attempt.completedScenarios.includes(id)) {
              done = true;
            }
          }
        }
        if (!done) {
          earlierScenariosFinished = false;
        }
        if (earlierScenariosFinished && !completedEvents.includes(id)) {
          completedEvents.push(id);
        }
      }

      let complete = wasComplete;
      for (const id of stage.scenarios) {
        if (!completedEvents.includes(id)) {
          complete = false;
          break;
        }
      }
      if (complete) {
        completedStages.push(stage.id);
      } else {
        break;
      }
    }
  }
  saved.completedYugto = completedStages;
  saved.completedScenarios = completedEvents;

  // Find the current chapter and stage using the checked content, not saved objects.
  let chapter = null;
  let stage = null;
  let stageIndex = -1;
  for (const item of chapters) {
    if (item.id === saved.currentChapter) {
      chapter = item;
      break;
    }
  }
  if (chapter) {
    for (let index = 0; index < chapter.yugto.length; index++) {
      if (chapter.yugto[index].id === saved.currentYugto) {
        stage = chapter.yugto[index];
        stageIndex = index;
        break;
      }
    }
  }

  let accessible = stageIndex >= 0;
  if (accessible) {
    for (let index = 0; index < stageIndex; index++) {
      if (!completedStages.includes(chapter.yugto[index].id)) {
        accessible = false;
        break;
      }
    }
  }
  if (!accessible) {
    saved.currentChapter = null;
    saved.currentYugto = null;
    saved.currentScenario = null;
    saved.attempt = null;
  } else {
    // An attempt may only contain a consecutive run of completed scenarios.
    if (saved.attempt && saved.attempt.yugtoId === stage.id) {
      const validAttempt = [];
      for (const id of stage.scenarios) {
        if (!saved.attempt.completedScenarios.includes(id)) {
          break;
        }
        if (!completedEvents.includes(id)) {
          break;
        }
        validAttempt.push(id);
      }
      saved.attempt.completedScenarios = validAttempt;
    } else {
      saved.attempt = null;
    }

    if (saved.attempt) {
      saved.currentScenario = firstUnfinishedScenario(stage, saved.attempt.completedScenarios);
    } else {
      saved.currentScenario = firstUnfinishedScenario(stage, completedEvents);
    }
  }

  saved.version = 2;
  if (before !== JSON.stringify(saved)) {
    console.warn('Save checked against current game data; valid progress preserved.');
    storageMessage = 'Sinuri at inayos ang save para sa kasalukuyang game data. Napanatili ang valid na progreso.';
  }
}

/**
 * Write progress after a completion or preference change; return false if
 * storage fails.
 */
export function saveProgress(progress) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

/**
 * Remove this game save only after the player confirms reset.
 */
export function resetProgress() {
  try {
    localStorage.removeItem(SAVE_KEY);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

/**
 * Check access before drawing or starting a stage; state holds progress and
 * yugtoId selects it.
 */
export function isUnlocked(state, yugtoId) {
  if (!state.currentChapter) {
    return false;
  }
  const stages = state.currentChapter.yugto || [];
  for (const stage of stages) {
    if (stage.id === yugtoId) {
      return true;
    }
    // Stop at the first unfinished stage, before reaching a later requested stage.
    if (!state.progress.completedYugto.includes(stage.id)) {
      return false;
    }
  }
  return false;
}

/**
 * Find the stage after the current selection when drawing the completion
 * screen.
 */
export function getNextYugto(state) {
  const stages = state.currentChapter.yugto;
  let currentIndex = -1;
  for (let index = 0; index < stages.length; index++) {
    if (stages[index].id === state.currentYugto.id) {
      currentIndex = index;
      break;
    }
  }
  return stages[currentIndex + 1];
}

/**
 * Resume saved progress when Start is clicked; actions connects this file to
 * the screens.
 */
export function continueGame(state, actions) {
  state.currentChapter = state.chapters[0];
  for (const chapter of state.chapters) {
    if (chapter.id === state.progress.currentChapter) {
      state.currentChapter = chapter;
      break;
    }
  }
  if (!state.currentChapter || !state.currentChapter.yugto || state.currentChapter.yugto.length === 0) {
    actions.notify('Wala pang yugto sa kabanata.');
    actions.showChapters();
    return;
  }

  let savedStage = null;
  for (const stage of state.currentChapter.yugto) {
    if (stage.id === state.progress.currentYugto) {
      savedStage = stage;
      break;
    }
  }
  if (savedStage && isUnlocked(state, savedStage.id)) {
    state.currentYugto = savedStage;
    if (state.progress.attempt && state.progress.attempt.yugtoId === savedStage.id) {
      actions.startYugto(savedStage.id, true);
      return;
    }
    if (state.progress.completedYugto.includes(savedStage.id)) {
      const next = getNextYugto(state);
      if (next) {
        actions.startYugto(next.id);
      } else {
        actions.showYugto(state.currentChapter.id);
      }
      return;
    }
    actions.startYugto(savedStage.id);
    return;
  }

  // A missing or inaccessible saved selection falls back to the first available unfinished stage.
  for (const stage of state.currentChapter.yugto) {
    if (isUnlocked(state, stage.id) && !state.progress.completedYugto.includes(stage.id)) {
      actions.startYugto(stage.id);
      return;
    }
  }
  actions.startYugto(state.currentChapter.yugto[0].id);
}
