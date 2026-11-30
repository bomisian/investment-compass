// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1796079588.7376432,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796040225,
      "signal": "주의 강화",
      "netScore": -2.86,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.88,
          "level": "중립"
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
          "score": -2.62,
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
        },
        {
          "eventId": "0665d92292f15b9d3f87",
          "headline": "VGT vs. QQQ: 2027년에는 어떤 기술 ETF가 더 나은 매수인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795872842,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=386e9a9dc836dc06542e3667e2ef8113dd0b908235cc03e76c75a1576879fdd0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "dd644e3b9a4aa8ab2550",
          "headline": "Marvell의 ASIC 붐이 정체되었지만 Lumentum이 판도를 바꾸다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795809281,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=98a477d35f58c34ca8524cfe86561f86006d6be7858c3a1ae07e94b814a72aef",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c5eaea646566f514912d",
          "headline": "데이터 보호 수요가 가속화됨에 따라 개인 정보 보호를 강화하는 컴퓨팅 시장은 2030년까지 164억 9천만 달러에 도달할 것입니다. Microsoft, IBM, Cisco 및 Oracle이 AI, FHE 및 클라우드 보안을 가속화합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795790160,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eb9d9066d9a3db6a399429683ce0a97745760627727005ec4f0cc60049fd28cf",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3834ba54a528e60cda5c",
          "headline": "AI 기반 공급망 계획 소프트웨어 시장 보고서 2026 | Microsoft, Oracle, SAP 및 IBM을 통해 2030년까지 CAGR 24.8% 및 매출 267억 2천만 달러를 활용하세요.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1795789920,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a2b297adeeeb3d8722ac8207e190f3fca1cca42269d9c50f7e9dc512fbc40ed9",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796059998,
      "signal": "중립·확인 대기",
      "netScore": -1.82,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.57,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.62,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.97,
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
          "score": -2.1,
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
        },
        {
          "eventId": "1f6ce8b47f0e6552b87e",
          "headline": "Amazon이 Decart 거래에서 실제로 구매하는 것",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795989002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=77c7ab3b61dd97a5e334c02f410a538602fb62ad142f06efc362e746c3b23cb5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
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
          "reason": "사업·실적 연결 경로 확인 필요"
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
          "reason": "사업·실적 연결 경로 확인 필요"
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
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "27568a9d5b483d86e464",
          "headline": "Big Short의 Steve Eisman: Microsoft, Amazon, Google의 AI 수익 중 70%는 \"Just Anthropic and OpenAI\"에서 나옵니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795950327,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0f6d7dbb3db8b906a8b41093fe77cbd982f0c5f55212c705bc05171fa1e117b",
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
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796058864,
      "signal": "주의 강화",
      "netScore": -4.29,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.92,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.27,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.97,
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
          "score": -2.1,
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
        },
        {
          "eventId": "1f6ce8b47f0e6552b87e",
          "headline": "Amazon이 Decart 거래에서 실제로 구매하는 것",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795989002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=77c7ab3b61dd97a5e334c02f410a538602fb62ad142f06efc362e746c3b23cb5",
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
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7671adef50afcff514c0",
          "headline": "'입이 움직이면 거짓말을 하고 있다는 것을 알 수 있다': Ramsey는 Amazon 운전자에게 동전으로 24,000달러의 빚을 갚으라고 지시합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795951146,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ee5d8bd63de6ab9d5ac209498c53bfa21446f0cf8f8d1e18726218a688bca7f",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "27568a9d5b483d86e464",
          "headline": "Big Short의 Steve Eisman: Microsoft, Amazon, Google의 AI 수익 중 70%는 \"Just Anthropic and OpenAI\"에서 나옵니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795950327,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0f6d7dbb3db8b906a8b41093fe77cbd982f0c5f55212c705bc05171fa1e117b",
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
      "unverifiedEvidenceCount": 17,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796052847,
      "signal": "중립·확인 대기",
      "netScore": -0.57,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.57,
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
        },
        {
          "eventId": "fc6315ea27bee08f7b10",
          "headline": "소매업체 거래가 메타(META)의 강세 사례를 변화시키나요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795885776,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f9970cb43cb8988a80cf76bf9ae7ae626d846b948dc265ec49cfe455c6769d23",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b0b9efc7c7b2774c36a2",
          "headline": "메타 플랫폼: Capex를 넘어 2027년 효율성 향상(업그레이드)",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795823426,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=685e72c5b074ef6edd86498674bb355490a45f6c5b7a1507151479afe641abe0",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f277951226bf8e236fab",
          "headline": "Amazon은 두 달 전에 Meta의 Muse를 차단했습니다. 이제 Let It Shop에 대한 논의가 진행 중이며 Walmart는 이미 그렇게 했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795780363,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9829ce22ba3ae649f1905447962625a669c08b5d71a9ca6286bd1d01f2e6777c",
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
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796053380,
      "signal": "우호적 변화",
      "netScore": 4.41,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.98,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.2,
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
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 1.23,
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
        },
        {
          "eventId": "0878e310d87ba711e267",
          "headline": "OpenAI는 Apple이 공급업체에 Jony Ive 장치를 사용하지 않도록 강요했다고 주장하며 Apple을 반박했습니다. 위험에 처한 상황은 다음과 같습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795925560,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=01767151954acc9779a2d83806643d675c59eb4a1be7d478a994c5b96f503b5c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6a740c33815767d17b26",
          "headline": "OpenAI, 영업비밀에 대해 Apple을 상대로 소송을 제기하고 iPhone 제조업체가 공급업체에 기기 사용을 중단하도록 압력을 가하고 있다고 비난",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795919412,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0cf9a2e5994f3281720be23a1126a9db4af4c213b237cba44a0dcc5f43ff458",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "6eefc7bfc427c662a59b",
          "headline": "Apple(AAPL), 영업 비밀 및 공급업체 간섭에 대한 반소 제기",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795903687,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=63f5e81bd78fcdf7060811f249ce3ee73bf30cd3aacf2207f7b3dfd1b5fcbdd0",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0665d92292f15b9d3f87",
          "headline": "VGT vs. QQQ: 2027년에는 어떤 기술 ETF가 더 나은 매수인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795872842,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=386e9a9dc836dc06542e3667e2ef8113dd0b908235cc03e76c75a1576879fdd0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aa42f3a2476181bce151",
          "headline": "OpenAI, 애플이 공급업체를 \"강압하고 위협\"하고 있다고 비난하며 반격",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795870661,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d4167528aa5a7ae082faf51149081335cd239205b9846c195eb9be630e8178c2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 16,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796061233,
      "signal": "주의 강화",
      "netScore": -4.83,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 0.53,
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
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -2.27,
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
        },
        {
          "eventId": "a982ab7fd7feb122a0b9",
          "headline": "Elon Musk의 SpaceX는 Tesla 합병으로 $ 100 아래로 떨어질 수 있다고 전 Goldman Sachs CIO 경고",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795881708,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cb8c80e55e45b0cf03360cace8b3a03253515dd68bbcec7637cd8bd2c7366746",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2835814ccf05b7f220fb",
          "headline": "Stellantis vs. Tesla: 2027년에는 어느 자동차 제조업체의 거대 주식이 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795878122,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=74c6f461f7f9614e6358539a6a2c7a4e2a7af2073897f21578cb1e5591aa1aff",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "96bded629aacb47d20ee",
          "headline": "Tesla, Optimus 로봇 제작을 위해 독일 기계 제조업체 EMAG의 자산 구매 신청",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795874025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=82cd173ddfc2d4dc82d5d97164323d768d885c61a434d5496bff3bad0e136d46",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d969b7f66a99509cbe83",
          "headline": "Elon Musk는 GOOGL이 SPCX에서 더 많은 컴퓨팅을 임대하는 데 '관심을 표명'했다고 말했습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1795852109,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3ee61dd21242fe7e628550dffcc31705602c3432cc700bb40a314931ae9b7e6a",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3616128fd380bd23cc7b",
          "headline": "S&P 500, Nasdaq은 AI 낙관론이 다시 돌아오면서 1년여 만에 최고의 주를 마감합니다 — VZ, ANT, ADBE, TSLA In Focus",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795814986,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=062c6dc9674f05d9484818878dd1f4fe3421a09d91f9f95f021d086f85ff05c8",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 13,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1795882054,
      "signal": "중립·확인 대기",
      "netScore": -1.68,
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
          "eventId": "13c54bbee918b4acaa91",
          "headline": "SpaceX와 Oracle의 채무불이행을 보장하는 비용이 사상 최고치를 기록했습니다. 월스트리트는 부채 가격을 쓰레기처럼 책정하고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1795882054,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d2eab8733cd08ff0cced492f2fd9f14350a2883008dce1ba4b25087f4555ea4b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "8c0904e81438b873cf12",
          "headline": "Bloom Energy는 AI 주식이 반등하면서 거의 7% 상승했습니다. 중요한 Oracle 번호는 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795879219,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f68dc69e911569cd24bf590b95c3294a650dfac53d7cec417a681e1679172bcb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c33d347d5afdc0a9cabf",
          "headline": "Oracle은 저를 실망시켰지만 AI 수익이 0에도 불구하고 주식 가치는 133달러이므로 저는 104달러에 구매하겠습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795801551,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3f399fcf14a2962c86a6bd2df47d240a7e43b501d9610241b203ea886a39f926",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3834ba54a528e60cda5c",
          "headline": "AI 기반 공급망 계획 소프트웨어 시장 보고서 2026 | Microsoft, Oracle, SAP 및 IBM을 통해 2030년까지 CAGR 24.8% 및 매출 267억 2천만 달러를 활용하세요.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1795789920,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a2b297adeeeb3d8722ac8207e190f3fca1cca42269d9c50f7e9dc512fbc40ed9",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "6321636cbdb33c31928f",
          "headline": "은행들이 AI 부채를 버리는 중: HSBC는 스타게이트 대출을 약 15% 할인된 가격에 판매했습니다. Oracle에 대한 나쁜 소식",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1795781978,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36a7c34262f82bfba8022fde4b9c0eef783929fcf23892fc89403fa148950de3",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796018700,
      "signal": "주의 강화",
      "netScore": -5.04,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.4,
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
          "score": -2.45,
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
        },
        {
          "eventId": "7dd1a5b8cad062585820",
          "headline": "나스닥은 2008년 이후 최악의 11월을 피하려면 이틀이 필요하다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795791153,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d724c0f55500ee4fb07b63b9944eb7d89952a65c42a30ce4b4b4ab5f35b43f38",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5930d708ecc21ae7ccb9",
          "headline": "오늘 Salesforce 주식이 상승하는 이유는 무엇입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795779721,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d67eedb348a999b3408c4d29e45e5efd4eb339b47bb7a365c095d83617854f1b",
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
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796052787,
      "signal": "중립·확인 대기",
      "netScore": -1.05,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.27,
          "level": "우호적"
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
          "score": -2.27,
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
        },
        {
          "eventId": "3830b84fa6ea2a1041cb",
          "headline": "소비자 기술(11월 23~27일): Palantir, 폴란드 방산 계약 성사, Nvidia, 중국 규제 등 직면",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795881191,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d9b5b0d6785e07ee76583c3c3413e65a596f58ce11b3cf7b29d3ac3672da2424",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a02785e3920e3f3a6f06",
          "headline": "Palantir Technologies(PLTR), 폴란드 국방 소프트웨어 계약 체결",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795831778,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ff063b6f5816a9abdf1b2fc0f707db6f47333a40c54c4a7a3335ef7410f3f63f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "573de024dd597ff56059",
          "headline": "Palantir의 새로운 군사 AI 계약은 놀라운 성과를 거두었습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795829820,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3cd4c26ec9995848a25417202e35db02cb15fb58f04014522968d4279e75629d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3b7c0978642a9ca3bc22",
          "headline": "Palantir 주식은 3억 달러 규모의 폴란드 국방 AI 거래로 3.72% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795807403,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f713f76ed3f459f7a733b1f06414f6728a646a5d99604592097787e65720be4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b9f9f6326a829be5d309",
          "headline": "PLTR 주식은 4개월 만에 최고의 주를 기록했습니다: Palantir Bags는 폴란드와 3억 달러 규모의 국방 거래를 보고했습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795804896,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4858721cd24be67d2629e6726ffad93affc6023211e6f054cf2c35f7ecf81c32",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796060748,
      "signal": "우호적 변화",
      "netScore": 7.15,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.97,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.27,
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
          "eventId": "4ced9ab6ee411a57dba4",
          "headline": "오라클의 6,640억 달러 규모의 AI 백로그가 이제 시가총액의 두 배로 늘어났습니다. 제가 57% 크래시를 107달러에 구매하는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796060748,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=51d839309dc45c3d6e0bbed73b7ba52d60b6cd0007cc444dfde08cca5706b515",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "2ba0d8ed92f35491b503",
          "headline": "AMDL 2X AMD ETF는 2026년에 두 배로 늘어났습니다. 이것이 2027년에 AMD 펀드를 다시 두 배로 활용할 수 있을까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796058291,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=da04d3ada82fdbba1975792ddc2338741e641378c5d8115619cf9e0bffd97555",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "2ee1625a7b8f713820af",
          "headline": "INTW 2X Intel ETF는 일주일 만에 26% 상승했습니다. Bulls가 이 레버리지 INTC 펀드로 돈을 두 배로 늘릴 수 있을까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796058189,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0c64c6ed1b26da14aa9e2e9d797b79b3194e2bf9f7ab7112d28614407ced969f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "b322c068900d23204ff9",
          "headline": "주요 정오 기사: Nvidia, 국가 안보, 수출 통제 규정 준수 프로그램 확장; 아마존, AI 칩을 외부 고객에게 판매할 것으로 알려짐",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796057046,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dbac088635782e27df3e87ec1e38afaff44a64b28762a4451fc2c7dafbfe4313",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a048d4393f0df6d3b2fe",
          "headline": "불투명한 AI 금융에 대한 Fed의 Goolsbee: \"아무도 좋은 소식을 숨기지 않습니다.\" 이는 Oracle과 CoreWeave의 문제입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796054898,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=41efa55a29c80952c01c18fcad53174413cbad9da1e46c6f79b8dd0302756b97",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "5c1cbe69068170842b2d",
          "headline": "Vertiv 주식은 5년 후 어디에 있을까요?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796050202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c83cdc5b2c103a55c24c168af324348ad7fcaedf34bd9d321ad83930e3b9fc4b",
          "factorChanges": {
            "shortTermMomentum": -1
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 46,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796060748,
      "signal": "우호적 변화",
      "netScore": 4.47,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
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
          "score": -3.15,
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
          "eventId": "4ced9ab6ee411a57dba4",
          "headline": "오라클의 6,640억 달러 규모의 AI 백로그가 이제 시가총액의 두 배로 늘어났습니다. 제가 57% 크래시를 107달러에 구매하는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796060748,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=51d839309dc45c3d6e0bbed73b7ba52d60b6cd0007cc444dfde08cca5706b515",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "2ba0d8ed92f35491b503",
          "headline": "AMDL 2X AMD ETF는 2026년에 두 배로 늘어났습니다. 이것이 2027년에 AMD 펀드를 다시 두 배로 활용할 수 있을까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796058291,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=da04d3ada82fdbba1975792ddc2338741e641378c5d8115619cf9e0bffd97555",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "2ee1625a7b8f713820af",
          "headline": "INTW 2X Intel ETF는 일주일 만에 26% 상승했습니다. Bulls가 이 레버리지 INTC 펀드로 돈을 두 배로 늘릴 수 있을까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796058189,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0c64c6ed1b26da14aa9e2e9d797b79b3194e2bf9f7ab7112d28614407ced969f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "a048d4393f0df6d3b2fe",
          "headline": "불투명한 AI 금융에 대한 Fed의 Goolsbee: \"아무도 좋은 소식을 숨기지 않습니다.\" 이는 Oracle과 CoreWeave의 문제입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796054898,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=41efa55a29c80952c01c18fcad53174413cbad9da1e46c6f79b8dd0302756b97",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "490cf909444bfad62d39",
          "headline": "억만장자 Stanley Druckenmiller는 AI 붐 초기에 Nvidia와 Palantir 주식을 매각했습니다. 그는 방금 그 중 1개를 다시 샀습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796030522,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8d94722ce68886bc1616af5552fb8da0c8011184dfc5a4e3dff8ffbf74af9928",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "8fdf895008d479b4ba58",
          "headline": "NVDA, ANT 주식: 소매업체는 11월에 44억 달러의 자본을 다른 이름의 거대 기술 기업 2곳에 투자합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796006811,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f7161ba1540369311e6b0f5159984d8abc17981891bf19ae0833ce627b74cf1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "4f0859a3a731ca8f15ca",
          "headline": "억만장자 스티븐 만델(Stephen Mandel)의 론 파인(Lone Pine)은 아마존 최대 지분인 13억 9천만 달러 규모의 지분을 개설했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795979904,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b369fa1eaa971e831b6f6cafa53c2e8e4613164875464190912621a2c510d319",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 30,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796028602,
      "signal": "주의 강화",
      "netScore": -6.71,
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
          "score": -2.45,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -2.27,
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
        },
        {
          "eventId": "27568a9d5b483d86e464",
          "headline": "Big Short의 Steve Eisman: Microsoft, Amazon, Google의 AI 수익 중 70%는 \"Just Anthropic and OpenAI\"에서 나옵니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795950327,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0f6d7dbb3db8b906a8b41093fe77cbd982f0c5f55212c705bc05171fa1e117b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e42cbec15ee1ed1c543f",
          "headline": "Broadcom vs. Intel: 2027년에는 어느 기술 주식이 더 나은 매수인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1795887122,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d67c4b8c0f6855e2359884550e6586f809172039240c3a534019aa3aaf224ba4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796053440,
      "signal": "중립·확인 대기",
      "netScore": 0.49,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.4,
          "level": "우호적"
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
          "score": 0.0,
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
        },
        {
          "eventId": "0bc92441d83d6232d17d",
          "headline": "한 달에 1,000달러를 배당금으로 지불하는 Microchip이나 Qualcomm의 주식은 몇 개입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1795818920,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=424f479f8dfc5374eaeb7d93754fe156f18c030c3b670a177b676bd9908bd801",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "af5f34b726bdefc1e3ba",
          "headline": "Qualcomm 주식에 미래가 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795783529,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=37896cde23f9c52b8e6b3f394ee100b7b633dd60ed2ac7c1a125a697af14698e",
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
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796053380,
      "signal": "우호적 변화",
      "netScore": 3.49,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.75,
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
          "score": 1.22,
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
          "eventId": "b9a86d75826989f4be1c",
          "headline": "Jim Cramer는 하나의 공급 경고로 Arm Holdings를 좋아합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795805376,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=24334d94081d7544b01701b78be86573b5c5dd2c8ab80535b8380ff556611dab",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796056130,
      "signal": "주의 강화",
      "netScore": -6.86,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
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
          "score": -3.5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -2.8,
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
          "reason": "사업·실적 연결 경로 확인 필요"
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
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1fbcbd0a6d6b55c8e415",
          "headline": "이번 주 시장에서 기대할 사항: MRVL, OKTA, MDB, CRM, AI 수익, 채용 보고서 등",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795941695,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5c61df9a1c20245560446eba0672dec46501ad604bba4585b30e673856c30f56",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c9bdf6fd7cc71ca8c049",
          "headline": "Marvell 주식은 2000년 이후 최악의 11월 속도로 화요일 수익을 기록했습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795871849,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a07ebdc17e3755f3dbe43eba68c6fba15af933038dba58ac6bb777badc8cec29",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "dd644e3b9a4aa8ab2550",
          "headline": "Marvell의 ASIC 붐이 정체되었지만 Lumentum이 판도를 바꾸다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795809281,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=98a477d35f58c34ca8524cfe86561f86006d6be7858c3a1ae07e94b814a72aef",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2543afe570fb8b054a3a",
          "headline": "오늘 Marvell Technology 주식이 급등하는 이유는 무엇입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795780335,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5f13141b23f24d1cf2bb75cdc4a313752f32ffd5c764dfe98d91860d932ec64e",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796054282,
      "signal": "주의 강화",
      "netScore": -3.64,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.35,
          "level": "중립"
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
          "score": -2.27,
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
        },
        {
          "eventId": "e42cbec15ee1ed1c543f",
          "headline": "Broadcom vs. Intel: 2027년에는 어느 기술 주식이 더 나은 매수인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1795887122,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d67c4b8c0f6855e2359884550e6586f809172039240c3a534019aa3aaf224ba4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7c2a59ae4b543f47ce45",
          "headline": "인텔(INTC), 주요 클라우드 고객과 파운드리 거래 확대",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795871333,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=896893544f7f93a3d592b00080419bece5d599f4b1bdd067852df500ada2ac86",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f1c1fa03a02f414a0b53",
          "headline": "인텔 주식은 법원 서류에 워싱턴의 10% 지분 추진이 자세히 설명되면서 2.86% 상승했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795807284,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ae2516a501fc74ded5264cd4ab5c2af163def89e4dcebcd7b3280c453ae1eade",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "060c70d70661e99e5c5a",
          "headline": "인텔 주식에서 얼마나 더 잃을 수 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795780747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f332bdc892350be850485d505a1f73fccdb3f15622b71d7ba6aac380a4fe86b",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1795794515,
      "signal": "주의 강화",
      "netScore": -5.25,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.05,
          "level": "주의"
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
          "score": -2.1,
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
          "eventId": "75111d92cfec820e0322",
          "headline": "트럼프, TSMC의 최신 칩 공장 착공을 위해 애리조나로 향하고 있다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795794515,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8db6e9b01db8817051b91eba57b1215fdb2ba12475adde1981b1aba4cff54dbd",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "25bf0b5cd91d42288e4c",
          "headline": "2028년 이전에는 TSMC에 위협이 되지 않습니다: 인텔의 파운드리 격차는 여전히 엄청납니다",
          "eventLabel": "실적 발표",
          "publishedAt": 1795794312,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=17aad9b017356426b964aeb13f02e64d5805b7eaf2162799882f70e2026c0f20",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4b16ebbe4084e1d70a68",
          "headline": "TSMC: 다시 구매하는 것처럼 보이기 시작함(등급 업그레이드)",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795789259,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b274ad1eb0b710d8b52b1536fa11c393bdb3afc90081fef72d408e88c611fddd",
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
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796052130,
      "signal": "주의 강화",
      "netScore": -4.4,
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
          "score": -2.1,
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
        },
        {
          "eventId": "5650b90b465426053188",
          "headline": "네덜란드 국회의원들이 미국 칩 규제를 철회함에 따라 ASML Holding (ENXTAM:ASML)이 저평가되어 있습니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795821216,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=01c84ff595fc151e621dd0594f77ac26126912a3d408806b2ec9c7aa46cc7fef",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "867043300c1baf162521",
          "headline": "AMD 대 ASML: 월스트리트가 AI 붐에 의문을 제기하면서 2027년에는 어떤 칩 주식이 승리할까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795798019,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=316c0b78816efbd995197d8176953e20ca3dc099fc465421f8c048f2c048972f",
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
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1796079588.7376432,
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
      "updatedAt": 1796079588.7376432,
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
      "updatedAt": 1796079588.7376432,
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
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796060748,
      "signal": "우호적 변화",
      "netScore": 7.41,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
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
          "score": -2.62,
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
          "eventId": "4ced9ab6ee411a57dba4",
          "headline": "오라클의 6,640억 달러 규모의 AI 백로그가 이제 시가총액의 두 배로 늘어났습니다. 제가 57% 크래시를 107달러에 구매하는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796060748,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=51d839309dc45c3d6e0bbed73b7ba52d60b6cd0007cc444dfde08cca5706b515",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "2ba0d8ed92f35491b503",
          "headline": "AMDL 2X AMD ETF는 2026년에 두 배로 늘어났습니다. 이것이 2027년에 AMD 펀드를 다시 두 배로 활용할 수 있을까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796058291,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=da04d3ada82fdbba1975792ddc2338741e641378c5d8115619cf9e0bffd97555",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "2ee1625a7b8f713820af",
          "headline": "INTW 2X Intel ETF는 일주일 만에 26% 상승했습니다. Bulls가 이 레버리지 INTC 펀드로 돈을 두 배로 늘릴 수 있을까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796058189,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0c64c6ed1b26da14aa9e2e9d797b79b3194e2bf9f7ab7112d28614407ced969f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "a048d4393f0df6d3b2fe",
          "headline": "불투명한 AI 금융에 대한 Fed의 Goolsbee: \"아무도 좋은 소식을 숨기지 않습니다.\" 이는 Oracle과 CoreWeave의 문제입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796054898,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=41efa55a29c80952c01c18fcad53174413cbad9da1e46c6f79b8dd0302756b97",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "0275f4a3ffb2559d6592",
          "headline": "Micron 주식은 저렴한가, 아니면 기록적인 마진의 함정인가?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796052470,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=51ba93edc17d3f52862247cb4e676a7af5649bd77f9c8be784fb7e038cfd3a5b",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "490cf909444bfad62d39",
          "headline": "억만장자 Stanley Druckenmiller는 AI 붐 초기에 Nvidia와 Palantir 주식을 매각했습니다. 그는 방금 그 중 1개를 다시 샀습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796030522,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8d94722ce68886bc1616af5552fb8da0c8011184dfc5a4e3dff8ffbf74af9928",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "b2089547bd3967a8d9ea",
          "headline": "마이크론 테크놀로지(MU)는 새로운 장기 DRAM 공급 협상의 일부입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796029844,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5bd2a189fd19672e4a471db40157138af58e73b5919ae8c4a5d1f71be6756b0d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 29,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796054222,
      "signal": "우호적 변화",
      "netScore": 2.53,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.57,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.1,
          "level": "우호적"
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
          "score": -1.57,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.53,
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
        },
        {
          "eventId": "3eb0f2f131a2c573576e",
          "headline": "Kioxia와 Nvidia가 플래시 드라이브를 추가 AI 메모리로 테스트한 후 Sandisk 주식을 매수할 수 있나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1795858382,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fe1c19063084d51e521b53e319c7ed70d1fd429dcd813321dbb95c644c568fe5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "02d77732b8e4f15c2b1b",
          "headline": "SanDisk가 2027년에 170달러를 달성하는 경로가 다년 계약에 대한 한 번의 테스트에 달려 있는 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1795787122,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36d73bcd49cc1d42c6a0ddd1a459420c47e35d2e9aede5db76a0ebfc14175c00",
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
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1795780477,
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
          "eventId": "7c089a965f43fc43fc01",
          "headline": "Seagate는 1년 동안 여전히 86%의 상승세를 유지하고 있습니다. UBS는 그것으로 충분하다고 말합니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1795780477,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=079fc4ff7c2c2f99bc93c5461e4e6f099b3fa9b8fa3f60164f341c86329e9592",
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
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1795972110,
      "signal": "중립·확인 대기",
      "netScore": -1.61,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.35,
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
          "score": -0.7,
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
          "eventId": "916b53fd63bf09fb3d0b",
          "headline": "Arista Networks 대 Snowflake: 2027년에는 어떤 기술 주식을 구매하는 것이 더 나은가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1795826403,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=59433e33c2f3553078f3e55465f5776438db2bcbdafddf5045d3a3965fb82e54",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "COHR": {
      "ticker": "COHR",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796056130,
      "signal": "우호적 변화",
      "netScore": 2.8,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.4,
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
          "score": 0.7,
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
        },
        {
          "eventId": "78de4dbb99d4d507a50a",
          "headline": "코히런트는 수요일의 AI 매도에서 광학 주식이 반등하면서 12% 상승했습니다. 응용 광전자 공학 및 Lumentum 상승 7%",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1795799198,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9532cb77ebe7bc819d9ded3fc36555a3ae63dc33a6cb1f108a7ebeaa615bb9a1",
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
    },
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796033176,
      "signal": "중립·확인 대기",
      "netScore": -0.98,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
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
          "score": -2.1,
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
        },
        {
          "eventId": "dd644e3b9a4aa8ab2550",
          "headline": "Marvell의 ASIC 붐이 정체되었지만 Lumentum이 판도를 바꾸다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1795809281,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=98a477d35f58c34ca8524cfe86561f86006d6be7858c3a1ae07e94b814a72aef",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "78de4dbb99d4d507a50a",
          "headline": "코히런트는 수요일의 AI 매도에서 광학 주식이 반등하면서 12% 상승했습니다. 응용 광전자 공학 및 Lumentum 상승 7%",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1795799198,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9532cb77ebe7bc819d9ded3fc36555a3ae63dc33a6cb1f108a7ebeaa615bb9a1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1796079588.7376432,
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
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1796079588.7376432,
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
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1796043074,
      "signal": "주의 강화",
      "netScore": -4.62,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "score": -1.05,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -2.1,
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
        },
        {
          "eventId": "37b8f3477f94120c7232",
          "headline": "Exelon 또는 Vistra 중 어느 것이 더 많은 전력 수요를 제공합니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1795781766,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d44423c82bd27680614ba3147894676f11627f4bd909f4a520fefd323867a11d",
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
      "updatedAt": 1796079588.7376432,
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
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1796079588.7376432,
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
      "updatedAt": 1796079588.7376432,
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
      "updatedAt": 1796079588.7376432,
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
    "MOD": {
      "ticker": "MOD",
      "updatedAt": 1796079588.7376432,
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
      "updatedAt": 1796079588.7376432,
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
    "EME": {
      "ticker": "EME",
      "updatedAt": 1796079588.7376432,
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
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1795977180,
      "signal": "중립·확인 대기",
      "netScore": 0.14,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.35,
          "level": "중립"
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
          "score": -0.35,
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
        },
        {
          "eventId": "f885b53c69c93268f817",
          "headline": "Jensen Huang의 CEO 복귀로 Nvidia의 모든 문제가 해결되지는 않지만 싸울 기회가 제공됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1795890662,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f41e9b439196cc6387eb65793868d560a49f1ed33638738c524f5920c7a84d71",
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
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "BE": {
      "ticker": "BE",
      "updatedAt": 1796079588.7376432,
      "dataAsOf": 1795922019,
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
          "eventId": "afa9e104d9fc5ab05fa9",
          "headline": "Bloom Energy(BE)가 3억 6,700만 달러 규모의 데이터 센터 거래를 성사시키면 무엇이 바뀌나요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1795922019,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6a965369de4ac4771e3ec6aa4c81b21ed30316e7e923592172416d1df7edc80d",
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
    }
  }
};
