/* DRAFT — NOT APPROVED FOR STUDENT RELEASE
   Isolated structural fixture: NO history, real sources, curriculum codes or
   actual reviewer signatures. Never loaded by index.html or runtime scripts. */
const label = 'DRAFT — NOT APPROVED FOR STUDENT RELEASE';

function makeScenario(slot) {
  return {
    schemaVersion: 1,
    id: slot.id, period: slot.period, theme: slot.theme,
    title: label,
    objective: 'SYNTHETIC: exercise field validation only.',
    historicalScope: 'SYNTHETIC: no historical scope or claims.',
    curriculum: { supplementaryJustification: 'SYNTHETIC: not educational validation.' },
    introduction: label,
    dialogue: [{ id: 'test-slide', speaker: 'SYNTHETIC LABEL', text: label }],
    decisions: [{ id: 'test-decision', prompt: 'SYNTHETIC test prompt', choices: [
      { id: 'a', text: 'SYNTHETIC A' }, { id: 'b', text: 'SYNTHETIC B' }, { id: 'c', text: 'SYNTHETIC C' }
    ] }],
    consequences: ['a', 'b', 'c'].map(choiceId => ({
      choiceId, text: 'SYNTHETIC test result ' + choiceId, hypothetical: true
    })),
    history: { text: label + ' — NO HISTORICAL CLAIMS', sourceIds: ['test-source'] },
    sources: [{ id: 'test-source', title: 'SYNTHETIC — NOT A REAL SOURCE',
      author: 'SYNTHETIC', date: 'SYNTHETIC', publisher: 'SYNTHETIC', locator: 'SYNTHETIC' }],
    reflection: 'SYNTHETIC test prompt only',
    review: { status: 'DRAFT', contentVersion: 'synthetic-v1', approvalReference: null }
  };
}

// Exercises matching metadata ONLY. This is not a human approval record.
function withSyntheticReviewMetadata(scenario) {
  Object.assign(scenario.review, { status: 'APPROVED_FOR_RELEASE',
    approvalReference: 'SYNTHETIC-NOT-AN-APPROVAL',
    reviewer: 'SYNTHETIC TEST LABEL — NOT A PERSON', reviewDate: '2000-01-01' });
  return { scenarioId: scenario.id, ...scenario.review };
}

module.exports = { label, makeScenario, withSyntheticReviewMetadata };
