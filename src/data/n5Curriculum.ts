import { CurriculumUnit } from '@/types';
import { N5_WORD_EXAMPLES } from '@/data/n5WordExamples';

const CURRICULUM_UNITS: CurriculumUnit[] = [
  {
    "unitNumber": 1,
    "title": "제 1과: 첫 만남 & 자기소개",
    "description": "처음 만났을 때의 인사와 이름, 국적, 직업을 말하는 명사 기본문",
    "keyGrammar": "〜は〜です / 〜は〜ではありません / 〜は〜ですか",
    "grammarLesson": {
      "id": "g_unit_1",
      "unitNumber": 1,
      "title": "제 1과 문법 해설",
      "pattern": "A は B です / ではありません / ですか",
      "description": "조사 は[와]는 \"~은/는\"을 뜻합니다. です는 \"~입니다\", では(じゃ)ありません은 \"~이/가 아닙니다\".",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "私",
              "furigana": "わたし"
            },
            {
              "kanji": "は"
            },
            {
              "kanji": "学生",
              "furigana": "がくせい"
            },
            {
              "kanji": "です。"
            }
          ],
          "translation": "저는 학생입니다."
        },
        {
          "sentence": [
            {
              "kanji": "私",
              "furigana": "わたし"
            },
            {
              "kanji": "は"
            },
            {
              "kanji": "学生",
              "furigana": "がくせい"
            },
            {
              "kanji": "ではありません。"
            }
          ],
          "translation": "저는 학생이 아닙니다."
        },
        {
          "sentence": [
            {
              "kanji": "田中",
              "furigana": "たなか"
            },
            {
              "kanji": "さん"
            },
            {
              "kanji": "は"
            },
            {
              "kanji": "学生",
              "furigana": "がくせい"
            },
            {
              "kanji": "ですか。"
            }
          ],
          "translation": "다나카 씨는 학생이에요?"
        }
      ]
    },
    "words": [
      {
        "id": "u1_1",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "私",
        "furigana": "わたし",
        "romaji": "watashi",
        "meaning": "나, 저",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u1_2",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "あなた",
        "furigana": "あなた",
        "romaji": "anata",
        "meaning": "당신, 너",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u1_3",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "あの人",
        "furigana": "あのひと",
        "romaji": "anohito",
        "meaning": "저 사람, 그 사람",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_4",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "あの方",
        "furigana": "あのかた",
        "romaji": "anokata",
        "meaning": "저 분 (정중형)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_5",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "さん",
        "furigana": "さん",
        "romaji": "san",
        "meaning": "~씨 (존칭)",
        "partOfSpeech": "접미사",
        "level": "N5"
      },
      {
        "id": "u1_6",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "ちゃん",
        "furigana": "ちゃん",
        "romaji": "chan",
        "meaning": "~짱 (어린이/애칭)",
        "partOfSpeech": "접미사",
        "level": "N5"
      },
      {
        "id": "u1_7",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "君",
        "furigana": "くん",
        "romaji": "kun",
        "meaning": "~군 (남학생/후배)",
        "partOfSpeech": "접미사",
        "level": "N5"
      },
      {
        "id": "u1_8",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "先生",
        "furigana": "せんせい",
        "romaji": "sensei",
        "meaning": "선생님, 의사",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_9",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "教師",
        "furigana": "きょうし",
        "romaji": "kyoushi",
        "meaning": "교사 (직업명)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_10",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "学生",
        "furigana": "がくせい",
        "romaji": "gakusei",
        "meaning": "학생",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_11",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "会社員",
        "furigana": "かいしゃいん",
        "romaji": "kaishain",
        "meaning": "회사원",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_12",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "社員",
        "furigana": "しゃいん",
        "romaji": "shain",
        "meaning": "사원 (회사명 뒤)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_13",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "銀行員",
        "furigana": "ぎんこういん",
        "romaji": "ginkouin",
        "meaning": "은행원",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_14",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "医者",
        "furigana": "いしゃ",
        "romaji": "isha",
        "meaning": "의사",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_15",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "研究者",
        "furigana": "けんきゅうしゃ",
        "romaji": "kenkyuusha",
        "meaning": "연구원",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_16",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "エンジニア",
        "furigana": "エンジニア",
        "romaji": "enjinia",
        "meaning": "엔지니어",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_17",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "大学",
        "furigana": "だいがく",
        "romaji": "daigaku",
        "meaning": "대학교",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_18",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "病院",
        "furigana": "びょういん",
        "romaji": "byouin",
        "meaning": "병원",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_19",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "電気",
        "furigana": "でんき",
        "romaji": "denki",
        "meaning": "전기, 전등",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_20",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "だれ",
        "furigana": "だれ",
        "romaji": "dare",
        "meaning": "누구",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u1_21",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "どなた",
        "furigana": "どなた",
        "romaji": "donata",
        "meaning": "어느 분 (정중형)",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u1_22",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "歳",
        "furigana": "さい",
        "romaji": "sai",
        "meaning": "~살, ~세",
        "partOfSpeech": "조수사",
        "level": "N5"
      },
      {
        "id": "u1_23",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "何歳",
        "furigana": "なんさい",
        "romaji": "nansai",
        "meaning": "몇 살",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u1_24",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "おいくつ",
        "furigana": "おいくつ",
        "romaji": "oikutsu",
        "meaning": "몇 살, 연세 (정중형)",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u1_25",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "はい",
        "furigana": "はい",
        "romaji": "hai",
        "meaning": "네, 예",
        "partOfSpeech": "감탄사",
        "level": "N5"
      },
      {
        "id": "u1_26",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "いいえ",
        "furigana": "いいえ",
        "romaji": "iie",
        "meaning": "아니오",
        "partOfSpeech": "감탄사",
        "level": "N5"
      },
      {
        "id": "u1_27",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "初めまして",
        "furigana": "はじめまして",
        "romaji": "hajimemashite",
        "meaning": "처음 뵙겠습니다",
        "partOfSpeech": "인사말",
        "level": "N5"
      },
      {
        "id": "u1_28",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "どうぞよろしく",
        "furigana": "どうぞよろしく",
        "romaji": "douzo yoroshiku",
        "meaning": "잘 부탁드립니다",
        "partOfSpeech": "인사말",
        "level": "N5"
      },
      {
        "id": "u1_29",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "韓国",
        "furigana": "かんこく",
        "romaji": "kankoku",
        "meaning": "한국",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_30",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "日本",
        "furigana": "にほん",
        "romaji": "nihon",
        "meaning": "일본",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_31",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "アメリカ",
        "furigana": "アメリカ",
        "romaji": "amerika",
        "meaning": "미국",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_32",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "中国",
        "furigana": "ちゅうごく",
        "romaji": "chuugoku",
        "meaning": "중국",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_33",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "イギリス",
        "furigana": "イギリス",
        "romaji": "igirisu",
        "meaning": "영국",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u1_34",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "人",
        "furigana": "じん",
        "romaji": "jin",
        "meaning": "~사람, ~인",
        "partOfSpeech": "접미사",
        "level": "N5"
      },
      {
        "id": "u1_35",
        "category": "n5_curriculum",
        "unitNumber": 1,
        "kanji": "語",
        "furigana": "ご",
        "romaji": "go",
        "meaning": "~어 (언어)",
        "partOfSpeech": "접미사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 2,
    "title": "제 2과: 사물과 지시대명사",
    "description": "사물을 가리키는 지시대명사(이것/그것/저것)와 소유의 조사 の",
    "keyGrammar": "これ / それ / あれ / どれ / この・その・あの / 〜の〜",
    "grammarLesson": {
      "id": "g_unit_2",
      "unitNumber": 2,
      "title": "제 2과 문법 해설",
      "pattern": "これ・それ・あれ は [사물] です / [명사] の [명사]",
      "description": "말하는 이 중심: これ(이것), 듣는 이 중심: それ(그것), 둘 다 멀리: あれ(저것). 조사 の는 소유나 소속을 나타냅니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "これ",
              "furigana": "これ"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "이것입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u2_1",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "これ",
        "furigana": "これ",
        "romaji": "kore",
        "meaning": "이것",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u2_2",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "それ",
        "furigana": "それ",
        "romaji": "sore",
        "meaning": "그것",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u2_3",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "あれ",
        "furigana": "あれ",
        "romaji": "are",
        "meaning": "저것",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u2_4",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "どれ",
        "furigana": "どれ",
        "romaji": "dore",
        "meaning": "어느 것",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u2_5",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "この",
        "furigana": "この",
        "romaji": "kono",
        "meaning": "이 ~",
        "partOfSpeech": "연체사",
        "level": "N5"
      },
      {
        "id": "u2_6",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "その",
        "furigana": "その",
        "romaji": "sono",
        "meaning": "그 ~",
        "partOfSpeech": "연체사",
        "level": "N5"
      },
      {
        "id": "u2_7",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "あの",
        "furigana": "あの",
        "romaji": "ano",
        "meaning": "저 ~",
        "partOfSpeech": "연체사",
        "level": "N5"
      },
      {
        "id": "u2_8",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "どの",
        "furigana": "どの",
        "romaji": "dono",
        "meaning": "어느 ~",
        "partOfSpeech": "연체사",
        "level": "N5"
      },
      {
        "id": "u2_9",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "本",
        "furigana": "ほん",
        "romaji": "hon",
        "meaning": "책",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_10",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "辞書",
        "furigana": "じしょ",
        "romaji": "jisho",
        "meaning": "사전",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_11",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "雑誌",
        "furigana": "ざっし",
        "romaji": "zasshi",
        "meaning": "잡지",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_12",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "新聞",
        "furigana": "しんぶん",
        "romaji": "shinbun",
        "meaning": "신문",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_13",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "ノート",
        "furigana": "ノート",
        "romaji": "nooto",
        "meaning": "공책",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_14",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "手帳",
        "furigana": "てちょう",
        "romaji": "techou",
        "meaning": "수첩",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_15",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "名刺",
        "furigana": "めいし",
        "romaji": "meishi",
        "meaning": "명함",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_16",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "カード",
        "furigana": "カード",
        "romaji": "kaado",
        "meaning": "카드",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_17",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "鉛筆",
        "furigana": "えんぴつ",
        "romaji": "enpitsu",
        "meaning": "연필",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_18",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "ボールペン",
        "furigana": "ボールペン",
        "romaji": "boorupen",
        "meaning": "볼펜",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_19",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "シャープペンシル",
        "furigana": "シャープペンシル",
        "romaji": "shaapupenshiru",
        "meaning": "샤프펜슬",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_20",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "鍵",
        "furigana": "かぎ",
        "romaji": "kagi",
        "meaning": "열쇠",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_21",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "時計",
        "furigana": "とけい",
        "romaji": "tokei",
        "meaning": "시계",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_22",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "傘",
        "furigana": "かさ",
        "romaji": "kasa",
        "meaning": "우산",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_23",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "鞄",
        "furigana": "かばん",
        "romaji": "kaban",
        "meaning": "가방",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_24",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "テレビ",
        "furigana": "テレビ",
        "romaji": "terebi",
        "meaning": "텔레비전",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_25",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "ラジオ",
        "furigana": "ラジオ",
        "romaji": "rajio",
        "meaning": "라디오",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_26",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "カメラ",
        "furigana": "カメラ",
        "romaji": "kamera",
        "meaning": "카메라",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_27",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "コンピューター",
        "furigana": "コンピューター",
        "romaji": "konpyuutaa",
        "meaning": "컴퓨터",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_28",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "車",
        "furigana": "くるま",
        "romaji": "kuruma",
        "meaning": "자동차",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_29",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "机",
        "furigana": "つくえ",
        "romaji": "tsukue",
        "meaning": "책상",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_30",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "椅子",
        "furigana": "いす",
        "romaji": "isu",
        "meaning": "의자",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_31",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "チョコレート",
        "furigana": "チョコレート",
        "romaji": "chokoreeto",
        "meaning": "초콜릿",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_32",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "コーヒー",
        "furigana": "コーヒー",
        "romaji": "koohii",
        "meaning": "커피",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_33",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "お土産",
        "furigana": "おみやげ",
        "romaji": "omiyage",
        "meaning": "선물, 특산품",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_34",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "英語",
        "furigana": "えいご",
        "romaji": "eigo",
        "meaning": "영어",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u2_35",
        "category": "n5_curriculum",
        "unitNumber": 2,
        "kanji": "何",
        "furigana": "なん・なに",
        "romaji": "nan / nani",
        "meaning": "무엇",
        "partOfSpeech": "의문사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 3,
    "title": "제 3과: 장소와 위치 & 쇼핑",
    "description": "장소를 묻고 안내하는 표현과 가격을 묻고 쇼핑하기",
    "keyGrammar": "ここ / そこ / あそこ / どこ / こちら・そちら・あちら / いくらですか",
    "grammarLesson": {
      "id": "g_unit_3",
      "unitNumber": 3,
      "title": "제 3과 문법 해설",
      "pattern": "[장소] は ここ・そこ・あそこ です / [사물] は いくらですか",
      "description": "장소 지시: ここ(여기), そこ(거기), あそこ(저기), どこ(어디). 방향/정중: こちら, そちら, あちら.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "ここ",
              "furigana": "ここ"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "여기입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u3_1",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "ここ",
        "furigana": "ここ",
        "romaji": "koko",
        "meaning": "여기",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u3_2",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "そこ",
        "furigana": "そこ",
        "romaji": "soko",
        "meaning": "거기",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u3_3",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "あそこ",
        "furigana": "あそこ",
        "romaji": "asoko",
        "meaning": "저기",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u3_4",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "どこ",
        "furigana": "どこ",
        "romaji": "doko",
        "meaning": "어디",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u3_5",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "こちら",
        "furigana": "こちら",
        "romaji": "kochira",
        "meaning": "이쪽 (정중형)",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u3_6",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "そちら",
        "furigana": "そちら",
        "romaji": "sochira",
        "meaning": "그쪽 (정중형)",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u3_7",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "あちら",
        "furigana": "あちら",
        "romaji": "achira",
        "meaning": "저쪽 (정중형)",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u3_8",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "どちら",
        "furigana": "どちら",
        "romaji": "dochira",
        "meaning": "어느 쪽 (정중형)",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u3_9",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "教室",
        "furigana": "きょうしつ",
        "romaji": "kyoushitsu",
        "meaning": "교실",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_10",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "食堂",
        "furigana": "しょくどう",
        "romaji": "shokudou",
        "meaning": "식당",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_11",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "事務所",
        "furigana": "じむしょ",
        "romaji": "jimusho",
        "meaning": "사무실",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_12",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "会議室",
        "furigana": "かいぎしつ",
        "romaji": "kaigishitsu",
        "meaning": "회의실",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_13",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "受付",
        "furigana": "うけつけ",
        "romaji": "uketsuke",
        "meaning": "접수처, 안내데스크",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_14",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "ロビー",
        "furigana": "ロビー",
        "romaji": "robii",
        "meaning": "로비",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_15",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "部屋",
        "furigana": "へや",
        "romaji": "heya",
        "meaning": "방",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_16",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "トイレ",
        "furigana": "トイレ",
        "romaji": "toire",
        "meaning": "화장실",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_17",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "階段",
        "furigana": "かいだん",
        "romaji": "kaidan",
        "meaning": "계단",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_18",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "エレベーター",
        "furigana": "エレベーター",
        "romaji": "erebeetaa",
        "meaning": "엘리베이터",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_19",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "エスカレーター",
        "furigana": "エスカレーター",
        "romaji": "esukareetaa",
        "meaning": "에스컬레이터",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_20",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "国",
        "furigana": "くに",
        "romaji": "kuni",
        "meaning": "나라, 국가",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_21",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "会社",
        "furigana": "かいしゃ",
        "romaji": "kaisha",
        "meaning": "회사",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_22",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "家",
        "furigana": "うち・いえ",
        "romaji": "uchi / ie",
        "meaning": "집",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_23",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "電話",
        "furigana": "でんわ",
        "romaji": "denwa",
        "meaning": "전화",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_24",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "靴",
        "furigana": "くつ",
        "romaji": "kutsu",
        "meaning": "신발, 구두",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_25",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "ネクタイ",
        "furigana": "ネクタイ",
        "romaji": "nekutai",
        "meaning": "넥타이",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_26",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "ワイン",
        "furigana": "ワイン",
        "romaji": "wain",
        "meaning": "와인",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_27",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "売り場",
        "furigana": "うりば",
        "romaji": "uriba",
        "meaning": "매장, 파는 곳",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_28",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "地下",
        "furigana": "ちか",
        "romaji": "chika",
        "meaning": "지하",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_29",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "階",
        "furigana": "かい",
        "romaji": "kai",
        "meaning": "~층",
        "partOfSpeech": "조수사",
        "level": "N5"
      },
      {
        "id": "u3_30",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "何階",
        "furigana": "なんがい",
        "romaji": "nangai",
        "meaning": "몇 층",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u3_31",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "円",
        "furigana": "えん",
        "romaji": "en",
        "meaning": "엔 (화폐 단위)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_32",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "いくら",
        "furigana": "いくら",
        "romaji": "ikura",
        "meaning": "얼마",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u3_33",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "百",
        "furigana": "ひゃく",
        "romaji": "hyaku",
        "meaning": "백 (100)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_34",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "千",
        "furigana": "せん",
        "romaji": "sen",
        "meaning": "천 (1,000)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u3_35",
        "category": "n5_curriculum",
        "unitNumber": 3,
        "kanji": "万",
        "furigana": "まん",
        "romaji": "man",
        "meaning": "만 (10,000)",
        "partOfSpeech": "명사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 4,
    "title": "제 4과: 시간과 일과 & 기본 동사",
    "description": "시간, 분, 요일 및 기본 동작(~ます / ~ません / ~ました)",
    "keyGrammar": "[시간] に [동사] ます / 〜から 〜まで",
    "grammarLesson": {
      "id": "g_unit_4",
      "unitNumber": 4,
      "title": "제 4과 문법 해설",
      "pattern": "[시간] に [동사] ます / 〜から 〜まで",
      "description": "구체적인 시각 뒤에 조사 に(~에)를 붙이고, 동작의 시작과 끝은 から(~부터)와 まで(~까지)를 씁니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "起きる",
              "furigana": "おきる"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "일어나다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u4_1",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "起きる",
        "furigana": "おきる",
        "romaji": "okiru",
        "meaning": "일어나다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u4_2",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "寝る",
        "furigana": "ねる",
        "romaji": "neru",
        "meaning": "자다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u4_3",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "働く",
        "furigana": "はたらく",
        "romaji": "hataraku",
        "meaning": "일하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u4_4",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "休む",
        "furigana": "やすむ",
        "romaji": "yasumu",
        "meaning": "쉬다, 결석하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u4_5",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "勉強する",
        "furigana": "べんきょうする",
        "romaji": "benkyousuru",
        "meaning": "공부하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u4_6",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "終わる",
        "furigana": "おわる",
        "romaji": "owaru",
        "meaning": "끝나다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u4_7",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "デパート",
        "furigana": "デパート",
        "romaji": "depaato",
        "meaning": "백화점",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_8",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "銀行",
        "furigana": "ぎんこう",
        "romaji": "ginkou",
        "meaning": "은행",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_9",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "郵便局",
        "furigana": "ゆうびんきょく",
        "romaji": "yuubinkyoku",
        "meaning": "우체국",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_10",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "図書館",
        "furigana": "としょかん",
        "romaji": "toshokan",
        "meaning": "도서관",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_11",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "美術館",
        "furigana": "びじゅつかん",
        "romaji": "bijutsukan",
        "meaning": "미술관",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_12",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "今",
        "furigana": "いま",
        "romaji": "ima",
        "meaning": "지금",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_13",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "時",
        "furigana": "じ",
        "romaji": "ji",
        "meaning": "~시",
        "partOfSpeech": "조수사",
        "level": "N5"
      },
      {
        "id": "u4_14",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "分",
        "furigana": "ふん・ぷん",
        "romaji": "fun / pun",
        "meaning": "~분",
        "partOfSpeech": "조수사",
        "level": "N5"
      },
      {
        "id": "u4_15",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "半",
        "furigana": "はん",
        "romaji": "han",
        "meaning": "반 (30분)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_16",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "何時",
        "furigana": "なんじ",
        "romaji": "nanji",
        "meaning": "몇 시",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u4_17",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "何分",
        "furigana": "なんぷん",
        "romaji": "nanpun",
        "meaning": "몇 분",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u4_18",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "午前",
        "furigana": "ごぜん",
        "romaji": "gozen",
        "meaning": "오전",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_19",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "午後",
        "furigana": "ごご",
        "romaji": "gogo",
        "meaning": "오후",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_20",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "朝",
        "furigana": "あさ",
        "romaji": "asa",
        "meaning": "아침",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_21",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "昼",
        "furigana": "ひる",
        "romaji": "hiru",
        "meaning": "낮, 점심",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_22",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "晩",
        "furigana": "ばん",
        "romaji": "ban",
        "meaning": "밤, 저녁",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_23",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "夜",
        "furigana": "よる",
        "romaji": "yoru",
        "meaning": "밤",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_24",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "おととい",
        "furigana": "おととい",
        "romaji": "ototoi",
        "meaning": "그저께",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_25",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "昨日",
        "furigana": "きのう",
        "romaji": "kinou",
        "meaning": "어제",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_26",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "今日",
        "furigana": "きょう",
        "romaji": "kyou",
        "meaning": "오늘",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_27",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "明日",
        "furigana": "あした",
        "romaji": "ashita",
        "meaning": "내일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_28",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "あさって",
        "furigana": "あさって",
        "romaji": "asatte",
        "meaning": "모레",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_29",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "今朝",
        "furigana": "けさ",
        "romaji": "kesa",
        "meaning": "오늘 아침",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_30",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "今晩",
        "furigana": "こんばん",
        "romaji": "konban",
        "meaning": "오늘 밤",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_31",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "休み",
        "furigana": "やすみ",
        "romaji": "yasumi",
        "meaning": "휴일, 쉼",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_32",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "昼休み",
        "furigana": "ひるやすみ",
        "romaji": "hiruyasumi",
        "meaning": "점심시간",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_33",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "毎朝",
        "furigana": "まいあさ",
        "romaji": "maiasa",
        "meaning": "매일 아침",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_34",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "毎晩",
        "furigana": "まいばん",
        "romaji": "maiban",
        "meaning": "매일 밤",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_35",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "毎日",
        "furigana": "まいにち",
        "romaji": "mainichi",
        "meaning": "매일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_36",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "月曜日",
        "furigana": "げつようび",
        "romaji": "getsuyoubi",
        "meaning": "월요일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_37",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "火曜日",
        "furigana": "かようび",
        "romaji": "kayoubi",
        "meaning": "화요일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_38",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "水曜日",
        "furigana": "すいようび",
        "romaji": "suiyoubi",
        "meaning": "수요일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_39",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "木曜日",
        "furigana": "もくようび",
        "romaji": "mokuyoubi",
        "meaning": "목요일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u4_40",
        "category": "n5_curriculum",
        "unitNumber": 4,
        "kanji": "金曜日",
        "furigana": "きんようび",
        "romaji": "kinyoubi",
        "meaning": "금요일",
        "partOfSpeech": "명사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 5,
    "title": "제 5과: 이동과 교통수단",
    "description": "가다/오다/돌아가다 및 교통수단, 날짜 표현",
    "keyGrammar": "[장소] へ 行きます・来ます・帰ります / [수단] で 行きます",
    "grammarLesson": {
      "id": "g_unit_5",
      "unitNumber": 5,
      "title": "제 5과 문법 해설",
      "pattern": "[장소] へ 行きます / [수단] で 行きます",
      "description": "이동 목적지를 나타낼 때는 조사 へ[에]를 쓰고, 이동 수단이나 방법은 조사 で[로/타고]를 씁니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "土曜日",
              "furigana": "どようび"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "토요일입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u5_1",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "土曜日",
        "furigana": "どようび",
        "romaji": "doyoubi",
        "meaning": "토요일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_2",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "日曜日",
        "furigana": "にちようび",
        "romaji": "nichiyoubi",
        "meaning": "일요일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_3",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "何曜日",
        "furigana": "なんようび",
        "romaji": "nanyoubi",
        "meaning": "무슨 요일",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u5_4",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "行く",
        "furigana": "いく",
        "romaji": "iku",
        "meaning": "가다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u5_5",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "来る",
        "furigana": "くる",
        "romaji": "kuru",
        "meaning": "오다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u5_6",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "帰る",
        "furigana": "かえる",
        "romaji": "kaeru",
        "meaning": "돌아가다, 돌아오다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u5_7",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "学校",
        "furigana": "がっこう",
        "romaji": "gakkou",
        "meaning": "학교",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_8",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "スーパー",
        "furigana": "スーパー",
        "romaji": "suupaa",
        "meaning": "슈퍼마켓",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_9",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "駅",
        "furigana": "えき",
        "romaji": "eki",
        "meaning": "역, 기차역",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_10",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "飛行機",
        "furigana": "ひこうき",
        "romaji": "hikouki",
        "meaning": "비행기",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_11",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "船",
        "furigana": "ふね",
        "romaji": "fune",
        "meaning": "배",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_12",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "電車",
        "furigana": "でんしゃ",
        "romaji": "densha",
        "meaning": "전철",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_13",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "地下鉄",
        "furigana": "ちかてつ",
        "romaji": "chikatetsu",
        "meaning": "지하철",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_14",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "新幹線",
        "furigana": "しんかんせん",
        "romaji": "shinkansen",
        "meaning": "신칸센(고속열차)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_15",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "バス",
        "furigana": "バス",
        "romaji": "basu",
        "meaning": "버스",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_16",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "タクシー",
        "furigana": "タクシー",
        "romaji": "takushii",
        "meaning": "택시",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_17",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "自転車",
        "furigana": "じてんしゃ",
        "romaji": "jitensha",
        "meaning": "자전거",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_18",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "歩いて",
        "furigana": "あるいて",
        "romaji": "aruite",
        "meaning": "걸어서",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u5_19",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "人",
        "furigana": "ひと",
        "romaji": "hito",
        "meaning": "사람",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_20",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "友達",
        "furigana": "ともだち",
        "romaji": "tomodachi",
        "meaning": "친구",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_21",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "彼",
        "furigana": "かれ",
        "romaji": "kare",
        "meaning": "그, 남자친구",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_22",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "彼女",
        "furigana": "かのじょ",
        "romaji": "kanojo",
        "meaning": "그녀, 여자친구",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_23",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "家族",
        "furigana": "かぞく",
        "romaji": "kazoku",
        "meaning": "가족",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_24",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "一人で",
        "furigana": "ひとりで",
        "romaji": "hitoride",
        "meaning": "혼자서",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u5_25",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "先週",
        "furigana": "せんしゅう",
        "romaji": "senshuu",
        "meaning": "지난주",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_26",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "今週",
        "furigana": "こんしゅう",
        "romaji": "konshuu",
        "meaning": "이번주",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_27",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "来週",
        "furigana": "らいしゅう",
        "romaji": "raishuu",
        "meaning": "다음주",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_28",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "先月",
        "furigana": "せんげつ",
        "romaji": "sengetsu",
        "meaning": "지난달",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_29",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "今月",
        "furigana": "こんげつ",
        "romaji": "kongetsu",
        "meaning": "이번달",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_30",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "来月",
        "furigana": "らいげつ",
        "romaji": "raigetsu",
        "meaning": "다음달",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_31",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "去年",
        "furigana": "きょねん",
        "romaji": "kyonen",
        "meaning": "작년",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_32",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "今年",
        "furigana": "ことし",
        "romaji": "kotoshi",
        "meaning": "올해",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_33",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "来年",
        "furigana": "らいねん",
        "romaji": "rainen",
        "meaning": "내년",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_34",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "年",
        "furigana": "とし・ねん",
        "romaji": "toshi / nen",
        "meaning": "해, 년",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_35",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "何年",
        "furigana": "なんねん",
        "romaji": "nannen",
        "meaning": "몇 년",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u5_36",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "月",
        "furigana": "がつ",
        "romaji": "gatsu",
        "meaning": "~월",
        "partOfSpeech": "조수사",
        "level": "N5"
      },
      {
        "id": "u5_37",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "何月",
        "furigana": "なんがつ",
        "romaji": "nangatsu",
        "meaning": "몇 월",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u5_38",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "一日",
        "furigana": "ついたち",
        "romaji": "tsuitachi",
        "meaning": "1일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u5_39",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "いつ",
        "furigana": "いつ",
        "romaji": "itsu",
        "meaning": "언제",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u5_40",
        "category": "n5_curriculum",
        "unitNumber": 5,
        "kanji": "誕生日",
        "furigana": "たんじょうび",
        "romaji": "tanjoubi",
        "meaning": "생일",
        "partOfSpeech": "명사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 6,
    "title": "제 6과: 식사와 동작의 대상",
    "description": "음식과 음료, 목적격 조사 を, 장소 조사 で(~에서)",
    "keyGrammar": "[사물] を [동사] ます / [장소] で [동사] ます",
    "grammarLesson": {
      "id": "g_unit_6",
      "unitNumber": 6,
      "title": "제 6과 문법 해설",
      "pattern": "[사물] を [동사] ます / [장소] で [동사] ます",
      "description": "행동의 목적어에는 조사 を[오]를 쓰고, 동작이 일어나는 장소에는 조사 で[에서]를 씁니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "食べる",
              "furigana": "たべる"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "먹다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u6_1",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "食べる",
        "furigana": "たべる",
        "romaji": "taberu",
        "meaning": "먹다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_2",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "飲む",
        "furigana": "のむ",
        "romaji": "nomu",
        "meaning": "마시다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_3",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "吸う",
        "furigana": "すう",
        "romaji": "suu",
        "meaning": "(담배를) 피우다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_4",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "見る",
        "furigana": "みる",
        "romaji": "miru",
        "meaning": "보다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_5",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "聞く",
        "furigana": "きく",
        "romaji": "kiku",
        "meaning": "듣다, 묻다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_6",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "読む",
        "furigana": "よむ",
        "romaji": "yomu",
        "meaning": "읽다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_7",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "書く",
        "furigana": "かく",
        "romaji": "kaku",
        "meaning": "쓰다, 그리다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_8",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "買う",
        "furigana": "かう",
        "romaji": "kau",
        "meaning": "사다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_9",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "撮る",
        "furigana": "とる",
        "romaji": "toru",
        "meaning": "(사진을) 찍다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_10",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "する",
        "furigana": "する",
        "romaji": "suru",
        "meaning": "하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_11",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "会う",
        "furigana": "あう",
        "romaji": "au",
        "meaning": "만나다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u6_12",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "ご飯",
        "furigana": "ごはん",
        "romaji": "gohan",
        "meaning": "밥, 식사",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_13",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "朝ご飯",
        "furigana": "あさごはん",
        "romaji": "asagohan",
        "meaning": "아침밥",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_14",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "昼ご飯",
        "furigana": "ひるごはん",
        "romaji": "hirugohan",
        "meaning": "점심밥",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_15",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "晩ご飯",
        "furigana": "ばんごはん",
        "romaji": "bangohan",
        "meaning": "저녁밥",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_16",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "パン",
        "furigana": "パン",
        "romaji": "pan",
        "meaning": "빵",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_17",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "卵",
        "furigana": "たまご",
        "romaji": "tamago",
        "meaning": "달걀",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_18",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "肉",
        "furigana": "にく",
        "romaji": "niku",
        "meaning": "고기",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_19",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "魚",
        "furigana": "さかな",
        "romaji": "sakana",
        "meaning": "생선",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_20",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "野菜",
        "furigana": "やさい",
        "romaji": "yasai",
        "meaning": "채소",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_21",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "果物",
        "furigana": "くだもの",
        "romaji": "kudamono",
        "meaning": "과일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_22",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "水",
        "furigana": "みず",
        "romaji": "mizu",
        "meaning": "물",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_23",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "お茶",
        "furigana": "おちゃ",
        "romaji": "ocha",
        "meaning": "차 (녹차)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_24",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "紅茶",
        "furigana": "こうちゃ",
        "romaji": "koucha",
        "meaning": "홍차",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_25",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "牛乳",
        "furigana": "ぎゅうにゅう",
        "romaji": "gyuunyuu",
        "meaning": "우유",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_26",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "ジュース",
        "furigana": "ジュース",
        "romaji": "juusu",
        "meaning": "주스",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_27",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "ビール",
        "furigana": "ビール",
        "romaji": "biiru",
        "meaning": "맥주",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_28",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "お酒",
        "furigana": "おさけ",
        "romaji": "osake",
        "meaning": "술, 일본주",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_29",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "煙草",
        "furigana": "たばこ",
        "romaji": "tabako",
        "meaning": "담배",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_30",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "手紙",
        "furigana": "てがみ",
        "romaji": "tegami",
        "meaning": "편지",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_31",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "レポート",
        "furigana": "レポート",
        "romaji": "repooto",
        "meaning": "보고서",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_32",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "写真",
        "furigana": "しゃしん",
        "romaji": "shashin",
        "meaning": "사진",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_33",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "ビデオ",
        "furigana": "ビデオ",
        "romaji": "bideo",
        "meaning": "비디오, 영상",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_34",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "店",
        "furigana": "みせ",
        "romaji": "mise",
        "meaning": "가게, 상점",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_35",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "庭",
        "furigana": "にわ",
        "romaji": "niwa",
        "meaning": "마당, 정원",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_36",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "宿題",
        "furigana": "しゅくだい",
        "romaji": "shukudai",
        "meaning": "숙제",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_37",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "テニス",
        "furigana": "テニス",
        "romaji": "tenisu",
        "meaning": "테니스",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_38",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "サッカー",
        "furigana": "サッカー",
        "romaji": "sakkaa",
        "meaning": "축구",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_39",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "お花見",
        "furigana": "おはなみ",
        "romaji": "ohanami",
        "meaning": "꽃구경",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u6_40",
        "category": "n5_curriculum",
        "unitNumber": 6,
        "kanji": "一緒に",
        "furigana": "いっしょに",
        "romaji": "isshoni",
        "meaning": "함께, 같이",
        "partOfSpeech": "부사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 7,
    "title": "제 7과: 도구와 주고받기",
    "description": "수단과 도구(で), 언어로 말하기, 선물 주고받기(あげます / もらいます)",
    "keyGrammar": "[도구] で [동사] ます / [사람] に あげます・もらいます",
    "grammarLesson": {
      "id": "g_unit_7",
      "unitNumber": 7,
      "title": "제 7과 문법 해설",
      "pattern": "[도구] で [동사] / [사람] に あげます・もらいます",
      "description": "수단/도구는 で, 사람에게 주거나 받을 때는 대상에 に를 붙입니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "切る",
              "furigana": "きる"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "자르다, 깎다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u7_1",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "切る",
        "furigana": "きる",
        "romaji": "kiru",
        "meaning": "자르다, 깎다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u7_2",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "送る",
        "furigana": "おくる",
        "romaji": "okuru",
        "meaning": "보내다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u7_3",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "あげる",
        "furigana": "あげる",
        "romaji": "ageru",
        "meaning": "주다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u7_4",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "もらう",
        "furigana": "もらう",
        "romaji": "morau",
        "meaning": "받다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u7_5",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "貸す",
        "furigana": "かす",
        "romaji": "kasu",
        "meaning": "빌려주다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u7_6",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "借りる",
        "furigana": "かりる",
        "romaji": "kariru",
        "meaning": "빌리다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u7_7",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "教える",
        "furigana": "おしえる",
        "romaji": "oshieru",
        "meaning": "가르치다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u7_8",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "習う",
        "furigana": "ならう",
        "romaji": "narau",
        "meaning": "배우다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u7_9",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "かける",
        "furigana": "かける",
        "romaji": "kakeru",
        "meaning": "(전화를) 걸다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u7_10",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "手",
        "furigana": "て",
        "romaji": "te",
        "meaning": "손",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_11",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "箸",
        "furigana": "はし",
        "romaji": "hashi",
        "meaning": "젓가락",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_12",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "スプーン",
        "furigana": "スプーン",
        "romaji": "supuun",
        "meaning": "숟가락",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_13",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "ナイフ",
        "furigana": "ナイフ",
        "romaji": "naifu",
        "meaning": "나이프, 칼",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_14",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "フォーク",
        "furigana": "フォーク",
        "romaji": "fooku",
        "meaning": "포크",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_15",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "はさみ",
        "furigana": "はさみ",
        "romaji": "hasami",
        "meaning": "가위",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_16",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "パソコン",
        "furigana": "パソコン",
        "romaji": "pasokon",
        "meaning": "노트북, PC",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_17",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "ケータイ",
        "furigana": "ケータイ",
        "romaji": "keetai",
        "meaning": "휴대폰",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_18",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "メール",
        "furigana": "メール",
        "romaji": "meeru",
        "meaning": "이메일",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_19",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "年賀状",
        "furigana": "ねんがじょう",
        "romaji": "nengajou",
        "meaning": "연하장",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_20",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "消しゴム",
        "furigana": "けしごむ",
        "romaji": "keshigomu",
        "meaning": "지우개",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_21",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "紙",
        "furigana": "かみ",
        "romaji": "kami",
        "meaning": "종이",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_22",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "花",
        "furigana": "はな",
        "romaji": "hana",
        "meaning": "꽃",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_23",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "シャツ",
        "furigana": "シャツ",
        "romaji": "shatsu",
        "meaning": "셔츠",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_24",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "プレゼント",
        "furigana": "プレゼント",
        "romaji": "purezento",
        "meaning": "선물",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_25",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "荷物",
        "furigana": "にもつ",
        "romaji": "nimotsu",
        "meaning": "짐, 수하물",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_26",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "お金",
        "furigana": "おかね",
        "romaji": "okane",
        "meaning": "돈",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_27",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "切符",
        "furigana": "きっぷ",
        "romaji": "kippu",
        "meaning": "표, 티켓",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_28",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "クリスマス",
        "furigana": "クリスマス",
        "romaji": "kurisumasu",
        "meaning": "크리스마스",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_29",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "父",
        "furigana": "ちち",
        "romaji": "chichi",
        "meaning": "(나의) 아버지",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_30",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "母",
        "furigana": "はは",
        "romaji": "haha",
        "meaning": "(나의) 어머니",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_31",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "お父さん",
        "furigana": "おとうさん",
        "romaji": "otousan",
        "meaning": "(남의) 아버지",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_32",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "お母さん",
        "furigana": "おかあさん",
        "romaji": "okaasan",
        "meaning": "(남의) 어머니",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u7_33",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "もう",
        "furigana": "もう",
        "romaji": "mou",
        "meaning": "벌써, 이미",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u7_34",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "まだ",
        "furigana": "まだ",
        "romaji": "mada",
        "meaning": "아직",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u7_35",
        "category": "n5_curriculum",
        "unitNumber": 7,
        "kanji": "これから",
        "furigana": "これから",
        "romaji": "korekara",
        "meaning": "이제부터",
        "partOfSpeech": "부사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 8,
    "title": "제 8과: 성질과 상태 (형용사 기초)",
    "description": "사물의 성질이나 감정을 묘사하는 이(い)형용사와 나(な)형용사",
    "keyGrammar": "[명사] は [이형용사] です / [나형용사] です / [형용사] + [명사]",
    "grammarLesson": {
      "id": "g_unit_8",
      "unitNumber": 8,
      "title": "제 8과 문법 해설",
      "pattern": "[명사] は [형용사] です / [형용사] な [명사]",
      "description": "이형용사는 어미가 い로 끝나며 명사를 바로 수식합니다. 나형용사는 명사를 수식할 때 な를 붙입니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "ハンサム",
              "furigana": "ハンサム"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "잘생긴입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u8_1",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "ハンサム",
        "furigana": "ハンサム",
        "romaji": "hansamu",
        "meaning": "잘생긴",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_2",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "きれい",
        "furigana": "きれい",
        "romaji": "kirei",
        "meaning": "예쁜, 깨끗한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_3",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "静か",
        "furigana": "しずか",
        "romaji": "shizuka",
        "meaning": "조용한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_4",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "にぎやか",
        "furigana": "にぎやか",
        "romaji": "nigiyaka",
        "meaning": "번화한, 활기찬",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_5",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "有名",
        "furigana": "ゆうめい",
        "romaji": "yuumei",
        "meaning": "유명한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_6",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "親切",
        "furigana": "しんせつ",
        "romaji": "shinsetsu",
        "meaning": "친절한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_7",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "元気",
        "furigana": "げんき",
        "romaji": "genki",
        "meaning": "건강한, 원기왕성한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_8",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "暇",
        "furigana": "ひま",
        "romaji": "hima",
        "meaning": "한가한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_9",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "便利",
        "furigana": "べんり",
        "romaji": "benri",
        "meaning": "편리한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_10",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "素敵",
        "furigana": "すてき",
        "romaji": "suteki",
        "meaning": "멋진, 근사한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_11",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "大きい",
        "furigana": "おおきい",
        "romaji": "ookii",
        "meaning": "크다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_12",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "小さい",
        "furigana": "ちいさい",
        "romaji": "chiisai",
        "meaning": "작다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_13",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "新しい",
        "furigana": "あたらしい",
        "romaji": "atarashii",
        "meaning": "새롭다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_14",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "古い",
        "furigana": "ふるい",
        "romaji": "furui",
        "meaning": "오래되다, 낡다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_15",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "いい",
        "furigana": "いい",
        "romaji": "ii",
        "meaning": "좋다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_16",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "悪い",
        "furigana": "わるい",
        "romaji": "warui",
        "meaning": "나쁘다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_17",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "暑い",
        "furigana": "あつい",
        "romaji": "atsui",
        "meaning": "덥다 (날씨)",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_18",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "熱い",
        "furigana": "あつい",
        "romaji": "atsui",
        "meaning": "뜨겁다 (온도)",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_19",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "寒い",
        "furigana": "さむい",
        "romaji": "samui",
        "meaning": "춥다 (날씨)",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_20",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "冷たい",
        "furigana": "つめたい",
        "romaji": "tsumetai",
        "meaning": "차갑다 (촉감/음료)",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_21",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "難しい",
        "furigana": "むずかしい",
        "romaji": "muzukashii",
        "meaning": "어렵다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_22",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "易しい",
        "furigana": "やさしい",
        "romaji": "yasashii",
        "meaning": "쉽다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_23",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "高い",
        "furigana": "たかい",
        "romaji": "takai",
        "meaning": "비싸다, 높다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_24",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "安い",
        "furigana": "やすい",
        "romaji": "yasui",
        "meaning": "싸다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_25",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "低い",
        "furigana": "ひくい",
        "romaji": "hikui",
        "meaning": "낮다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_26",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "面白い",
        "furigana": "おもしろい",
        "romaji": "omoshiroi",
        "meaning": "재미있다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_27",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "おいしい",
        "furigana": "おいしい",
        "romaji": "oishii",
        "meaning": "맛있다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_28",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "まずい",
        "furigana": "まずい",
        "romaji": "mazui",
        "meaning": "맛없다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_29",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "忙しい",
        "furigana": "いそがしい",
        "romaji": "isogashii",
        "meaning": "바쁘다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_30",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "楽しい",
        "furigana": "たのしい",
        "romaji": "tanoshii",
        "meaning": "즐겁다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_31",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "白い",
        "furigana": "しろい",
        "romaji": "shiroi",
        "meaning": "하얗다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_32",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "黒い",
        "furigana": "くろい",
        "romaji": "kuroi",
        "meaning": "검다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_33",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "赤い",
        "furigana": "あかい",
        "romaji": "akai",
        "meaning": "빨갛다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_34",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "青い",
        "furigana": "あおい",
        "romaji": "aoi",
        "meaning": "파랗다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u8_35",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "とても",
        "furigana": "とても",
        "romaji": "totemo",
        "meaning": "매우, 대단히",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u8_36",
        "category": "n5_curriculum",
        "unitNumber": 8,
        "kanji": "あまり",
        "furigana": "あまり",
        "romaji": "amari",
        "meaning": "그다지 (부정문)",
        "partOfSpeech": "부사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 9,
    "title": "제 9과: 기호와 능력 & 이유",
    "description": "좋아함/싫어함, 잘함/서툼을 나타내는 조사 が와 이유의 から",
    "keyGrammar": "[명사] が 好き・嫌い です / 上手・下手 です / 〜から（이유）",
    "grammarLesson": {
      "id": "g_unit_9",
      "unitNumber": 9,
      "title": "제 9과 문법 해설",
      "pattern": "[명사] が 好きです / [문장] から、[문장]",
      "description": "취향이나 능력을 나타낼 때는 목적어에 조사 を 대신 が를 씁니다. 문장 끝의 から는 원인/이유(~때문에)를 나타냅니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "わかる",
              "furigana": "わかる"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "알다, 이해하다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u9_1",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "わかる",
        "furigana": "わかる",
        "romaji": "wakaru",
        "meaning": "알다, 이해하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u9_2",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "ある",
        "furigana": "ある",
        "romaji": "aru",
        "meaning": "있다 (사물)",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u9_3",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "好き",
        "furigana": "すき",
        "romaji": "suki",
        "meaning": "좋아함",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u9_4",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "嫌い",
        "furigana": "きらい",
        "romaji": "kirai",
        "meaning": "싫어함",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u9_5",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "上手",
        "furigana": "じょうず",
        "romaji": "jouzu",
        "meaning": "잘함, 능숙함",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u9_6",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "下手",
        "furigana": "へた",
        "romaji": "heta",
        "meaning": "서툼, 못함",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u9_7",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "飲み物",
        "furigana": "のみもの",
        "romaji": "nomimono",
        "meaning": "음료",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_8",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "料理",
        "furigana": "りょうり",
        "romaji": "ryouri",
        "meaning": "요리",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_9",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "スポーツ",
        "furigana": "スポーツ",
        "romaji": "supootsu",
        "meaning": "스포츠, 운동",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_10",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "野球",
        "furigana": "やきゅう",
        "romaji": "yakyuu",
        "meaning": "야구",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_11",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "ダンス",
        "furigana": "ダンス",
        "romaji": "dansu",
        "meaning": "춤, 댄스",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_12",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "旅行",
        "furigana": "りょこう",
        "romaji": "ryokou",
        "meaning": "여행",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_13",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "音楽",
        "furigana": "おんがく",
        "romaji": "ongaku",
        "meaning": "음악",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_14",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "歌",
        "furigana": "うた",
        "romaji": "uta",
        "meaning": "노래",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_15",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "クラシック",
        "furigana": "クラシック",
        "romaji": "kurashikku",
        "meaning": "클래식",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_16",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "ジャズ",
        "furigana": "ジャズ",
        "romaji": "jazu",
        "meaning": "재즈",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_17",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "コンサート",
        "furigana": "コンサート",
        "romaji": "konsaato",
        "meaning": "콘서트",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_18",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "カラオケ",
        "furigana": "カラオケ",
        "romaji": "karaoke",
        "meaning": "가라오케, 노래방",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_19",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "歌舞伎",
        "furigana": "かぶき",
        "romaji": "kabuki",
        "meaning": "가부키",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_20",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "絵",
        "furigana": "え",
        "romaji": "e",
        "meaning": "그림",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_21",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "字",
        "furigana": "じ",
        "romaji": "ji",
        "meaning": "글자",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_22",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "漢字",
        "furigana": "かんじ",
        "romaji": "kanji",
        "meaning": "한자",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_23",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "ひらがな",
        "furigana": "ひらがな",
        "romaji": "hiragana",
        "meaning": "히라가나",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_24",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "カタカナ",
        "furigana": "カタカナ",
        "romaji": "katakana",
        "meaning": "가타카나",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_25",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "ローマ字",
        "furigana": "ローマじ",
        "romaji": "roomaji",
        "meaning": "로마자",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_26",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "細かいお金",
        "furigana": "こまかいおかね",
        "romaji": "komakaiokane",
        "meaning": "잔돈",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_27",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "チケット",
        "furigana": "チケット",
        "romaji": "chiketto",
        "meaning": "티켓, 입장권",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_28",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "時間",
        "furigana": "じかん",
        "romaji": "jikan",
        "meaning": "시간",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_29",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "用事",
        "furigana": "ようじ",
        "romaji": "youji",
        "meaning": "볼일, 용무",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_30",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "約束",
        "furigana": "やくそく",
        "romaji": "yakusoku",
        "meaning": "약속",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_31",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "アルバイト",
        "furigana": "アルバイト",
        "romaji": "arubaito",
        "meaning": "아르바이트",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_32",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "ご主人",
        "furigana": "ごしゅじん",
        "romaji": "goshujin",
        "meaning": "(남의) 남편",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_33",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "夫",
        "furigana": "おっと",
        "romaji": "otto",
        "meaning": "(나의) 남편",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_34",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "奥さん",
        "furigana": "おくさん",
        "romaji": "okusan",
        "meaning": "(남의) 아내",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_35",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "妻",
        "furigana": "つま",
        "romaji": "tsuma",
        "meaning": "(나의) 아내",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_36",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "子ども",
        "furigana": "こども",
        "romaji": "kodomo",
        "meaning": "아이, 자식",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u9_37",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "よく",
        "furigana": "よく",
        "romaji": "yoku",
        "meaning": "잘, 자주",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u9_38",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "だいたい",
        "furigana": "だいたい",
        "romaji": "daitai",
        "meaning": "대체로, 대략",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u9_39",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "たくさん",
        "furigana": "たくさん",
        "romaji": "takusan",
        "meaning": "많이",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u9_40",
        "category": "n5_curriculum",
        "unitNumber": 9,
        "kanji": "少し",
        "furigana": "すこし",
        "romaji": "sukoshi",
        "meaning": "조금",
        "partOfSpeech": "부사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 10,
    "title": "제 10과: 위치와 사물/사람의 존재",
    "description": "사물이 있다(あります)와 생물/사람이 있다(います), 위치 명사",
    "keyGrammar": "[장소] に [사물] が あります / [사람/동물] が います / [위치] の [명사]",
    "grammarLesson": {
      "id": "g_unit_10",
      "unitNumber": 10,
      "title": "제 10과 문법 해설",
      "pattern": "[장소] に [명사] が あります・います",
      "description": "스스로 움직이지 못하는 사물/식물은 あります, 사람이나 동물은 います를 씁니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "いる",
              "furigana": "いる"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "있다 (생물/사람)입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u10_1",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "いる",
        "furigana": "いる",
        "romaji": "iru",
        "meaning": "있다 (생물/사람)",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u10_2",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "男の人",
        "furigana": "おとこのひと",
        "romaji": "otokonohito",
        "meaning": "남자",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_3",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "女の人",
        "furigana": "おんなのひと",
        "romaji": "onnanohito",
        "meaning": "여자",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_4",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "男の子",
        "furigana": "おとこのこ",
        "romaji": "otokonoko",
        "meaning": "남자아이",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_5",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "女の子",
        "furigana": "おんなのこ",
        "romaji": "onnanoko",
        "meaning": "여자아이",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_6",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "犬",
        "furigana": "いぬ",
        "romaji": "inu",
        "meaning": "개",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_7",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "猫",
        "furigana": "ねこ",
        "romaji": "neko",
        "meaning": "고양이",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_8",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "パンダ",
        "furigana": "パンダ",
        "romaji": "panda",
        "meaning": "판다",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_9",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "象",
        "furigana": "ぞう",
        "romaji": "zou",
        "meaning": "코끼리",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_10",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "木",
        "furigana": "き",
        "romaji": "ki",
        "meaning": "나무",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_11",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "物",
        "furigana": "もの",
        "romaji": "mono",
        "meaning": "물건",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_12",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "電池",
        "furigana": "でんち",
        "romaji": "denchi",
        "meaning": "건전지",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_13",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "箱",
        "furigana": "はこ",
        "romaji": "hako",
        "meaning": "상자",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_14",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "スイッチ",
        "furigana": "スイッチ",
        "romaji": "suicchi",
        "meaning": "스위치",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_15",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "冷蔵庫",
        "furigana": "れいぞうこ",
        "romaji": "reizouko",
        "meaning": "냉장고",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_16",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "テーブル",
        "furigana": "テーブル",
        "romaji": "teeburu",
        "meaning": "식탁, 테이블",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_17",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "ベッド",
        "furigana": "ベッド",
        "romaji": "beddo",
        "meaning": "침대",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_18",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "棚",
        "furigana": "たな",
        "romaji": "tana",
        "meaning": "선반, 책장",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_19",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "ドア",
        "furigana": "ドア",
        "romaji": "doa",
        "meaning": "문",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_20",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "窓",
        "furigana": "まど",
        "romaji": "mado",
        "meaning": "창문",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_21",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "ポスト",
        "furigana": "ポスト",
        "romaji": "posuto",
        "meaning": "우체통",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_22",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "ビル",
        "furigana": "ビル",
        "romaji": "biru",
        "meaning": "빌딩, 건물",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_23",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "ATM",
        "furigana": "エーティーエム",
        "romaji": "ee-tii-emu",
        "meaning": "현금자동인출기",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_24",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "コンビニ",
        "furigana": "コンビニ",
        "romaji": "konbini",
        "meaning": "편의점",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_25",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "公園",
        "furigana": "こうえん",
        "romaji": "kouen",
        "meaning": "공원",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_26",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "喫茶店",
        "furigana": "きっさてん",
        "romaji": "kissaten",
        "meaning": "찻집, 카페",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_27",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "本屋",
        "furigana": "ほんや",
        "romaji": "honya",
        "meaning": "서점",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_28",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "乗り場",
        "furigana": "のりば",
        "romaji": "noriba",
        "meaning": "승강장, 타는 곳",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_29",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "県",
        "furigana": "けん",
        "romaji": "ken",
        "meaning": "현 (일본 행정구역)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_30",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "上",
        "furigana": "うえ",
        "romaji": "ue",
        "meaning": "위",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_31",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "下",
        "furigana": "した",
        "romaji": "shita",
        "meaning": "아래",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_32",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "前",
        "furigana": "まえ",
        "romaji": "mae",
        "meaning": "앞",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_33",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "後ろ",
        "furigana": "うしろ",
        "romaji": "ushiro",
        "meaning": "뒤",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_34",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "右",
        "furigana": "みぎ",
        "romaji": "migi",
        "meaning": "오른쪽",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_35",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "左",
        "furigana": "ひだり",
        "romaji": "hidari",
        "meaning": "왼쪽",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_36",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "中",
        "furigana": "なか",
        "romaji": "naka",
        "meaning": "안, 속",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_37",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "外",
        "furigana": "そと",
        "romaji": "soto",
        "meaning": "밖",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_38",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "隣",
        "furigana": "となり",
        "romaji": "tonari",
        "meaning": "옆, 이웃",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_39",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "近く",
        "furigana": "ちかく",
        "romaji": "chikaku",
        "meaning": "가까이, 근처",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u10_40",
        "category": "n5_curriculum",
        "unitNumber": 10,
        "kanji": "間",
        "furigana": "あいだ",
        "romaji": "aida",
        "meaning": "사이",
        "partOfSpeech": "명사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 11,
    "title": "제 11과: 수량과 기간 & 조수사",
    "description": "개수(ひとつ、ふたつ), 명, 마리, 권, 장 및 기간 표현",
    "keyGrammar": "[수량 조수사] + [동사] / [기간] に [횟수] 回",
    "grammarLesson": {
      "id": "g_unit_11",
      "unitNumber": 11,
      "title": "제 11과 문법 해설",
      "pattern": "[사물] を [수량] ください / 1か月に [횟수] 回",
      "description": "수량사는 조사 없이 동사 앞에 바로 놓입니다. 물건을 주문할 때는 [물건] を [개수] ください라고 합니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "一つ",
              "furigana": "ひとつ"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "하나 (1개)입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u11_1",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "一つ",
        "furigana": "ひとつ",
        "romaji": "hitotsu",
        "meaning": "하나 (1개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_2",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "二つ",
        "furigana": "ふたつ",
        "romaji": "futatsu",
        "meaning": "둘 (2개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_3",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "三つ",
        "furigana": "みっつ",
        "romaji": "mittsu",
        "meaning": "셋 (3개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_4",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "四つ",
        "furigana": "よっつ",
        "romaji": "yottsu",
        "meaning": "넷 (4개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_5",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "五つ",
        "furigana": "いつつ",
        "romaji": "itsutsu",
        "meaning": "다섯 (5개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_6",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "六つ",
        "furigana": "むっつ",
        "romaji": "muttsu",
        "meaning": "여섯 (6개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_7",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "七つ",
        "furigana": "ななつ",
        "romaji": "nanatsu",
        "meaning": "일곱 (7개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_8",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "八つ",
        "furigana": "やっつ",
        "romaji": "yattsu",
        "meaning": "여덟 (8개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_9",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "九つ",
        "furigana": "ここのつ",
        "romaji": "kokonotsu",
        "meaning": "아홉 (9개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_10",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "十",
        "furigana": "とお",
        "romaji": "too",
        "meaning": "열 (10개)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_11",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "いくつ",
        "furigana": "いくつ",
        "romaji": "ikutsu",
        "meaning": "몇 개",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u11_12",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "一人",
        "furigana": "ひとり",
        "romaji": "hitori",
        "meaning": "한 명",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_13",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "二人",
        "furigana": "ふたり",
        "romaji": "futari",
        "meaning": "두 명",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_14",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "三人",
        "furigana": "さんにん",
        "romaji": "sannin",
        "meaning": "세 명",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_15",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "何人",
        "furigana": "なんにん",
        "romaji": "nannin",
        "meaning": "몇 명",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u11_16",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "台",
        "furigana": "だい",
        "romaji": "dai",
        "meaning": "~대 (차/기계)",
        "partOfSpeech": "조수사",
        "level": "N5"
      },
      {
        "id": "u11_17",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "枚",
        "furigana": "まい",
        "romaji": "mai",
        "meaning": "~장 (종이/셔츠)",
        "partOfSpeech": "조수사",
        "level": "N5"
      },
      {
        "id": "u11_18",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "回",
        "furigana": "かい",
        "romaji": "kai",
        "meaning": "~회, ~번",
        "partOfSpeech": "조수사",
        "level": "N5"
      },
      {
        "id": "u11_19",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "りんご",
        "furigana": "りんご",
        "romaji": "ringo",
        "meaning": "사과",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_20",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "みかん",
        "furigana": "みかん",
        "romaji": "mikan",
        "meaning": "귤",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_21",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "サンドイッチ",
        "furigana": "サンドイッチ",
        "romaji": "sandoicchi",
        "meaning": "샌드위치",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_22",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "カレーライス",
        "furigana": "カレーライス",
        "romaji": "kareeraisu",
        "meaning": "카레라이스",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_23",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "アイスクリーム",
        "furigana": "アイスクリーム",
        "romaji": "aisukuriimu",
        "meaning": "아이스크림",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_24",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "切手",
        "furigana": "きって",
        "romaji": "kitte",
        "meaning": "우표",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_25",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "はがき",
        "furigana": "はがき",
        "romaji": "hagaki",
        "meaning": "엽서",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_26",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "封筒",
        "furigana": "ふうとう",
        "romaji": "fuutou",
        "meaning": "봉투",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_27",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "速達",
        "furigana": "そくたつ",
        "romaji": "sokutatsu",
        "meaning": "빠른우편, 속달",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_28",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "書留",
        "furigana": "かきとめ",
        "romaji": "kakitome",
        "meaning": "등기",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_29",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "エアメール",
        "furigana": "エアメール",
        "romaji": "eameeru",
        "meaning": "항공우편",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_30",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "船便",
        "furigana": "ふなびん",
        "romaji": "funabin",
        "meaning": "선편 (배 우편)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_31",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "両親",
        "furigana": "りょうしん",
        "romaji": "ryoushin",
        "meaning": "부모님",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_32",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "兄弟",
        "furigana": "きょうだい",
        "romaji": "kyoudai",
        "meaning": "형제, 남매",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_33",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "兄",
        "furigana": "あに",
        "romaji": "ani",
        "meaning": "(나의) 형, 오빠",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_34",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "お兄さん",
        "furigana": "おにいさん",
        "romaji": "oniisan",
        "meaning": "(남의) 형, 오빠",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_35",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "姉",
        "furigana": "あね",
        "romaji": "ane",
        "meaning": "(나의) 누나, 언니",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_36",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "お姉さん",
        "furigana": "おねえさん",
        "romaji": "oneesan",
        "meaning": "(남의) 누나, 언니",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_37",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "弟",
        "furigana": "おとうと",
        "romaji": "otouto",
        "meaning": "남동생",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_38",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "妹",
        "furigana": "いもうと",
        "romaji": "imouto",
        "meaning": "여동생",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u11_39",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "週間",
        "furigana": "しゅうかん",
        "romaji": "shuukan",
        "meaning": "~주일 (기간)",
        "partOfSpeech": "조수사",
        "level": "N5"
      },
      {
        "id": "u11_40",
        "category": "n5_curriculum",
        "unitNumber": 11,
        "kanji": "か月",
        "furigana": "かげつ",
        "romaji": "kagetsu",
        "meaning": "~개월 (기간)",
        "partOfSpeech": "조수사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 12,
    "title": "제 12과: 과거형과 비교 표현",
    "description": "명사/형용사의 과거형 및 비교급(~보다 더), 최상급(~중에서 제일)",
    "keyGrammar": "〜より〜のほうが〜です / 〜の中で〜がいちばん〜です",
    "grammarLesson": {
      "id": "g_unit_12",
      "unitNumber": 12,
      "title": "제 12과 문법 해설",
      "pattern": "A より B のほうが [형용사] です / [범위] の中で [사물] が一番です",
      "description": "A보다 B가 더 ~하다: A より B のほうが. 범위 중에서 제일 ~하다: 〜の中で〜がいちばん.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "簡単",
              "furigana": "かんたん"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "간단한입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u12_1",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "簡単",
        "furigana": "かんたん",
        "romaji": "kantan",
        "meaning": "간단한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_2",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "近い",
        "furigana": "ちかい",
        "romaji": "chikai",
        "meaning": "가깝다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_3",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "遠い",
        "furigana": "とおい",
        "romaji": "tooi",
        "meaning": "멀다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_4",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "速い",
        "furigana": "はやい",
        "romaji": "hayai",
        "meaning": "빠르다 (속도)",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_5",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "早い",
        "furigana": "はやい",
        "romaji": "hayai",
        "meaning": "이르다 (시간)",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_6",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "遅い",
        "furigana": "おそい",
        "romaji": "osoi",
        "meaning": "느리다, 늦다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_7",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "多い",
        "furigana": "おおい",
        "romaji": "ooi",
        "meaning": "많다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_8",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "少ない",
        "furigana": "すくない",
        "romaji": "sukunai",
        "meaning": "적다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_9",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "暖かい",
        "furigana": "あたたかい",
        "romaji": "atatakai",
        "meaning": "따뜻하다 (날씨)",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_10",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "温かい",
        "furigana": "あたたかい",
        "romaji": "atatakai",
        "meaning": "따뜻하다 (음식)",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_11",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "涼しい",
        "furigana": "すずしい",
        "romaji": "suzushii",
        "meaning": "시원하다, 선선하다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_12",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "甘い",
        "furigana": "あまい",
        "romaji": "amai",
        "meaning": "달다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_13",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "辛い",
        "furigana": "からい",
        "romaji": "karai",
        "meaning": "맵다, 짜다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_14",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "重い",
        "furigana": "おもい",
        "romaji": "omoi",
        "meaning": "무겁다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_15",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "軽い",
        "furigana": "かるい",
        "romaji": "karui",
        "meaning": "가볍다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u12_16",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "季節",
        "furigana": "きせつ",
        "romaji": "kisetsu",
        "meaning": "계절",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_17",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "春",
        "furigana": "はる",
        "romaji": "haru",
        "meaning": "봄",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_18",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "夏",
        "furigana": "なつ",
        "romaji": "natsu",
        "meaning": "여름",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_19",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "秋",
        "furigana": "あき",
        "romaji": "aki",
        "meaning": "가을",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_20",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "冬",
        "furigana": "ふゆ",
        "romaji": "fuyu",
        "meaning": "겨울",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_21",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "天気",
        "furigana": "てんき",
        "romaji": "tenki",
        "meaning": "날씨",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_22",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "雨",
        "furigana": "あめ",
        "romaji": "ame",
        "meaning": "비",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_23",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "雪",
        "furigana": "ゆき",
        "romaji": "yuki",
        "meaning": "눈",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_24",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "曇り",
        "furigana": "くもり",
        "romaji": "kumori",
        "meaning": "흐림",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_25",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "ホテル",
        "furigana": "ホテル",
        "romaji": "hoteru",
        "meaning": "호텔",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_26",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "空港",
        "furigana": "くうこう",
        "romaji": "kuukou",
        "meaning": "공항",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_27",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "海",
        "furigana": "うみ",
        "romaji": "umi",
        "meaning": "바다",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_28",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "世界",
        "furigana": "せかい",
        "romaji": "sekai",
        "meaning": "세계",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_29",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "パーティー",
        "furigana": "パーティー",
        "romaji": "paatii",
        "meaning": "파티",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_30",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "お祭り",
        "furigana": "おまつり",
        "romaji": "omatsuri",
        "meaning": "축제",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u12_31",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "どちら",
        "furigana": "どちら",
        "romaji": "dochira",
        "meaning": "어느 쪽 (둘 중)",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u12_32",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "どちらも",
        "furigana": "どちらも",
        "romaji": "dochiramo",
        "meaning": "어느 쪽도, 둘 다",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u12_33",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "ずっと",
        "furigana": "ずっと",
        "romaji": "zutto",
        "meaning": "훨씬, 줄곧",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u12_34",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "初めて",
        "furigana": "はじめて",
        "romaji": "hajimete",
        "meaning": "처음으로",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u12_35",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "ただいま",
        "furigana": "ただいま",
        "romaji": "tadaima",
        "meaning": "다녀왔습니다",
        "partOfSpeech": "인사말",
        "level": "N5"
      },
      {
        "id": "u12_36",
        "category": "n5_curriculum",
        "unitNumber": 12,
        "kanji": "おかえりなさい",
        "furigana": "おかえりなさい",
        "romaji": "okaerinasai",
        "meaning": "다녀오셨어요",
        "partOfSpeech": "인사말",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 13,
    "title": "제 13과: 희망과 목적 (~たい / 목적 이동)",
    "description": "~하고 싶다(~たい)와 ~하러 가다/오다(~に行きます)",
    "keyGrammar": "[동사 마스형] + たいです / [장소] へ [동사 마스형] に行きます",
    "grammarLesson": {
      "id": "g_unit_13",
      "unitNumber": 13,
      "title": "제 13과 문법 해설",
      "pattern": "[동사] たいです / [동사] に 行きます",
      "description": "내 희망을 나타낼 때는 동사 ます형에 たい입니다. 목적을 가지고 이동할 때는 동사 ます형에 に行きます입니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "遊びます",
              "furigana": "あそびます"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "놀다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u13_1",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "遊びます",
        "furigana": "あそびます",
        "romaji": "asobimasu",
        "meaning": "놀다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_2",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "泳ぎます",
        "furigana": "およぎます",
        "romaji": "oyogimasu",
        "meaning": "수영하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_3",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "迎えます",
        "furigana": "むかえます",
        "romaji": "mukaemasu",
        "meaning": "맞이하다, 마중가다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_4",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "疲れます",
        "furigana": "つかれます",
        "romaji": "tsukaremasu",
        "meaning": "지치다, 피곤하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_5",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "出します",
        "furigana": "だします",
        "romaji": "dashimasu",
        "meaning": "내다, 제출하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_6",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "入ります",
        "furigana": "はいります",
        "romaji": "hairimasu",
        "meaning": "들어가다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_7",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "出ます",
        "furigana": "でます",
        "romaji": "demasu",
        "meaning": "나오다, 나가다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_8",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "結婚します",
        "furigana": "けっこんします",
        "romaji": "kekkonshimasu",
        "meaning": "결혼하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_9",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "買い物します",
        "furigana": "かいものします",
        "romaji": "kaimonoshimasu",
        "meaning": "쇼핑하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_10",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "食事します",
        "furigana": "しょくじします",
        "romaji": "shokujishimasu",
        "meaning": "식사하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_11",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "散歩します",
        "furigana": "さんぽします",
        "romaji": "sanposhimasu",
        "meaning": "산책하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u13_12",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "大変",
        "furigana": "たいへん",
        "romaji": "taihen",
        "meaning": "힘든, 몹시",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u13_13",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "欲しい",
        "furigana": "ほしい",
        "romaji": "hoshii",
        "meaning": "원하다, 갖고 싶다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u13_14",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "寂しい",
        "furigana": "さびしい",
        "romaji": "sabishii",
        "meaning": "외롭다, 쓸쓸하다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u13_15",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "広い",
        "furigana": "ひろい",
        "romaji": "hiroi",
        "meaning": "넓다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u13_16",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "狭い",
        "furigana": "せまい",
        "romaji": "semai",
        "meaning": "좁다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u13_17",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "市役所",
        "furigana": "しやくしょ",
        "romaji": "shiyakusho",
        "meaning": "시청",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_18",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "プール",
        "furigana": "プール",
        "romaji": "puuru",
        "meaning": "수영장",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_19",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "川",
        "furigana": "かわ",
        "romaji": "kawa",
        "meaning": "강",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_20",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "経済",
        "furigana": "けいざい",
        "romaji": "keizai",
        "meaning": "경제",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_21",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "美術",
        "furigana": "びじゅつ",
        "romaji": "bijutsu",
        "meaning": "미술",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_22",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "釣り",
        "furigana": "つり",
        "romaji": "tsuri",
        "meaning": "낚시",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_23",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "スキー",
        "furigana": "スキー",
        "romaji": "sukii",
        "meaning": "스키",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_24",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "会議",
        "furigana": "かいぎ",
        "romaji": "kaigi",
        "meaning": "회의",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_25",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "登録",
        "furigana": "とうろく",
        "romaji": "touroku",
        "meaning": "등록",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_26",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "週末",
        "furigana": "しゅうまつ",
        "romaji": "shuumatsu",
        "meaning": "주말",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_27",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "ごろ",
        "furigana": "ごろ",
        "romaji": "goro",
        "meaning": "~경, ~쯤 (시간)",
        "partOfSpeech": "접미사",
        "level": "N5"
      },
      {
        "id": "u13_28",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "何か",
        "furigana": "なにか",
        "romaji": "nanika",
        "meaning": "무언가, 어떤 것",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_29",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "どこか",
        "furigana": "どこか",
        "romaji": "dokoka",
        "meaning": "어딘가",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u13_30",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "おなかがすきました",
        "furigana": "おなかがすきました",
        "romaji": "onaka ga sukimashita",
        "meaning": "배가 고픕니다",
        "partOfSpeech": "표현",
        "level": "N5"
      },
      {
        "id": "u13_31",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "おなかがいっぱいです",
        "furigana": "おなかがいっぱいです",
        "romaji": "onaka ga ippai desu",
        "meaning": "배가 부릅니다",
        "partOfSpeech": "표현",
        "level": "N5"
      },
      {
        "id": "u13_32",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "のどがかわきました",
        "furigana": "のどがかわきました",
        "romaji": "nodo ga kawakimashita",
        "meaning": "목이 마릅니다",
        "partOfSpeech": "표현",
        "level": "N5"
      },
      {
        "id": "u13_33",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "そうしましょう",
        "furigana": "そうしましょう",
        "romaji": "soushimashou",
        "meaning": "그렇게 합시다",
        "partOfSpeech": "표현",
        "level": "N5"
      },
      {
        "id": "u13_34",
        "category": "n5_curriculum",
        "unitNumber": 13,
        "kanji": "ご注文は",
        "furigana": "ごちゅうもんは",
        "romaji": "gochuumon wa",
        "meaning": "주문하시겠습니까",
        "partOfSpeech": "표현",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 14,
    "title": "제 14과: 동사 て형 1 (부탁과 진행)",
    "description": "가장 중요한 동사 て형의 활용, ~해 주세요(~てください)와 진행형",
    "keyGrammar": "[동사 て형] + ください / [동사 て형] + います（진행）",
    "grammarLesson": {
      "id": "g_unit_14",
      "unitNumber": 14,
      "title": "제 14과 문법 해설",
      "pattern": "[동사] てください / [동사] ています",
      "description": "정중하게 부탁할 때는 〜てください, 지금 동작이 진행 중일 때는 〜ています를 씁니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "つけます",
              "furigana": "つけます"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "(전원을) 켜다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u14_1",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "つけます",
        "furigana": "つけます",
        "romaji": "tsukemasu",
        "meaning": "(전원을) 켜다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_2",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "消します",
        "furigana": "けします",
        "romaji": "keshimasu",
        "meaning": "(전원을) 끄다, 지우다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_3",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "開けます",
        "furigana": "あけます",
        "romaji": "akemasu",
        "meaning": "(문/창을) 열다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_4",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "閉めます",
        "furigana": "しめます",
        "romaji": "shimemasu",
        "meaning": "(문/창을) 닫다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_5",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "急ぎます",
        "furigana": "いそぎます",
        "romaji": "isogimasu",
        "meaning": "서두르다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_6",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "待ちます",
        "furigana": "まちます",
        "romaji": "machimasu",
        "meaning": "기다리다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_7",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "止めます",
        "furigana": "とめます",
        "romaji": "tomemasu",
        "meaning": "세우다, 멈추다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_8",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "曲がります",
        "furigana": "まがります",
        "romaji": "magarimasu",
        "meaning": "돌다, 꺾다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_9",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "持ちます",
        "furigana": "もちます",
        "romaji": "mochimasu",
        "meaning": "쥐다, 가지다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_10",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "取ります",
        "furigana": "とります",
        "romaji": "torimasu",
        "meaning": "집다, 건네다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_11",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "手伝います",
        "furigana": "てつだいます",
        "romaji": "tetsudaimasu",
        "meaning": "돕다, 거들다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_12",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "呼びます",
        "furigana": "よびます",
        "romaji": "yobimasu",
        "meaning": "부르다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_13",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "話します",
        "furigana": "はなします",
        "romaji": "hanashimasu",
        "meaning": "이야기하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_14",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "見せます",
        "furigana": "みせます",
        "romaji": "misemasu",
        "meaning": "보여주다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_15",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "教えます",
        "furigana": "おしえます",
        "romaji": "oshiemasu",
        "meaning": "알려주다, 가르치다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_16",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "始めます",
        "furigana": "はじめます",
        "romaji": "hajimemasu",
        "meaning": "시작하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_17",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "降ります",
        "furigana": "ふります",
        "romaji": "furimasu",
        "meaning": "(비/눈이) 내리다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_18",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "コピーします",
        "furigana": "コピーします",
        "romaji": "kopiishimasu",
        "meaning": "복사하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u14_19",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "エアコン",
        "furigana": "エアコン",
        "romaji": "eakon",
        "meaning": "에어컨",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u14_20",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "パスポート",
        "furigana": "パスポート",
        "romaji": "pasupooto",
        "meaning": "여권",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u14_21",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "名前",
        "furigana": "なまえ",
        "romaji": "namae",
        "meaning": "이름",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u14_22",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "住所",
        "furigana": "じゅうしょ",
        "romaji": "juusho",
        "meaning": "주소",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u14_23",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "地図",
        "furigana": "ちず",
        "romaji": "chizu",
        "meaning": "지도",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u14_24",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "塩",
        "furigana": "しお",
        "romaji": "shio",
        "meaning": "소금",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u14_25",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "砂糖",
        "furigana": "さとう",
        "romaji": "satou",
        "meaning": "설탕",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u14_26",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "読み方",
        "furigana": "よみかた",
        "romaji": "yomikata",
        "meaning": "읽는 법",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u14_27",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "ゆっくり",
        "furigana": "ゆっくり",
        "romaji": "yukkuri",
        "meaning": "천천히",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u14_28",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "すぐ",
        "furigana": "すぐ",
        "romaji": "sugu",
        "meaning": "곧, 바로",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u14_29",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "また",
        "furigana": "また",
        "romaji": "mata",
        "meaning": "다시, 또",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u14_30",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "あとで",
        "furigana": "あとで",
        "romaji": "atode",
        "meaning": "나중에",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u14_31",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "もう少し",
        "furigana": "もうすこし",
        "romaji": "mou sukoshi",
        "meaning": "조금 더",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u14_32",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "いいですよ",
        "furigana": "いいですよ",
        "romaji": "ii desu yo",
        "meaning": "좋아요 (승낙)",
        "partOfSpeech": "표현",
        "level": "N5"
      },
      {
        "id": "u14_33",
        "category": "n5_curriculum",
        "unitNumber": 14,
        "kanji": "まっすぐ",
        "furigana": "まっすぐ",
        "romaji": "massugu",
        "meaning": "곧장, 똑바로",
        "partOfSpeech": "부사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 15,
    "title": "제 15과: 동사 て형 2 (허가와 금지, 상태)",
    "description": "~해도 좋다(~てもいい)와 ~해서는 안 된다(~てはいけない), 거주/소유 상태",
    "keyGrammar": "[동사 て형] + もいいですか / [동사 て형] + はいけません",
    "grammarLesson": {
      "id": "g_unit_15",
      "unitNumber": 15,
      "title": "제 15과 문법 해설",
      "pattern": "[동사] てもいいですか / [동사] てはいけません",
      "description": "허가를 구할 때는 〜てもいいですか, 금지할 때는 〜てはいけません을 씁니다. 살고 있다/결혼해 있다는 상태는 〜ています입니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "置きます",
              "furigana": "おきます"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "놓다, 두다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u15_1",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "置きます",
        "furigana": "おきます",
        "romaji": "okimasu",
        "meaning": "놓다, 두다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u15_2",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "作ります",
        "furigana": "つくります",
        "romaji": "tsukurimasu",
        "meaning": "만들다, 제작하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u15_3",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "売ります",
        "furigana": "うります",
        "romaji": "urimasu",
        "meaning": "팔다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u15_4",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "知ります",
        "furigana": "しります",
        "romaji": "shirimasu",
        "meaning": "알다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u15_5",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "住みます",
        "furigana": "すみます",
        "romaji": "sumimasu",
        "meaning": "살다, 거주하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u15_6",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "研究します",
        "furigana": "けんきゅうします",
        "romaji": "kenkyuushimasu",
        "meaning": "연구하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u15_7",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "資料",
        "furigana": "しりょう",
        "romaji": "shiryou",
        "meaning": "자료",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_8",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "カタログ",
        "furigana": "カタログ",
        "romaji": "katarogu",
        "meaning": "카탈로그",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_9",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "時刻表",
        "furigana": "じこくひょう",
        "romaji": "jikokuhyou",
        "meaning": "시간표",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_10",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "服",
        "furigana": "ふく",
        "romaji": "fuku",
        "meaning": "옷",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_11",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "製品",
        "furigana": "せいひん",
        "romaji": "seihin",
        "meaning": "제품",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_12",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "ソフト",
        "furigana": "ソフト",
        "romaji": "sofuto",
        "meaning": "소프트웨어",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_13",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "電子辞書",
        "furigana": "でんしじしょ",
        "romaji": "denshijisho",
        "meaning": "전자사전",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_14",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "経済",
        "furigana": "けいざい",
        "romaji": "keizai",
        "meaning": "경제",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_15",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "市役所",
        "furigana": "しやくしょ",
        "romaji": "shiyakusho",
        "meaning": "시청",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_16",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "高校",
        "furigana": "こうこう",
        "romaji": "koukou",
        "meaning": "고등학교",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_17",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "歯医者",
        "furigana": "はいしゃ",
        "romaji": "haisha",
        "meaning": "치과, 치과의사",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_18",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "独身",
        "furigana": "どくしん",
        "romaji": "dokushin",
        "meaning": "독신, 미혼",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_19",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "すみません",
        "furigana": "すみません",
        "romaji": "sumimasen",
        "meaning": "죄송합니다, 실례합니다",
        "partOfSpeech": "표현",
        "level": "N5"
      },
      {
        "id": "u15_20",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "皆さん",
        "furigana": "みなさん",
        "romaji": "minasan",
        "meaning": "여러분",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u15_21",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "思い出します",
        "furigana": "おもいだします",
        "romaji": "omoidashimasu",
        "meaning": "생각해내다, 떠올리다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u15_22",
        "category": "n5_curriculum",
        "unitNumber": 15,
        "kanji": "いらっしゃいます",
        "furigana": "いらっしゃいます",
        "romaji": "irasshaimasu",
        "meaning": "계십니다 (존경어)",
        "partOfSpeech": "동사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 16,
    "title": "제 16과: 동작의 순서와 방법",
    "description": "~하고 나서(~てから)와 동작의 연속 연결, 방법(~て) 형용사 연결",
    "keyGrammar": "[동사 て형] + から / [동사 て형]、[동사] / [형용사 て형]",
    "grammarLesson": {
      "id": "g_unit_16",
      "unitNumber": 16,
      "title": "제 16과 문법 해설",
      "pattern": "[동사] てから、[동사] ます",
      "description": "동작의 시간적 선후 관계를 확실히 할 때는 〜てから(~하고 나서)를 씁니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "乗ります",
              "furigana": "のります"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "타다 (전철/차)입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u16_1",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "乗ります",
        "furigana": "のります",
        "romaji": "norimasu",
        "meaning": "타다 (전철/차)",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_2",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "降ります",
        "furigana": "おります",
        "romaji": "orimasu",
        "meaning": "내리다 (교통수단)",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_3",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "乗り換えます",
        "furigana": "のりかえます",
        "romaji": "norikaemasu",
        "meaning": "환승하다, 갈아타다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_4",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "浴びます",
        "furigana": "あびます",
        "romaji": "abimasu",
        "meaning": "(샤워를) 받다, 쐬다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_5",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "入れます",
        "furigana": "いれます",
        "romaji": "iremasu",
        "meaning": "넣다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_6",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "出します",
        "furigana": "だします",
        "romaji": "dashimasu",
        "meaning": "꺼내다, 인출하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_7",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "下ろします",
        "furigana": "おろします",
        "romaji": "oroshimasu",
        "meaning": "(돈을) 인출하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_8",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "入ります",
        "furigana": "はいります",
        "romaji": "hairimasu",
        "meaning": "(대학에) 들어가다, 입학하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_9",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "出ます",
        "furigana": "でます",
        "romaji": "demasu",
        "meaning": "(대학을) 나오다, 졸업하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_10",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "押します",
        "furigana": "おします",
        "romaji": "oshimasu",
        "meaning": "누르다, 밀다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_11",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "飲みます",
        "furigana": "のみます",
        "romaji": "nomimasu",
        "meaning": "(술을) 마시다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_12",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "始めます",
        "furigana": "はじめます",
        "romaji": "hajimemasu",
        "meaning": "시작하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_13",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "見学します",
        "furigana": "けんがくします",
        "romaji": "kengakushimasu",
        "meaning": "견학하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_14",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "電話します",
        "furigana": "でんわします",
        "romaji": "denwashimasu",
        "meaning": "전화하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u16_15",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "若い",
        "furigana": "わかい",
        "romaji": "wakai",
        "meaning": "젊다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u16_16",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "長い",
        "furigana": "ながい",
        "romaji": "nagai",
        "meaning": "길다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u16_17",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "短い",
        "furigana": "みじかい",
        "romaji": "mijikai",
        "meaning": "짧다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u16_18",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "明るい",
        "furigana": "あかるい",
        "romaji": "akarui",
        "meaning": "밝다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u16_19",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "暗い",
        "furigana": "くらい",
        "romaji": "kurai",
        "meaning": "어둡다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u16_20",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "体",
        "furigana": "からだ",
        "romaji": "karada",
        "meaning": "몸, 신체",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_21",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "頭",
        "furigana": "あたま",
        "romaji": "atama",
        "meaning": "머리",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_22",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "髪",
        "furigana": "かみ",
        "romaji": "kami",
        "meaning": "머리카락",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_23",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "顔",
        "furigana": "かお",
        "romaji": "kao",
        "meaning": "얼굴",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_24",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "目",
        "furigana": "め",
        "romaji": "me",
        "meaning": "눈",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_25",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "耳",
        "furigana": "みみ",
        "romaji": "mimi",
        "meaning": "귀",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_26",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "鼻",
        "furigana": "はな",
        "romaji": "hana",
        "meaning": "코",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_27",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "口",
        "furigana": "くち",
        "romaji": "kuchi",
        "meaning": "입",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_28",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "歯",
        "furigana": "は",
        "romaji": "ha",
        "meaning": "이, 치아",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_29",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "おなか",
        "furigana": "おなか",
        "romaji": "onaka",
        "meaning": "배",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_30",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "足",
        "furigana": "あし",
        "romaji": "ashi",
        "meaning": "발, 다리",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_31",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "背",
        "furigana": "せ",
        "romaji": "se",
        "meaning": "키 (背が高い: 키가 크다)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_32",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "サービス",
        "furigana": "サービス",
        "romaji": "saabisu",
        "meaning": "서비스",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_33",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "ジョギング",
        "furigana": "ジョギング",
        "romaji": "jogingu",
        "meaning": "조깅",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_34",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "シャワー",
        "furigana": "シャワー",
        "romaji": "shawaa",
        "meaning": "샤워",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_35",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "緑",
        "furigana": "みどり",
        "romaji": "midori",
        "meaning": "초록, 녹색",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_36",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "お寺",
        "furigana": "おてら",
        "romaji": "otera",
        "meaning": "절, 사찰",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_37",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "神社",
        "furigana": "じんじゃ",
        "romaji": "jinja",
        "meaning": "신사",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u16_38",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "どうやって",
        "furigana": "どうやって",
        "romaji": "douyatte",
        "meaning": "어떻게 (방법)",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u16_39",
        "category": "n5_curriculum",
        "unitNumber": 16,
        "kanji": "どの〜",
        "furigana": "どの〜",
        "romaji": "dono",
        "meaning": "어느 ~",
        "partOfSpeech": "연체사",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 17,
    "title": "제 17과: 동사 ない형 (부정 표현과 의무)",
    "description": "~하지 마세요(~ないでください)와 ~해야 합니다(~なければなりません)",
    "keyGrammar": "[동사 ない형] + でください / [동사 ない형] + ければなりません",
    "grammarLesson": {
      "id": "g_unit_17",
      "unitNumber": 17,
      "title": "제 17과 문법 해설",
      "pattern": "[동사] ないでください / [동사] なければなりません",
      "description": "하지 말 것을 정중히 요청할 때는 〜ないでください, 의무나 당연함을 나타낼 때는 〜なければなりません을 씁니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "覚えます",
              "furigana": "おぼえます"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "기억하다, 외우다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u17_1",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "覚えます",
        "furigana": "おぼえます",
        "romaji": "oboemasu",
        "meaning": "기억하다, 외우다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_2",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "忘れます",
        "furigana": "わすれます",
        "romaji": "wasuremasu",
        "meaning": "잊다, 깜빡하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_3",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "なくします",
        "furigana": "なくします",
        "romaji": "nakushimasu",
        "meaning": "잃어버리다, 분실하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_4",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "払います",
        "furigana": "はらいます",
        "romaji": "haraimasu",
        "meaning": "지불하다, 내다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_5",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "返します",
        "furigana": "かえします",
        "romaji": "kaeshimasu",
        "meaning": "돌려주다, 반납하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_6",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "出かけます",
        "furigana": "でかけます",
        "romaji": "dekakemasu",
        "meaning": "외출하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_7",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "脱ぎます",
        "furigana": "ぬぎます",
        "romaji": "nugimasu",
        "meaning": "(옷/신을) 벗다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_8",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "持って行きます",
        "furigana": "もっていきます",
        "romaji": "motteikimasu",
        "meaning": "가지고 가다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_9",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "持って来ます",
        "furigana": "もってきます",
        "romaji": "mottekimasu",
        "meaning": "가지고 오다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_10",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "心配します",
        "furigana": "しんぱいします",
        "romaji": "shinpaishimasu",
        "meaning": "걱정하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_11",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "残業します",
        "furigana": "ざんぎょうします",
        "romaji": "zangyoushimasu",
        "meaning": "야근하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_12",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "出張します",
        "furigana": "しゅっちょうします",
        "romaji": "shucchoushimasu",
        "meaning": "출장 가다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u17_13",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "薬",
        "furigana": "くすり",
        "romaji": "kusuri",
        "meaning": "약",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u17_14",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "お風呂",
        "furigana": "おふろ",
        "romaji": "ofuro",
        "meaning": "목욕, 욕조",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u17_15",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "上着",
        "furigana": "うわぎ",
        "romaji": "uwagi",
        "meaning": "겉옷, 상의",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u17_16",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "下着",
        "furigana": "したぎ",
        "romaji": "shitagi",
        "meaning": "속옷",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u17_17",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "熱",
        "furigana": "ねつ",
        "romaji": "netsu",
        "meaning": "열",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u17_18",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "病気",
        "furigana": "びょうき",
        "romaji": "byouki",
        "meaning": "병, 질병",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u17_19",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "保険証",
        "furigana": "ほけんしょう",
        "romaji": "hokenshou",
        "meaning": "보험증",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u17_20",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "危ない",
        "furigana": "あぶない",
        "romaji": "abunai",
        "meaning": "위험하다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u17_21",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "大切",
        "furigana": "たいせつ",
        "romaji": "taisetsu",
        "meaning": "소중한, 중요한",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u17_22",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "大丈夫",
        "furigana": "だいじょうぶ",
        "romaji": "daijoubu",
        "meaning": "괜찮은",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u17_23",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "問題",
        "furigana": "もんだい",
        "romaji": "mondai",
        "meaning": "문제",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u17_24",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "ですから",
        "furigana": "ですから",
        "romaji": "desukara",
        "meaning": "그러니까, 따라서",
        "partOfSpeech": "접속사",
        "level": "N5"
      },
      {
        "id": "u17_25",
        "category": "n5_curriculum",
        "unitNumber": 17,
        "kanji": "どうしましたか",
        "furigana": "どうしましたか",
        "romaji": "dou shimashita ka",
        "meaning": "무슨 일이세요? 어디 편찮으세요?",
        "partOfSpeech": "표현",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 18,
    "title": "제 18과: 동사 사전형과 가능 & 취미",
    "description": "동사의 원형(사전형), ~할 수 있다(~ことができる), 취미는 ~하는 것입니다",
    "keyGrammar": "[동사 사전형] + ことができます / 趣味は [동사 사전형] ことです",
    "grammarLesson": {
      "id": "g_unit_18",
      "unitNumber": 18,
      "title": "제 18과 문법 해설",
      "pattern": "[동사 사전형] ことができます / 趣味は [동사] ことです",
      "description": "동사의 기본형 뒤에 ことができる를 붙이면 능력이나 상황적 가능(~할 수 있다)을 표현합니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "できます",
              "furigana": "できます"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "할 수 있다, 생기다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u18_1",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "できます",
        "furigana": "できます",
        "romaji": "dekimasu",
        "meaning": "할 수 있다, 생기다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u18_2",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "洗います",
        "furigana": "あらいます",
        "romaji": "araimasu",
        "meaning": "씻다, 빨다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u18_3",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "弾きます",
        "furigana": "ひきます",
        "romaji": "hikimasu",
        "meaning": "(피아노/기타를) 치다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u18_4",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "歌います",
        "furigana": "うたいます",
        "romaji": "utaimasu",
        "meaning": "노래하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u18_5",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "集めます",
        "furigana": "あつめます",
        "romaji": "atsumemasu",
        "meaning": "모으다, 수집하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u18_6",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "捨てます",
        "furigana": "すてます",
        "romaji": "sutemasu",
        "meaning": "버리다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u18_7",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "換えます",
        "furigana": "かえます",
        "romaji": "kaemasu",
        "meaning": "바꾸다, 교환하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u18_8",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "運転します",
        "furigana": "うんてんします",
        "romaji": "untenshimasu",
        "meaning": "운전하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u18_9",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "予約します",
        "furigana": "よやくします",
        "romaji": "yoyakushimasu",
        "meaning": "예약하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u18_10",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "ピアノ",
        "furigana": "ピアノ",
        "romaji": "piano",
        "meaning": "피아노",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_11",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "メートル",
        "furigana": "メートル",
        "romaji": "meetoru",
        "meaning": "미터 (m)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_12",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "現金",
        "furigana": "げんきん",
        "romaji": "genkin",
        "meaning": "현금",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_13",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "趣味",
        "furigana": "しゅみ",
        "romaji": "shumi",
        "meaning": "취미",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_14",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "日記",
        "furigana": "にっき",
        "romaji": "nikki",
        "meaning": "일기",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_15",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "お祈り",
        "furigana": "おいのり",
        "romaji": "oinori",
        "meaning": "기도 (お祈りをします)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_16",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "課長",
        "furigana": "かちょう",
        "romaji": "kachou",
        "meaning": "과장",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_17",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "部長",
        "furigana": "ぶちょう",
        "romaji": "buchou",
        "meaning": "부장",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_18",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "社長",
        "furigana": "しゃちょう",
        "romaji": "shachou",
        "meaning": "사장",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_19",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "動物",
        "furigana": "どうぶつ",
        "romaji": "doubutsu",
        "meaning": "동물",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_20",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "馬",
        "furigana": "うま",
        "romaji": "uma",
        "meaning": "말 (동물)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_21",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "インターネット",
        "furigana": "インターネット",
        "romaji": "intaanetto",
        "meaning": "인터넷",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u18_22",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "特に",
        "furigana": "とくに",
        "romaji": "tokuni",
        "meaning": "특히",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u18_23",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "なかなか",
        "furigana": "なかなか",
        "romaji": "nakanaka",
        "meaning": "좀처럼, 꽤",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u18_24",
        "category": "n5_curriculum",
        "unitNumber": 18,
        "kanji": "本当ですか",
        "furigana": "ほんとうですか",
        "romaji": "hontou desu ka",
        "meaning": "정말인가요?",
        "partOfSpeech": "표현",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 19,
    "title": "제 19과: 동사 た형과 경험 & 나열",
    "description": "~한 적이 있다(~たことがあります)와 동작 나열(~たり〜たりします)",
    "keyGrammar": "[동사 た형] + ことがあります / [동사] たり、[동사] たりします",
    "grammarLesson": {
      "id": "g_unit_19",
      "unitNumber": 19,
      "title": "제 19과 문법 해설",
      "pattern": "[동사 た형] ことがあります / 〜たり 〜たり します",
      "description": "과거의 경험을 나타낼 때는 〜たことがある, 여러 동작을 예시로 들 때는 〜たり〜たりします를 씁니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "登ります",
              "furigana": "のぼります"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "(산을) 오르다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u19_1",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "登ります",
        "furigana": "のぼります",
        "romaji": "noborimasu",
        "meaning": "(산을) 오르다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u19_2",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "泊まります",
        "furigana": "とまります",
        "romaji": "tomarimasu",
        "meaning": "(호텔에) 묵다, 투숙하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u19_3",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "掃除します",
        "furigana": "そうじします",
        "romaji": "soujishimasu",
        "meaning": "청소하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u19_4",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "洗濯します",
        "furigana": "せんたくします",
        "romaji": "sentakushimasu",
        "meaning": "빨래하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u19_5",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "なります",
        "furigana": "なります",
        "romaji": "narimasu",
        "meaning": "되다 (~가 되다)",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u19_6",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "眠い",
        "furigana": "ねむい",
        "romaji": "nemui",
        "meaning": "졸리다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u19_7",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "強い",
        "furigana": "つよい",
        "romaji": "tsuyoi",
        "meaning": "강하다, 세다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u19_8",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "弱い",
        "furigana": "よわい",
        "romaji": "yowai",
        "meaning": "약하다",
        "partOfSpeech": "형용사",
        "level": "N5"
      },
      {
        "id": "u19_9",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "調子",
        "furigana": "ちょうし",
        "romaji": "choushi",
        "meaning": "상태, 컨디션",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u19_10",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "ゴルフ",
        "furigana": "ゴルフ",
        "romaji": "gorufu",
        "meaning": "골프",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u19_11",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "すもう",
        "furigana": "すもう",
        "romaji": "sumou",
        "meaning": "스모 (일본 씨름)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u19_12",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "パチンコ",
        "furigana": "パチンコ",
        "romaji": "pachinko",
        "meaning": "파칭코",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u19_13",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "お茶",
        "furigana": "おちゃ",
        "romaji": "ocha",
        "meaning": "다도 (茶道)",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u19_14",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "日",
        "furigana": "ひ",
        "romaji": "hi",
        "meaning": "날, 하루",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u19_15",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "一度",
        "furigana": "いちど",
        "romaji": "ichido",
        "meaning": "한 번",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u19_16",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "一度も",
        "furigana": "いちども",
        "romaji": "ichidomo",
        "meaning": "한 번도 (부정문)",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u19_17",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "だんだん",
        "furigana": "だんだん",
        "romaji": "dandan",
        "meaning": "점점, 차차",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u19_18",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "もうすぐ",
        "furigana": "もうすぐ",
        "romaji": "mousugu",
        "meaning": "이제 곧",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u19_19",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "おかげさまで",
        "furigana": "おかげさまで",
        "romaji": "okagesamade",
        "meaning": "덕분에요",
        "partOfSpeech": "인사말",
        "level": "N5"
      },
      {
        "id": "u19_20",
        "category": "n5_curriculum",
        "unitNumber": 19,
        "kanji": "乾杯",
        "furigana": "かんぱい",
        "romaji": "kanpai",
        "meaning": "건배!",
        "partOfSpeech": "인사말",
        "level": "N5"
      }
    ]
  },
  {
    "unitNumber": 20,
    "title": "제 20과: 보통형 (반말 회화 마스터)",
    "description": "친구/가족과 자연스럽게 쓰는 일본어 반말(보통형) 체계화",
    "keyGrammar": "[동사/형용사 보통형] / 〜けど (그런데)",
    "grammarLesson": {
      "id": "g_unit_20",
      "unitNumber": 20,
      "title": "제 20과 문법 해설",
      "pattern": "食べる？ / 行くよ / 美味しいね",
      "description": "です/ます를 떼고 친한 사이에서 쓰는 반말 보통형입니다. 의문문은 끝을 올리는 것으로 か를 대신합니다.",
      "examples": [
        {
          "sentence": [
            {
              "kanji": "要る",
              "furigana": "いる"
            },
            {
              "kanji": "です"
            }
          ],
          "translation": "필요하다입니다."
        }
      ]
    },
    "words": [
      {
        "id": "u20_1",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "要る",
        "furigana": "いる",
        "romaji": "iru",
        "meaning": "필요하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u20_2",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "調べる",
        "furigana": "しらべる",
        "romaji": "shiraberu",
        "meaning": "조사하다, 알아보다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u20_3",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "直す",
        "furigana": "なおす",
        "romaji": "naosu",
        "meaning": "고치다, 수리하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u20_4",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "修理する",
        "furigana": "しゅうりする",
        "romaji": "shuurisuru",
        "meaning": "수리하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u20_5",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "電話する",
        "furigana": "でんわする",
        "romaji": "denwasuru",
        "meaning": "전화하다",
        "partOfSpeech": "동사",
        "level": "N5"
      },
      {
        "id": "u20_6",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "僕",
        "furigana": "ぼく",
        "romaji": "boku",
        "meaning": "나 (남성 친근체)",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u20_7",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "君",
        "furigana": "きみ",
        "romaji": "kimi",
        "meaning": "너 (친근체)",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u20_8",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "サラリーマン",
        "furigana": "サラリーマン",
        "romaji": "sarariiman",
        "meaning": "회사원, 샐러리맨",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u20_9",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "言葉",
        "furigana": "ことば",
        "romaji": "kotoba",
        "meaning": "말, 언어, 단어",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u20_10",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "物価",
        "furigana": "ぶっか",
        "romaji": "bukka",
        "meaning": "물가",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u20_11",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "着物",
        "furigana": "きもの",
        "romaji": "kimono",
        "meaning": "기모노",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u20_12",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "ビザ",
        "furigana": "ビザ",
        "romaji": "biza",
        "meaning": "비자",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u20_13",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "初め",
        "furigana": "はじめ",
        "romaji": "hajime",
        "meaning": "처음, 시초",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u20_14",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "終わり",
        "furigana": "おわり",
        "romaji": "owari",
        "meaning": "끝, 종말",
        "partOfSpeech": "명사",
        "level": "N5"
      },
      {
        "id": "u20_15",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "こっち",
        "furigana": "こっち",
        "romaji": "kocchi",
        "meaning": "이쪽 (구어체)",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u20_16",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "そっち",
        "furigana": "そっち",
        "romaji": "socchi",
        "meaning": "그쪽 (구어체)",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u20_17",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "あっち",
        "furigana": "あっち",
        "romaji": "acchi",
        "meaning": "저쪽 (구어체)",
        "partOfSpeech": "대명사",
        "level": "N5"
      },
      {
        "id": "u20_18",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "どっち",
        "furigana": "どっち",
        "romaji": "docchi",
        "meaning": "어느 쪽 (구어체)",
        "partOfSpeech": "의문사",
        "level": "N5"
      },
      {
        "id": "u20_19",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "みんなで",
        "furigana": "みんなで",
        "romaji": "minnade",
        "meaning": "다 함께",
        "partOfSpeech": "부사",
        "level": "N5"
      },
      {
        "id": "u20_20",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "けど",
        "furigana": "けど",
        "romaji": "kedo",
        "meaning": "~하지만, 그런데 (회화체)",
        "partOfSpeech": "접속사",
        "level": "N5"
      },
      {
        "id": "u20_21",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "うん",
        "furigana": "うん",
        "romaji": "un",
        "meaning": "응 (네의 반말)",
        "partOfSpeech": "감탄사",
        "level": "N5"
      },
      {
        "id": "u20_22",
        "category": "n5_curriculum",
        "unitNumber": 20,
        "kanji": "ううん",
        "furigana": "ううん",
        "romaji": "uun",
        "meaning": "아니 (아니오의 반말)",
        "partOfSpeech": "감탄사",
        "level": "N5"
      }
    ]
  }
];

export const N5_CURRICULUM_UNITS: CurriculumUnit[] = CURRICULUM_UNITS.map((unit) => ({
  ...unit,
  words: unit.words.map((word) => ({
    ...word,
    example: word.example ?? N5_WORD_EXAMPLES[word.id],
  })),
}));
