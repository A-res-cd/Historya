/* DRAFT — NOT APPROVED FOR STUDENT RELEASE
   No historical dialogue, facts, sources or actual educator approval.
   Used only by tests, never included by index.html. */
const { makeScenario, label } = require('./scenario-synthetic.cjs');

function makeDialogueScenario(slot, count = 3) {
  const content = makeScenario(slot);
  content.introduction = label + '\nPagsubok lamang ng panimula, hindi kasaysayan.';
  content.dialogue = Array.from({ length: count }, (_, index) => ({
    id: 'test-slide-' + index,
    speaker: 'SYNTHETIC SPEAKER ' + (index + 1),
    text: label + '\n' + ('Pagsubok lamang ng mahabang tekstong Filipino; walang pahayag na pangkasaysayan. ').repeat(index + 2)
  }));
  return content;
}

module.exports = { makeDialogueScenario };
