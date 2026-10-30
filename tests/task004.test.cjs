// Run: node --test tests/task004.test.cjs (Node built-ins only; no installation).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { makeScenario, withSyntheticReviewMetadata } = require('./fixtures/scenario-synthetic.cjs');
const root = path.join(__dirname, '..');
const context = vm.createContext({ window: {} });
for (const file of ['scenario-data.js', 'scenario-validation.js', 'scenario-registry.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, 'scripts', file), 'utf8'), context, { filename: file });
}
const { HistoryaScenarios: api, HistoryaScenarioValidation: validator, HistoryaScenarioData: data } = context.window;
const slot = api.slots[0];
const codes = result => Array.from(result.errors, error => error.code);

test('three frozen expected slots, correct periods/themes, all runtime content missing', () => {
  assert.deepEqual(Array.from(api.slots, s => [s.id, s.period, s.theme]), [
    ['spanish-polo', 'spanish-colonial', 'Polo y Servicios'],
    ['american-education', 'american-colonial', 'Education Under American Rule'],
    ['japanese-daily-life', 'japanese-occupation', 'Daily Life During the Japanese Occupation']
  ]);
  assert.equal(Object.isFrozen(api.slots), true);
  assert.equal(api.slots.every(Object.isFrozen), true);
  assert.equal(data.scenarios.length, 0);
  assert.equal(data.approvals.length, 0);
  assert.deepEqual(Array.from(api.createRegistry(data.scenarios, data.approvals).list(), x => x.status),
    ['MISSING', 'MISSING', 'MISSING']);
});

test('unknown/missing identifiers rejected without adding slots', () => {
  const registry = api.createRegistry([{ id: 'unknown' }, {}, null], []);
  for (const id of [undefined, null, '', 'unknown', '__proto__']) {
    assert.equal(registry.get(id).status, 'INVALID');
    assert.ok(codes(registry.get(id)).includes('UNKNOWN_SCENARIO'));
  }
  assert.equal(registry.list().length, 3);
  assert.equal(registry.issues().length, 3);
});

test('duplicate scenario fails only its own slot; other complete data unaffected', () => {
  const first = makeScenario(slot);
  const second = makeScenario(api.slots[1]);
  const metadata = withSyntheticReviewMetadata(second);
  const registry = api.createRegistry([first, structuredClone(first), second], [metadata]);
  assert.ok(codes(registry.get(slot.id)).includes('DUPLICATE_SCENARIO'));
  assert.equal(registry.get(api.slots[1].id).status, 'AVAILABLE');
  assert.equal(registry.get(api.slots[2].id).status, 'MISSING');
});

test('synthetic fixture has valid structure but remains awaiting approval and inaccessible', () => {
  for (const s of api.slots) {
    const content = makeScenario(s);
    assert.equal(validator.validate(content, s).valid, true);
    const result = api.createRegistry([content], []).get(s.id);
    assert.equal(result.status, 'AWAITING_APPROVAL');
    assert.equal(result.content, null);
    content.review.status = 'NEEDS_REVIEW';
    assert.equal(api.createRegistry([content], []).get(s.id).status, 'AWAITING_APPROVAL');
  }
});

const invalidCases = [
  ['null scenario', () => null, 'REQUIRED_OBJECT'],
  ['array scenario', () => [], 'REQUIRED_OBJECT'],
  ['unsupported schema', x => { x.schemaVersion = 2; }, 'UNSUPPORTED_SCHEMA_VERSION'],
  ['wrong ID', x => { x.id = 'unknown'; }, 'SLOT_MISMATCH'],
  ['wrong period', x => { x.period = 'american-colonial'; }, 'SLOT_MISMATCH'],
  ['wrong theme', x => { x.theme = 'wrong'; }, 'SLOT_MISMATCH'],
  ...['title', 'objective', 'historicalScope', 'introduction', 'reflection'].map(field =>
    ['missing ' + field, x => { delete x[field]; }, 'REQUIRED_TEXT']),
  ['empty title', x => { x.title = '  '; }, 'REQUIRED_TEXT'],
  ['nontext objective', x => { x.objective = 1; }, 'REQUIRED_TEXT'],
  ['array reflection', x => { x.reflection = ['one', 'two']; }, 'REQUIRED_TEXT'],
  ['no curriculum', x => { delete x.curriculum; }, 'REQUIRED_OBJECT'],
  ['no curriculum reference/justification', x => { x.curriculum = {}; }, 'CURRICULUM_REQUIRED'],
  ['malformed curriculum reference', x => { x.curriculum.reference = {}; }, 'REQUIRED_TEXT'],
  ['empty dialogue', x => { x.dialogue = []; }, 'DIALOGUE_REQUIRED'],
  ['sparse dialogue', x => { x.dialogue = Array(1); }, 'REQUIRED_OBJECT'],
  ['null dialogue slide', x => { x.dialogue = [null]; }, 'REQUIRED_OBJECT'],
  ['empty speaker', x => { x.dialogue[0].speaker = ''; }, 'REQUIRED_TEXT'],
  ['empty dialogue text', x => { x.dialogue[0].text = ''; }, 'REQUIRED_TEXT'],
  ['duplicate dialogue ID', x => { x.dialogue.push(structuredClone(x.dialogue[0])); }, 'DUPLICATE_ID'],
  ['no decision', x => { x.decisions = []; }, 'ONE_DECISION_REQUIRED'],
  ['two decisions', x => { x.decisions.push(structuredClone(x.decisions[0])); }, 'ONE_DECISION_REQUIRED'],
  ['decision array malformed', x => { x.decisions = [null]; }, 'REQUIRED_OBJECT'],
  ['missing decision prompt', x => { delete x.decisions[0].prompt; }, 'REQUIRED_TEXT'],
  ['two choices', x => { x.decisions[0].choices.pop(); }, 'THREE_CHOICES_REQUIRED'],
  ['four choices', x => { x.decisions[0].choices.push({ id: 'd', text: 'test' }); }, 'THREE_CHOICES_REQUIRED'],
  ['duplicate choice ID', x => { x.decisions[0].choices[1].id = 'a'; }, 'DUPLICATE_ID'],
  ['missing choice ID', x => { delete x.decisions[0].choices[0].id; }, 'INVALID_ID'],
  ['missing choice text', x => { delete x.decisions[0].choices[0].text; }, 'REQUIRED_TEXT'],
  ['missing consequence', x => { x.consequences.pop(); }, 'MISSING_CONSEQUENCE'],
  ['four consequences', x => { x.consequences.push({ choiceId: 'd', text: 'extra', hypothetical: true }); }, 'THREE_CONSEQUENCES_REQUIRED'],
  ['duplicate mapping', x => { x.consequences[1].choiceId = 'a'; }, 'DUPLICATE_ID'],
  ['orphan consequence', x => { x.consequences[1].choiceId = 'unknown'; }, 'ORPHAN_CONSEQUENCE'],
  ['empty consequence', x => { x.consequences[1].text = ''; }, 'REQUIRED_TEXT'],
  ['duplicate consequence text', x => { x.consequences[1].text = '  SYNTHETIC   TEST RESULT A '; }, 'DUPLICATE_CONSEQUENCE'],
  ['no hypothetical marking', x => { delete x.consequences[0].hypothetical; }, 'HYPOTHETICAL_REQUIRED'],
  ['no history', x => { delete x.history; }, 'REQUIRED_OBJECT'],
  ['multiple historical explanations', x => { x.history = [x.history, x.history]; }, 'REQUIRED_OBJECT'],
  ['empty history', x => { x.history.text = ''; }, 'REQUIRED_TEXT'],
  ['missing sources', x => { delete x.sources; }, 'SOURCES_REQUIRED'],
  ['empty sources', x => { x.sources = []; }, 'SOURCES_REQUIRED'],
  ...['title', 'author', 'date', 'publisher', 'locator'].map(field =>
    ['missing source ' + field, x => { delete x.sources[0][field]; }, 'REQUIRED_TEXT']),
  ['duplicate source IDs', x => { x.sources.push(structuredClone(x.sources[0])); }, 'DUPLICATE_ID'],
  ['no history citations', x => { x.history.sourceIds = []; }, 'HISTORY_SOURCES_REQUIRED'],
  ['unknown history citation', x => { x.history.sourceIds = ['unknown']; }, 'UNKNOWN_SOURCE'],
  ['duplicate history citation', x => { x.history.sourceIds.push('test-source'); }, 'DUPLICATE_ID'],
  ['unsafe source link', x => { x.sources[0].url = 'javascript:void(0)'; }, 'INVALID_SOURCE_URL'],
  ['missing review', x => { delete x.review; }, 'REQUIRED_OBJECT'],
  ['invalid review flag', x => { x.review.status = 'APPROVED'; }, 'INVALID_REVIEW_STATE'],
  ['missing content version', x => { delete x.review.contentVersion; }, 'REQUIRED_TEXT'],
  ['missing approval metadata', x => { delete x.review.approvalReference; }, 'APPROVAL_REFERENCE_REQUIRED'],
  ['flag alone', x => { x.review.status = 'APPROVED_FOR_RELEASE'; }, 'REQUIRED_TEXT'],
  ['invalid review date', x => { withSyntheticReviewMetadata(x); x.review.reviewDate = '2026-02-31'; }, 'INVALID_REVIEW_DATE'],
  ['malformed assets', x => { x.assets = {}; }, 'REQUIRED_ARRAY']
];
for (const [name, change, expected] of invalidCases) {
  test('rejects ' + name, () => {
    let content = makeScenario(slot);
    const replacement = change(content);
    if (replacement !== undefined) content = replacement;
    const result = validator.validate(content, slot);
    assert.equal(result.valid, false);
    assert.ok(codes(result).includes(expected), JSON.stringify(result.errors));
  });
}

test('curriculum reference alternative accepted without invented competency matching', () => {
  const content = makeScenario(slot);
  content.curriculum = { reference: 'SYNTHETIC — NOT A COMPETENCY CODE' };
  assert.equal(validator.validate(content, slot).valid, true);
});

test('approval flag and metadata alone cannot make content available', () => {
  const content = makeScenario(slot);
  withSyntheticReviewMetadata(content);
  assert.equal(api.createRegistry([content], []).get(slot.id).status, 'AWAITING_APPROVAL');
});

test('matching synthetic ledger is structural-only; mismatches/duplicates fail', () => {
  const content = makeScenario(slot);
  const metadata = withSyntheticReviewMetadata(content);
  assert.equal(api.createRegistry([content], [metadata]).get(slot.id).status, 'AVAILABLE');
  for (const field of ['contentVersion', 'approvalReference', 'reviewer', 'reviewDate']) {
    const changed = { ...metadata, [field]: 'mismatch' };
    const result = api.createRegistry([content], [changed]).get(slot.id);
    assert.equal(result.status, 'INVALID');
    assert.equal(result.content, null);
    assert.ok(codes(result).includes('APPROVAL_VERSION_MISMATCH'));
  }
  assert.ok(codes(api.createRegistry([content], [metadata, metadata]).get(slot.id)).includes('DUPLICATE_APPROVAL'));
});

test('revalidates mutated content at entry and preserves unrelated complete slots', () => {
  const first = makeScenario(slot);
  const second = makeScenario(api.slots[1]);
  const ledger = [withSyntheticReviewMetadata(first), withSyntheticReviewMetadata(second)];
  const registry = api.createRegistry([first, second], ledger);
  assert.equal(registry.get(slot.id).status, 'AVAILABLE');
  delete first.history;
  assert.equal(registry.get(slot.id).status, 'INVALID');
  assert.equal(registry.get(api.slots[1].id).status, 'AVAILABLE');
});

test('missing optional media warns without replacing mandatory text', () => {
  const content = makeScenario(slot);
  content.assets = [{ id: 'test-image', path: null, alt: '',
    credit: { creator: 'SYNTHETIC', source: 'SYNTHETIC', license: 'SYNTHETIC — NOT A LICENSE' } }];
  content.dialogue[0].assetId = 'missing-reference';
  const result = validator.validate(content, slot);
  assert.equal(result.valid, true);
  assert.equal(result.warnings.length, 2);
  assert.equal(api.createRegistry([content], []).get(slot.id).status, 'AWAITING_APPROVAL');
  delete content.history;
  assert.equal(validator.validate(content, slot).valid, false);
});

test('media path must be relative/local, attribution required, IDs unique', () => {
  const content = makeScenario(slot);
  content.assets = [{ id: 'test-image', path: './assets/images/test.png', alt: '',
    credit: { creator: 'SYNTHETIC', source: 'SYNTHETIC', license: 'SYNTHETIC' } }];
  assert.equal(validator.validate(content, slot).valid, true);
  for (const bad of ['https://example.invalid/image.png', '//host/image', 'C:/image.png', '../image.png',
    './assets/../image.png', './%2e%2e/image.png', 'data:image/png,test', '/image.png', 42]) {
    content.assets[0].path = bad;
    assert.ok(codes(validator.validate(content, slot)).includes('NONLOCAL_ASSET_PATH'));
  }
  content.assets[0].path = './assets/images/test.png';
  delete content.assets[0].credit.license;
  assert.equal(validator.validate(content, slot).valid, false);
  content.assets.push(structuredClone(content.assets[0]));
  assert.ok(codes(validator.validate(content, slot)).includes('DUPLICATE_ID'));
});

test('bad bundle root is startup failure; individual malformed records are contained', () => {
  assert.throws(() => api.createRegistry(null, []));
  assert.throws(() => api.createRegistry([], null));
  const registry = api.createRegistry([null, { id: slot.id }], [{ scenarioId: 'unknown' }]);
  assert.equal(registry.get(slot.id).status, 'INVALID');
  assert.equal(registry.get(api.slots[1].id).status, 'MISSING');
  assert.equal(registry.issues().length, 2);
});

test('runtime entrypoint loads classic local definitions in order; no fixture or external runtime', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(scripts, ['./scripts/scenario-data.js', './scripts/scenario-validation.js',
    './scripts/scenario-registry.js', './scripts/shell.js', './scripts/story.js', './scripts/navigation.js', './scripts/init.js']);
  assert.doesNotMatch(html, /<script[^>]*(?:type="module"|\basync\b)|tests\/|fixtures\//);
  for (const file of scripts) {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    assert.doesNotMatch(source, /\b(?:fetch|XMLHttpRequest|localStorage|sessionStorage|indexedDB|WebSocket)\b|https?:\/\//);
  }
});
