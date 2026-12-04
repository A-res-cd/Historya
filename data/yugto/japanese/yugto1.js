// Kabanata 3 - Panahon ng Hapon
// Yugto 1: Imperyalismong Hapones (1941–1945)
// Edit stories, choices, effects, and reflection questions below.
// Content only: keep navigation and saving in js/. All stories remain mock content.

// Edit "story" for the situation and "choices" for A, B, and C.
// Edit "consequence" for each result and "effects" for its four effects.
// Keep stable IDs; edit "historicalExplanation" and "reflectionQuestions" here too.

export const japaneseYugto1Scenarios = [
  {
    "id": "jp-y1-s1",
    "title": "Mock: Ligtas na pag-uugnayan",
    "setting": "KATHANG-ISIP: Isang imbentong pamayanan sa Pilipinas, kaugnay ng temang Imperyalismong Hapones (1941–1945). Hindi ito paglalarawan ng isang dokumentadong pangyayari.",
    "story": "May hindi kumpirmadong balita sa isang kathang-isip na pamayanang nasa panahon ng panganib.",
    "question": "Ano ang iyong gagawin?",
    "choices": [
      {
        "id": "a",
        "text": "Suriin ang pinagmulan bago magbahagi.",
        "consequence": "May ilang detalye na natiyak ngunit kinailangan ng oras.",
        "effects": [
          {
            "text": "May ilang detalye na natiyak.",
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
        "text": "Maghanda ng suplay para sa mga pamilya.",
        "consequence": "May naihandang tulong ngunit nabawasan ang pang-araw-araw na suplay.",
        "effects": [
          {
            "text": "May naihandang tulong.",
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
        "text": "Magtakda ng ligtas na paraan ng pag-uusap.",
        "consequence": "Nakapag-ugnayan ang ilang pamilya ngunit hindi agad naabot ang lahat.",
        "effects": [
          {
            "text": "Nakapag-ugnayan ang ilang pamilya.",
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
