// Kabanata 1 - Panahon ng Espanyol
// Yugto 5: Pag-usbong ng Nasyonalismong Pilipino
// Edit stories, choices, effects, and reflection questions below.
// Content only: keep navigation and saving in js/. All stories remain mock content.

// Edit "story" for the situation and "choices" for A, B, and C.
// Edit "consequence" for each result and "effects" for its four effects.
// Keep stable IDs; edit "historicalExplanation" and "reflectionQuestions" here too.

export const spanishYugto5Scenarios = [
  {
    "id": "sp-y5-s1",
    "title": "Mock: Mga ideya para sa bayan",
    "setting": "KATHANG-ISIP: Isang imbentong pamayanan sa Pilipinas, kaugnay ng temang Pag-usbong ng Nasyonalismong Pilipino. Hindi ito paglalarawan ng isang dokumentadong pangyayari.",
    "story": "Nais ng kabataan sa kathang-isip na pamayanan na pag-usapan ang kanilang mga adhikain.",
    "question": "Ano ang iyong gagawin?",
    "choices": [
      {
        "id": "a",
        "text": "Gumawa ng maliit na babasahin.",
        "consequence": "Naibahagi ang ideya ngunit kulang ang kopya.",
        "effects": [
          {
            "text": "Naibahagi ang ideya.",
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
        "text": "Magsagawa ng talakayan.",
        "consequence": "Nagpalitan ng pananaw ngunit may hindi nakadalo.",
        "effects": [
          {
            "text": "Nagpalitan ng pananaw.",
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
        "text": "Makinig muna sa mga salaysay ng pamilya.",
        "consequence": "Lumawak ang pananaw ngunit hindi pa napag-usapan ang sama-samang plano.",
        "effects": [
          {
            "text": "Lumawak ang pananaw.",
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
