// Kabanata 1: Panahon ng Espanyol - Yugto 1: Pagdating ng mga Espanyol (1521)
// Phase 2 pilot: researched historical context with fictional community choices.
// Teacher/history-educator approval is pending. See docs/historical-content-review.md.
// Keep IDs unchanged. Edit story, choices, consequence, effects, explanation, or questions.
// Every simulated outcome is hypothetical; historicalExplanation states the recorded event.
// English translations stay in js/language.js. Sources are in docs/historical-sources.md.

export const spanishYugto1Scenarios = [
  {
    "id": "sp-y1-s1",
    "title": "Pagdating at Unang Ugnayan sa Homonhon (1521)",
    "setting": "Marso 1521, sa kapuluang tinatawag ngayong Pilipinas. Pinamunuan ni Fernando Magallanes, isang Portuges na naglingkod sa Espanya, ang ekspedisyong naghahanap ng rutang pakanluran patungo sa Maluku, na kilala sa mga pampalasa.",
    "story": "Noong 16 Marso, namataan ng ekspedisyon ang Samar ayon sa salaysay ni Antonio Pigafetta, isang kasapi ng paglalakbay. Kinabukasan, dumaong sila sa Homonhon upang kumuha ng tubig at magpahinga. Nagkaroon ng pakikipag-ugnayan sa mga taga-kalapit na pulo noong 18 Marso. May sarili nang mga pamayanan at ugnayan ang mga tao rito bago pa dumating ang ekspedisyon.\n\nSa pagsasanay na ito, gaganap ka bilang kathang-isip na kabataang kasama ng isang pamilyang mula sa kalapit na pulo. Walang dokumentong tumutukoy sa iyong tauhan. Pag-isipan kung paano tutugon ang pamilya sa mga bagong dating habang isinasaalang-alang ang pakikipag-usap, kanilang suplay, at kaligtasan. Hindi mo kinokontrol si Magallanes o ang mga pinuno. Hindi mababago ng iyong sagot ang tala ng kasaysayan.",
    "question": "Bilang kathang-isip na kasapi ng pamilya, anong hakbang ang imumungkahi mo sa unang pakikipag-ugnayan?",
    "choices": [
      {
        "id": "a",
        "text": "Magmungkahi ng kaunting pagkain na maibabahagi, sa pahintulot ng pamilya at mga pinuno.",
        "consequence": "Sa kathang-isip na sitwasyong ito, maaaring makapagsimula ng magalang na ugnayan ang pagbabahagi, ngunit mababawasan ang suplay na natitira sa pamilya.",
        "effects": [
          {
            "text": "Maaaring makatulong sa nangangailangang mga manlalakbay.",
            "type": "positive"
          },
          {
            "text": "Maaaring magsimula ang palitan, ngunit hindi pa malinaw ang inaasahan ng bawat pangkat.",
            "type": "mixed"
          },
          {
            "text": "Kailangang pagkasunduan kung gaano karaming pagkain ang kayang ibahagi.",
            "type": "mixed"
          },
          {
            "text": "Maaaring kulangin ang pagkain para sa sariling pangangailangan ng pamilya.",
            "type": "negative"
          }
        ]
      },
      {
        "id": "b",
        "text": "Magmasid muna mula sa ligtas na layo at iulat sa pamilya ang nakita bago lumapit.",
        "consequence": "Sa kathang-isip na sitwasyong ito, maaaring makakuha muna ng impormasyon ang pamilya, ngunit maantala ang pagkakataong tumulong o makipagpalitan.",
        "effects": [
          {
            "text": "Maaaring mabawasan ang panganib ng padalus-dalos na paglapit.",
            "type": "positive"
          },
          {
            "text": "Maaaring makita ang ilang kilos, ngunit hindi agad maunawaan ang kanilang kahulugan.",
            "type": "mixed"
          },
          {
            "text": "May panahon para mag-usap ang pamilya, ngunit maaaring magbago ang kalagayan.",
            "type": "mixed"
          },
          {
            "text": "Maaaring makaligtaan ang pagkakataong maipaliwanag ang sariling layunin.",
            "type": "negative"
          }
        ]
      },
      {
        "id": "c",
        "text": "Magmungkahi ng maliit na pangkat na makikipag-usap sa pamamagitan ng senyas bago magkasundo sa palitan.",
        "consequence": "Sa kathang-isip na sitwasyong ito, maaaring malinawan ang ilang kahilingan sa pamamagitan ng senyas, ngunit limitado pa rin ang pag-unawa sa magkaibang wika.",
        "effects": [
          {
            "text": "Maaaring magkaroon ng tuwirang pagkakataong magpahayag ng pangangailangan.",
            "type": "positive"
          },
          {
            "text": "Maaaring makatulong ang senyas, ngunit maaari rin itong maunawaan sa ibang paraan.",
            "type": "mixed"
          },
          {
            "text": "Hindi lahat ng pananaw ng pamayanan ay maaaring maiparating ng maliit na pangkat.",
            "type": "mixed"
          },
          {
            "text": "Maaaring lumapit ang mga kinatawan nang wala pang sapat na katiyakan sa kaligtasan.",
            "type": "negative"
          }
        ]
      }
    ],
    "historicalExplanation": "TALA NG KASAYSAYAN: Magkaibang pangyayari ang pagkakita sa Samar noong 16 Marso 1521 at ang pagdaong sa Homonhon noong 17 Marso. Inilalarawan ng salaysay ni Pigafetta at ng panandang Homonhon ang pakikipag-ugnayan sa mga taga-kalapit na pulo noong 18 Marso. Nagtala si Pigafetta ng pagpapalitan ng pagkain at mga handog, pati paggamit ng mga senyas. Hindi dapat tawaging pagtuklas sa isang walang taong lupain ang pagdating: may sarili nang mga pamayanan sa kapuluan.\n\nMahalagang basahin ang salaysay ayon sa pinanggalingan nito. Kasapi ng ekspedisyon si Pigafetta; hindi kumakatawan ang kaniyang pananaw sa lahat ng lokal na karanasan. Dapat itong ihambing sa iba pang ebidensiya at pag-aaral.\n\nHindi rin nagsimula noong 1521 ang tuluy-tuloy na pamahalaang kolonyal ng Espanya. Sumunod pa ang pananakop at pagtatatag ng pamayanang Espanyol sa Cebu sa ilalim ni Miguel Lopez de Legazpi noong 1565. Ang pagbibigay ng pagkain o pakikipag-usap ay hindi awtomatikong pagsuko ng kapangyarihan. Kathang-isip ang iyong tauhan at ang tatlong bunga; hindi sila patunay ng aktuwal na naging pasya ng isang pamilya.\n\nSanggunian: NHCP Homonhon at Fernando Magallanes; Pigafetta; mga tala sa docs/historical-sources.md.",
    "reflectionQuestions": [
      "Paano naiiba ang pagdating ng ekspedisyon noong 1521 sa pagtatatag ng pamahalaang kolonyal?",
      "Paano tinitimbang ng iyong napiling hakbang ang pakikipag-ugnayan, suplay, at kaligtasan ng pamilya?",
      "Aling bahagi ng nabasa mo ang dokumentado at alin ang simulado? Bakit kailangang suriin ang pananaw ni Pigafetta?"
    ]
  },
  {
    "id": "sp-y1-s2",
    "title": "Labanan sa Mactan (27 Abril 1521)",
    "setting": "Abril 1521, Cebu at Mactan. Matapos ang unang pakikipag-ugnayan sa silangang bahagi ng kapuluan, nakipag-ugnayan ang ekspedisyon kay Raha Humabon sa Cebu. Hindi magkakapareho ang pagtugon ng mga lokal na pinuno sa pag-angkin ng kapangyarihan ng mga bagong dating.",
    "story": "Nakipag-alyansa si Magallanes kay Humabon. Ayon sa panandang NHCP, nangako siya ng proteksyong militar at itinuring si Humabon na pinakamataas na pinuno ng Cebu at Mactan. Hindi kinilala ni Lapulapu, isa sa mga pinuno ng Mactan, ang ganitong pagpapasakop. Sa salaysay ni Pigafetta, humingi ng tulong si Zula laban kay Lapulapu. Nauwi ang pakikialam ni Magallanes sa labanan noong 27 Abril.\n\nBago basahin ang naging resulta, gaganap ka bilang kathang-isip na kabataang taga-Mactan na tumutulong sa pamilya sa gitna ng panganib. Hindi ka mandirigma at hindi mo kinokontrol ang pasya ng sinumang pinuno. Ang pagpili mo ay tungkol lamang sa posibleng hakbang ng iyong pamilya. Walang tala ng isang partikular na taong gumawa ng mga hakbang na ito.",
    "question": "Anong hakbang ang imumungkahi mo sa iyong kathang-isip na pamilya habang may banta ng labanan?",
    "choices": [
      {
        "id": "a",
        "text": "Tulungan ang pamilya na lumayo sa pook na maaaring pagdausan ng labanan, dala ang kayang bitbitin.",
        "consequence": "Sa kathang-isip na sitwasyong ito, maaaring makalayo ang pamilya sa agarang panganib, ngunit maiwan ang ilang gamit at maputol ang pakikipag-ugnayan sa kapitbahay.",
        "effects": [
          {
            "text": "Maaaring mabawasan ang pagkakalantad ng pamilya sa labanan.",
            "type": "positive"
          },
          {
            "text": "Maaaring maging mahirap ang pagdadala ng pagkain at kagamitan.",
            "type": "mixed"
          },
          {
            "text": "Kailangang muling maghanap ng paraan ng pakikipag-ugnayan sa kapitbahay.",
            "type": "mixed"
          },
          {
            "text": "Maaaring maiwan ang mga bagay na kailangan sa kabuhayan.",
            "type": "negative"
          }
        ]
      },
      {
        "id": "b",
        "text": "Tumulong sa paglalaan ng tubig at pagkain para sa mga pamilyang hindi pa makaalis.",
        "consequence": "Sa kathang-isip na sitwasyong ito, maaaring makatulong ang paghahanda ng suplay sa magkakapitbahay, ngunit mas matagal kang mananatili malapit sa panganib.",
        "effects": [
          {
            "text": "Maaaring may maihandang tulong para sa mga pamilyang nangangailangan.",
            "type": "positive"
          },
          {
            "text": "Kailangang pag-usapan kung paano hahatiin ang limitadong suplay.",
            "type": "mixed"
          },
          {
            "text": "Maaaring lumakas ang pagtutulungan, ngunit hindi lahat ay agad maaabot.",
            "type": "mixed"
          },
          {
            "text": "Maaaring maantala ang sariling paglayo sa mapanganib na lugar.",
            "type": "negative"
          }
        ]
      },
      {
        "id": "c",
        "text": "Maghatid ng babala sa kalapit na mga kabahayan sa rutang malayo sa inaasahang labanan.",
        "consequence": "Sa kathang-isip na sitwasyong ito, maaaring makapaghanda ang ibang pamilya matapos makatanggap ng babala, ngunit maaari kang mahiwalay sa sariling pamilya habang naghahatid ng balita.",
        "effects": [
          {
            "text": "Maaaring mas maagang malaman ng kapitbahay ang banta.",
            "type": "positive"
          },
          {
            "text": "Kailangang malinaw kung aling balita ang natiyak at alin ang hindi pa.",
            "type": "mixed"
          },
          {
            "text": "Maaaring magbago ang ligtas na ruta habang lumalala ang kalagayan.",
            "type": "mixed"
          },
          {
            "text": "Maaaring mahirapang muling magtagpo ang mga kasapi ng pamilya.",
            "type": "negative"
          }
        ]
      }
    ],
    "historicalExplanation": "TALA NG KASAYSAYAN: Noong 27 Abril 1521, nilabanan ng mga mandirigma ni Lapulapu ang puwersang pinamunuan ni Magallanes sa Mactan. Napatay si Magallanes at umurong ang mga nakaligtas sa kaniyang pangkat. Hindi kailangang isipin na nagkaisa ang lahat ng pinuno sa kapuluan: kaalyado ni Magallanes si Humabon, samantalang tumutol si Lapulapu sa hinihinging pagpapasakop.\n\nIniuugnay ng salaysay ni Pigafetta ang labanan sa pagtanggi ni Lapulapu na kumilala sa hari ng Espanya at sa paghingi ni Zula ng tulong. Inilarawan din niya ang batuhang mababaw na dagat na humadlang sa paglapit ng mga bangka. Kasama siya sa ekspedisyon at hinangaan niya si Magallanes; mahalaga ang kaniyang salaysay, ngunit hindi ito walang kinikilingan. Hindi nito pinatutunayang si Lapulapu mismo ang tumapos sa buhay ni Magallanes.\n\nIpinapakita ng pangyayari ang lokal na pagtutol at ang panganib ng sapilitang pagpapasakop. Hindi ito katumbas ng kalayaan ng isang makabagong bansang Pilipinas noong 1521. Ang tatlong pagpipilian tungkol sa pamilya ay kathang-isip: hindi nila binabago kung sino ang namatay o ang kinalabasan ng labanan.\n\nSanggunian: NHCP Lapulapu, Humabon, Fernando Magallanes at Ferdinand Magellan's Death; Pigafetta; docs/historical-sources.md.",
    "reflectionQuestions": [
      "Paano naiiba ang ugnayan ni Humabon at ni Lapulapu sa ekspedisyon? Bakit hindi dapat ipagpalagay na iisa ang tugon ng lahat?",
      "Anong kapalit o panganib ang kasama sa napili mong hakbang para sa pamilya, at alin dito ang simulado lamang?",
      "Paano nakaaapekto ang pagiging kasapi ni Pigafetta sa ekspedisyon sa pagbasa mo ng kaniyang salaysay tungkol sa Mactan?"
    ]
  }
];
