// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1796223631.2293155,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796077061,
      "signal": "중립·확인 대기",
      "netScore": 0.28,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.75,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.4,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -0.87,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.7,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "f5183b1cfcf492c200f1",
          "headline": "SpaceX가 Starbase AI 캠퍼스를 강화하기 위해 Bloom 시스템을 선택함에 따라 BE ​​주식이 도약합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796077061,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca1dd7d0a991d1560678d546e2596e5d75490b21d417acc44291f282c97c4a73",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d403cc8e7582a302ee6e",
          "headline": "아마존이 오피스 프랜차이즈로 다가오고 있습니다. Microsoft Now를 구매, 판매 또는 보유하시겠습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796040225,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1824504dfc345ea28c313d09be42144a6e8f2af00aca18b4a6f4bf0c11063b3f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "eeee4c7bd1eee081e041",
          "headline": "나스닥은 12월 31일 이전에 상승할 것인가?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796036513,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d4c95b07227e61904412324d7eaf506f73d9c370b13afade6e2d19d05ead5aa5",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8142f3144c9c43625c32",
          "headline": "Apple, Microsoft, Google이 최고의 Cyber ​​Monday 특가를 공유합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795979820,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=807ad3f34e1d415a9d067253476af045f3b460c4a3c44b8c11b8d7f681a10736",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "efa4fb23f3cdb38e5e65",
          "headline": "Steve Eisman: 둔화로 인해 하이퍼스케일러가 \"2027년 말까지 긍정적인 현금 흐름\"으로 돌아올 수 있습니다. 메타에 좋은 소식",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1795972110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=509f959aac28cebcd9c512a37e022d8d7c03d9b19d4dd21a26fae1a3d8cc9cc3",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a7ef802500bf7e8ce318",
          "headline": "머스크는 클라우드 거인을 'Slowpokes'라고 부릅니다. 이는 Amazon, Microsoft 및 Google에 의미합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1795961843,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d780d5562b84c5c74a327e7d0c7ebc34faf612f61e22829f466c8f7c2f7bd478",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796161622,
      "signal": "우호적 변화",
      "netScore": 2.41,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.8,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.8,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -1.75,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.75,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "5abddfc8ca4a03d9ab7d",
          "headline": "Alphabet의 Anthropic과의 1,210억 달러 거래는 겉보기와 다릅니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796161622,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=196dbd20be9dc335103141be51c2af5c9127d50c6fa2ad978853cb4a3d4cda88",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "a09c97b63dcffd56aa34",
          "headline": "알파벳은 최고가에서 27% 할인되었습니다. 구매 뒤에 숨겨진 수학은 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796146502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b09467e6aebe66cc9f5d54ba235c0b35cda5334d47031c307ef5a5e322563120",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d6a950fac0d47b9f2244",
          "headline": "Palantir가 성장을 유지한다면 2030년에 해당 주식의 가치는 다음과 같습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796144654,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=25eacfcb59bb9931173c5d771b763f25095687f96ac2884f64f3d081ec0d9fa8",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "eed72c8483d1006e8cd9",
          "headline": "Dan Ives가 $120 목표로 Outperform에서 보장을 시작함에 따라 Anthropic은 3%를 얻습니다. Microsoft 슬라이드 3%, 알파벳 상승",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796144540,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9226b284d451b454a568c5847d5dff5d63f68d23c254fa0895e4da93ffd7aba9",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "360c4ea54929cde635f8",
          "headline": "Microsoft Stock은 2027년 돌파 가능성에 접근하고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796137421,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9704bf73a325db9c6b484d1f69f14ad8deb342a9b9622372d82a37391ae3d8b0",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d67860ab7bba18b67a82",
          "headline": "인류 IPO 이후 Amazon, Alphabet, Microsoft 및 Nvidia 주식이 어떻게 움직였습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796095202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0787de0c3730a817da7360731daadf9f07badc5a84ee9a5ccba951ef435130b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d30d13dc9da69782a8b4",
          "headline": "QQQE의 동일 가중치 나스닥은 5년 동안 QQQ에 대해 $300,000에서 $81,210를 포기했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796083399,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8e624211c52a680c29f10616ca2c07e069f36a3777de832298e6f872723a49d5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "75e6877b9b1beca8326f",
          "headline": "월스트리트에 따르면 Palantir 주식의 상승 여력은 40%입니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796059998,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e4b16e5dc6780ca2491f1656a4f427b45debb1c2165b5bcdc8a976c0db6489fb",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ac12ac3f954994e4fd73",
          "headline": "AMD 주식은 2027년 주요 랠리를 앞두고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796058287,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=834e877e4de2135161b544aad87287a5b824891abc6f229ddce66b23c461850a",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "957b0fc4cb747b491ece",
          "headline": "Elon Musk는 Google이 더 많은 SpaceX 성능을 원한다고 말합니다. 9억 2천만 달러의 월간 거래가 더 커질 수 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796037849,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=989e7c95395b5a8be19aa1f140721d9eb3cae3f382201b6b4e4685a6b8fd30bb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9603f08a1dfcb8f3e188",
          "headline": "Amazon, Microsoft 및 Google과 경쟁하기 위해 AI 기반 생산성 도구로 AWS Quick 확장",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796037444,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=982d26335d3905c82996ce3651f62bf387728bb72fb3218349b46def5b0f9566",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "eeee4c7bd1eee081e041",
          "headline": "나스닥은 12월 31일 이전에 상승할 것인가?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796036513,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d4c95b07227e61904412324d7eaf506f73d9c370b13afade6e2d19d05ead5aa5",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 18,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796146680,
      "signal": "주의 강화",
      "netScore": -3.85,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.1,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -4.2,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -4.55,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -2.45,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "0311554e8c9601aeb15a",
          "headline": "OptiSigns와 Amazon Signage, 하드웨어 및 소프트웨어 파트너십 발표",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796146680,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=140d9b84e2d1072f06c7e054dd8dc7de189fb70de564b39e1071b94539afe011",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "12dad27d24468598807b",
          "headline": "업데이트: Amazon은 2030년까지 130억 달러 규모의 전환사채 발행을 계획하고 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796146587,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f5a92f34b67248e634db73697f50698a48ff583002c16f0fdd87a6b61f2164a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f8cc91502b73be302a7f",
          "headline": "아마존 주식, 130억 달러 전환사채 발행 후 하락",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796145769,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d94ef5f38cfaf6e9822d51c0a93b49a844662a77a72be6b65978d4964e5a0832",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d67860ab7bba18b67a82",
          "headline": "인류 IPO 이후 Amazon, Alphabet, Microsoft 및 Nvidia 주식이 어떻게 움직였습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796095202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0787de0c3730a817da7360731daadf9f07badc5a84ee9a5ccba951ef435130b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f5183b1cfcf492c200f1",
          "headline": "SpaceX가 Starbase AI 캠퍼스를 강화하기 위해 Bloom 시스템을 선택함에 따라 BE ​​주식이 도약합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796077061,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca1dd7d0a991d1560678d546e2596e5d75490b21d417acc44291f282c97c4a73",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c190f7f895117c27118e",
          "headline": "투자자들이 잠재적인 부채 재난에 대비하기 위해 서두르면서 오라클 주식이 무너지고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796063746,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f7f2ddce103e0952987a6edcc7cdd474b60cf8065a11cef2681a98b4f8d58aa",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "4a9494b9b0104a818e62",
          "headline": "Amazon.com(AMZN), 2026년 AI 인프라 구축을 위한 새로운 부채 조달",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796058864,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=27a0f196debc822f9038a29a174da59c2e4a5e6ca3397cbf163fbf2c75c780cf",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d403cc8e7582a302ee6e",
          "headline": "아마존이 오피스 프랜차이즈로 다가오고 있습니다. Microsoft Now를 구매, 판매 또는 보유하시겠습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796040225,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1824504dfc345ea28c313d09be42144a6e8f2af00aca18b4a6f4bf0c11063b3f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9603f08a1dfcb8f3e188",
          "headline": "Amazon, Microsoft 및 Google과 경쟁하기 위해 AI 기반 생산성 도구로 AWS Quick 확장",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796037444,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=982d26335d3905c82996ce3651f62bf387728bb72fb3218349b46def5b0f9566",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "74c9b7180854ca59476b",
          "headline": "Amazon은 Nvidia에 도전하기 위해 수십억 달러 규모의 AI 칩 사업을 구축하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796037246,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8f54ec76519497221c35f35cec11f14f07439da17d74c6a55e58133cbba61e00",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "eeee4c7bd1eee081e041",
          "headline": "나스닥은 12월 31일 이전에 상승할 것인가?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796036513,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d4c95b07227e61904412324d7eaf506f73d9c370b13afade6e2d19d05ead5aa5",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1f6878ddffdeb5fb91a1",
          "headline": "아마존 대 월마트: 오늘 1,000달러를 어디에 투자하시겠습니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795999343,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b8ba204cc294b528a9e45fcf31de3fe116e31f01a10bfde13675f86278236432",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 17,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796202982,
      "signal": "주의 강화",
      "netScore": -2.73,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.4,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.1,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -1.75,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.92,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "bf0c9eebdd23a3597097",
          "headline": "캐시 우드(Cathie Wood)는 방금 800만 달러에 알파벳을 샀습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796202982,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa37bdf6c5b416b33445d5a5c9290531e54cfc8ae4c739d44b000d2fa12fa225",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c9d0bb4a5a8690ec7414",
          "headline": "메타는 현재까지 4% 하락했습니다: 여러 분석가는 12개월 이내에 50% 이익을 예측합니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796147144,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a1fd188ab4b7f47ee9a76bc3d35378e7d6d0dc2412ab328a3dff5b8b5c6a2c34",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "033447b37e20dd643fa8",
          "headline": "주주들은 자신의 통제권을 보호하려는 주커버그의 계획에 대해 소송을 제기했습니다. Meta의 Muse는 개인정보 보호에 대한 위협에 직면해 있습니다. META 주식의 의미.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796064441,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5b1a634ec97bbcf9087e9fa7d3d14ba87197b0acc1a297d41151192c446d5539",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8f80e86cd905c7e23211",
          "headline": "CoreWeave는 메타 계약으로 뒷받침되는 더 저렴한 43억 달러 대출로 5% 상승합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796052847,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=50ca10fa89380e7686b658856dfa26c378b5380f1493b1aec704998ec7baf44f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "e2210b4ebc497ac09181",
          "headline": "WhatsApp과 Verizon이 협력하여 비용이 많이 드는 여행 문제를 해결합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795977180,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b74be183d52e71b8b461cc40c0842c72aacc055854476223aababed52a6913c3",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "23df1023644a131096ca",
          "headline": "알파벳이 아닙니다. 메타가 아닙니다. 이것이 내가 지금 당장 사고 싶은 매그니피센트 세븐 주식입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795966501,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8018bdd587397fa771074c460e6baf0503c3211e3419d6b654d23ef2eebc3c77",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796161554,
      "signal": "우호적 변화",
      "netScore": 4.68,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.32,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -0.35,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -2.1,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 1.57,
          "level": "우호적"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "08d4a2e57c1a131faf94",
          "headline": "Apple 대 ASML Holding: Apple은 ASML 수익의 10배 이상을 창출합니다. 하지만 어느 거대 기술 기업이 더 빠르게 성장하고 있을까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796161554,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=559b091d9f42fd34962214951d828290520a3c5c080dea1edaf964caf468ba48",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e4906515e98d1187100b",
          "headline": "글로벌 통합 그래픽 처리 장치(GPU) 시장 보고서 2026 | NVIDIA, Intel, AMD, Apple 및 Qualcomm이 AI 및 엣지를 가속화함에 따라 2030년까지 CAGR 9.7%를 활용하세요.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796135040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dd05be04fa13e51d81c254685c99313edd5874923b49961814a2229191ccd4a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "45dc0a11c6cbc3cc942b",
          "headline": "Apple, CNN, BBC, AP와 협력하여 Siri AI 업그레이드",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796061383,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b4f6b211aea8eb72fe5269cde82111f4bb1b275468af41464463e7e3fe585f04",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9352cb4aa604449fabfa",
          "headline": "글로벌 하이브리드 그래픽 처리 장치(GPU) 시장 보고서 2026 | NVIDIA, AMD, Intel, Apple 및 Arm이 AI, 엣지 및 클라우드 컴퓨팅을 가속화함에 따라 2030년까지 CAGR 17.5%를 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796053380,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ce678b069837fc184a33ef65fc6ceb2ea308f1f918e635fd0fc3aae0b241c4a7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6db17027ff2b264b11cb",
          "headline": "ARM(Advanced RISC Machine) 마이크로프로세서 글로벌 시장 보고서 2026 | Arm, NVIDIA, Qualcomm 및 Apple이 2030년까지 198억 9천만 달러를 목표로 AI, 엣지 및 데이터 센터를 활용합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796052960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35b16db442bc4cc20b40b5b62dad38d5eeeb28351aec01c668d25ebb8c235892",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "68d7193dc5153ab4d094",
          "headline": "Postmedia, Siri AI를 위해 Apple과 파트너십 발표",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796050500,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c822127486d8268ad24f43a71c007e039a3b72df85a4a27b098e5f8ae1e88348",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "e4ddbd81003d31060026",
          "headline": "USA TODAY Co., 뉴스 콘텐츠를 Siri AI에 통합하기 위해 Apple과 파트너십 발표",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796049300,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=599665fda6a2924fa339b780b894ab1d3342731b78970fa98183d59241b8fa25",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "65bf4c532e68fc67f607",
          "headline": "SK하이닉스, 애플보다 10배 이상 성장. 하지만 2027년에는 어느 주식을 사는 것이 더 나을까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796035202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9918bda0c8a30b66f13541f45e7b45324cdab35731906c9eb150882f2a5778d1",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "68cbf7072afdd71275de",
          "headline": "SPCX, AAPL, NVDA, VZ, PLTR: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796003282,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0e7f62247016274e8363eef0a8fb22184d9e92a6bde2a8de67639590076b0401",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8142f3144c9c43625c32",
          "headline": "Apple, Microsoft, Google이 최고의 Cyber ​​Monday 특가를 공유합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795979820,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=807ad3f34e1d415a9d067253476af045f3b460c4a3c44b8c11b8d7f681a10736",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796190751,
      "signal": "주의 강화",
      "netScore": -2.17,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.27,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -3.15,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -4.37,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.92,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "d4b461055f933b86eec2",
          "headline": "Cathie Wood의 ARK는 Tesla를 매각하고 SpaceX를 구매합니다. Tesla Influencer는 합병으로 한 주식에 5개의 머스크 베팅을 할 수 있다고 말합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796190751,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=65ec874711f6ff4bac0d7b292f55a8b33a2a3da70fd3b6cf6188718569d83eb1",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "586573eff5a99ad898e4",
          "headline": "S&P 500, Nasdaq, AI 거래 부활로 지지 확보 — AMD, NVDA, TSLA, CBRS In Focus",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796165687,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f47a206b73f5afb0ccbec743a9ac47d34f2335112103832399e1d0bebdf7145",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0dc77e51e934e7e7c11f",
          "headline": "머스크는 SpaceX와 Tesla가 함께하면 \"아마도\" 더 좋을 것이라고 말합니다. SpaceX 수익 161% 증가",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796145605,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8121d93a2add478a0149240e4cfee545203f608c7b135d53aaf31a732f9f093c",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a67502e73c2fc8ac2364",
          "headline": "Tesla는 SpaceX 거래가 보류 중이고 아직 조건이 없는 상태에서 12월 3일 주주들을 만났습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796141139,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a3ed63cabf71f9055e2e1c8099962bb4523f60e2f28d66bff9c44c16771e21c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "0cd5f045a7ca1ab9ade7",
          "headline": "Michael Burry는 Tesla-SpaceX 합병의 '부분 없음'을 원합니다 - Kimbal Musk는 거래가 AI 승자를 만들 수 있다고 말합니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796089379,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e15661bef30469fc090f4bbc7d679dcab0634cae5f4052134cd8a3dcdb49f078",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "07950325df65d419803b",
          "headline": "SpaceX 합병 거래가 가까워지면서 Tesla 주가가 상승합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796061233,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=049b659a230492897eb3f98cf13e191ecdb1fce194a20889f6174f50ef08725c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2c2f92a799fdf2470da5",
          "headline": "Elon Musk의 SpaceX는 Tesla와의 거래에 가까워지고 있으며 Musk는 투표가 '성공할 수도 있고 그렇지 않을 수도 있다'고 말합니다. Tesla의 첫날에 2,389달러를 지불한 66세의 노인은 이제 I를 결정할 수 있는 주식 600,000달러를 보유하고 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796035380,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0dd582086b5a9e311dea7a812fccc8533b19b7d26603e94cb9c8fc681805fc61",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "50bf9947fd54b02c7b72",
          "headline": "SpaceX와 Tesla가 전주 합병 계약을 앞두고 있다고 WSJ가 보도했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796009550,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b6063ebbbc9444c11744518bb4a47e238092ff23b001351110c8444f83a88b48",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4158dec871f0d93935c1",
          "headline": "Dow, S&P 500, Nasdaq 선물은 Nvidia의 청문회에서 추수감사절 랠리를 이어가고 있습니다. Jobs 보고서 Loom: TSLA, SPCX, MRK, JNJ, ABBV, MA 주식에 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796003473,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=41dd9388f872351a63b85388d4bcba1615e5b793f2243ed2bbc6131f44f95436",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "68cbf7072afdd71275de",
          "headline": "SPCX, AAPL, NVDA, VZ, PLTR: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796003282,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0e7f62247016274e8363eef0a8fb22184d9e92a6bde2a8de67639590076b0401",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4e576d590f012c8b4f8b",
          "headline": "Elon Musk는 방금 Jensen Huang의 복귀에 대해 5단어 평결을 전달했습니다. Tesla와 SpaceX 투자자들은 주의를 기울여야 합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1795988102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c75d0abfc6801c4fc839526dd5d703f09fdaf7a04628d5687b2fc59c314f1ac",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1b162c81c5caabe170f4",
          "headline": "Tesla 투자자를 위한 좋은 소식(그리고 2027년에 Robotaxi 서비스가 크게 확장될 수 있는 이유)",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795959302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c01d527ae3e813554e27ed44227fc7b4c1cf390aa623df15ed949cc93f43546",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796183396,
      "signal": "주의 강화",
      "netScore": -2.11,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.52,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.05,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -1.57,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.05,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "6ed948ffa8fb20d1814e",
          "headline": "스타베이스의 머스크 아이즈 '8~10GW'. 오라클에도 동일한 블룸 연료전지가 필요합니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796183396,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a530bd3c2654b91b3f9130d244b564a2247edeb8d0d9733238cf5297ff0752f7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8f5a2a6c8dfb2f789e81",
          "headline": "패배한 Nebius는 Oracle보다 12월 바운스 잠재력이 더 높습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796139955,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=432dff582d998cb2fcd226b5868ab49a1d78ca0e2b6acf78bc0f13858eb1facb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c190f7f895117c27118e",
          "headline": "투자자들이 잠재적인 부채 재난에 대비하기 위해 서두르면서 오라클 주식이 무너지고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796063746,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f7f2ddce103e0952987a6edcc7cdd474b60cf8065a11cef2681a98b4f8d58aa",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796139602,
      "signal": "중립·확인 대기",
      "netScore": -1.68,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -2.1,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.52,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "13adf5e0e450a4bd9d66",
          "headline": "Adobe vs. Salesforce: 2027년에 어떤 기술 주식을 구매하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796139602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8534101771def7ff968b2dfb333a910602966fe022b84c0ed168e190a7fd9d01",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9fe5d26cfd279b576753",
          "headline": "Anthropic은 \"최대한 많은 제3자 종속성을 대체\"할 것입니다. Salesforce와 ServiceNow의 큰 문제입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796093198,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1595d9b80f9885aa20cfab2954ad7b226541bba98a21e19a1d9c49d5fa580f6b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "fb22098aab5800dd6329",
          "headline": "Salesforce: 강력하고 저렴한 수익 창출",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796018700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8a3238281044a3b6c4049c3dad07a50563e5c235d3b44f9041e8c419a71c6462",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796185583,
      "signal": "주의 강화",
      "netScore": -3.28,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.18,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.88,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.05,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": -1.05,
          "level": "주의"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -1.57,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.4,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "4b9bd7aed6b070b7d987",
          "headline": "Palantir Technologies(PLTR), 제약 제조 부문에서 최초로 다년간의 AI 거래 체결",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796185583,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7a49c374482011212fccbec80902d51ada51c714195055dee23e79083e7a7f77",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2b67e7ee50f99760756b",
          "headline": "Palantir, 의약품 제조 최적화를 위해 Bain Capital 지원 FIS와 5년 AI 계약 체결",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796143365,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b644304dcd97b3997c88597529b3c1349017da00652cbcfa2eadeb4da664f2ec",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "8bc09a62236b53ace46f",
          "headline": "Palantir 주식이 비싼 데에는 이유가 있습니다. 내 목표 가격은 다음과 같습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796052787,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=869c0a728ba9a14c9257dc713cd62562e54880a628d0158814a87e82cb591a05",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "91b682964e18d25b9d30",
          "headline": "경쟁사보다 Palantir 주식을 선택해야 합니까?",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1796052345,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8a9e07d3953eda6e3839f933215f376c983ca769fe72fd3bd785bb4cd668b86d",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "68cbf7072afdd71275de",
          "headline": "SPCX, AAPL, NVDA, VZ, PLTR: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796003282,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0e7f62247016274e8363eef0a8fb22184d9e92a6bde2a8de67639590076b0401",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796205671,
      "signal": "우호적 변화",
      "netScore": 2.07,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.45,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -5,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 2.62,
          "level": "우호적"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "74784760a9984ad9803e",
          "headline": "AI 주식이 후퇴함에 따라 주식 선물이 혼합됨 — MU, MRVL, NVDA, AMD 초점",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796205671,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ec446f414f0c9ce40911a7b93bd4d7dff48afa989f75e5b5e9ec1391cd4561fd",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2fbdb985a83a37fd9a12",
          "headline": "밤새 NVDA, AMD, MU, SMCI 슬라이드: 소매업체는 법무부가 중국 칩 밀수 수사에 소환장을 발부하는 움직임에 무게를 두고 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796198051,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2bf6f2b411401969f116a953001d39d3bdbc1c2f4faf208013252c327c622a01",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "924dc7b1e20e3604339c",
          "headline": "Zacks 투자 아이디어 주요 내용: Advanced Energy, Nvidia 및 Taiwan Semi",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796193720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=acaf27b3e58808c74da5cbc0b69cc54648be9e4a1a94a4454c4794ef5e207ed8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "26bd47f54b200275f805",
          "headline": "Broadcom, 분기별 AI 칩 매출 217억 달러 기록 마진은 어떻습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796170641,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2766d2e0a361eaf5092645b117579cc60529434d3a9715a7f50b054269b42213",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "8b05bde8bc90e2c94cf3",
          "headline": "Morgan Stanley의 Mike Wilson: \"강세장의 다음 단계가 시작되고 있습니다.\" Nvidia가 아닌 Broadcom이 주도",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796168746,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dffaffe06f7a2a1f786cc2ace48b959c9b731e0aaee8d0cbe82140b6331112e2",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "586573eff5a99ad898e4",
          "headline": "S&P 500, Nasdaq, AI 거래 부활로 지지 확보 — AMD, NVDA, TSLA, CBRS In Focus",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796165687,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f47a206b73f5afb0ccbec743a9ac47d34f2335112103832399e1d0bebdf7145",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "83d1deca9123ebeafde0",
          "headline": "인텔은 11월 대패 이후 칩 주가 반등하고 트럼프가 엔비디아 지분을 주목하면서 6% 급등",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796163480,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=044a36e066be45a27e64b13a6491fca2042084b0eae2342f395982ff8c046347",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "97f203d78555c90e817e",
          "headline": "1,150억 달러 규모의 Lumentum 베팅 세부 사항이 드러나면서 Marvell 주식은 수익 후 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796163180,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df1656e4af9eb1334214ec83f02674248b268cd06031d1c22a6fce2e6fbf9681",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "a06830034f43a674e03c",
          "headline": "Nvidia 컴퓨팅 동맹에서 Cerebras Systems의 주가 상승",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796147340,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=446f37131eafe8b437eaa817058b627364ae0c067f37df67e8e671a76c9be9d3",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "abab3e634013582811d8",
          "headline": "Nvidia vs AMD: 2026년 말 이전에 구매하기에 더 좋은 칩 주식은 무엇입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796146262,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a7a78a09c1d34bc7fc92ca123a1a2bbcae87fb7016893ff7f8572e09ceb9a99",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "272f4e2a8b08e669e586",
          "headline": "Nvidia와 AMD는 뉴딜로 양자 컴퓨팅 주식을 더 높게 보냅니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796142966,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c2ec40cf3ac79c9934ad732f979a64acbc398ed429660b5c0d25ef8c4d47fc7c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e4906515e98d1187100b",
          "headline": "글로벌 통합 그래픽 처리 장치(GPU) 시장 보고서 2026 | NVIDIA, Intel, AMD, Apple 및 Qualcomm이 AI 및 엣지를 가속화함에 따라 2030년까지 CAGR 9.7%를 활용하세요.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796135040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dd05be04fa13e51d81c254685c99313edd5874923b49961814a2229191ccd4a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 52,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796205671,
      "signal": "우호적 변화",
      "netScore": 4.11,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -5,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -3.67,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 5,
          "level": "우호적"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "74784760a9984ad9803e",
          "headline": "AI 주식이 후퇴함에 따라 주식 선물이 혼합됨 — MU, MRVL, NVDA, AMD 초점",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796205671,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ec446f414f0c9ce40911a7b93bd4d7dff48afa989f75e5b5e9ec1391cd4561fd",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2fbdb985a83a37fd9a12",
          "headline": "밤새 NVDA, AMD, MU, SMCI 슬라이드: 소매업체는 법무부가 중국 칩 밀수 수사에 소환장을 발부하는 움직임에 무게를 두고 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796198051,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2bf6f2b411401969f116a953001d39d3bdbc1c2f4faf208013252c327c622a01",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "924dc7b1e20e3604339c",
          "headline": "Zacks 투자 아이디어 주요 내용: Advanced Energy, Nvidia 및 Taiwan Semi",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796193720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=acaf27b3e58808c74da5cbc0b69cc54648be9e4a1a94a4454c4794ef5e207ed8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "26bd47f54b200275f805",
          "headline": "Broadcom, 분기별 AI 칩 매출 217억 달러 기록 마진은 어떻습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796170641,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2766d2e0a361eaf5092645b117579cc60529434d3a9715a7f50b054269b42213",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "586573eff5a99ad898e4",
          "headline": "S&P 500, Nasdaq, AI 거래 부활로 지지 확보 — AMD, NVDA, TSLA, CBRS In Focus",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796165687,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f47a206b73f5afb0ccbec743a9ac47d34f2335112103832399e1d0bebdf7145",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "97f203d78555c90e817e",
          "headline": "1,150억 달러 규모의 Lumentum 베팅 세부 사항이 드러나면서 Marvell 주식은 수익 후 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796163180,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df1656e4af9eb1334214ec83f02674248b268cd06031d1c22a6fce2e6fbf9681",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "e25deba37715f1e98716",
          "headline": "Mark Zuckerberg는 6기가와트의 AMD 칩을 원하므로 주식 구매를 멈출 수 없습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796147123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8c44214ffd57ce11b58c6fb6b41cf84bd22ad085ffc0483700a673c5623b3fae",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "abab3e634013582811d8",
          "headline": "Nvidia vs AMD: 2026년 말 이전에 구매하기에 더 좋은 칩 주식은 무엇입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796146262,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a7a78a09c1d34bc7fc92ca123a1a2bbcae87fb7016893ff7f8572e09ceb9a99",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a492ef9b40b082d4ac2e",
          "headline": "Waymo 자율주행 계약으로 AMD 주가 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796143433,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=20768a2e36300f68d23d1a44bdcce80a9a20716b8a6ef4b5ee625b0631a42857",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "272f4e2a8b08e669e586",
          "headline": "Nvidia와 AMD는 뉴딜로 양자 컴퓨팅 주식을 더 높게 보냅니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796142966,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c2ec40cf3ac79c9934ad732f979a64acbc398ed429660b5c0d25ef8c4d47fc7c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "e4906515e98d1187100b",
          "headline": "글로벌 통합 그래픽 처리 장치(GPU) 시장 보고서 2026 | NVIDIA, Intel, AMD, Apple 및 Qualcomm이 AI 및 엣지를 가속화함에 따라 2030년까지 CAGR 9.7%를 활용하세요.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796135040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dd05be04fa13e51d81c254685c99313edd5874923b49961814a2229191ccd4a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "22f8d342163b44b31afb",
          "headline": "AI 설계 이익이 AMD 주식 투자자에게 미치는 영향",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796105270,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3c471d55734faf50b7a38356c8a50151984e6f3d667229cdbe18864a353803a3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 35,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796170641,
      "signal": "중립·확인 대기",
      "netScore": -1.47,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.05,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -1.22,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.7,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "26bd47f54b200275f805",
          "headline": "Broadcom, 분기별 AI 칩 매출 217억 달러 기록 마진은 어떻습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796170641,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2766d2e0a361eaf5092645b117579cc60529434d3a9715a7f50b054269b42213",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e605bf7d3ee038f3d97b",
          "headline": "2026년 말 이전에 Broadcom 주식을 구매해야 합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796120402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f1254a5363766141dfcfe6b19d79810c7fa97da499a8022fcf31b6436036c2b7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f0f6bc943667461bf59f",
          "headline": "Broadcom 주식은 30% 하락했으며 Nvidia 몰락의 수혜자입니다. 제가 주식으로 하는 일은 다음과 같습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796028602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=92193f64059372744e18ffa9109100f016b3f6cec64960c3d5eac15ae47a7f80",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5f97036254a6b69a32cc",
          "headline": "TPU가 달러당 성능에서 Nvidia를 능가하는 진정한 승자는 Broadcom입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795974631,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=47a12b1f8fc402cad8ad5397f8b857956b35eed6b60367730ed85c65efc9ebd6",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796177525,
      "signal": "우호적 변화",
      "netScore": 5.6,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 2.8,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 2.1,
          "level": "우호적"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "acf152a1dcbdb96f5d1d",
          "headline": "Qualcomm, 데이터 센터 수요가 공급을 초과함에 따라 2027년 예측 발표",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796177525,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1b45a35b5bee6ced3fc122771268da2e254e95df8663114844b7df40d1550f9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0d0efab3b8419f8c4c9d",
          "headline": "Qualcomm 주식은 오늘 매수인가요, 아니면 그냥 저렴해 보이는가요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796145496,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5bcd29ed321290dc4a4d4e2ab459905f73132c1d62e6af3ec9c5ad29b68786b3",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e4906515e98d1187100b",
          "headline": "글로벌 통합 그래픽 처리 장치(GPU) 시장 보고서 2026 | NVIDIA, Intel, AMD, Apple 및 Qualcomm이 AI 및 엣지를 가속화함에 따라 2030년까지 CAGR 9.7%를 활용하세요.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796135040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dd05be04fa13e51d81c254685c99313edd5874923b49961814a2229191ccd4a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0637bd63cb29a37bc796",
          "headline": "Qualcomm(QCOM), 2억 달러 자금 지원으로 새로운 AI 칩 링크 확보",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796065818,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2a49a065806b68da7a3eb38c0a03dc56112009e3d421fd7e36619e696848984f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a3e591b21829103969f0",
          "headline": "글로벌 엣지 인공 지능(AI) 프로세서 시장 보고서 2026 | NVIDIA, Intel, Qualcomm 및 NXP가 저전력 온디바이스 AI를 가속화함에 따라 2030년까지 CAGR 18.3% 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796053440,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cc3b6debe41a23a22a271fc2caa1c007dd4ce281e049851714839b832248d621",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6db17027ff2b264b11cb",
          "headline": "ARM(Advanced RISC Machine) 마이크로프로세서 글로벌 시장 보고서 2026 | Arm, NVIDIA, Qualcomm 및 Apple이 2030년까지 198억 9천만 달러를 목표로 AI, 엣지 및 데이터 센터를 활용합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796052960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35b16db442bc4cc20b40b5b62dad38d5eeeb28351aec01c668d25ebb8c235892",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796188330,
      "signal": "주의 강화",
      "netScore": -2.17,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": -0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.05,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": -0.7,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -0.52,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.7,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "a67c31e84f456f7b580c",
          "headline": "Intel의 맞춤형 칩 실행 속도는 CEO Lip-Bu Tan의 50억 달러를 넘어섰습니다. 이제 Arm의 서버 칩 설계에도 적용됩니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796188330,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=49e0d15bed06dba61b93c7e5c77fc2bcdc8f0de9a3a9a9aaab36687b4e602255",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d0c3cdca0fec1178343b",
          "headline": "Arm Holdings의 새로운 칩은 Jim Cramer의 선택에 대한 수학을 바꿀 수 있습니다",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1796143157,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1011e77da052749ce37c75491ee8ea33caa2337d30a84e91da38b2cc0fb9ac97",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "9352cb4aa604449fabfa",
          "headline": "글로벌 하이브리드 그래픽 처리 장치(GPU) 시장 보고서 2026 | NVIDIA, AMD, Intel, Apple 및 Arm이 AI, 엣지 및 클라우드 컴퓨팅을 가속화함에 따라 2030년까지 CAGR 17.5%를 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796053380,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ce678b069837fc184a33ef65fc6ceb2ea308f1f918e635fd0fc3aae0b241c4a7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6db17027ff2b264b11cb",
          "headline": "ARM(Advanced RISC Machine) 마이크로프로세서 글로벌 시장 보고서 2026 | Arm, NVIDIA, Qualcomm 및 Apple이 2030년까지 198억 9천만 달러를 목표로 AI, 엣지 및 데이터 센터를 활용합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796052960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35b16db442bc4cc20b40b5b62dad38d5eeeb28351aec01c668d25ebb8c235892",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796205671,
      "signal": "주의 강화",
      "netScore": -10,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.92,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -5,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -5,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "74784760a9984ad9803e",
          "headline": "AI 주식이 후퇴함에 따라 주식 선물이 혼합됨 — MU, MRVL, NVDA, AMD 초점",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796205671,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ec446f414f0c9ce40911a7b93bd4d7dff48afa989f75e5b5e9ec1391cd4561fd",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2fbdb985a83a37fd9a12",
          "headline": "밤새 NVDA, AMD, MU, SMCI 슬라이드: 소매업체는 법무부가 중국 칩 밀수 수사에 소환장을 발부하는 움직임에 무게를 두고 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796198051,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2bf6f2b411401969f116a953001d39d3bdbc1c2f4faf208013252c327c622a01",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "011c5e37de4f286b4cec",
          "headline": "MRVL 주식은 강력한 수익에도 불구하고 밤새 8% 하락했습니다: Morningstar는 Marvell의 AI Bull Case가 아직 끝나지 않았다고 말합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796197543,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ac4cc8c12fded9641dc5317a3b3922dfe8c7a5862db9387455d6001d40da2117",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d4b461055f933b86eec2",
          "headline": "Cathie Wood의 ARK는 Tesla를 매각하고 SpaceX를 구매합니다. Tesla Influencer는 합병으로 한 주식에 5개의 머스크 베팅을 할 수 있다고 말합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796190751,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=65ec874711f6ff4bac0d7b292f55a8b33a2a3da70fd3b6cf6188718569d83eb1",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a67c31e84f456f7b580c",
          "headline": "Intel의 맞춤형 칩 실행 속도는 CEO Lip-Bu Tan의 50억 달러를 넘어섰습니다. 이제 Arm의 서버 칩 설계에도 적용됩니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796188330,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=49e0d15bed06dba61b93c7e5c77fc2bcdc8f0de9a3a9a9aaab36687b4e602255",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c6bb795e74b8e866043a",
          "headline": "MU, SNDK, SKHY, 12월 뜨거운 시작 — Micron Inks, 2031년 이후 거래, 최저 가격이라도 마진 최고치를 넘어설 수 있다고 말합니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796181037,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=55747dbbe836acbbb7ab48b7979a1a0ad641c4358c7abade2e82bd546c54c971",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f9ee463975f650d45ae9",
          "headline": "Marvell CEO, Lumentum 거래의 핵심은 '확장 및 축소' - 2031년까지 추가 매출 110억 달러 예상",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796177260,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=372a7084c197c1cd6c77ba0a33861fdf1caab6b5b06bcf33863c646c74a9c4be",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "58b09a3fcf12407fb7fa",
          "headline": "Marvell CEO, Lumentum 거래의 핵심은 '확장 및 축소' - 2031년까지 추가 매출 110억 달러 예상",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796177260,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=372a7084c197c1cd6c77ba0a33861fdf1caab6b5b06bcf33863c646c74a9c4be",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c74665d50b1615345203",
          "headline": "BE 주식은 SpaceX 거래 버즈에서 1개월 최고치 기록 — Ross Gerber는 Bloom을 'AI 구축에 중요'라고 부릅니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796174062,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4ad05ad1ec21b38c1540e2f2c0b03df123999b5cfb46e5c5fccef92c90e8b600",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "586573eff5a99ad898e4",
          "headline": "S&P 500, Nasdaq, AI 거래 부활로 지지 확보 — AMD, NVDA, TSLA, CBRS In Focus",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796165687,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f47a206b73f5afb0ccbec743a9ac47d34f2335112103832399e1d0bebdf7145",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "97f203d78555c90e817e",
          "headline": "1,150억 달러 규모의 Lumentum 베팅 세부 사항이 드러나면서 Marvell 주식은 수익 후 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796163180,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df1656e4af9eb1334214ec83f02674248b268cd06031d1c22a6fce2e6fbf9681",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ec23bd684eefa7a7f0e8",
          "headline": "일관된 주식을 소유하고 계십니까? Marvell의 보고일을 대비하세요",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796056130,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1a4da72cd4c52752fe7133451c9174736f3321be2aaecb7f45b9a7ec342a3030",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 2,
      "unverifiedEvidenceCount": 14,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796188330,
      "signal": "주의 강화",
      "netScore": -7.27,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.17,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.45,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -3.15,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -2.62,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "a67c31e84f456f7b580c",
          "headline": "Intel의 맞춤형 칩 실행 속도는 CEO Lip-Bu Tan의 50억 달러를 넘어섰습니다. 이제 Arm의 서버 칩 설계에도 적용됩니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796188330,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=49e0d15bed06dba61b93c7e5c77fc2bcdc8f0de9a3a9a9aaab36687b4e602255",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a27a59e5c8e124b6bed9",
          "headline": "인텔, 용량 증가에도 불구하고 데이터 센터 칩 부족이 2027년까지 지속될 것으로 예상",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796170446,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=524a1ca8a953ce4e146ea8831d2aa444095a5ab3eef16c78d3e64b17442658e5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "83d1deca9123ebeafde0",
          "headline": "인텔은 11월 대패 이후 칩 주가 반등하고 트럼프가 엔비디아 지분을 주목하면서 6% 급등",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796163480,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=044a36e066be45a27e64b13a6491fca2042084b0eae2342f395982ff8c046347",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e4906515e98d1187100b",
          "headline": "글로벌 통합 그래픽 처리 장치(GPU) 시장 보고서 2026 | NVIDIA, Intel, AMD, Apple 및 Qualcomm이 AI 및 엣지를 가속화함에 따라 2030년까지 CAGR 9.7%를 활용하세요.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796135040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dd05be04fa13e51d81c254685c99313edd5874923b49961814a2229191ccd4a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3d5d867251b37d31e9a4",
          "headline": "Advanced Micro Devices vs. NVIDIA: 2027년에는 어느 인공지능 주식이 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796071714,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3621135899ecb0412efed07e0316bacadb5e46b55a4d5f7a16e411ca41c9ba24",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "63a107fbaf9633d2c6c2",
          "headline": "AMD 대 Nvidia: 2030년까지 어떤 인공 지능(AI) 칩 주식을 구매하는 것이 더 나을까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796054282,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=db42449ed7d5c309eb8eb5e2068fd544ea88dd510419dbc40a20fe735690e623",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a3e591b21829103969f0",
          "headline": "글로벌 엣지 인공 지능(AI) 프로세서 시장 보고서 2026 | NVIDIA, Intel, Qualcomm 및 NXP가 저전력 온디바이스 AI를 가속화함에 따라 2030년까지 CAGR 18.3% 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796053440,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cc3b6debe41a23a22a271fc2caa1c007dd4ce281e049851714839b832248d621",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9352cb4aa604449fabfa",
          "headline": "글로벌 하이브리드 그래픽 처리 장치(GPU) 시장 보고서 2026 | NVIDIA, AMD, Intel, Apple 및 Arm이 AI, 엣지 및 클라우드 컴퓨팅을 가속화함에 따라 2030년까지 CAGR 17.5%를 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796053380,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ce678b069837fc184a33ef65fc6ceb2ea308f1f918e635fd0fc3aae0b241c4a7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ca893d0649d1edf4d091",
          "headline": "Arm은 한 달 만에 25% 감소했지만 Rene Haas는 칩 매출 20억 달러를 \"이제 매우 달성 가능\"이라고 부릅니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1795970747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=830cf91ac31360ac753001a7ef8456615bbd285467fc14a2a5b6959f868e677f",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796193720,
      "signal": "주의 강화",
      "netScore": -3.35,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.52,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -2.45,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.87,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "924dc7b1e20e3604339c",
          "headline": "Zacks 투자 아이디어 주요 내용: Advanced Energy, Nvidia 및 Taiwan Semi",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796193720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=acaf27b3e58808c74da5cbc0b69cc54648be9e4a1a94a4454c4794ef5e207ed8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "989fb11d63fad0be8ee2",
          "headline": "ASML vs. Taiwan Semiconductor: 2027년에는 어느 칩 주식이 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796150402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=38780c2f229cee0b75a87c56ff38c83779ba304d12600b5beef164cad73f05fa",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "444421b0f53f92c87f69",
          "headline": "새로운 관세로 대만의 칩이 절약됩니다. 대만 반도체와 애플 주식에 대한 의미",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796142788,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8f93036392b527243e5ecb2d1cc25128fd846585cc13e6e0c0d588c4bedc632c",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f9f068c6eb6c5e01dc12",
          "headline": "ASML이 600억 달러에 도달하기 전에 Taiwan Semiconductor의 연간 매출이 2,000억 달러를 넘어설 예정입니다. 파운드리 규모가 더 빠른 현금 성장 기회가 될 것입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796127315,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7323e22862b40c998fe760e93105aefcc2c7a5f4ef505041354e7956880ce54e",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "69ee6070820f96fd3949",
          "headline": "TSMC에 대한 경고: SemiAnalytics는 중국 칩 설계자에 대한 미국의 규칙 이후 \"주문 취소 및 동결\"을 확인합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796094481,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8164b5bbdc4454755acbb14e2aa9754f4c1222dcaf6e4e37b7429af38d68b645",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "46a87cf0292760e28f97",
          "headline": "Taiwan Semiconductor Manufacturing(TSM)은 공식적으로 헤지펀드 중 6위 주식입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796078453,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e1541b79b327d33f2de2d427a4f27575ccd1ab4a2939278ad6bdc83e443406f2",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796150402,
      "signal": "주의 강화",
      "netScore": -4.96,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.22,
          "level": "주의"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -0.35,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -2.8,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.22,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "989fb11d63fad0be8ee2",
          "headline": "ASML vs. Taiwan Semiconductor: 2027년에는 어느 칩 주식이 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796150402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=38780c2f229cee0b75a87c56ff38c83779ba304d12600b5beef164cad73f05fa",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f9f068c6eb6c5e01dc12",
          "headline": "ASML이 600억 달러에 도달하기 전에 Taiwan Semiconductor의 연간 매출이 2,000억 달러를 넘어설 예정입니다. 파운드리 규모가 더 빠른 현금 성장 기회가 될 것입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796127315,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7323e22862b40c998fe760e93105aefcc2c7a5f4ef505041354e7956880ce54e",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "82c594e0509f476b7b45",
          "headline": "ASML(ASML)은 AI가 칩 투자를 주도함에 따라 2028년까지 강력한 수요 가시성을 보고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796071742,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dda7ce17703b0a894589dd6ca940183d1a4d6ceef961da5ebbae2309f7794a1c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9f3978070b6c39d1a3ee",
          "headline": "ASML은 새로운 미국 수출 규제로 인해 2028년 예상 수익의 10%를 잃을 수 있다고 JPMorgan이 경고했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796071426,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b2f57be79d42f5b0e1779cfd195f6b9a669d51ba544a8c5d6d17865e277b3ca2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f9d7bfd836c62fbb6037",
          "headline": "메모리 반등 확대에 마이크론 7% 급등: KB증권 \"AI 수요는 여전히 과소평가되고 있다\"",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796052130,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ff62807528bb294c9753ff2e6cacb0976139df196b9508f14f8153b40aa75cd6",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 0,
      "signal": "중립·확인 대기",
      "netScore": 0.0,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.0,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "LRCX": {
      "ticker": "LRCX",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 0,
      "signal": "중립·확인 대기",
      "netScore": 0.0,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.0,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 0,
      "signal": "중립·확인 대기",
      "netScore": 0.0,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.0,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MU": {
      "ticker": "MU",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796205671,
      "signal": "우호적 변화",
      "netScore": 4.21,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.57,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -4.2,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 5,
          "level": "우호적"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "74784760a9984ad9803e",
          "headline": "AI 주식이 후퇴함에 따라 주식 선물이 혼합됨 — MU, MRVL, NVDA, AMD 초점",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796205671,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ec446f414f0c9ce40911a7b93bd4d7dff48afa989f75e5b5e9ec1391cd4561fd",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "759825ea6bf0f6a5e915",
          "headline": "마이크론 CEO: 메모리 공급 부족은 2028년까지 지속될 것",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796201221,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6c9d0e5b0a4f13df15c3dd495d555acf8cf353968961dead2a08b8a711c74f6c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2fbdb985a83a37fd9a12",
          "headline": "밤새 NVDA, AMD, MU, SMCI 슬라이드: 소매업체는 법무부가 중국 칩 밀수 수사에 소환장을 발부하는 움직임에 무게를 두고 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796198051,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2bf6f2b411401969f116a953001d39d3bdbc1c2f4faf208013252c327c622a01",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "924dc7b1e20e3604339c",
          "headline": "Zacks 투자 아이디어 주요 내용: Advanced Energy, Nvidia 및 Taiwan Semi",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796193720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=acaf27b3e58808c74da5cbc0b69cc54648be9e4a1a94a4454c4794ef5e207ed8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "1a7b423f8a930a2b4196",
          "headline": "MU, SNDK, SKHY, 12월 뜨거운 시작 — Micron Inks, 2031년 이후 거래, 최저 가격이라도 마진 최고치를 넘어설 수 있다고 말합니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796181037,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=55747dbbe836acbbb7ab48b7979a1a0ad641c4358c7abade2e82bd546c54c971",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "c6bb795e74b8e866043a",
          "headline": "MU, SNDK, SKHY, 12월 뜨거운 시작 — Micron Inks, 2031년 이후 거래, 최저 가격이라도 마진 최고치를 넘어설 수 있다고 말합니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796181037,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=55747dbbe836acbbb7ab48b7979a1a0ad641c4358c7abade2e82bd546c54c971",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "26bd47f54b200275f805",
          "headline": "Broadcom, 분기별 AI 칩 매출 217억 달러 기록 마진은 어떻습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796170641,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2766d2e0a361eaf5092645b117579cc60529434d3a9715a7f50b054269b42213",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "97f203d78555c90e817e",
          "headline": "1,150억 달러 규모의 Lumentum 베팅 세부 사항이 드러나면서 Marvell 주식은 수익 후 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796163180,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df1656e4af9eb1334214ec83f02674248b268cd06031d1c22a6fce2e6fbf9681",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "e472c943d5bda74ad7e6",
          "headline": "시장이 Micron 주식을 올바르게 읽었습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796146513,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0573e4422513e1738a9b3ebc886b031a80d7c95710dc85865c4c3d97c9803ed",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d7d272ed44aa45d08735",
          "headline": "Micron Technology, 2028년까지 메모리 공급 부족을 예상하고 환매 재개 계획",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796145213,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=88a8ae1df7ac5703334bedc4de5cb202d67ab1a496ebf7262b10d42e557cd4f1",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e4906515e98d1187100b",
          "headline": "글로벌 통합 그래픽 처리 장치(GPU) 시장 보고서 2026 | NVIDIA, Intel, AMD, Apple 및 Qualcomm이 AI 및 엣지를 가속화함에 따라 2030년까지 CAGR 9.7%를 활용하세요.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796135040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dd05be04fa13e51d81c254685c99313edd5874923b49961814a2229191ccd4a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "18041230c0879090d9d6",
          "headline": "마이크론, 샌디스크, SK하이닉스? 원메모리 주식은 4배의 수익에서 눈에 띕니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796133422,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cef1e96cc1425a26d0334ce94ada48aca34f305aa7341cd3161b9bccdc5ff1ab",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 39,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796181037,
      "signal": "중립·확인 대기",
      "netScore": -1.05,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.57,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.75,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.57,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -2.8,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.87,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "1a7b423f8a930a2b4196",
          "headline": "MU, SNDK, SKHY, 12월 뜨거운 시작 — Micron Inks, 2031년 이후 거래, 최저 가격이라도 마진 최고치를 넘어설 수 있다고 말합니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796181037,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=55747dbbe836acbbb7ab48b7979a1a0ad641c4358c7abade2e82bd546c54c971",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c6bb795e74b8e866043a",
          "headline": "MU, SNDK, SKHY, 12월 뜨거운 시작 — Micron Inks, 2031년 이후 거래, 최저 가격이라도 마진 최고치를 넘어설 수 있다고 말합니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796181037,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=55747dbbe836acbbb7ab48b7979a1a0ad641c4358c7abade2e82bd546c54c971",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "18041230c0879090d9d6",
          "headline": "마이크론, 샌디스크, SK하이닉스? 원메모리 주식은 4배의 수익에서 눈에 띕니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796133422,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cef1e96cc1425a26d0334ce94ada48aca34f305aa7341cd3161b9bccdc5ff1ab",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2f8d568eb8044e740a91",
          "headline": "샌디스크가 최고점 대비 70% 급락했다. 역사는 이것이 다음에 일어날 일이라고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796131262,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a2b5ca7daadde1bf7ff6b6684b28c9336d471f896f805860e56bf42d163443f2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b61d19da120add7a66f9",
          "headline": "Sandisk 주식은 1년 후 어디에 있을까요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796054222,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=69fbd822a64f05f8d5f740db421d21b5552b292016884ce5b12ccfcbf599b3df",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b3a47c142e6c52a02ec3",
          "headline": "12월 2일 UBS 2027 NAND 브리핑 전에 SanDisk 구매를 멈출 수 없는 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796053518,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=83fa64f60e45da09f56512c22cc3a183eca261549393acb0d78c9cdea316b155",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "237b3539546273273af6",
          "headline": "기술주 상승폭 확대로 나스닥 선물 상승 — NVDA, SKHY, MRVL, SNDK 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796034341,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ba24c9c7d8da0a3eb413763c4c47ca390ce3ff053b984590745ff22e8f286b7b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fcfd0c50613f68af2a97",
          "headline": "Sandisk가 방금 주식 분할을 8대 1로 완료했습니다. 지금이 구매할 시간입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1795984742,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1bc010474449bad8e3a74f048d8247935e8aee3e314ab7d69994648453ddc874",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 0,
      "signal": "중립·확인 대기",
      "netScore": 0.0,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.0,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1795972110,
      "signal": "중립·확인 대기",
      "netScore": -0.35,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.35,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "efa4fb23f3cdb38e5e65",
          "headline": "Steve Eisman: 둔화로 인해 하이퍼스케일러가 \"2027년 말까지 긍정적인 현금 흐름\"으로 돌아올 수 있습니다. 메타에 좋은 소식",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1795972110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=509f959aac28cebcd9c512a37e022d8d7c03d9b19d4dd21a26fae1a3d8cc9cc3",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "COHR": {
      "ticker": "COHR",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796056130,
      "signal": "중립·확인 대기",
      "netScore": 1.4,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.35,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "ec23bd684eefa7a7f0e8",
          "headline": "일관된 주식을 소유하고 계십니까? Marvell의 보고일을 대비하세요",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796056130,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1a4da72cd4c52752fe7133451c9174736f3321be2aaecb7f45b9a7ec342a3030",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796177260,
      "signal": "중립·확인 대기",
      "netScore": 0.13,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.92,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.4,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -1.92,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.35,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "f9ee463975f650d45ae9",
          "headline": "Marvell CEO, Lumentum 거래의 핵심은 '확장 및 축소' - 2031년까지 추가 매출 110억 달러 예상",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796177260,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=372a7084c197c1cd6c77ba0a33861fdf1caab6b5b06bcf33863c646c74a9c4be",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "58b09a3fcf12407fb7fa",
          "headline": "Marvell CEO, Lumentum 거래의 핵심은 '확장 및 축소' - 2031년까지 추가 매출 110억 달러 예상",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796177260,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=372a7084c197c1cd6c77ba0a33861fdf1caab6b5b06bcf33863c646c74a9c4be",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "97f203d78555c90e817e",
          "headline": "1,150억 달러 규모의 Lumentum 베팅 세부 사항이 드러나면서 Marvell 주식은 수익 후 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796163180,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df1656e4af9eb1334214ec83f02674248b268cd06031d1c22a6fce2e6fbf9681",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5d6e5969b93c04abd1cc",
          "headline": "Lumentum Holdings (LITE) 주주들은 인수 거래에서 무엇을 기대할 수 있습니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796145114,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=318f04596c3a552c94a726beaa3b5725a06d16553bf0f0a78022f04e2a9a63dc",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "e1c767de1901e55fe63d",
          "headline": "MRVL 주식은 3분기 결과를 앞두고 밤새 상승: Lumentum 인수에 초점",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796109413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a9201d95f97c1b662361412e702c256b8b9dde3d8568028c8d4ecd8910fdc0dd",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8687c0f046f2d8ab5c4d",
          "headline": "모두가 싫어하는데 내가 Marvell Lumentum 거래를 좋아하는 이유",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796033176,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=759276783019a58e1843c7312569a88ed9aa22e1bc704ac46d8c248eb8c3b9cb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c8dfda8fbc221e9f050c",
          "headline": "Marvell의 2000년 이후 최악의 11월은 Lumentum의 문제입니다. 중요한 숫자는 다음과 같습니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795953960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6b58f954b6ea156747d48f8ec8fb408b8d73260cc20ee53f1039fbe43a0c346",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796171240,
      "signal": "중립·확인 대기",
      "netScore": 1.4,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.35,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "dd50f29d509383786d8d",
          "headline": "GE Vernova의 90억 달러 그리드 거래는 2027년에 종료될 수 있습니다. 납품 일정이 지금 중요합니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796171240,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=57e8656358091764a81c325767a7ec6c96c5969dc484c5ffab4512254b0ce98c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796021402,
      "signal": "중립·확인 대기",
      "netScore": -1.88,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.52,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -1.05,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.52,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "b942f9c8a6b9de343f97",
          "headline": "별자리는 더 이상 단순한 핵 주식이 아닙니다. 이것이 힘을 얻는 곳입니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796021402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=038d7041e72ebff4e86c8151f638b0a928bb7d730def83850a37966593959cc3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "VST": {
      "ticker": "VST",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796115713,
      "signal": "중립·확인 대기",
      "netScore": -0.91,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.05,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -0.52,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.7,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "1265ba3ec547c057c3d5",
          "headline": "Enphase Energy는 Vistra와 협력하여 텍사스 주택 소유자를 위한 전체 가정용 배터리 시스템 접근성을 확장합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796115713,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=93170bfe8577679c392da5ba680e6196d91921f79ab179ff405b03c870dba9a2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9066f5c94bf0981d7b5e",
          "headline": "Exelon 보유자는 대신 Vistra를 살펴봐야 할까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796043074,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7b626195f5f96a54c2f73409f11ef4761dd83e9f9b213168d6e12a5d04a81f10",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796116613,
      "signal": "중립·확인 대기",
      "netScore": -1.87,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.52,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -0.52,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -0.52,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.52,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "31ba4f66999ee155a1d5",
          "headline": "Big Short의 Steve Eisman: Vertiv의 가치는 이제 Honeywell과 같은 \"700억 달러\"입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796116613,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6b6f866013760c087ac0d0bc26e8827e6e2141163c39a53f5b3b9d261e0c7a8c",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 0,
      "signal": "중립·확인 대기",
      "netScore": 0.0,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.0,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "HUBB": {
      "ticker": "HUBB",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 0,
      "signal": "중립·확인 대기",
      "netScore": 0.0,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.0,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "VRT": {
      "ticker": "VRT",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796029812,
      "signal": "중립·확인 대기",
      "netScore": 0.7,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.35,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.35,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "a0fa971982974b0141ee",
          "headline": "800V AI 전력 확장을 위해서는 Vertiv(VRT) 투자자의 조치가 필요합니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796029812,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cc7b77fcef4e90eaf5f490b4812bc24cd0c4462419e0b0b6af4ace3b057fa09c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MOD": {
      "ticker": "MOD",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 0,
      "signal": "중립·확인 대기",
      "netScore": 0.0,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.0,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "STX": {
      "ticker": "STX",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796151141,
      "signal": "중립·확인 대기",
      "netScore": 1.4,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.35,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "ada7b62dcc7623d93b66",
          "headline": "Seagate의 사업은 정말로 주가 상승을 가져왔습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796151141,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=420c8be66f90dd145ceefbbc33ac723c0c4aeb255cf09ab55f7f8cd20a96db67",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "EME": {
      "ticker": "EME",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 0,
      "signal": "중립·확인 대기",
      "netScore": 0.0,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.0,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "FIX": {
      "ticker": "FIX",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1795977180,
      "signal": "중립·확인 대기",
      "netScore": 1.4,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.35,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "e2210b4ebc497ac09181",
          "headline": "WhatsApp과 Verizon이 협력하여 비용이 많이 드는 여행 문제를 해결합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795977180,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b74be183d52e71b8b461cc40c0842c72aacc055854476223aababed52a6913c3",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "BE": {
      "ticker": "BE",
      "updatedAt": 1796223631.2293155,
      "dataAsOf": 1796174062,
      "signal": "중립·확인 대기",
      "netScore": -0.91,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.05,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": 0.0,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": 0.0,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -0.52,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.7,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "c74665d50b1615345203",
          "headline": "BE 주식은 SpaceX 거래 버즈에서 1개월 최고치 기록 — Ross Gerber는 Bloom을 'AI 구축에 중요'라고 부릅니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796174062,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4ad05ad1ec21b38c1540e2f2c0b03df123999b5cfb46e5c5fccef92c90e8b600",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f5183b1cfcf492c200f1",
          "headline": "SpaceX가 Starbase AI 캠퍼스를 강화하기 위해 Bloom 시스템을 선택함에 따라 BE ​​주식이 도약합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796077061,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca1dd7d0a991d1560678d546e2596e5d75490b21d417acc44291f282c97c4a73",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    }
  }
};
