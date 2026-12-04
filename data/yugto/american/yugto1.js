// Kabanata 2 - Panahon ng Amerikano
// Yugto 1: Yugto 1 - Panimulang Panahon ng Amerikano
// Edit stories, choices, effects, and reflection questions below.
// Content only: keep navigation and saving in js/. All stories remain mock content.

// Edit "story" for the situation and "choices" for A, B, and C.
// Edit "consequence" for each result and "effects" for its four effects.
// Keep stable IDs; edit "historicalExplanation" and "reflectionQuestions" here too.

export const americanYugto1Scenarios = [
  {
    "id": "am-y1-s1",
    "title": "Mock: Bagong silid-aralan",
    "setting": "KATHANG-ISIP: Isang imbentong pamayanan sa Pilipinas, kaugnay ng temang Yugto 1 - Panimulang Panahon ng Amerikano. Hindi ito paglalarawan ng isang dokumentadong pangyayari.",
    "story": "Pinag-uusapan ng imbentong pamayanan kung paano gagamitin ang isang bakanteng silid.",
    "question": "Ano ang iyong gagawin?",
    "choices": [
      {
        "id": "a",
        "text": "Gawing lugar ng pag-aaral.",
        "consequence": "Nagkaroon ng silid-aralan ngunit kulang ang kagamitan.",
        "effects": [
          {
            "text": "Nagkaroon ng silid-aralan.",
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
        "text": "Ibahagi ang oras sa pag-aaral at pagpupulong.",
        "consequence": "Parehong gawain ay natuloy ngunit limitado ang oras.",
        "effects": [
          {
            "text": "Parehong gawain ay natuloy.",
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
        "text": "Kunin muna ang pangangailangan ng mga pamilya.",
        "consequence": "Nalaman ang pangangailangan ngunit naantala ang pagbubukas.",
        "effects": [
          {
            "text": "Nalaman ang pangangailangan.",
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
