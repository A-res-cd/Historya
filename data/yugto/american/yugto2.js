// Kabanata 2 - Panahon ng Amerikano
// Yugto 2: Yugto 2 - Mga Patakaran sa Pamamahala
// Edit stories, choices, effects, and reflection questions below.
// Content only: keep navigation and saving in js/. All stories remain mock content.

// Edit "story" for the situation and "choices" for A, B, and C.
// Edit "consequence" for each result and "effects" for its four effects.
// Keep stable IDs; edit "historicalExplanation" and "reflectionQuestions" here too.

export const americanYugto2Scenarios = [
  {
    "id": "am-y2-s1",
    "title": "Mock: Talaan ng pamayanan",
    "setting": "KATHANG-ISIP: Isang imbentong pamayanan sa Pilipinas, kaugnay ng temang Yugto 2 - Mga Patakaran sa Pamamahala. Hindi ito paglalarawan ng isang dokumentadong pangyayari.",
    "story": "May mungkahing bagong proseso ng pagtatala sa kathang-isip na distrito.",
    "question": "Ano ang iyong gagawin?",
    "choices": [
      {
        "id": "a",
        "text": "Humingi ng malinaw na gabay.",
        "consequence": "Naging malinaw ang proseso ngunit kailangan pa itong ipaliwanag sa lahat.",
        "effects": [
          {
            "text": "Naging malinaw ang proseso.",
            "type": "positive"
          },
          {
            "text": "Kailangan pang makinig sa mga pangkat na hindi pa nakalahok.",
            "type": "mixed"
          },
          {
            "text": "Hindi pa tiyak ang pangmatagalang bunga ng hakbang na ito.",
            "type": "mixed"
          },
          {
            "text": "Maaaring may maiwang pangangailangan habang nagpapatuloy ang pag-uusap.",
            "type": "negative"
          }
        ]
      },
      {
        "id": "b",
        "text": "Subukan muna sa maliit na pangkat.",
        "consequence": "Nakita ang ilang problema ngunit kaunti ang unang nasubukan.",
        "effects": [
          {
            "text": "Nakita ang ilang problema.",
            "type": "positive"
          },
          {
            "text": "Kailangan pang makinig sa mga pangkat na hindi pa nakalahok.",
            "type": "mixed"
          },
          {
            "text": "Hindi pa tiyak ang pangmatagalang bunga ng hakbang na ito.",
            "type": "mixed"
          },
          {
            "text": "Maaaring maantala ang tulong habang hinihintay ang dagdag na impormasyon.",
            "type": "negative"
          }
        ]
      },
      {
        "id": "c",
        "text": "Magtipon ng tanong ng mga residente.",
        "consequence": "Naipon ang alalahanin ngunit kailangan pang makakuha ng sagot.",
        "effects": [
          {
            "text": "Naipon ang alalahanin.",
            "type": "positive"
          },
          {
            "text": "Kailangan pang makinig sa mga pangkat na hindi pa nakalahok.",
            "type": "mixed"
          },
          {
            "text": "Hindi pa tiyak ang pangmatagalang bunga ng hakbang na ito.",
            "type": "mixed"
          },
          {
            "text": "Maaaring maubos ang oras o suplay para sa iba pang pangangailangan.",
            "type": "negative"
          }
        ]
      }
    ],
    "historicalExplanation": "PLACEHOLDER: Ilalagay dito ang tunay na pangyayaring pangkasaysayan matapos ang pagberipika ng mga sanggunian. Ang kuwento, mga desisyon, at mga bunga rito ay kathang-isip lamang.",
    "reflectionQuestions": [
      "Bakit mo pinili ang iyong desisyon?",
      "Ano ang maaaring epekto nito sa pamayanan?",
      "Ano ang natutuhan mo mula sa sitwasyon?"
    ]
  }
];
