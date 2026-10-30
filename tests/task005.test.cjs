// Run: node --test tests/task004.test.cjs tests/task005.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { makeDialogueScenario } = require('./fixtures/dialogue-synthetic.cjs');
const { withSyntheticReviewMetadata } = require('./fixtures/scenario-synthetic.cjs');
const context = vm.createContext({ window: {} });
for (const file of ['scenario-validation.js', 'scenario-registry.js', 'story.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'scripts', file), 'utf8'), context, { filename: file });
}
const { HistoryaScenarios: registryApi, HistoryaScenarioValidation: validation, HistoryaStory: storyApi } = context.window;

function setup(slot = registryApi.slots[0], count = 3) {
  const content = makeDialogueScenario(slot, count);
  const approval = withSyntheticReviewMetadata(content);
  const registry = registryApi.createRegistry([content], [approval]);
  return { content, approval, registry, story: storyApi.createController(registry) };
}
function next(story) { return story.move('next', story.getState().revision); }
function back(story) { return story.move('back', story.getState().revision); }

for (const slot of registryApi.slots) {
  for (const count of [1, 3, 7]) {
    test(slot.id + ': one shared controller traverses ' + count + ' slides in both directions', () => {
      const { story, content } = setup(slot, count);
      let view = story.enter(slot.id);
      assert.equal(view.screen, 'INTRO');
      assert.equal(view.content, content);
      assert.equal(view.content.introduction, content.introduction);
      assert.equal(view.content.objective, content.objective);
      assert.equal(story.getState().dialogueIndex, null);
      view = next(story);
      for (let index = 0; index < count; index++) {
        assert.equal(view.screen, 'DIALOGUE');
        assert.equal(view.state.dialogueIndex, index);
        view = next(story);
      }
      assert.equal(view.screen, 'BOUNDARY');
      assert.equal(view.state.dialogueIndex, count - 1);
      assert.equal(next(story), null);
      view = back(story);
      for (let index = count - 1; index >= 0; index--) {
        assert.equal(view.screen, 'DIALOGUE');
        assert.equal(view.state.dialogueIndex, index);
        view = back(story);
      }
      assert.equal(view.screen, 'INTRO');
      assert.equal(view.state.dialogueIndex, null);
      view = back(story);
      assert.equal(view.screen, 'CHAPTER_SELECT');
      assert.equal(view.chapterId, slot.id);
      assert.equal(story.getState().chapterId, null);
    });
  }
}

test('events from a stale render cannot duplicate transitions or affect a re-entered run', () => {
  const { story } = setup();
  const intro = story.enter('spanish-polo');
  const first = story.move('next', intro.state.revision);
  assert.equal(first.state.dialogueIndex, 0);
  assert.equal(story.move('next', intro.state.revision), null);
  assert.equal(story.getState().dialogueIndex, 0);
  const snapshot = story.getState();
  story.clear();
  story.enter('spanish-polo');
  assert.equal(story.move('next', snapshot.revision), null);
  assert.equal(story.getState().screen, 'INTRO');
});

test('exit clears temporary dialogue state and re-entry always starts at Introduction', () => {
  const { story } = setup();
  story.enter('spanish-polo'); next(story); next(story);
  assert.equal(story.getState().dialogueIndex, 1);
  story.clear();
  for (const key of ['chapterId', 'screen', 'dialogueIndex', 'contentVersion']) assert.equal(story.getState()[key], null);
  assert.equal(next(story), null);
  assert.equal(story.enter('spanish-polo').screen, 'INTRO');
  assert.equal(next(story).state.dialogueIndex, 0);
});

test('unknown, empty, missing and unapproved chapters stay blocked', () => {
  const content = makeDialogueScenario(registryApi.slots[0]);
  const story = storyApi.createController(registryApi.createRegistry([content], []));
  for (const id of [undefined, '', 'unknown', 'spanish-polo', 'american-education']) {
    const view = story.enter(id);
    assert.equal(view.screen, 'ERROR');
    assert.equal(story.getState().chapterId, null);
    assert.equal(next(story), null);
  }
});

for (const [name, mutate] of [
  ['empty dialogue', x => { x.dialogue = []; }],
  ['missing introduction', x => { x.introduction = ''; }],
  ['missing speaker', x => { delete x.dialogue[0].speaker; }],
  ['missing history', x => { delete x.history; }],
  ['missing sources', x => { x.sources = []; }],
  ['withdrawn review', x => { x.review.status = 'NEEDS_REVIEW'; }],
  ['changed version', x => { x.review.contentVersion = 'synthetic-v2'; }]
]) {
  test('mid-run ' + name + ' causes recovery and clears unsafe state', () => {
    const { story, content } = setup();
    story.enter('spanish-polo'); next(story);
    mutate(content);
    const view = next(story);
    assert.equal(view.screen, 'ERROR');
    assert.equal(story.getState().chapterId, null);
    assert.equal(story.getState().dialogueIndex, null);
  });
}

test('version changes during a run are blocked even if the ledger also changes', () => {
  const { story, content, approval } = setup();
  story.enter('spanish-polo');
  content.review.contentVersion = 'synthetic-v2';
  approval.contentVersion = 'synthetic-v2';
  assert.equal(next(story).screen, 'ERROR');
  assert.equal(story.enter('spanish-polo').screen, 'INTRO');
});

test('shortened dialogue cannot leave an out-of-bounds current index', () => {
  const { story, content } = setup();
  story.enter('spanish-polo'); next(story); next(story); next(story);
  content.dialogue.pop();
  assert.equal(back(story).screen, 'ERROR');
  assert.equal(story.getState().chapterId, null);
});

test('state snapshots cannot be used to set an arbitrary index or screen', () => {
  const { story } = setup();
  story.enter('spanish-polo'); next(story);
  const snapshot = story.getState();
  snapshot.dialogueIndex = 999; snapshot.screen = 'COMPLETE';
  assert.equal(story.getState().dialogueIndex, 0);
  assert.equal(story.getState().screen, 'DIALOGUE');
  assert.equal(story.move('finish', story.getState().revision), null);
});

test('optional background/portrait fields are validated without weakening approval requirements', () => {
  const { content, registry } = setup();
  content.dialogue[0].backgroundAssetId = 'missing-background';
  content.dialogue[0].portraitAssetId = 'missing-portrait';
  let checked = validation.validate(content, registryApi.slots[0]);
  assert.equal(checked.valid, true);
  assert.equal(checked.warnings.length, 2);
  assert.equal(registry.get('spanish-polo').status, 'AVAILABLE');
  content.dialogue[0].portraitAssetId = {};
  checked = validation.validate(content, registryApi.slots[0]);
  assert.equal(checked.valid, false);
  assert.equal(registry.get('spanish-polo').status, 'INVALID');
});

test('local-path guard rejects remote, absolute and parent-traversal image paths', () => {
  for (const value of ['https://example.invalid/a.png', '//host/a.png', '../a.png', 'C:/a.png', '/a.png', '%2f/a.png', null]) {
    assert.equal(validation.isLocalPath(value), false);
  }
  assert.equal(validation.isLocalPath('./assets/images/future portrait.png'), true);
});

test('no runtime drafts, later-gameplay controls, or persistent state introduced', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.doesNotMatch(html, /tests\/|fixtures\/|data-(?:confirm|finish|replay)/);
  const data = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'scenario-data.js'), 'utf8');
  assert.match(data, /scenarios: \[\]/);
  assert.match(data, /approvals: \[\]/);
  const story = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'story.js'), 'utf8');
  assert.doesNotMatch(story, /innerHTML|localStorage|sessionStorage|fetch\(|new Audio/);
});
