// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1797537935.2537084,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797515700,
      "signal": "중립·확인 대기",
      "netScore": 1.76,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.58,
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
          "score": -1.75,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.88,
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
          "eventId": "29e760b220f8c933251c",
          "headline": "OpenAI의 IPO 날짜는 잊어버리세요: Microsoft 투자자들은 주목해야 할 더 큰 촉매제를 가지고 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797515700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4cdb5cff4a0cd46508b77c0e80f56f8f96c82e1293be799377fbe19a2a8b90a6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "62766b6cd15632b26841",
          "headline": "빌 게이츠 vs. 엘론 머스크: 2027년에 마이크로소프트나 테슬라가 소유하기에 더 나은 주식인가?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797506402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=21f1985d80c16ab79993e3037203daaca05c30503dd2344ac4ad9812e0030cbd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3f2ae0739c1bb7f65bc6",
          "headline": "Microsoft의 Satya Nadella가 월스트리트의 수조 달러 AI 지출에 구멍을 뚫었습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797451821,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d207edb5ec34c77c854735078f847287206d5497cdca69661a4358aaedd3af98",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2cf510e6b6c1189fdbdb",
          "headline": "Oracle은 Microsoft의 반환 GPU를 \"12% 프리미엄\"에 재판매했습니다. Oracle의 OpenAI 위험이 작아졌습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797436243,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4237de866d35f9f94890dbe5a4302b8701e271e5e1eb06fa4a2137aca415151f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cbb770d0ebf8a351e172",
          "headline": "태국 디지털 혁신 시장 전망은 2025년 100억 3천만 달러에서 2034년까지 216억 4천만 달러로 성장할 것입니다(Profiling Accenture, Microsoft, Amazon Web Services 및 기타 6개 주요 업체)",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca97ddf076851fee384db3f56c62c82d5bda7d25e86c38e2e3247c0ea6a55ea1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "61488339d64f9ec13256",
          "headline": "의료 분야 AI 시장 예측은 2025년 351억 달러에서 2034년까지 5,721억 2천만 달러로 성장할 것으로 Microsoft, Google, NVIDIA 및 기타 주요 업체를 프로파일링함",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1ddb3255aecf51ed5c6ffdefb145a5d6b2d76eb0c18493e9da76b34c6750e88",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797514502,
      "signal": "주의 강화",
      "netScore": -4.99,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 3.32,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.67,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.8,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": -0.35,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": -0.7,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -4.9,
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
          "eventId": "b1f75da6432d066fefae",
          "headline": "이 유틸리티는 2027년에 배당금을 7% 인상할 예정이며, 이는 다른 유틸리티의 속도의 거의 두 배입니다. 그 이유는 오라클과 구글이다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797514502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bfc84f99b6c07051914cb5bf442bec567affbb486ed80279c3ff47b6216b07ce",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d9b2463e3f1ef7d0e393",
          "headline": "퀄컴, 특허현금과 스마트폰 부진 사이에 끼어 있다. 주식을 구매, 판매 또는 보유하시겠습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797512649,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e92f064902e13547ef7a9684c60f78c4daddd4481bc85620f246f2d76f251a32",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8b3987ce912ef7be644c",
          "headline": "AMD 주식은 9% 하루가 지난 후에도 여전히 최고치에서 30% 할인되어 있습니다. 아직 쫓아가지 마세요",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797509630,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c2a464fec7ebe41a34931109310f56bc3d8302f128d4194694fcaaccc4707da3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "da00cfc57523febd8656",
          "headline": "월스트리트가 일관된 주식에 대해 강세를 보이는 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797480619,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8b6427e40240b13f35d91fbea4bd0880100d8f14709639f3008686fbeeaee8d8",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9969ea3b4620d2d85807",
          "headline": "Google은 10억 달러 합의금으로 학교가 AI 기능을 끌 수 있도록 허용하는 데 동의했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797475790,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0487cf0498e906bf9084c6ef1d28e8145317d0260982dbb8d804385a493bcaff",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4e87a5ec9ffd0f7ae718",
          "headline": "Google, 샌프란시스코 금융 지구 사무실 단지에 519K SF 폐쇄",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797470496,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9622feb654213201c56a0ff758349214148677e0c5c0971aaa83f7027850530b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3d0a5318af61c5764715",
          "headline": "SpaceX와 Broadcom은 빠르면 2028년에 Nvidia에 새로운 타격을 줄 수 있는 AI 칩을 구축하고 있는 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797463483,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1a7eaf0b3aeaa11c41b1a1ac707c28d9a9a7db90768f314f1899d3b79de6fa92",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "dc6630a2cc0d1e9dad36",
          "headline": "Hudson Pacific, Rincon Center에서 Google과 계약 갱신 및 확장 임대 계약 체결",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797458400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=37b084e8ac554f85d05cc363580f05c771587aa7c2be3ae79c6864c39368f231",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cb102cddaf6e6dff7502",
          "headline": "Sandisk는 85억 달러 규모의 Apple 메모리 거래에서 Micron의 반등과 함께 12% 급등했지만, 주가는 한 달 전보다 17% 낮았습니다.",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1797454609,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5976e3ea20e98c776beb442f9c1680d31d98ea043fd20ae85f185c9d3ef4ec4",
          "factorChanges": {
            "competitiveRisk": -2,
            "customerConcentration": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "74128bfa64f7e084d862",
          "headline": "머스크: 투자 등급이 없거나 기타 소득이 없는 AI 빌더는 \"희망이 거의 없다\" Alphabet의 현금 흐름은 해자입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797450057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=342f45fff0f9d4528305dfd4c0e33cf465404c24a099b6ce57587190dfebb171",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b6e05aa37bb1cffa6c4d",
          "headline": "Google은 FTC에 10억 달러를 지불하고 학교는 학생을 위해 AI 모드를 끌 수 있도록 동의",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797447585,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1783efc42ebcc9f7e4e2bdc5b46b22fc425dcdb3ffedb58c56c3efeb6c8a514a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 29,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797513475,
      "signal": "주의 강화",
      "netScore": -4.01,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 3.15,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.32,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -3.5,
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
          "score": -3.68,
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
          "eventId": "b2f1ad54951914e0749b",
          "headline": "Amazon CEO Andy Jassy는 Mamdani가 지원하는 배송비로 인해 NYC에서의 사업이 '허용되지 않는다'고 말했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797513475,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e3b74347abcf644c0ff0f13d721e43876217da01f0ba6d78ebe71a3c1b08fa24",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7fba9c9ce03a317bf7d6",
          "headline": "Amazon, AI 데이터센터용 레이저 칩 공급업체로 STMicro 선택",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797512625,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0c3814f3530f05cb048cc118b0feff3461c95e236cd2a34880907bb5d7dc1ed2",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ad21c6eb7089b770a21a",
          "headline": "MU, SNDK 및 SKHY Eye 12월 이익 — JPMorgan은 2027년으로 향하는 메모리 칩에 대한 황소 및 곰 사례를 계획합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797483333,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0f4423c824821195e6ed7047096f69a506fcb0e7206341cc4a39422cc48fa5a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3467aaef937165457e08",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ee6432dd0de102032dad",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "14615bbe3f753e01f75b",
          "headline": "Meta는 컴퓨팅 비용을 억제하기 위해 월별 AI 제한을 설정할 계획인 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797465780,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ebdabc86e96000b911a8867eced5bfbcb76a767845289562da80307a7fc6678",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3d0a5318af61c5764715",
          "headline": "SpaceX와 Broadcom은 빠르면 2028년에 Nvidia에 새로운 타격을 줄 수 있는 AI 칩을 구축하고 있는 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797463483,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1a7eaf0b3aeaa11c41b1a1ac707c28d9a9a7db90768f314f1899d3b79de6fa92",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bde03690da18c8d565c4",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 Marvell과 함께 8% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797462183,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be8389d4f878486957e859be304bc87c473382a94e816cceb2be2416497c2148",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ea2e81bba6e0144485d1",
          "headline": "STMicroelectronics, 수십억 달러 규모의 두 번째 Amazon 레이저 거래에서 10% 상승: \"세계 유일의 반도체 업체\"",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797454951,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b36e10142bce1fa9812031db09b2a3fa1b0ee3cfe399996e08f9c2f186233adb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "74128bfa64f7e084d862",
          "headline": "머스크: 투자 등급이 없거나 기타 소득이 없는 AI 빌더는 \"희망이 거의 없다\" Alphabet의 현금 흐름은 해자입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797450057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=342f45fff0f9d4528305dfd4c0e33cf465404c24a099b6ce57587190dfebb171",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "35381fe6cabd203ae343",
          "headline": "AWS가 STMicroelectronics 영장으로 AI 레이저 공급을 중단함에 따라 Amazon 주식은 1.31% 하락",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797449868,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=da795617f90dab53424b720e55257300ee0b221c7fce0015a69c013b17316979",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 23,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797476907,
      "signal": "주의 강화",
      "netScore": -10,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -2.45,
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
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.33,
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
          "eventId": "777644d411ca7cd99a13",
          "headline": "Cathie Wood의 ARK Invest가 이틀 동안 ABSI 주식을 매입하고 NVDA, AMZN, META, PLTR, SHOP을 오프로드했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797476907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cbc6cf1d7e37e709bcbb64e6b6b5babfdef4bb006f8b15c15ed9585c01447116",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9969ea3b4620d2d85807",
          "headline": "Google은 10억 달러 합의금으로 학교가 AI 기능을 끌 수 있도록 허용하는 데 동의했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797475790,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0487cf0498e906bf9084c6ef1d28e8145317d0260982dbb8d804385a493bcaff",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "894976186678cb4f51e5",
          "headline": "메타는 광고와 AI로 인해 더 많은 벌금과 소송에 직면",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797473757,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9f70b1ed00e9aa2c601b9a5b96806e5df7dba45bcde27e3d3188ed17019c8f26",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "3467aaef937165457e08",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e38126470be1bb053e53",
          "headline": "4개 주, Anthropic, Meta, 기타 AI 회사에 고급 모델 개발 중단 소송 제기",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797439464,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dca0a17427f0e39b047839b3ac4a27a3298c7ac167a5c29132187bc17a672f48",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "941ea89e2c6757675f02",
          "headline": "AMD는 기가와트 GPU 거래에서 1년 만에 100% 성장했습니다. 이익을 얻겠습니까, 아니면 더 많이 사겠습니까?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797423626,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=96fbebdc453fb7476fe88e227133319738b9f58ddc8a98c1b863675a3d0ea19f",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "78d87ea47228bad43109",
          "headline": "Google과 Meta의 클라우드 거래가 2027년에 Oracle 급증을 설정한 이유",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797423324,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=db71f69285bb0db834a696b1ee1dc13c68bfdd3e737bfe72c8dc8a5a318f4ea6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "62dc7003daa63baf936a",
          "headline": "Amazon의 30분 배송 서비스가 미국 300개 이상의 도시로 확산",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797376025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f58012afa50795561771776c59df5e309cfe5acb772ff82deea8b9d8ec94f9b7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "65caa10859ae5abdbfb6",
          "headline": "Amazon, Meta, Netflix는 Mark Mahaney의 \"대형주 3대 추천\"입니다. 구매할 시간인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797375056,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35071be4179edd23c40a8d6eeb9440f285aec613e0b0ffac33a6edfc579ae867",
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
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797511937,
      "signal": "우호적 변화",
      "netScore": 5.73,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 3.15,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": -0.35,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": -0.7,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -3.5,
          "level": "주의"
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
          "eventId": "9c3e7f4f51c3dd6ffa3f",
          "headline": "애플과 마이크론은 미국산 메모리 칩에 대해 85억 달러 규모의 거래에 합의했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797511937,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f64696b7b784b8e66a436920c293e4a10a1ca0409a94313a578e517a935c7662",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3df58a4f936ebeb616d2",
          "headline": "애플은 버지니아에서 메모리 칩을 만들기 위해 마이크론을 선택했습니다. 이번 거래가 실제로 Micron 주식에 미치는 가치는 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797476582,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3d584507482f5b0b01d895cbbe9d41696d39e8f6cddd0d42155c403cef303ade",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2dd6863e9e444428b333",
          "headline": "팀 쿡은 애플의 관세 환급을 미국 제조업에 투입하겠다고 약속했다. 이제 Apple은 버지니아에서 제조된 메모리를 위해 Micron에 85억 달러를 약속합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474924,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=425a7718808bbc188131255bd3f2f6dd6543b29a5192738079c7e6028a1f132f",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1231be02e30b72da47f0",
          "headline": "마이크론 주식은 Apple 거래에서 8% 상승하지만 수익이 반등을 확장할 것인가, 아니면 하락할 것인가?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797473460,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9b726e10b2bf1c8f2a0d4c3f374a20151e2c85a1d993a1cfe7610db8db5bc42f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "14615bbe3f753e01f75b",
          "headline": "Meta는 컴퓨팅 비용을 억제하기 위해 월별 AI 제한을 설정할 계획인 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797465780,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ebdabc86e96000b911a8867eced5bfbcb76a767845289562da80307a7fc6678",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8667b7ee8f6fee7862cd",
          "headline": "Sandisk는 85억 달러 규모의 Apple 메모리 거래에서 Micron의 반등과 함께 12% 급등했지만, 주가는 한 달 전보다 17% 낮았습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797454609,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5976e3ea20e98c776beb442f9c1680d31d98ea043fd20ae85f185c9d3ef4ec4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "cb102cddaf6e6dff7502",
          "headline": "Sandisk는 85억 달러 규모의 Apple 메모리 거래에서 Micron의 반등과 함께 12% 급등했지만, 주가는 한 달 전보다 17% 낮았습니다.",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1797454609,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5976e3ea20e98c776beb442f9c1680d31d98ea043fd20ae85f185c9d3ef4ec4",
          "factorChanges": {
            "competitiveRisk": -2,
            "customerConcentration": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6e25148ac9d87b87f44b",
          "headline": "억만장자 Warren Stephens의 Stephens Inc., 1,319개 포지션에 걸쳐 91억 달러 규모의 13F 포트폴리오 보고, Apple이 1위",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797444896,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5fb8e05540dea077bb0625a06338eb3cef5f8774fc1b774418f1c3d18692e60e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6d758b27c13afe296152",
          "headline": "애플의 85억 달러 거래가 마이크론에게 중요한 이유",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797444850,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fa6ce530bec362408fd44f06e9f4a96af4a971572c07fb491055c741b903c4ee",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "7c2aa9dfd2312724653b",
          "headline": "애플의 85억 달러 거래가 마이크론에게 중요한 이유",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797444850,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fa6ce530bec362408fd44f06e9f4a96af4a971572c07fb491055c741b903c4ee",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "971c5d57cea98c35146b",
          "headline": "Apple 거래로 수십억 달러의 메모리 칩 주문을 약속한 후 Micron 주가 급등",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797444484,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=469c26a4feb89edd4e4e1095cf70e6348092bb86d7aa9b2bf1205a6c1853019f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "7eb37a6ee39f5634ebe1",
          "headline": "마이크론 주가, 높은 실적 기대에 앞서 애플과의 거래 확대로 급등",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797444412,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=764a6fec775d5a81d8d59d6eebbc51c0e7852d3d1a943186dd309fa11c6ec68e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 14,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797506402,
      "signal": "주의 강화",
      "netScore": -7.97,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.52,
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
          "score": -3.5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.32,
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
          "eventId": "62766b6cd15632b26841",
          "headline": "빌 게이츠 vs. 엘론 머스크: 2027년에 마이크로소프트나 테슬라가 소유하기에 더 나은 주식인가?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797506402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=21f1985d80c16ab79993e3037203daaca05c30503dd2344ac4ad9812e0030cbd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "074e08f162f58d4ff8c4",
          "headline": "Jim Cramer는 Tesla 거래가 종료된 SpaceX 보유자들에게 '기뻐'합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797472300,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5bcfe3c4e547d44443d010d00108cb0ec97c7ab60226f91aa3200121adb3ca3a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3d0a5318af61c5764715",
          "headline": "SpaceX와 Broadcom은 빠르면 2028년에 Nvidia에 새로운 타격을 줄 수 있는 AI 칩을 구축하고 있는 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797463483,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1a7eaf0b3aeaa11c41b1a1ac707c28d9a9a7db90768f314f1899d3b79de6fa92",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f000f31681d322491cde",
          "headline": "Tesla는 캘리포니아에 로봇택시 서비스를 도입하기 위한 규제 추진을 시작했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797460249,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e7fbbdb0399d9c88e95449560cecf3e165573734d3771787743cb78bf7bf5dbf",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "149faabd9102f26c3d14",
          "headline": "머스크는 \"자율주행차로 인해 교통 상황이 훨씬 더 악화될 것\"이라고 인정했습니다. Tesla의 Robotaxi는 추가 마일마다 수집합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797458313,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=00a3708de82200d091d91af0d70a9bf10a7c2196362a1bc359bc4c963853bc4f",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a6006d0110b2e5db6f26",
          "headline": "Tesla의 미국 판매는 2026년에 10% 감소할 예정이며 Toyota는 GM과의 격차를 좁힐 것이라고 Cox Automotive는 말합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797444594,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8db8cdbc861dc7f14bd0ac31e0a7a816f70eda37826a868bf7012d736331f48f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "547837ad99b65af87e4b",
          "headline": "머스크: 테슬라 유지보수 비용은 \"이미 훨씬 낮아졌다\" Cybercab의 마일당 비용 계산이 더 쉬워졌습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797374351,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f6ed9b2ddc2a3f3cee005a64d948e1b8bfc1194da50ee54418f5cd7cb74eced2",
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
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797515400,
      "signal": "우호적 변화",
      "netScore": 4.61,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.8,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.72,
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
          "score": -3.67,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.87,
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
          "eventId": "8dac212f02c871b13072",
          "headline": "Oracle, 클라우드 거래 취소 및 고객 환불로 133억 달러 직면",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797515400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c9aab116d86fb7f823d78704593ec7ebab3e0946d6d350811f237342ed095aef",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b1f75da6432d066fefae",
          "headline": "이 유틸리티는 2027년에 배당금을 7% 인상할 예정이며, 이는 다른 유틸리티의 속도의 거의 두 배입니다. 그 이유는 오라클과 구글이다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797514502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bfc84f99b6c07051914cb5bf442bec567affbb486ed80279c3ff47b6216b07ce",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "daf2031f05c84b058ec6",
          "headline": "오라클 주식은 40% 상승할 수 있나요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797514178,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=06445f54cf814b9e926ee0a6c4483395a9c3a921957717bda3a728f38c29273f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bb6f0932c4da2f7d6248",
          "headline": "오라클, AI 계약 취소 후 133억 달러 환불",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797507949,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e851ea83c9d3549e2d077677322b064cf6a7c7843220d2fe0436ce6d1fd35264",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "74128bfa64f7e084d862",
          "headline": "머스크: 투자 등급이 없거나 기타 소득이 없는 AI 빌더는 \"희망이 거의 없다\" Alphabet의 현금 흐름은 해자입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797450057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=342f45fff0f9d4528305dfd4c0e33cf465404c24a099b6ce57587190dfebb171",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "37865b0c9fb908819cfc",
          "headline": "Arm Holdings 주가가 오늘 급등한 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797439202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bd52e31a2f0b5892ac63b9a95a29eddce3207144d43f9ff8da94377765b77b20",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2cf510e6b6c1189fdbdb",
          "headline": "Oracle은 Microsoft의 반환 GPU를 \"12% 프리미엄\"에 재판매했습니다. Oracle의 OpenAI 위험이 작아졌습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797436243,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4237de866d35f9f94890dbe5a4302b8701e271e5e1eb06fa4a2137aca415151f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "841e0ee7a5c1f8723599",
          "headline": "오라클의 미스터리한 157억 달러 대출 기관은 Nvidia일 수 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797426465,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5d60f1f3aedda8a77082f8b8de934000e187508cd943485b46e0bc80bbb60dc3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "78d87ea47228bad43109",
          "headline": "Google과 Meta의 클라우드 거래가 2027년에 Oracle 급증을 설정한 이유",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797423324,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=db71f69285bb0db834a696b1ee1dc13c68bfdd3e737bfe72c8dc8a5a318f4ea6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5b7a5213e0c83a6f8150",
          "headline": "Nvidia는 칩 수출 변화로 인해 미국의 주요 클라우드 구매자를 위한 결제 및 금융 조건을 완화한 것으로 알려졌습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797378490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4e50a3854525852f785e688267481debdd14758c34f2f428e50ac2e0b53159c5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ea433952833b1a535347",
          "headline": "오라클은 자사의 AI 클라우드가 호황을 누리고 있음을 입증했습니다. 여기에 월스트리트가 무시할 수 없는 문제가 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797377162,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=56c9d53bb5e5fb718c9a5f93deb67d923aacab61fd5fe20118d2115f9729de59",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a60f6b08126ed5b70801",
          "headline": "Arm Holdings 주식이 오늘 상승한 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797357042,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=814c7543358300e65bb031438754b51bf0aeba03e30dbfc42b382021ffac40c8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1797537935.2537084,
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
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797478433,
      "signal": "중립·확인 대기",
      "netScore": 0.84,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.27,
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
          "score": -0.17,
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
          "eventId": "4d7f75a257a7c134953a",
          "headline": "Michael Burry는 PLTR을 '컬트 추종자가 있는 버블 주식'이라고 부릅니다. — Cathie Wood의 NVDA 판매의 '다른 측면'을 바라보고 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797478433,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=14d509b6c00ec5efcc60c92394c51421dcf29a91f2138830c77ae8362455e29b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "777644d411ca7cd99a13",
          "headline": "Cathie Wood의 ARK Invest가 이틀 동안 ABSI 주식을 매입하고 NVDA, AMZN, META, PLTR, SHOP을 오프로드했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797476907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cbc6cf1d7e37e709bcbb64e6b6b5babfdef4bb006f8b15c15ed9585c01447116",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "af65123db22172e1b0a0",
          "headline": "데이터 파트너십 확장은 Palantir(PLTR)에게 중요한 순간이 될 수 있습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797451804,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c37a891ca008e61595d0c8d505ea83cf22870923da12021e549f2661196130fb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "943a6f39cf91e2c6a816",
          "headline": "더 큰 Palantir 파트너십이 Zeta Global Stock에 미치는 영향",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797449646,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a185d1356637c241e3e85faae322b404188a5635a876d87bae31e4289a1b86b8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e87ce9daf3d9b13c4a0b",
          "headline": "억만장자 CEO인 알렉스 카프(Alex Karp)는 4,250억 달러 규모의 자신의 회사인 Palantir에서 다른 곳에서 종종 해고되는 '비정상적으로 들쭉날쭉한' 인재를 채용하는 것을 좋아한다고 말합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797436458,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ab57c31881b1be2d9a6feb0cef25a391de1276d4c627577d0e999156e1f84a6f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "890392332dadd67dcdc5",
          "headline": "예측: 2031년 Palantir 주식에 대한 5,000달러 투자의 가치는 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797426302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b88dc032e59d76c497fa649648dd57a5ebec68bcf13524f9cfa16b7a14b35cf2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2affdd62ef6611cca35c",
          "headline": "Palantir와 Zeta, Tealium 데이터를 추가하여 파트너십 확장",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797416184,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=749318e23b549db16d1bfb7a34fd33d79f52b17f22ea18326579221238293cda",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bcf8406a805f1e586882",
          "headline": "믿거나 말거나, Palantir는 아마도 상당히 가치가 있을 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797382270,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6329cf385f1a3ac3df0eae42d6f1be2af5f8c96d0e5934f430ad516ff68be00",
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
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797515700,
      "signal": "중립·확인 대기",
      "netScore": -0.08,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.37,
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
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -0.17,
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
          "eventId": "29e760b220f8c933251c",
          "headline": "OpenAI의 IPO 날짜는 잊어버리세요: Microsoft 투자자들은 주목해야 할 더 큰 촉매제를 가지고 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797515700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4cdb5cff4a0cd46508b77c0e80f56f8f96c82e1293be799377fbe19a2a8b90a6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "b96e163013e38006e563",
          "headline": "Lutnick의 증언을 앞두고 NVDA 집회 — Yardeni Research는 중국 전역의 해결되지 않은 위험과 칩 임대를 지적합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797514723,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5e58e109d49d8979ad8ca60dd88c56850b7bd2108166668c304f85e387122483",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f7c3f9fe59cb4186f0a7",
          "headline": "투자자들이 Lutnick 청문회, Micron 실적을 주목하면서 Nvidia 및 기타 칩 제조업체 주식 상승",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797514606,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97c76e9d0557a1c2c63b5e925f428777b5af24dcfa29a34020bfa2fd4cc80137",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "871ebb52e0b708915c89",
          "headline": "Meta의 500억 달러 규모 Hyperion 데이터 센터에 가스 플랜트 7개 추가 증설",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797514398,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9b1ec6c9f2df45b81a3439edc3cacf53e0a86a2f36aadc396b27f261a4eb3eb4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "497638f24ba0ce51c91b",
          "headline": "AI 데이터 스토리지 수요로 인해 대규모 투자자가 유입됨에 따라 Seagate 주식이 계속해서 승리할 수 있습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797513245,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=afe03772f4ea5d0dc564645260cdf038677c77910f08c2ef6a7acea1d1e9bc38",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "05828d0805487d23eed9",
          "headline": "반도체 주식은 계속 '반등'할 수 있지만 2028년 가시성은 제한적이라고 Wells Fargo는 말합니다 — NVDA, INTC, SNDK 목표 축소",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797510747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36033658e5ceacc9ca4543c475f6987d24f3f5babc77f3e95b0f0c13d48eb050",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "71051c2701a1c0d41760",
          "headline": "Nscale은 자금 조달을 모색하는 동안 450억 달러 규모의 인류 데이터 센터를 일시 중지했습니다. 이것이 Nvidia에 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797492002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b6c188c163d9114aa6dc4011279ff077a33374f58a4338703d08632897c416d6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "6415863a8c83ead27251",
          "headline": "Nvidia 칩 거래 수혜자: TSMC, SK Hynix 및 메모리 공급업체",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797486718,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fac365b8b307cfecdf9387a030687fe1429b68ea5bc681ec442ff764a6231f21",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7bcb99db0f29580fbcf6",
          "headline": "Amazon은 AWS에 대해 1조 달러의 수익 목표를 설정합니다. CEO는 개방형 모델에 대한 잠재적인 억제를 '중대한 실수'라고 부릅니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797486430,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e5c2183c29fe81c7b3eca12cfbe4e98403a644e241250858c4f75af7c3604cb",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ad21c6eb7089b770a21a",
          "headline": "MU, SNDK 및 SKHY Eye 12월 이익 — JPMorgan은 2027년으로 향하는 메모리 칩에 대한 황소 및 곰 사례를 계획합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797483333,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0f4423c824821195e6ed7047096f69a506fcb0e7206341cc4a39422cc48fa5a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4d7f75a257a7c134953a",
          "headline": "Michael Burry는 PLTR을 '컬트 추종자가 있는 버블 주식'이라고 부릅니다. — Cathie Wood의 NVDA 판매의 '다른 측면'을 바라보고 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797478433,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=14d509b6c00ec5efcc60c92394c51421dcf29a91f2138830c77ae8362455e29b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "afac87bfc6d333255b9a",
          "headline": "Tesla 주주들은 Musk가 5억 달러의 Nvidia 칩을 X 및 xAI로 전환했다고 주장합니다. 이제 SpaceX는 3분기에 75억 6천만 달러를 벌어들인 AI 유닛을 보유하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797477858,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf99ecc35a76547cd002a6d266a3e5e00645ffbc0e40deb014a74007e4ddaae0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 36,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797515700,
      "signal": "우호적 변화",
      "netScore": 8.6,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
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
          "score": -1.75,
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
          "eventId": "29e760b220f8c933251c",
          "headline": "OpenAI의 IPO 날짜는 잊어버리세요: Microsoft 투자자들은 주목해야 할 더 큰 촉매제를 가지고 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797515700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4cdb5cff4a0cd46508b77c0e80f56f8f96c82e1293be799377fbe19a2a8b90a6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "f7c3f9fe59cb4186f0a7",
          "headline": "투자자들이 Lutnick 청문회, Micron 실적을 주목하면서 Nvidia 및 기타 칩 제조업체 주식 상승",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797514606,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97c76e9d0557a1c2c63b5e925f428777b5af24dcfa29a34020bfa2fd4cc80137",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "871ebb52e0b708915c89",
          "headline": "Meta의 500억 달러 규모 Hyperion 데이터 센터에 가스 플랜트 7개 추가 증설",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797514398,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9b1ec6c9f2df45b81a3439edc3cacf53e0a86a2f36aadc396b27f261a4eb3eb4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "497638f24ba0ce51c91b",
          "headline": "AI 데이터 스토리지 수요로 인해 대규모 투자자가 유입됨에 따라 Seagate 주식이 계속해서 승리할 수 있습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797513245,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=afe03772f4ea5d0dc564645260cdf038677c77910f08c2ef6a7acea1d1e9bc38",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "8b3987ce912ef7be644c",
          "headline": "AMD 주식은 9% 하루가 지난 후에도 여전히 최고치에서 30% 할인되어 있습니다. 아직 쫓아가지 마세요",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797509630,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c2a464fec7ebe41a34931109310f56bc3d8302f128d4194694fcaaccc4707da3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "71051c2701a1c0d41760",
          "headline": "Nscale은 자금 조달을 모색하는 동안 450억 달러 규모의 인류 데이터 센터를 일시 중지했습니다. 이것이 Nvidia에 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797492002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b6c188c163d9114aa6dc4011279ff077a33374f58a4338703d08632897c416d6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "afac87bfc6d333255b9a",
          "headline": "Tesla 주주들은 Musk가 5억 달러의 Nvidia 칩을 X 및 xAI로 전환했다고 주장합니다. 이제 SpaceX는 3분기에 75억 6천만 달러를 벌어들인 AI 유닛을 보유하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797477858,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf99ecc35a76547cd002a6d266a3e5e00645ffbc0e40deb014a74007e4ddaae0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "5f4b932be7b978c57754",
          "headline": "대만 반도체, 트럼프-시 칩 협상, 226억 달러 규모 텍사스 공장에서 5% 급등: CEO, \"엄청난 시장 수요\" 언급",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797459564,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=255980be12afc9d5dc2ba51a2fb4d8066cf4fe88e0c4b77f10d9c5b6da3a2f22",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "b6e05aa37bb1cffa6c4d",
          "headline": "Google은 FTC에 10억 달러를 지불하고 학교는 학생을 위해 AI 모드를 끌 수 있도록 동의",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797447585,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1783efc42ebcc9f7e4e2bdc5b46b22fc425dcdb3ffedb58c56c3efeb6c8a514a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "6e25148ac9d87b87f44b",
          "headline": "억만장자 Warren Stephens의 Stephens Inc., 1,319개 포지션에 걸쳐 91억 달러 규모의 13F 포트폴리오 보고, Apple이 1위",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797444896,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5fb8e05540dea077bb0625a06338eb3cef5f8774fc1b774418f1c3d18692e60e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "e87ce9daf3d9b13c4a0b",
          "headline": "억만장자 CEO인 알렉스 카프(Alex Karp)는 4,250억 달러 규모의 자신의 회사인 Palantir에서 다른 곳에서 종종 해고되는 '비정상적으로 들쭉날쭉한' 인재를 채용하는 것을 좋아한다고 말합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797436458,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ab57c31881b1be2d9a6feb0cef25a391de1276d4c627577d0e999156e1f84a6f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "47c11273fa0512d61126",
          "headline": "STMicroelectronics, 수십억 달러 규모의 Amazon AI 칩 거래 성사",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797427714,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=517d24e067c9cbddc93d38d5e40d227107a9144c92787effaa8a7b0764490a38",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 18,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797511930,
      "signal": "주의 강화",
      "netScore": -3.01,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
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
          "eventId": "e5ef0f5dcdd817000c9f",
          "headline": "SpaceX는 자체 AI 칩을 원하며 Broadcom 주식이 승자가 될 수 있습니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797511930,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c8545fdda75c287f47dddb447da69c78e0a112ec8f7597ee585251d393e061a1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3467aaef937165457e08",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ee6432dd0de102032dad",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c32eb611dc82bbe93672",
          "headline": "트럼프가 중국에 더 많은 칩을 수출하겠다는 의지에 대한 보도로 칩 주식이 반등하면서 Marvell은 5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797434012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=177d065301c56bca0a1a8327cfed4f21d7ebf6011b15d1054cf5ecb3096158e5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f054703ba5cd5c767d99",
          "headline": "NVDA, AVGO, MU, AMD Jump Overnight: 중국은 트럼프가 더 많은 칩 수출에 개방적이라고 밝혔습니다. Nvidia는 2027년 BofA의 상위 5위를 놓쳤습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797407076,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=773fb4ce35580fa7b64fd58553cd41999ae567dbb8c8ee9209d55f4a3c85f96d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b043119aa665afb42c8d",
          "headline": "오늘, 12월 15일 주식 시장: AMD와 Broadcom이 반도체 매각을 막으면서 Nvidia 주가가 오늘 폭락한 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797372695,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9cff2d369100dc1ae6e315d00af272e6cbada064175d38f9531e6870eb4e4168",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e287ca0d3c072a0c6de9",
          "headline": "예측: 이는 2027년 말 Broadcom의 주가가 될 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797366302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7249ecd708da935539903bb76b23ab3fbe2ef675353ef358330649c2e4d3b01d",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e93a05181d8f2b390309",
          "headline": "350달러 미만으로 Broadcom 구매: Anthropic 및 Alphabet 주문이 Nvidia에서 점유율을 끌어내리고 있습니다. 목표는 410달러입니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797356747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=45911b12dc63a7f688c106d5af934d569cfed9dbb754da9366391ab6f97c8823",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797512649,
      "signal": "우호적 변화",
      "netScore": 5.6,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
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
          "score": 1.4,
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
          "eventId": "d9b2463e3f1ef7d0e393",
          "headline": "퀄컴, 특허현금과 스마트폰 부진 사이에 끼어 있다. 주식을 구매, 판매 또는 보유하시겠습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797512649,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e92f064902e13547ef7a9684c60f78c4daddd4481bc85620f246f2d76f251a32",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f67de77fee729377cbcf",
          "headline": "QCOM의 aiMotive 거래가 자율주행 사업을 가속화할 수 있습니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797433080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f67e07b4b49d27c6a8820ccaeac62d60b8aaf6bfaa163098157c55287dbf2d2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "72eaa1c17853fd876f0f",
          "headline": "머스크는 스타링크가 \"주요 이동통신사\"가 되기를 원합니다. Qualcomm에게는 좋은 소식입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797369012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=453cd6efc92f8753aa8ac1ea7f9b80263f15c3c0f4fafbddb63d27e53c0553cd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1797537935.2537084,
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
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797462183,
      "signal": "주의 강화",
      "netScore": -4.34,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "eventId": "bde03690da18c8d565c4",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 Marvell과 함께 8% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797462183,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be8389d4f878486957e859be304bc87c473382a94e816cceb2be2416497c2148",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c32eb611dc82bbe93672",
          "headline": "트럼프가 중국에 더 많은 칩을 수출하겠다는 의지에 대한 보도로 칩 주식이 반등하면서 Marvell은 5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797434012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=177d065301c56bca0a1a8327cfed4f21d7ebf6011b15d1054cf5ecb3096158e5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "fdd21df1117173ee37f7",
          "headline": "Marvell Stock은 위험에 대해 충분한 비용을 지불하고 있습니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797424769,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4171b8a26e3a83c5894d0420e23cfb03329e5a7a6122cddaf084bfbfc39edd0c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f054703ba5cd5c767d99",
          "headline": "NVDA, AVGO, MU, AMD Jump Overnight: 중국은 트럼프가 더 많은 칩 수출에 개방적이라고 밝혔습니다. Nvidia는 2027년 BofA의 상위 5위를 놓쳤습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797407076,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=773fb4ce35580fa7b64fd58553cd41999ae567dbb8c8ee9209d55f4a3c85f96d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fe91a4fb2068fdc8ec8b",
          "headline": "Marvell은 올해 79% 상승했으며, 오늘은 3% 상승했습니다. MRVL 주식이 2027년 말 전에 200달러에 도달할 수 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797357445,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=53954059da96c8859467aab880f546256425cc76a8a991123d4ca73f763a4742",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797510747,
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
          "eventId": "05828d0805487d23eed9",
          "headline": "반도체 주식은 계속 '반등'할 수 있지만 2028년 가시성은 제한적이라고 Wells Fargo는 말합니다 — NVDA, INTC, SNDK 목표 축소",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797510747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36033658e5ceacc9ca4543c475f6987d24f3f5babc77f3e95b0f0c13d48eb050",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ffc7ba3cd46ecf0396f1",
          "headline": "INTC, 칩 포장 기계 개발을 위한 Toray 파트너십 보고로 프리마켓 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797499722,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6836bce7cfcd9c7d02e017197ddf61d3767d8f7269f27f291b396bca68de0bad",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0c28e07c07d4147cf3af",
          "headline": "마이크론이 아닙니다. 샌디스크가 아닙니다. 이 인공 지능(AI) 주식은 심각한 부족으로 인해 2027년에 120% 급등할 것입니다",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797453302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cc7cd078e40ee5c100f1987311b305014a09c3d3d5b7b7133531fbf94396aff2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4b5b8e8f810b9c048aab",
          "headline": "중국, 트럼프가 \"칩 분야 협력\"에 동의했다고 인텔 주가 5% 급등",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797431617,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a1f8940f410cfe99a91cbd412d4a4b70820751898e60d9db318b956a48f9d64",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "b5270e44d776a71b92fa",
          "headline": "인텔의 현금 더미가 더 작은 조각에 가치가 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797426807,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6d9073b0054ebc59006cd438348c0235b5d00e8cba32e94e033a51999d258d75",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797486718,
      "signal": "중립·확인 대기",
      "netScore": 1.18,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.87,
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
          "score": 0.52,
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
          "eventId": "6415863a8c83ead27251",
          "headline": "Nvidia 칩 거래 수혜자: TSMC, SK Hynix 및 메모리 공급업체",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797486718,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fac365b8b307cfecdf9387a030687fe1429b68ea5bc681ec442ff764a6231f21",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5f4b932be7b978c57754",
          "headline": "대만 반도체, 트럼프-시 칩 협상, 226억 달러 규모 텍사스 공장에서 5% 급등: CEO, \"엄청난 시장 수요\" 언급",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797459564,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=255980be12afc9d5dc2ba51a2fb4d8066cf4fe88e0c4b77f10d9c5b6da3a2f22",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "697f374d7b9fc035f5e3",
          "headline": "TSM SEC Form 6-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1797433200.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000878/a20261217.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
        {
          "eventId": "e7b30641abc3e2d13007",
          "headline": "TSMC, 226억 달러 규모의 칩 캠퍼스를 위해 텍사스 선택 — Wei CEO, 첨단 실리콘에 대한 '막대한 시장 수요' 언급",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797420427,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d0959ace80907b175e61112402ac324110132eae6a7384b793270d65c99d783b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797435403,
      "signal": "주의 강화",
      "netScore": -2.23,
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
          "score": -1.05,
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
          "eventId": "f0289af8f771fbd8a621",
          "headline": "네덜란드는 칩 법안에 반대하여 트럼프에게 로비를 할 계획입니다. ASML은 2026년 매출의 약 20%를 중국에서 차지할 것으로 예상",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797435403,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=12c13c2640aac9d91af9728180daf7ef655bb9dba2209eaf774cb9a909bab2fe",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "edc65a36f5fd84ada055",
          "headline": "어플라이드 머티어리얼즈는 6월 이후 하락세: Bank of America가 여전히 28% 상승 여력을 보이는 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797430039,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f3b318f039efc300d7829c40ea8849836a43090ab8fe12c114c187f254d65e8c",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1797537935.2537084,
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
      "updatedAt": 1797537935.2537084,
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
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797430039,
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
          "eventId": "edc65a36f5fd84ada055",
          "headline": "어플라이드 머티어리얼즈는 6월 이후 하락세: Bank of America가 여전히 28% 상승 여력을 보이는 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797430039,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f3b318f039efc300d7829c40ea8849836a43090ab8fe12c114c187f254d65e8c",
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
    "MU": {
      "ticker": "MU",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797515700,
      "signal": "우호적 변화",
      "netScore": 7.05,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 4.37,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.98,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": -0.35,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": -0.7,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 4.9,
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
          "eventId": "29e760b220f8c933251c",
          "headline": "OpenAI의 IPO 날짜는 잊어버리세요: Microsoft 투자자들은 주목해야 할 더 큰 촉매제를 가지고 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797515700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4cdb5cff4a0cd46508b77c0e80f56f8f96c82e1293be799377fbe19a2a8b90a6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "f7c3f9fe59cb4186f0a7",
          "headline": "투자자들이 Lutnick 청문회, Micron 실적을 주목하면서 Nvidia 및 기타 칩 제조업체 주식 상승",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797514606,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97c76e9d0557a1c2c63b5e925f428777b5af24dcfa29a34020bfa2fd4cc80137",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "871ebb52e0b708915c89",
          "headline": "Meta의 500억 달러 규모 Hyperion 데이터 센터에 가스 플랜트 7개 추가 증설",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797514398,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9b1ec6c9f2df45b81a3439edc3cacf53e0a86a2f36aadc396b27f261a4eb3eb4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "497638f24ba0ce51c91b",
          "headline": "AI 데이터 스토리지 수요로 인해 대규모 투자자가 유입됨에 따라 Seagate 주식이 계속해서 승리할 수 있습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797513245,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=afe03772f4ea5d0dc564645260cdf038677c77910f08c2ef6a7acea1d1e9bc38",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "9c3e7f4f51c3dd6ffa3f",
          "headline": "애플과 마이크론은 미국산 메모리 칩에 대해 85억 달러 규모의 거래에 합의했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797511937,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f64696b7b784b8e66a436920c293e4a10a1ca0409a94313a578e517a935c7662",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "05828d0805487d23eed9",
          "headline": "반도체 주식은 계속 '반등'할 수 있지만 2028년 가시성은 제한적이라고 Wells Fargo는 말합니다 — NVDA, INTC, SNDK 목표 축소",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797510747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36033658e5ceacc9ca4543c475f6987d24f3f5babc77f3e95b0f0c13d48eb050",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f5c19b276bfe23af58f0",
          "headline": "오늘의 주식 시장: 트럼프가 백악관 AI 협정을 확대함에 따라 Dow Jones, S&P 500, Nasdaq 100 선물 상승 — MU, LEN, NKE, XOM in Focus(업데이트됨)",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797500262,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9f0d273934021ccdafda22ccd4e6163fb498bd6239aa5533dbe74c61fbf0cfad",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "71051c2701a1c0d41760",
          "headline": "Nscale은 자금 조달을 모색하는 동안 450억 달러 규모의 인류 데이터 센터를 일시 중지했습니다. 이것이 Nvidia에 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797492002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b6c188c163d9114aa6dc4011279ff077a33374f58a4338703d08632897c416d6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "7bcb99db0f29580fbcf6",
          "headline": "Amazon은 AWS에 대해 1조 달러의 수익 목표를 설정합니다. CEO는 개방형 모델에 대한 잠재적인 억제를 '중대한 실수'라고 부릅니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797486430,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e5c2183c29fe81c7b3eca12cfbe4e98403a644e241250858c4f75af7c3604cb",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ad21c6eb7089b770a21a",
          "headline": "MU, SNDK 및 SKHY Eye 12월 이익 — JPMorgan은 2027년으로 향하는 메모리 칩에 대한 황소 및 곰 사례를 계획합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797483333,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0f4423c824821195e6ed7047096f69a506fcb0e7206341cc4a39422cc48fa5a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "afac87bfc6d333255b9a",
          "headline": "Tesla 주주들은 Musk가 5억 달러의 Nvidia 칩을 X 및 xAI로 전환했다고 주장합니다. 이제 SpaceX는 3분기에 75억 6천만 달러를 벌어들인 AI 유닛을 보유하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797477858,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf99ecc35a76547cd002a6d266a3e5e00645ffbc0e40deb014a74007e4ddaae0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "777644d411ca7cd99a13",
          "headline": "Cathie Wood의 ARK Invest가 이틀 동안 ABSI 주식을 매입하고 NVDA, AMZN, META, PLTR, SHOP을 오프로드했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797476907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cbc6cf1d7e37e709bcbb64e6b6b5babfdef4bb006f8b15c15ed9585c01447116",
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
      "unverifiedEvidenceCount": 40,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797510747,
      "signal": "중립·확인 대기",
      "netScore": -0.15,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.27,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.62,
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
          "score": -4.03,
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
          "eventId": "05828d0805487d23eed9",
          "headline": "반도체 주식은 계속 '반등'할 수 있지만 2028년 가시성은 제한적이라고 Wells Fargo는 말합니다 — NVDA, INTC, SNDK 목표 축소",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797510747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36033658e5ceacc9ca4543c475f6987d24f3f5babc77f3e95b0f0c13d48eb050",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ad21c6eb7089b770a21a",
          "headline": "MU, SNDK 및 SKHY Eye 12월 이익 — JPMorgan은 2027년으로 향하는 메모리 칩에 대한 황소 및 곰 사례를 계획합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797483333,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0f4423c824821195e6ed7047096f69a506fcb0e7206341cc4a39422cc48fa5a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "777644d411ca7cd99a13",
          "headline": "Cathie Wood의 ARK Invest가 이틀 동안 ABSI 주식을 매입하고 NVDA, AMZN, META, PLTR, SHOP을 오프로드했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797476907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cbc6cf1d7e37e709bcbb64e6b6b5babfdef4bb006f8b15c15ed9585c01447116",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5ca1c314858a3d7bd8d3",
          "headline": "Sandisk가 \"마이너스 PE 비율을 좋아하게 될 수 있습니까?\" 조쉬 브라운이 묻습니다. 계약상의 처벌은 곧 없을 것이라고 말합니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797455184,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eb6ec8f006400ec27c76fa68fe2afae5ba2ab39fa95cfdc6e3d7310aa7557ac6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8667b7ee8f6fee7862cd",
          "headline": "Sandisk는 85억 달러 규모의 Apple 메모리 거래에서 Micron의 반등과 함께 12% 급등했지만, 주가는 한 달 전보다 17% 낮았습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797454609,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5976e3ea20e98c776beb442f9c1680d31d98ea043fd20ae85f185c9d3ef4ec4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0c28e07c07d4147cf3af",
          "headline": "마이크론이 아닙니다. 샌디스크가 아닙니다. 이 인공 지능(AI) 주식은 심각한 부족으로 인해 2027년에 120% 급등할 것입니다",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797453302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cc7cd078e40ee5c100f1987311b305014a09c3d3d5b7b7133531fbf94396aff2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "439143f1ab70ce89dd64",
          "headline": "경쟁사에 비해 Sandisk 주식에 대해 초과 지불하고 있습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797422006,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=13d497dfc8442a46f06c40aa0b4035f6c5985113ba52294383df917bfa4a4554",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "217dd2b98d71220d75e7",
          "headline": "MU, SKHY, SNDK는 Micron 수익을 앞두고 밤새 상승: Sam Altman은 AI가 '많은 저렴한 RAM'을 만들 수 있다고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797400607,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0759f3ba0c7770bf88c28ea70577dc321912be67e6e7e90b1597b0acf83cecb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "845940cdedeb1f7f72f1",
          "headline": "Sandisk vs. Western Digital: 2027년에는 어느 메모리 주식이 더 나은 매수인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797359042,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d77f910121a205d006ce956fda7a97fd907281ae3d41c3411f36c6ff9dd25a12",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1de472ea2fcb2ef8e19b",
          "headline": "SemiAnalytics에 따르면 \"90% 총 이익\"을 뒷받침하는 메모리 가격은 지속 가능하지 않습니다. Micron 및 Sandisk 소유자는 더 적은 비용으로 계획을 세워야 합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797355622,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f056639dcab48beca5b25063a69094ba1a3b481b469db82eb52dd232e462224c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797508834,
      "signal": "주의 강화",
      "netScore": -2.18,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.17,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -0.7,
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
          "eventId": "4fb156aa4b045dcd3c4c",
          "headline": "Western Digital 주식을 구매할 때까지 기다려야 합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797508834,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8ce418b8b7cce63215a0e1ccc417754b5be3d08dd73d1808c9c8ee86c3391463",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "777644d411ca7cd99a13",
          "headline": "Cathie Wood의 ARK Invest가 이틀 동안 ABSI 주식을 매입하고 NVDA, AMZN, META, PLTR, SHOP을 오프로드했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797476907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cbc6cf1d7e37e709bcbb64e6b6b5babfdef4bb006f8b15c15ed9585c01447116",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3467aaef937165457e08",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bc20c7e89685a8e6ae12",
          "headline": "Western Digital, Trump-Xi 칩 회담에서 7% 급등: 중국, 미국이 “협력”할 것이라고 말함",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797440402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=51ec2aecdc5e1ca73453e4044005c57e6487f131831ddca8ab3c7729b91ef3e7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "845940cdedeb1f7f72f1",
          "headline": "Sandisk vs. Western Digital: 2027년에는 어느 메모리 주식이 더 나은 매수인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797359042,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d77f910121a205d006ce956fda7a97fd907281ae3d41c3411f36c6ff9dd25a12",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1797537935.2537084,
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
    "COHR": {
      "ticker": "COHR",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797462183,
      "signal": "우호적 변화",
      "netScore": 3.35,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.27,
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
          "score": -1.05,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.52,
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
          "eventId": "bde03690da18c8d565c4",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 Marvell과 함께 8% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797462183,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be8389d4f878486957e859be304bc87c473382a94e816cceb2be2416497c2148",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6c4649ce0420f0cb8059",
          "headline": "STMicro, Amazon Laser 거래로 Coherent 및 Lumentum 인수",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797441264,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c31905423e90da44495d98d98ea52591a5ccd7e2a370b64d8728df6bc83ee4ec",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c32eb611dc82bbe93672",
          "headline": "트럼프가 중국에 더 많은 칩을 수출하겠다는 의지에 대한 보도로 칩 주식이 반등하면서 Marvell은 5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797434012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=177d065301c56bca0a1a8327cfed4f21d7ebf6011b15d1054cf5ecb3096158e5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "757d148588ab00ccd072",
          "headline": "코히런트의 수익은 데이터 센터 지출에 달려 있습니다. 가장 큰 강점인가, 가장 큰 위험인가?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797429214,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=957020661760006d28ec4639fb0435b0068aae4eb894b897a83717f9300edc89",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f054703ba5cd5c767d99",
          "headline": "NVDA, AVGO, MU, AMD Jump Overnight: 중국은 트럼프가 더 많은 칩 수출에 개방적이라고 밝혔습니다. Nvidia는 2027년 BofA의 상위 5위를 놓쳤습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797407076,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=773fb4ce35580fa7b64fd58553cd41999ae567dbb8c8ee9209d55f4a3c85f96d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797462183,
      "signal": "우호적 변화",
      "netScore": 2.3,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.57,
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
          "score": -1.05,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.52,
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
          "eventId": "bde03690da18c8d565c4",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 Marvell과 함께 8% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797462183,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be8389d4f878486957e859be304bc87c473382a94e816cceb2be2416497c2148",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6c4649ce0420f0cb8059",
          "headline": "STMicro, Amazon Laser 거래로 Coherent 및 Lumentum 인수",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797441264,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c31905423e90da44495d98d98ea52591a5ccd7e2a370b64d8728df6bc83ee4ec",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c32eb611dc82bbe93672",
          "headline": "트럼프가 중국에 더 많은 칩을 수출하겠다는 의지에 대한 보도로 칩 주식이 반등하면서 Marvell은 5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797434012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=177d065301c56bca0a1a8327cfed4f21d7ebf6011b15d1054cf5ecb3096158e5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1797537935.2537084,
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
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797421490,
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
          "eventId": "53486b35fdceeec2d873",
          "headline": "Constellation Energy 주식은 스윙에 대해 충분한 비용을 지불하고 있습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797421490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=94752174ae0ae64748323cbd1232fe11d9c5a5078921250616a9a2085d32e4ac",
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
    "VST": {
      "ticker": "VST",
      "updatedAt": 1797537935.2537084,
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
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797445659,
      "signal": "주의 강화",
      "netScore": -2.31,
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
          "eventId": "3c642a84993b39a92b36",
          "headline": "이번 하락 후 ETN 주가가 40% 상승할 수 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797445659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eb5a8ec2db2f967d59a7a821c4f4349fe6eba684dca6a44afc6e377f8b4d3080",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1797537935.2537084,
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
      "updatedAt": 1797537935.2537084,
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
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797366914,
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
          "eventId": "db72c2e435ca8ae9bace",
          "headline": "GE Vernova는 JPMorgan이 최고치를 기록하면서 3개월 만에 20% 손실을 입었습니다. 백로그가 여전히 증가하고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797366914,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cf97723269900270f3c5cfd73a47aab1d9109f8162208a555287466c0262d2e3",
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
    "MOD": {
      "ticker": "MOD",
      "updatedAt": 1797537935.2537084,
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
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797513245,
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
          "score": 0.35,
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
          "eventId": "497638f24ba0ce51c91b",
          "headline": "AI 데이터 스토리지 수요로 인해 대규모 투자자가 유입됨에 따라 Seagate 주식이 계속해서 승리할 수 있습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797513245,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=afe03772f4ea5d0dc564645260cdf038677c77910f08c2ef6a7acea1d1e9bc38",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3bf4f0a83bef1f17d455",
          "headline": "예측: Seagate는 AI 데이터 붐의 조용한 승자가 될 수 있습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797441468,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1d725154c67bdcafe670e8ca6b86cf01dcd35db965b251dbc92cb66a2d98f033",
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
    "EME": {
      "ticker": "EME",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797513120,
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
          "eventId": "f6abddc7588ba2ce826a",
          "headline": "EMCOR 대 Everus: 어느 데이터 센터 계약업체 주식이 더 나은 구매입니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797513120,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f1f1d3d1e4b3b6dabac5416006509babcd807225b2404877f4ca91af3931dd79",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "367623f76e6045602db4",
          "headline": "미국 전기, 배관 및 HVAC 도급업체 산업 수익은 2033년까지 8,606억 달러에 이를 것으로 예측, EMCOR, Comfort Systems USA, APi Group 및 기타 9개 주요 업체 프로파일링",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797364080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9f4bf34a6b11cdccdeb334dd8d2b2bbe79711af59250bae1d1884bb1a12278c9",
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
    "FIX": {
      "ticker": "FIX",
      "updatedAt": 1797537935.2537084,
      "dataAsOf": 1797371630,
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
          "eventId": "39cc109db3719c1f9412",
          "headline": "Microsoft는 NASA 사이버 공격 이후 긴급 수정 사항을 발표했습니다. 그 주식은 여전히 ​​손실을 확대하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797371630,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=851da5e7c5869b5212e881524661f40e5cd162790710c62770532ac9c0ae5879",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "367623f76e6045602db4",
          "headline": "미국 전기, 배관 및 HVAC 도급업체 산업 수익은 2033년까지 8,606억 달러에 이를 것으로 예측, EMCOR, Comfort Systems USA, APi Group 및 기타 9개 주요 업체 프로파일링",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797364080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9f4bf34a6b11cdccdeb334dd8d2b2bbe79711af59250bae1d1884bb1a12278c9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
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
      "updatedAt": 1797537935.2537084,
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
    }
  }
};
