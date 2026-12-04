import { setText } from "./language.js";
import { isUnlocked } from "./save.js";

/**
 * Build a list button; label is its text and action runs when the player
 * clicks it.
 */
export function makeButton(label, action, disabled = false, className = 'game-button') {
  const button = document.createElement('button');
  setText(button, label);
  button.className = className;
  button.disabled = disabled;
  button.addEventListener('click', action);
  return button;
}

/**
 * Connect screen functions at startup; shared state keeps every module's
 * selection in sync.
 */
export function createNavigation(state, actions) {
  // Preview selection is temporary; it never changes saved gameplay progress.
  let previewChapterId = null;

  /**
   * Show screenId, hide the other screens, then move keyboard focus to its
   * heading.
   */
  function showScreen(screenId) {
    const screens = document.querySelectorAll('.game-screen');
    for (const screen of screens) {
      screen.classList.add('hidden');
    }
    const selectedScreen = document.getElementById(screenId);
    if (selectedScreen) {
      selectedScreen.classList.remove('hidden');
    }
    const heading = document.querySelector('#' + screenId + ' h1, #' + screenId + ' h2');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus();
    }
    window.scrollTo(0, 0);
  }

  /**
   * Show a plain-text message when an action needs feedback; message may be
   * empty.
   */
  function notify(message) {
    setText(document.getElementById('notice'), message);
  }

  /**
   * Refresh the Start label after loading or saving progress.
   */
  function updateStartLabel() {
    let label = 'Simulan ang Laro';
    if (state.progress.currentYugto) {
      label = 'Simulan ang Laro · Magpatuloy';
    }
    setText(document.getElementById('start'), label);
  }

  /**
   * Build chapter cards when chapter selection is opened.
   */
  function showChapters() {
    const list = document.getElementById('chapter-list');
    list.replaceChildren();
    for (const chapter of state.chapters) {
      const card = document.createElement('button');
      card.className = 'chapter-card';
      card.type = 'button';
      card.dataset.chapterId = chapter.id;
      const title = document.createElement('span');
      title.className = 'chapter-card-title';
      setText(title, chapter.title);
      const description = document.createElement('span');
      description.className = 'chapter-card-description';
      setText(description, chapter.description);

      const stages = chapter.yugto || [];
      let completedCount = 0;
      for (const stage of stages) {
        if (state.progress.completedYugto.includes(stage.id)) {
          completedCount++;
        }
      }
      const count = document.createElement('span');
      count.className = 'chapter-card-progress';
      setText(count, completedCount + ' / ' + stages.length + ' yugto completed');

      const status = document.createElement('span');
      status.className = 'chapter-card-status';
      // Clicking a card changes the preview. Continue opens its stages.
      function previewChapter() {
        selectChapterPreview(chapter.id);
      }
      card.addEventListener('click', previewChapter);
      card.append(title, description, count, status);
      list.append(card);
    }
    let initialChapterId = previewChapterId;
    if (!initialChapterId && state.currentChapter) {
      initialChapterId = state.currentChapter.id;
    }
    let validSelection = false;
    for (const chapter of state.chapters) {
      if (chapter.id === initialChapterId) {
        validSelection = true;
      }
    }
    if (!validSelection && state.chapters.length > 0) {
      initialChapterId = state.chapters[0].id;
    }
    selectChapterPreview(initialChapterId);
    showScreen('chapters');
  }

  /** Update the background and pressed card when a chapter preview is selected. */
  function selectChapterPreview(chapterId) {
    let selected = null;
    for (const chapter of state.chapters) {
      if (chapter.id === chapterId) {
        selected = chapter;
        break;
      }
    }
    const continueButton = document.getElementById('chapter-continue');
    continueButton.disabled = !selected;
    if (!selected) {
      return;
    }
    previewChapterId = selected.id;
    document.getElementById('chapters').dataset.previewChapter = selected.id;
    setText(document.getElementById('chapter-preview-title'), selected.title);
    const cards = document.getElementById('chapter-list').children;
    for (const card of cards) {
      const active = card.dataset.chapterId === selected.id;
      card.setAttribute('aria-pressed', String(active));
      let label = 'Piliin ang Kabanata';
      if (active) {
        label = 'Napiling Kabanata';
      }
      setText(card.children[3], label);
    }
  }

  /** Open the previewed chapter only after the player clicks Continue. */
  function openPreviewedChapter() {
    if (previewChapterId) {
      showYugto(previewChapterId);
    }
  }

  /**
   * Draw stages and their access labels when a chapterId is selected.
   */
  function showYugto(chapterId) {
    let chapter = null;
    for (const item of state.chapters) {
      if (item.id === chapterId) {
        chapter = item;
        break;
      }
    }
    if (!chapter) {
      notify('Hindi makita ang kabanata. Pumili muli.');
      showChapters();
      return;
    }
    state.currentChapter = chapter;
    setText(document.getElementById('chapter-title'), chapter.title);
    // The wireframe summary displays the selected chapter's existing description.
    setText(document.getElementById('chapter-description'), chapter.description);
    const list = document.getElementById('yugto-list');
    list.replaceChildren();
    const stages = chapter.yugto || [];
    for (let index = 0; index < stages.length; index++) {
      const stage = stages[index];
      const completed = state.progress.completedYugto.includes(stage.id);
      const unlocked = isUnlocked(state, stage.id);
      let status = 'Locked';
      if (completed) {
        status = 'Completed · Available (Replay)';
      } else if (unlocked) {
        status = 'Available';
      }
      function selectYugto() {
        actions.startYugto(stage.id);
      }
      const label = 'Yugto ' + (index + 1) + ' · ' + stage.title + '\n' + status;
      const button = makeButton(label, selectYugto, !unlocked, 'yugto-card game-button');
      list.append(button);
    }
    if (list.children.length === 0) {
      notify('Wala pang yugto ang kabanatang ito.');
    }
    showScreen('yugto');
  }

  /**
   * Update the sound button after startup or a sound toggle.
   */
  function updateSound() {
    let label = 'Sound: OFF';
    if (state.progress.soundEnabled) {
      label = 'Sound: ON';
    }
    const button = document.getElementById('sound');
    setText(button, label);
    button.setAttribute('aria-pressed', String(state.progress.soundEnabled));
  }

  /**
   * Return to the current chapter's stages when a gameplay Back button is
   * clicked.
   */
  function backToYugto() {
    showYugto(state.currentChapter.id);
  }

  // Connect navigation once. Showing a screen never awards completion credit.
  document.getElementById('chapter-continue').addEventListener('click', openPreviewedChapter);
  const screenButtons = document.querySelectorAll('[data-screen]');
  for (const button of screenButtons) {
    function openLinkedScreen() {
      showScreen(button.dataset.screen);
    }
    button.addEventListener('click', openLinkedScreen);
  }
  for (const id of ['chapters-button', 'intro-next', 'back-chapters']) {
    document.getElementById(id).addEventListener('click', showChapters);
  }
  for (const id of ['back-yugto', 'completion-yugto']) {
    document.getElementById(id).addEventListener('click', backToYugto);
  }

  // Give the startup and gameplay files only the screen functions they need.
  return { showScreen, notify, updateStartLabel, showChapters, showYugto, updateSound };
}
