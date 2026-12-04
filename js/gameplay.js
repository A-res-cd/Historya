import { setText } from "./language.js";
import { saveProgress, isUnlocked, getNextYugto } from "./save.js";
import { makeButton } from "./navigation.js";

/**
 * Check for nonempty text during content validation; value is the field to
 * check.
 */
export function hasText(value) {
  if (typeof value !== 'string') {
    return false;
  }
  return value.trim().length > 0;
}

/**
 * Check one scenario before loading or playing it; scenario contains its text
 * and choices.
 */
export function validScenario(scenario) {
  // Step 1: Check the story fields before reading choices.
  if (!scenario) {
    return false;
  }
  const storyFields = ['title', 'setting', 'story', 'question'];
  for (const field of storyFields) {
    if (!hasText(scenario[field])) {
      return false;
    }
  }

  // Step 2: Require exactly one A, B, and C, with different consequences.
  if (!Array.isArray(scenario.choices)) {
    return false;
  }
  if (scenario.choices.length !== 3) {
    return false;
  }
  const choiceIds = [];
  const consequences = [];
  for (const choice of scenario.choices) {
    if (!choice || typeof choice !== 'object') {
      return false;
    }
    if (!['a', 'b', 'c'].includes(choice.id)) {
      return false;
    }
    if (choiceIds.includes(choice.id)) {
      return false;
    }
    if (!hasText(choice.text) || !hasText(choice.consequence)) {
      return false;
    }
    if (consequences.includes(choice.consequence)) {
      return false;
    }
    choiceIds.push(choice.id);
    consequences.push(choice.consequence);

    // Step 3: Every choice needs four effects with known labels.
    if (!Array.isArray(choice.effects)) {
      return false;
    }
    if (choice.effects.length !== 4) {
      return false;
    }
    for (const effect of choice.effects) {
      if (!effect || !hasText(effect.text)) {
        return false;
      }
      if (!['positive', 'mixed', 'negative'].includes(effect.type)) {
        return false;
      }
    }
  }

  // Step 4: Keep the explanation and all three reflection questions.
  if (!hasText(scenario.historicalExplanation)) {
    return false;
  }
  if (!Array.isArray(scenario.reflectionQuestions)) {
    return false;
  }
  if (scenario.reflectionQuestions.length !== 3) {
    return false;
  }
  for (const question of scenario.reflectionQuestions) {
    if (!hasText(question)) {
      return false;
    }
  }
  return true;
}

/**
 * Connect gameplay at startup; state holds selections and navigation provides
 * screen helpers.
 */
