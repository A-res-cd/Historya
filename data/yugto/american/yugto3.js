// Kabanata 2 - Panahon ng Amerikano
// Yugto 3: Yugto 3 - Mga Tugon ng mga Pilipino
// Edit stories, choices, effects, and reflection questions below.
// Content only: keep navigation and saving in js/. All stories remain mock content.

// Edit "story" for the situation and "choices" for A, B, and C.
// Edit "consequence" for each result and "effects" for its four effects.
// Keep stable IDs; edit "historicalExplanation" and "reflectionQuestions" here too.

export const americanYugto3Scenarios = [
  {
    "id": "am-y3-s1",
    "title": "Mock: Aling proyekto ang uunahin?",
    "setting": "KATHANG-ISIP: Isang imbentong pamayanan sa Pilipinas, kaugnay ng temang Yugto 3 - Mga Tugon ng mga Pilipino. Hindi ito paglalarawan ng isang dokumentadong pangyayari.",
    "story": "Limitado ang pondo ng kathang-isip na nayon para sa daan at balon.",
    "question": "Ano ang iyong gagawin?",
    "choices": [
      {
        "id": "a",
        "text": "Unahin ang balon.",
        "consequence": "Nakatulong sa tubig ngunit naghintay ang pagkukumpuni ng daan.",
        "effects": [
          {
            "text": "Nakatulong sa tubig.",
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
        "text": "Unahin ang daan.",
        "consequence": "Bumilis ang biyahe ngunit naghintay ang proyekto sa tubig.",
        "effects": [
          {
            "text": "Bumilis ang biyahe.",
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
        "text": "Hatiin ang pondo sa dalawa.",
        "consequence": "Parehong nagsimula ngunit mabagal ang pagkumpleto.",
        "effects": [
          {
            "text": "Parehong nagsimula.",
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
