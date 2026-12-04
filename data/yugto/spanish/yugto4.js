// Kabanata 1 - Panahon ng Espanyol
// Yugto 4: Pagtugon ng mga Mamamayan
// Edit stories, choices, effects, and reflection questions below.
// Content only: keep navigation and saving in js/. All stories remain mock content.

// Edit "story" for the situation and "choices" for A, B, and C.
// Edit "consequence" for each result and "effects" for its four effects.
// Keep stable IDs; edit "historicalExplanation" and "reflectionQuestions" here too.

export const spanishYugto4Scenarios = [
  {
    "id": "sp-y4-s1",
    "title": "Mock: Sama-samang tugon",
    "setting": "KATHANG-ISIP: Isang imbentong pamayanan sa Pilipinas, kaugnay ng temang Pagtugon ng mga Mamamayan. Hindi ito paglalarawan ng isang dokumentadong pangyayari.",
    "story": "May hindi napagkasunduang panukala sa paggamit ng bulwagan ng kathang-isip na bayan.",
    "question": "Ano ang iyong gagawin?",
    "choices": [
      {
        "id": "a",
        "text": "Magdaos ng bukas na pulong.",
        "consequence": "Maraming tinig ang narinig ngunit humaba ang talakayan.",
        "effects": [
          {
            "text": "Maraming tinig ang narinig.",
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
        "text": "Mangolekta ng nakasulat na mungkahi.",
        "consequence": "Naipon ang mungkahi ngunit may hindi nakapagsulat.",
        "effects": [
          {
            "text": "Naipon ang mungkahi.",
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
        "text": "Magpadala ng mga kinatawan ng bawat pangkat.",
        "consequence": "Nagkaroon ng maliit na pulong ngunit hindi lahat ay nakapagsalita mismo.",
        "effects": [
          {
            "text": "Nagkaroon ng maliit na pulong.",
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
