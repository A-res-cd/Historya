// Kabanata 1 - Panahon ng Espanyol
// Yugto 2: Patakarang Kolonyal
// Edit stories, choices, effects, and reflection questions below.
// Content only: keep navigation and saving in js/. All stories remain mock content.

// Edit "story" for the situation and "choices" for A, B, and C.
// Edit "consequence" for each result and "effects" for its four effects.
// Keep stable IDs; edit "historicalExplanation" and "reflectionQuestions" here too.

export const spanishYugto2Scenarios = [
  {
    "id": "sp-y2-s1",
    "title": "Mock: Ang mungkahing tuntunin",
    "setting": "KATHANG-ISIP: Isang imbentong pamayanan sa Pilipinas, kaugnay ng temang Patakarang Kolonyal. Hindi ito paglalarawan ng isang dokumentadong pangyayari.",
    "story": "May mungkahing baguhin ang oras ng pamilihan sa isang kathang-isip na bayan.",
    "question": "Ano ang iyong gagawin?",
    "choices": [
      {
        "id": "a",
        "text": "Humingi ng paliwanag sa namamahala.",
        "consequence": "Nalinaw ang mungkahi ngunit kailangan pang marinig ang mga tindero.",
        "effects": [
          {
            "text": "Nalinaw ang mungkahi.",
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
        "text": "Magtala ng pangangailangan ng mga tindero.",
        "consequence": "May ulat ng mga alalahanin ngunit naantala ang pag-uusap.",
        "effects": [
          {
            "text": "May ulat ng mga alalahanin.",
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
        "text": "Magmungkahi ng pansamantalang pagsubok.",
        "consequence": "Nasubukan ang tuntunin ngunit hindi pa malinaw ang pangmatagalang epekto.",
        "effects": [
          {
            "text": "Nasubukan ang tuntunin.",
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