export function createGameplay(state, navigation) {

  /**
   * Save the shared progress after a gameplay or setting change and report any
   * failure.
   */
  function persistProgress() {
    const saved = saveProgress(state.progress);
    if (saved) {
      navigation.notify('');
    } else {
      navigation.notify('Hindi ma-save sa browser. Nasa memory lamang ang progreso; huwag munang i-refresh.');
    }
    navigation.updateStartLabel();
  }

  /**
   * Find the next scenario still needed for this attempt; returns its ID or
   * null.
   */
  function getNextScenarioId() {
    for (const id of state.currentYugto.scenarios) {
      if (!state.progress.attempt.completedScenarios.includes(id)) {
        return id;
      }
    }
    return null;
  }

  /**
   * Open a selected stage; yugtoId identifies it and resume=false starts a
   * fresh replay.
   */
  function startYugto(yugtoId, resume = true) {
    if (!isUnlocked(state, yugtoId)) {
      navigation.notify('Locked o hindi makita ang yugto. Tapusin muna ang naunang yugto.');
      return;
    }
    let stage = null;
    for (const item of state.currentChapter.yugto) {
      if (item.id === yugtoId) {
        stage = item;
        break;
      }
    }
    let validStage = Array.isArray(stage.scenarios);
    if (validStage) {
      validStage = stage.scenarios.length > 0;
    }
    if (validStage) {
      for (const id of stage.scenarios) {
        let scenario = null;
        for (const item of state.scenarios) {
          if (item.id === id) {
            scenario = item;
            break;
          }
        }
        if (!validScenario(scenario)) {
          validStage = false;
          break;
        }
      }
    }
    if (!validStage) {
      navigation.notify('Wala o kulang ang scenario data. Suriin ang references, tatlong choices, apat na effects, at tatlong reflection questions.');
      return;
    }
    state.currentYugto = stage;
    // Each replay has its own attempt; permanent completions remain untouched.
    if (!resume || !state.progress.attempt || state.progress.attempt.yugtoId !== stage.id) {
      const finished = [];
      if (resume && !state.progress.completedYugto.includes(stage.id)) {
        for (const id of stage.scenarios) {
          if (state.progress.completedScenarios.includes(id)) {
            finished.push(id);
          }
        }
      }
      state.progress.attempt = { yugtoId: stage.id, completedScenarios: finished };
    }
    const validCompletions = [];
    for (const id of state.progress.attempt.completedScenarios) {
      if (stage.scenarios.includes(id)) {
        validCompletions.push(id);
      }
    }
    state.progress.attempt.completedScenarios = validCompletions;
    state.progress.currentChapter = state.currentChapter.id;
    state.progress.currentYugto = stage.id;
    const nextId = getNextScenarioId();
    state.progress.currentScenario = nextId;
    persistProgress();
    if (nextId) {
      startScenario(nextId);
    } else {
      completeYugto();
    }
  }

  /**
   * Draw the next unfinished scenario; scenarioId must match the current
   * attempt.
   */
  function startScenario(scenarioId) {
    if (!state.currentYugto || !state.progress.attempt) {
      return;
    }
    if (!isUnlocked(state, state.currentYugto.id)) {
      return;
    }
    const nextId = getNextScenarioId();
    if (scenarioId !== nextId) {
      navigation.notify('Tapusin muna ang kasalukuyang scenario.');
      return;
    }
    let scenario = null;
    for (const item of state.scenarios) {
      if (item.id === scenarioId) {
        scenario = item;
        break;
      }
    }
    if (!validScenario(scenario)) {
      navigation.notify('Hindi mabasa ang scenario data.');
      return;
    }
    state.currentScenario = scenario;
    state.progress.currentScenario = scenarioId;
    state.selectedChoice = null;
    state.phase = 'scenario';
    document.getElementById('answer').value = '';
    updateCharacterCount();
    setText(document.getElementById('reflection-error'), '');
    document.getElementById('effects').replaceChildren();
    setText(document.getElementById('result'), '');
    const contextLabels = document.querySelectorAll('.context');
    for (const element of contextLabels) {
      setText(element, state.currentChapter.title + ' / ' + state.currentYugto.title + ' / Scenario ' +
        (state.currentYugto.scenarios.indexOf(scenarioId) + 1) + ' of ' + state.currentYugto.scenarios.length);
    }
    setText(document.getElementById('scenario-title'), scenario.title);
    setText(document.getElementById('setting'), scenario.setting);
    setText(document.getElementById('story'), scenario.story);
    setText(document.getElementById('question'), scenario.question);
    const choices = document.getElementById('choices');
    choices.replaceChildren();
    // Keep A, B, C order even if the content file lists choices differently.
    for (const id of ['a', 'b', 'c']) {
      for (const choice of scenario.choices) {
        if (choice.id === id) {
          function selectChoice() {
            chooseOption(id);
          }
          const label = id.toUpperCase() + '. ' + choice.text;
          choices.append(makeButton(label, selectChoice, false, 'choice-button game-button'));
          break;
        }
      }
    }
    navigation.showScreen('scenario');
  }

  /**
   * Accept one decision while playing; choiceId is a, b, or c.
   */
  function chooseOption(choiceId) {
    if (state.phase !== 'scenario' || state.selectedChoice) {
      return;
    }
    let choice = null;
    for (const item of state.currentScenario.choices) {
      if (item.id === choiceId) {
        choice = item;
        break;
      }
    }
    if (!choice) {
      return;
    }
    state.selectedChoice = choice;
    state.phase = 'consequence';
    setText(document.getElementById('selected-choice'), choice.id.toUpperCase() + '. ' + choice.text);
    setText(document.getElementById('result'), choice.consequence);
    const effects = document.getElementById('effects');
    effects.replaceChildren();
    const labels = { positive: 'Posibleng positibo', mixed: 'Halo o hindi tiyak', negative: 'Posibleng negatibo' };
    for (const effect of choice.effects) {
      const item = document.createElement('li');
      item.className = 'effect-' + effect.type;
      setText(item, labels[effect.type] + ': ' + effect.text);
      effects.append(item);
    }
    navigation.showScreen('consequence');
  }

  /**
   * Show the separate explanation after a choice, or when returning from
   * reflection.
   */
  function showHistoricalExplanation() {
    if (!state.selectedChoice) {
      return;
    }
    if (!['consequence', 'reflection', 'history'].includes(state.phase)) {
      return;
    }
    state.phase = 'history';
    setText(document.getElementById('explanation'), state.currentScenario.historicalExplanation);
    navigation.showScreen('history');
  }

  /**
   * Draw three reflection questions after the explanation; no arguments.
   */
  function showReflection() {
    if (state.phase !== 'history') {
      return;
    }
    state.phase = 'reflection';
    const list = document.getElementById('reflection-questions');
    list.replaceChildren();
    for (const question of state.currentScenario.reflectionQuestions) {
      const item = document.createElement('li');
      setText(item, question);
      list.append(item);
    }
    navigation.showScreen('reflection');
  }

  /**
   * Update the counter whenever the reflection answer changes; no arguments.
   */
  function updateCharacterCount() {
    setText(document.getElementById('character-count'), document.getElementById('answer').value.length + ' / 500 character');
  }

  /**
   * Validate a submitted reflection and record its completion; event is the
   * form submit event.
   */
  function completeScenario(event) {
    event.preventDefault();
    if (state.phase !== 'reflection') {
      return;
    }
    const rawAnswer = document.getElementById('answer').value;
    if (!rawAnswer.trim() || rawAnswer.length > 500) {
      setText(document.getElementById('reflection-error'), 'Isulat ang iyong sagot: 1 hanggang 500 character; hindi puwedeng puro espasyo.');
      return;
    }
    if (!state.selectedChoice || !state.progress.attempt) {
      return;
    }
    if (!isUnlocked(state, state.currentYugto.id)) {
      return;
    }
    state.phase = 'submitted';
    if (!state.progress.attempt.completedScenarios.includes(state.currentScenario.id)) {
      state.progress.attempt.completedScenarios.push(state.currentScenario.id);
    }
    if (!state.progress.completedScenarios.includes(state.currentScenario.id)) {
      state.progress.completedScenarios.push(state.currentScenario.id);
    }
    const nextId = getNextScenarioId();
    if (nextId) {
      state.progress.currentScenario = nextId;
      state.phase = 'scenario-completion';
      persistProgress();
      setText(document.getElementById('scenario-completion-message'), state.currentScenario.title + ' — completed. Hindi pa tapos ang yugto; magpatuloy sa susunod na scenario.');
      navigation.showScreen('scenario-completion');
    }
    else {
      completeYugto();
    }
  }

  /**
   * Complete the stage only after all attempt scenarios are finished; runs
   * after the last reflection.
   */
  function completeYugto() {
    if (!state.currentYugto || !state.progress.attempt) {
      return;
    }
    if (state.progress.attempt.yugtoId !== state.currentYugto.id) {
      return;
    }
    // Every scenario needs a submitted reflection before awarding stage credit.
    for (const id of state.currentYugto.scenarios) {
      if (!state.progress.attempt.completedScenarios.includes(id)) {
        return;
      }
    }
    if (!state.progress.completedYugto.includes(state.currentYugto.id)) {
      state.progress.completedYugto.push(state.currentYugto.id);
    }
    state.progress.attempt = null;
    state.progress.currentScenario = null;
    state.phase = 'completion';
    persistProgress();
    const finalStage = !getNextYugto(state);
    let message = 'Natapos ang yugto. Bukas na ang kasunod na yugto.';
    if (finalStage) {
      message = 'Natapos mo ang kabanatang ito!';
    }
    setText(document.getElementById('completion-message'), message);
    document.getElementById('next-yugto').classList.toggle('hidden', finalStage);
    navigation.showScreen('completion');
  }

  /**
   * Open the next stage when its completion-screen button is clicked; no
   * arguments.
   */
  function goToNextYugto() {
    if (state.phase !== 'completion') {
      return;
    }
    const next = getNextYugto(state);
    if (next) {
      startYugto(next.id);
    }
  }

  /**
   * Continue from the scenario-completion button, without skipping any
   * reflection.
   */
  function goToNextScenario() {
    if (state.phase === 'scenario-completion') {
      startScenario(state.progress.currentScenario);
    }
  }

  /**
   * Start a fresh attempt when Replay is clicked; permanent progress stays
   * saved.
   */
  function replayYugto() {
    startYugto(state.currentYugto.id, false);
  }

  // Bind each gameplay button once, when the page starts.
  document.getElementById('to-history').addEventListener('click', showHistoricalExplanation);
  document.getElementById('to-reflection').addEventListener('click', showReflection);
  document.getElementById('reflection-back').addEventListener('click', showHistoricalExplanation);
  document.getElementById('answer').addEventListener('input', updateCharacterCount);
  document.getElementById('reflection-form').addEventListener('submit', completeScenario);
  document.getElementById('next-yugto').addEventListener('click', goToNextYugto);
  document.getElementById('next-scenario').addEventListener('click', goToNextScenario);
  document.getElementById('replay').addEventListener('click', replayYugto);

  return { startYugto, persistProgress, updateCharacterCount };
}
