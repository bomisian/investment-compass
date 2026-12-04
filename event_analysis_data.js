// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1796392871.1966321,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796330140,
      "signal": "우호적 변화",
      "netScore": 4.4,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.62,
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
          "eventId": "ec52a979fe28bb5cf5db",
          "headline": "Snowflake는 “AI 마진이 더 낮다”고 인정합니다. Microsoft 계약은 좋은 소식이지만 수익성이 낮은 미래에서 Snowflake를 구할 수는 없습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796330140,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=71137f0c771773356b4fb4f9dc74776728ea163138dc92291b6530ea34147ccd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "c48a6b5a23bb1bf261e1",
          "headline": "Microsoft vs. Oracle: 2027년에는 어느 기술주를 매수하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796315604,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6cc20c62fafd4f18609134db06ee4dee62b5b25716a28a76156bb0cadb7490ea",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4d362116c6bf8be9d5ba",
          "headline": "Microsoft AI CEO, 오버빌드 우려에 대해 반발: \"모든 것이 이제 막 시작되었습니다\"",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796274831,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35b47e00cdcce635c18380401cb40b80046da7f3fc727987569f869871c8573f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "79a8adeff8b0b3efb0d1",
          "headline": "Microsoft AI 파트너십으로 V2X(VVX) 투자 사례가 바뀔 수 있음",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796272300,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=de0005a0bb87d49a6c650eb38654fd5de839cf642714de7dd70c67a7672a1484",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a708caf0b682554e096b",
          "headline": "견고한 3분기 매출로 Snowflake 주가 급등, Microsoft 거래 확대",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796248811,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=af752fd0ffeb222e7ff4466894ac52219204ab83e650024071d17d341cea1073",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796378120,
      "signal": "중립·확인 대기",
      "netScore": -0.98,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.57,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.85,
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
          "score": -1.57,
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
          "eventId": "7e002e9010964c3fa991",
          "headline": "시장의 대화: Alphabet의 사우디 데이터 센터, 재융자에 앞서 정치적 폭력 보험 확보",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796378120,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8b52f06c281fe191f3ec33265d460c574bf151e7f39f83f7041dbf0272478222",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0e32e3a23b29f2a4f017",
          "headline": "Jim Cramer, SK 하이닉스보다 Micron을 선택해 둘 다 5% 상승; SanDisk 급증 11%",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796328689,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22b4190f682c3c2de16f3c98652cfe4477aba333465e08fadcf03a7317dc4f72",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ebab98215231eb4e2ea9",
          "headline": "Marvell은 Huang의 상원 증언 동안 칩 주가 반등으로 6% 상승했습니다. Arm 및 Applied Materials 5% 상승",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796316791,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=038048ed6dcc0a58d31cfbcdc37182889b6a6c233e5179b30649ad6ffcb29a80",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1e7e70729f72dbd75a8f",
          "headline": "애플, 또 다른 '크랙게이트' 직면",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796314523,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d9a333546ca70a5ce583f3a72884bf8d7fbd8c6d3e16812b2e3b21b8c308d9a8",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4fbe0b297bfdfe8a15d5",
          "headline": "구글은 AI 칩을 판매할 파트너가 더 많아질 것으로 기대한다고 밝혔습니다. 지금 알파벳 주식에 대한 내 생각은 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796288221,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=29bd84578e740e33d9569280595d379f53258cbfff4a440e8bd5db153e6b87a6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4aeeb14df6ea8defe677",
          "headline": "Meta는 Crux AI와 Google Cloud를 통해 대규모 Google TPU 용량을 확보합니다: 보고서",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796243172,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ad7af7b1b45796e9c708eb0f6c10194a76f17e097f8a901cc3b4066500dd228b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "60616657bad75b1d1494",
          "headline": "Meta는 Google, Crux AI와 수백억 달러 규모의 AI 칩 거래에 가까워졌습니다 - 보고서",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796240905,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8e3b2a687fefa04586eedc85e30059a5fc9073fbc0deb9f2c63fd03074ab6e67",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "50e3cba3c4ab88d1156b",
          "headline": "마이크론 주식은 2008년 이후 최악의 11월을 기록했습니다. 하락장을 매수할 시간인가요?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796232146,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0b331086fa6bf746fabd8f250f763f4ba73609b27b31bbe9da112c5475386cf0",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3354f3f6112b6524c5dc",
          "headline": "알파벳이 더 이상 알려주지 않는 것은 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796230875,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e9174010f8c6245b7d5cbd29bf4eec104d3f3d4fbefc09bb81f76b250882cedf",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "76b6e3a4ef1fb8845995",
          "headline": "CRM 주식: Salesforce가 다음 강세장을 준비할 수 있는 3가지 큰 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796229234,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=802157ba83214b33bc8c8b67f552d1c4988f047dbf1d7d30d6db88b2162d6d72",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "df8e39e62854128f46e3",
          "headline": "경고: AI 지출로 인해 Alphabet의 여유 현금 흐름이 적자로 전환되었습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796228809,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4fe8df41a4c2494563a8535da1fc08eee9bd622e44ee1335a35d0eedc6f2d6ce",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c307744511be40467681",
          "headline": "Marvell의 보고서가 광학 및 네트워킹 주식에 영향을 미치면서 Applied Optoelectronics는 6% 하락했습니다. 코히어런트 드롭 3%, 루멘텀 슬라이드 2%",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796226818,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=89b97ee8b33627e03faced3a3ae0605ba3c0513af66457f4d15c2635a9e6a129",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 14,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796351951,
      "signal": "우호적 변화",
      "netScore": 5.59,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.57,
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
          "eventId": "9e3eb07af20a02da18fb",
          "headline": "Michael Burry는 Oracle 구매 가격을 찾을 수 없으며 잠재적인 'WorldCom'이라고 부릅니다. MSFT는 AMZN, META, GOOG보다 앞서 자신의 클라우드 선택에서 1위를 차지했습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1796351951,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46ac2e39ab63db87f9145790ac10bcebcdd95c216082ba656999078018a5b4e8",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9f19322ccf3c16768b77",
          "headline": "오라클(ORCL) 주식은 미래 현금 흐름에서 공정 가치보다 낮습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796346551,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97854ba461ab13341603c829348d3eb433daa1bd5fd17b8d79ee6862aa4e7e82",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "103d77c029ce7d816caa",
          "headline": "Blackstone Trust, Amazon 데이터 센터에 7억 2천만 달러 규모의 CMBS 계획",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796231905,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1252c67a8b2640c74f18704df9d7de199c818fb9718f8ae627f814b232773f2d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "29f31e730c39ce6609e7",
          "headline": "Amazon AWS CEO Matt Garman은 AI 위기가 점점 더 악화되고 있다고 말합니다. 공급보다 '수요가 훨씬 더 많습니다'",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796230335,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f6c36e2fa3778865111f8a9443cabaaa0e78ee06fcd563df42c6420f5d7565c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796351951,
      "signal": "중립·확인 대기",
      "netScore": -1.47,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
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
          "score": -1.05,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.57,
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
          "eventId": "9e3eb07af20a02da18fb",
          "headline": "Michael Burry는 Oracle 구매 가격을 찾을 수 없으며 잠재적인 'WorldCom'이라고 부릅니다. MSFT는 AMZN, META, GOOG보다 앞서 자신의 클라우드 선택에서 1위를 차지했습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1796351951,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46ac2e39ab63db87f9145790ac10bcebcdd95c216082ba656999078018a5b4e8",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "555662d38a3ebe5385a0",
          "headline": "메타 스톡은 상장 기업으로서 3년 만에 손실을 기록할 수 있습니다. 역사는 다음에 무슨 일이 일어날지 말해줍니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796350382,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b4138c2509d95855b6af79d44a1c963a5bc4396104e76f154c454e9f5607ed93",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "586ea3270cb492f1c309",
          "headline": "Meta Platforms(META), 수십억 달러 규모의 AI 칩 임대 거래에 근접",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796324876,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e3976149cf11da6d18b7e8a572037cfb560eeb599cd845ceee43cd2250feee17",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "4aeeb14df6ea8defe677",
          "headline": "Meta는 Crux AI와 Google Cloud를 통해 대규모 Google TPU 용량을 확보합니다: 보고서",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796243172,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ad7af7b1b45796e9c708eb0f6c10194a76f17e097f8a901cc3b4066500dd228b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "60616657bad75b1d1494",
          "headline": "Meta는 Google, Crux AI와 수백억 달러 규모의 AI 칩 거래에 가까워졌습니다 - 보고서",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796240905,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8e3b2a687fefa04586eedc85e30059a5fc9073fbc0deb9f2c63fd03074ab6e67",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796319303,
      "signal": "주의 강화",
      "netScore": -7.06,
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
          "score": -2.45,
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
          "eventId": "6757196acde26f9889e7",
          "headline": "Apple은 이제 유일한 5조 달러 규모의 회사입니다. 하지만 구매인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796319303,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=03260db793d5c2da454a86bc4c7e6c78e962c22b24698669368fada8162cb764",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "가격 전가 시 마진 방어, 판매량·교체주기 둔화 위험"
        },
        {
          "eventId": "14137e5e2ccf901046c6",
          "headline": "Greg Abel은 Warren Buffett 이후 Apple, American Express, Coca-Cola 및 Alphabet에서 Berkshire Hathaway의 지분을 유지할 것인가?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796319302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=69dc11d32141ae851ebf249fd1b31a807bd05ac7a4ecde1dcc8b101649773886",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1e7e70729f72dbd75a8f",
          "headline": "애플, 또 다른 '크랙게이트' 직면",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796314523,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d9a333546ca70a5ce583f3a72884bf8d7fbd8c6d3e16812b2e3b21b8c308d9a8",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "427a02c1c416fed4f613",
          "headline": "워렌 버핏에 대한 팀 쿡의 말: “다른 사람들은 믿지 않을 때 그는 애플을 믿었습니다”",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796242953,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f23eea3a96458c8b1d021894f8f323e411f2d5eed4961d5ad291aed2945f162b",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796351951,
      "signal": "주의 강화",
      "netScore": -7.2,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.87,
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
          "score": -2.1,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -2.97,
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
          "eventId": "9e3eb07af20a02da18fb",
          "headline": "Michael Burry는 Oracle 구매 가격을 찾을 수 없으며 잠재적인 'WorldCom'이라고 부릅니다. MSFT는 AMZN, META, GOOG보다 앞서 자신의 클라우드 선택에서 1위를 차지했습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1796351951,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46ac2e39ab63db87f9145790ac10bcebcdd95c216082ba656999078018a5b4e8",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c73d42a5f9bc3fc8d702",
          "headline": "TSLA SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1796310000.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1318605/000162828026077324/tsla-20261203.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
        {
          "eventId": "a43f076e3117bc0b99fd",
          "headline": "예측: SpaceX 합병이 발표되는 날 Tesla 주식이 할 일은 다음과 같습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796232302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=554adfb9bfd607cd725117a628b25287c536a88bf65105de9a42d97a039d31a4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796361800,
      "signal": "중립·확인 대기",
      "netScore": -1.89,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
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
          "score": -2.8,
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
          "eventId": "c91a59176bb9c9099d75",
          "headline": "SpaceX의 이번 주에는 Nvidia 궤도 컴퓨터와 Tesla 합병 회담이 열리지만 RKLB, FLY 및 ASTS는 이를 무시합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796361800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=102ccb8df7f1eb6346159ab59ea4a5db0aebe1f3cb3b45981728b28225279910",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9e3eb07af20a02da18fb",
          "headline": "Michael Burry는 Oracle 구매 가격을 찾을 수 없으며 잠재적인 'WorldCom'이라고 부릅니다. MSFT는 AMZN, META, GOOG보다 앞서 자신의 클라우드 선택에서 1위를 차지했습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1796351951,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46ac2e39ab63db87f9145790ac10bcebcdd95c216082ba656999078018a5b4e8",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9f19322ccf3c16768b77",
          "headline": "오라클(ORCL) 주식은 미래 현금 흐름에서 공정 가치보다 낮습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796346551,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97854ba461ab13341603c829348d3eb433daa1bd5fd17b8d79ee6862aa4e7e82",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "7cd551237b9ead5f2874",
          "headline": "Marvell의 22% 장기 하락세: 이 월스트리트 투자 은행은 수익 및 전체 주식 Lumentum 거래 후에도 125%의 이익이 올 것이라고 단호하게 남아 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796319952,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b46e568c10a1f45a922104a7f45371597770c5b114fae49e22e96034e57d3b92",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 수요와 자본 부담 동시 확대"
        },
        {
          "eventId": "c48a6b5a23bb1bf261e1",
          "headline": "Microsoft vs. Oracle: 2027년에는 어느 기술주를 매수하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796315604,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6cc20c62fafd4f18609134db06ee4dee62b5b25716a28a76156bb0cadb7490ea",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4a8bc316c8a604102d8e",
          "headline": "오라클, 채권 보유자가 오해를 받았다고 주장하는 소송을 제기하지 못함",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796239934,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=45b883f91332e0fc07b09f717cfb7512aec8e1d0ed20977bf468af23a1a8ed57",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796312640,
      "signal": "주의 강화",
      "netScore": -3.7,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "score": -2.0,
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
          "score": -1.0,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.65,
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
          "eventId": "adf7d176221c5b46ed3a",
          "headline": "강력한 판매 및 투자 이익으로 Salesforce Q3 수익이 앞섰습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796312640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=67baee7a49433e893343233acb4e465eeedfaf689f88d2fac6a1b77e71c30b05",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "eae45664479d259bf252",
          "headline": "CRM SEC Form S-3ASR 공식 제출",
          "eventLabel": "증권등록·투자설명서 제출",
          "publishedAt": 1796223600.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000162828026076867/salesforce-sx3asr.htm",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
        {
          "eventId": "03c03d85be60e0f98f79",
          "headline": "CRM SEC Form 10-Q 공식 제출",
          "eventLabel": "정기 실적 공시",
          "publishedAt": 1796223600.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000260/crm-20261031.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 2,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796242802,
      "signal": "우호적 변화",
      "netScore": 4.89,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.45,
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
          "eventId": "2910a9608a790be2fba8",
          "headline": "Datadog 대 Palantir Technologies: 2027년에는 어떤 기술주를 구매하는 것이 더 나은가요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796242802,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a213a4da0f26609f88f437d1b96b64fcab229d9a61cf3a0202b93ff5cba5ea3f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "36fd56ebf4159cd96b2c",
          "headline": "Palantir, 영국 전역의 의료 및 사회복지 인력 확대를 위해 £134M 상당의 견습 계약 공개",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796209620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0a7ab50bb4466ea12d3b6a7a70bb126749a8b10ebd3da15e0ed681e54bc1a0d4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796382422,
      "signal": "중립·확인 대기",
      "netScore": 0.15,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.62,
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
          "eventId": "de9414f8f9b6f79bd08d",
          "headline": "애플이 1만 달러를 다시 1,100만 달러로 바꿀 수 있을까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796382422,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cb6ae675b51819a5161e72700ac1ccab14dde7b0656457b726bb7d14c9d14c9",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7e002e9010964c3fa991",
          "headline": "시장의 대화: Alphabet의 사우디 데이터 센터, 재융자에 앞서 정치적 폭력 보험 확보",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796378120,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8b52f06c281fe191f3ec33265d460c574bf151e7f39f83f7041dbf0272478222",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "cfa0e0997501da374310",
          "headline": "Jensen Huang의 의회 굽이, AI 암호화 경고 및 Salesforce 결과로 인해 투자자들이 바빠졌습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796377328,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fe207bb6c965c75650a84037db5ec3c7db6ef1ce00ee606f842c74d873522271",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "705f09eea5b138decf8f",
          "headline": "엔비디아는 여전히 백만장자 주식인가요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796376302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1beecfc8389eac147c314141aed38f45917928bb6a3e2a306bb2dddd754a56ea",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5e7a9106281c60d2e8b6",
          "headline": "ASML Holding(NasdaqGS:ASML)은 AI로 확장하기 위해 13억 유로를 투자하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796371928,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8402d7e36ff39b45eed3ffd21f07576898972bad8f0bba1a3f97348ab461bfdf",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "c91a59176bb9c9099d75",
          "headline": "SpaceX의 이번 주에는 Nvidia 궤도 컴퓨터와 Tesla 합병 회담이 열리지만 RKLB, FLY 및 ASTS는 이를 무시합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796361800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=102ccb8df7f1eb6346159ab59ea4a5db0aebe1f3cb3b45981728b28225279910",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9f19322ccf3c16768b77",
          "headline": "오라클(ORCL) 주식은 미래 현금 흐름에서 공정 가치보다 낮습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796346551,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97854ba461ab13341603c829348d3eb433daa1bd5fd17b8d79ee6862aa4e7e82",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "데이터센터 투자 지속 시 AI 컴퓨팅 수요 유지 가능성"
        },
        {
          "eventId": "24aac88f46caffe20c27",
          "headline": "S&P 500, Nasdaq은 투자자들이 Jensen Huang의 공개 증언을 소화함에 따라 상승 마감 — NVDA, COIN, AI, TSLA In Focus",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796339307,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f6a7e308d8e6876ad86375d81026ed8256eb02879f80836b9c70d5ea4ce7845",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "7f8e9e0423edc62b7659",
          "headline": "억만장자 Ray Dalio의 Bridgewater는 SanDisk 지분을 317주에서 66,756주로 늘렸습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796326405,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bd22dc4dfd5b767b75553e51a4c5722ec97c444347cc667b656bcf9ef8ba1116",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "08dcff5ea10c30dc9331",
          "headline": "Nvidia의 Jensen Huang은 상원의 구타에서 살아남을 것으로 예상되며 CEO로 남을 것이라고 Gary Black이 말했습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796320037,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8477e29742636b303f9f9e5477bd351c0c4b589b4e2bcf9bb0a20fcb05d12b2d",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7cd551237b9ead5f2874",
          "headline": "Marvell의 22% 장기 하락세: 이 월스트리트 투자 은행은 수익 및 전체 주식 Lumentum 거래 후에도 125%의 이익이 올 것이라고 단호하게 남아 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796319952,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b46e568c10a1f45a922104a7f45371597770c5b114fae49e22e96034e57d3b92",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "699b31868685017ed539",
          "headline": "오늘, 12월 3일 주식 시장: 사이버 보안 주식이 급등하고 Nvidia CEO가 의회를 앞두고 월스트리트의 AI 거래가 전환되고 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796319751,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eda13a891207da6d8e8ea525bed0eeffdcfcc3f80e055fe5d8fb9b05307ee2e5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 38,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796378120,
      "signal": "우호적 변화",
      "netScore": 3.97,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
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
          "score": -2.62,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 3.32,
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
          "eventId": "7e002e9010964c3fa991",
          "headline": "시장의 대화: Alphabet의 사우디 데이터 센터, 재융자에 앞서 정치적 폭력 보험 확보",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796378120,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8b52f06c281fe191f3ec33265d460c574bf151e7f39f83f7041dbf0272478222",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "cfa0e0997501da374310",
          "headline": "Jensen Huang의 의회 굽이, AI 암호화 경고 및 Salesforce 결과로 인해 투자자들이 바빠졌습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796377328,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fe207bb6c965c75650a84037db5ec3c7db6ef1ce00ee606f842c74d873522271",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "5e7a9106281c60d2e8b6",
          "headline": "ASML Holding(NasdaqGS:ASML)은 AI로 확장하기 위해 13억 유로를 투자하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796371928,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8402d7e36ff39b45eed3ffd21f07576898972bad8f0bba1a3f97348ab461bfdf",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "24aac88f46caffe20c27",
          "headline": "S&P 500, Nasdaq은 투자자들이 Jensen Huang의 공개 증언을 소화함에 따라 상승 마감 — NVDA, COIN, AI, TSLA In Focus",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796339307,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f6a7e308d8e6876ad86375d81026ed8256eb02879f80836b9c70d5ea4ce7845",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "7f8e9e0423edc62b7659",
          "headline": "억만장자 Ray Dalio의 Bridgewater는 SanDisk 지분을 317주에서 66,756주로 늘렸습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796326405,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bd22dc4dfd5b767b75553e51a4c5722ec97c444347cc667b656bcf9ef8ba1116",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "7cd551237b9ead5f2874",
          "headline": "Marvell의 22% 장기 하락세: 이 월스트리트 투자 은행은 수익 및 전체 주식 Lumentum 거래 후에도 125%의 이익이 올 것이라고 단호하게 남아 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796319952,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b46e568c10a1f45a922104a7f45371597770c5b114fae49e22e96034e57d3b92",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "c2c93ef5b42748aa355a",
          "headline": "AI 노출을 줄이기 위해 MOD(Modine Manufacturing Company)가 매각되었습니다. 이는 투자자에게 무엇을 의미합니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796319571,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8a48b7524065e6b96398c6ec150304952beae6b4dcb3ae6b50698b47af0a645b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "8f4fcc608bc4dbeebf04",
          "headline": "브로드컴은 AI 매출 217억 달러를 약속했다. 12월 9일은 Google의 우려가 지나친 것인지 보여줄 것입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796314837,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b4dc3dc867837668bfba6af28d5cdd300a4fd26a6deef0c8db366f927737f225",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "adf7d176221c5b46ed3a",
          "headline": "강력한 판매 및 투자 이익으로 Salesforce Q3 수익이 앞섰습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796312640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=67baee7a49433e893343233acb4e465eeedfaf689f88d2fac6a1b77e71c30b05",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "562c775604ef04923305",
          "headline": "AMD, Waymo 거래에서 8% 상승 Robotaxi 칩은 11억 달러 규모의 부문에 속해 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796312137,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=12d866fe5e7830cbce4f9eb39ed21e7c20f666616df6b0b9e188618c9e112602",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "2e140bc892b8d634d423",
          "headline": "AMD, Waymo 거래에서 8% 상승 Robotaxi 칩은 11억 달러 규모의 부문에 속해 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796312137,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=12d866fe5e7830cbce4f9eb39ed21e7c20f666616df6b0b9e188618c9e112602",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "79a8adeff8b0b3efb0d1",
          "headline": "Microsoft AI 파트너십으로 V2X(VVX) 투자 사례가 바뀔 수 있음",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796272300,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=de0005a0bb87d49a6c650eb38654fd5de839cf642714de7dd70c67a7672a1484",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 25,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796310513,
      "signal": "중립·확인 대기",
      "netScore": 0.23,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.53,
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
          "score": 0.18,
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
          "eventId": "b49814ec0e99083b567e",
          "headline": "지금 Broadcom Stock을 멀리해야 하는 두 가지 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796310513,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7221ba31f11846a85b27604823c73b11cb2c18573feb79558969e52daae1cf41",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2865520b8e382ed36eeb",
          "headline": "Arista Networks는 일주일 만에 16% 상승했습니다. 이익을 얻겠습니까, 아니면 더 많이 사겠습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796227543,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e054923bd76288ff589f8eafcd24ed1c5d9be85a1e315dc6d702bbefec1e60d2",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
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
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796319303,
      "signal": "중립·확인 대기",
      "netScore": -1.06,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.17,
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
          "score": -1.75,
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
          "eventId": "6757196acde26f9889e7",
          "headline": "Apple은 이제 유일한 5조 달러 규모의 회사입니다. 하지만 구매인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796319303,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=03260db793d5c2da454a86bc4c7e6c78e962c22b24698669368fada8162cb764",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "스마트폰 수요가 줄면 고객 칩 수요에 부담"
        },
        {
          "eventId": "31458b6f0d7d350b0f61",
          "headline": "Qualcomm vs. Taiwan Semiconductor Manufacturing: 2027년에는 어느 칩 주식이 더 나은 매수인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796244602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=484cb5802c0e40e3bb6af88716934594a3f161c0d423a804e805fdc8176968e4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796316720,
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
          "eventId": "8d3534ac3ccd8342559e",
          "headline": "ARM의 연간 계약 가치는 17억 9천만 달러에 도달: 앞으로 더 많은 성장이 있을 것인가?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796316720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7d0d99e40b3444a9a8add949d9c4c307031312c266e3804efad8ea5977627309",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796332327,
      "signal": "주의 강화",
      "netScore": -4.15,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 3.85,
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
          "eventId": "d6da2eeeadd99ae7615b",
          "headline": "칩 주식 반등으로 Marvell은 5% 상승했지만 투자자들은 여전히 ​​Lumentum 수학을 의심합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796332327,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46431fbf4a182e341c0db4e4a54137eeb7e368176f832f7d688e3c35d5c04eba",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f58b603267e01121a276",
          "headline": "분석가들이 AI 전망과 Lumentum 거래를 평가함에 따라 Marvell(MRVL) 주식 공정 가치가 하락합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796321461,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=32a48f571cfe18b087a5120431f148bf38597681769d71c04d8be39bba15309e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "a362dbdee5b4247a2102",
          "headline": "Lumentum은 Marvell을 칩 랠리로 활용하고 STMicro의 포토닉스 딜 리프트 AI 광학으로 6% 급등",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796321151,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=01ccc85c459642a7dd704e594201838990822308083b3d117ae7fb1023ecde71",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7cd551237b9ead5f2874",
          "headline": "Marvell의 22% 장기 하락세: 이 월스트리트 투자 은행은 수익 및 전체 주식 Lumentum 거래 후에도 125%의 이익이 올 것이라고 단호하게 남아 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796319952,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b46e568c10a1f45a922104a7f45371597770c5b114fae49e22e96034e57d3b92",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ebab98215231eb4e2ea9",
          "headline": "Marvell은 Huang의 상원 증언 동안 칩 주가 반등으로 6% 상승했습니다. Arm 및 Applied Materials 5% 상승",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796316791,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=038048ed6dcc0a58d31cfbcdc37182889b6a6c233e5179b30649ad6ffcb29a80",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "edc9e2208c82cd15c497",
          "headline": "Marvell의 CEO는 \"전용 UAL 스위치 시장은 더 이상 존재하지 않는다\"고 말했습니다. Astera Labs에 대한 경고입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796315502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bbf53aad3a27cfad0535a7161fea68ad49ffa2aa219a4ff250386635ca1b92e8",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "75025aa9664794e28692",
          "headline": "Lumentum은 한 달 만에 14% 하락했습니다. CEO는 Marvell의 수치가 \"정말, 정말 놀랄 것\"이라고 말했습니다. 그랬나요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796292001,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8494bfee5e35bcb5a4a81a7c3b9b8d95f7dfb7525735ab60aff24661edb3b2ef",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f007129570999540eda9",
          "headline": "Marvell은 기록적인 분기가 Lumentum 거래의 수학에 대한 의심을 능가함에 따라 6%의 시판 전 하락을 지웠습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796265657,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=602900e254f4250d8f0ed2b49dc01753ab3affaf9af3f16c737633ff8709933f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "542dfe29669f09be82b1",
          "headline": "Lumentum은 프리마켓 슬라이드 이후 Marvell과 함께 더 높게 마감됩니다. Marvell의 CEO는 \"점점 더 낙관적\"입니다. 거래는 2027년까지 종료됩니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796265624,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90b78d40c96da24a229df93b4483f6dd4c7644694433b3c4be0d0ddc5e2cad53",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "aae745afc243efeb986e",
          "headline": "Marvell Technology, Lumentum 거래 방어, 600억 달러 규모의 AI 연결 기회 확인",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796260377,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=234fb3fb55ee3f47f4a995622fbd63fdec543caf4f0a9cbe03864cef7fe9422e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "0a7d950f1d70edf42c87",
          "headline": "Marvell Technology는 Lumentum 거래로 인해 희석 위험에 직면했다고 BofA는 말합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796234299,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b0120cf0a16f25c13c4e5fb2c57d111c1b8623d6f92f28a04d044ce167096902",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c307744511be40467681",
          "headline": "Marvell의 보고서가 광학 및 네트워킹 주식에 영향을 미치면서 Applied Optoelectronics는 6% 하락했습니다. 코히어런트 드롭 3%, 루멘텀 슬라이드 2%",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796226818,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=89b97ee8b33627e03faced3a3ae0605ba3c0513af66457f4d15c2635a9e6a129",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 22,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796312171,
      "signal": "주의 강화",
      "netScore": -10,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -2.27,
          "level": "주의"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.1,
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
          "score": -4.72,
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
          "eventId": "b05e364aa1a8ae7bf253",
          "headline": "자신의 인텔? 그 부족액은 아직 현금에 도달하지 않았습니다",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796312171,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d8c4a867ab63a5208b67c980152dacece49f0089eb5952faf4d1fa7936fc9751",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4338343fd75f825b9a44",
          "headline": "데이터 센터 칩 부족이 2027년까지 지속될 것이라고 말한 후 인텔 주식을 매수해야 합니까?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796272382,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c7c53d0849b435dce34ac1ba67075364401e3440f2058c219404e6f2410ffc3d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6470207556a5122d8f4a",
          "headline": "Tesla는 메모리 문제로 인해 자동차 칩을 축출하고 Intel 백업을 눈여겨보고 있습니다. BofA는 SpaceX 거래 프리미엄을 20%로 봅니다.",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1796267649,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=786beb9018d8b1bfff937a999946ac926783d9e691465966a95c3a57a6c5c2cb",
          "factorChanges": {
            "competitiveRisk": -2,
            "customerConcentration": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c8230f51dadfd9721bf9",
          "headline": "ASML vs. Intel: 2027년에는 어느 반도체 주식이 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796246402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=590cb29539823bd603dd29769b22ad98455d2e1d147e3745d1152bd25eb7e6f9",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6cf4c3c6ba91b2b3e15a",
          "headline": "마이크론이 아닙니다. 샌디스크가 아닙니다. 2027년 메모리 붐의 가장 큰 승자가 될 인공지능(AI) 칩 주식",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796223542,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=27f2a0065a4896eebf0ad9bf9df12d9dee358f49bf2cd16e47b77caf6d48dad0",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796325164,
      "signal": "주의 강화",
      "netScore": -5.25,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.35,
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
          "score": -3.32,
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
          "eventId": "42d5382b3df127006734",
          "headline": "대만반도체 올해 24% 상승 TSM 주식이 2028년까지 월스트리트의 590달러 목표를 달성할 수 있을까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796325164,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5ed1b7312b7c89bde725eda20b90655bf09ffae97394b70a16240db565602a71",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "eff8f1c29fda0bc4890d",
          "headline": "TSMC 주식은 중국의 규제와 Nvidia의 정밀 조사 래틀 칩으로 인해 2.62% 하락했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796296910,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=79dc9f9cd3bad135d16b0144fc871f32ecdde2163ad5427b47700a13bb93595b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "a4f8c2efd71701120421",
          "headline": "Ayar Labs와 MediaTek, TSMC의 COUPE 플랫폼에서 광학 엔진 포트폴리오를 테이프 아웃하기 위해 협력",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796245200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2b9ec5fe17ca9af661e6a0bd3ffc9bb2df42f6fe634108b591128ddb3ca4ac0c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "31458b6f0d7d350b0f61",
          "headline": "Qualcomm vs. Taiwan Semiconductor Manufacturing: 2027년에는 어느 칩 주식이 더 나은 매수인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796244602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=484cb5802c0e40e3bb6af88716934594a3f161c0d423a804e805fdc8176968e4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796371928,
      "signal": "주의 강화",
      "netScore": -4.34,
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
          "score": -2.8,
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
          "eventId": "5e7a9106281c60d2e8b6",
          "headline": "ASML Holding(NasdaqGS:ASML)은 AI로 확장하기 위해 13억 유로를 투자하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796371928,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8402d7e36ff39b45eed3ffd21f07576898972bad8f0bba1a3f97348ab461bfdf",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c8230f51dadfd9721bf9",
          "headline": "ASML vs. Intel: 2027년에는 어느 반도체 주식이 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796246402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=590cb29539823bd603dd29769b22ad98455d2e1d147e3745d1152bd25eb7e6f9",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6cf4c3c6ba91b2b3e15a",
          "headline": "마이크론이 아닙니다. 샌디스크가 아닙니다. 2027년 메모리 붐의 가장 큰 승자가 될 인공지능(AI) 칩 주식",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796223542,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=27f2a0065a4896eebf0ad9bf9df12d9dee358f49bf2cd16e47b77caf6d48dad0",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796316791,
      "signal": "중립·확인 대기",
      "netScore": 1.05,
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
          "eventId": "ebab98215231eb4e2ea9",
          "headline": "Marvell은 Huang의 상원 증언 동안 칩 주가 반등으로 6% 상승했습니다. Arm 및 Applied Materials 5% 상승",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796316791,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=038048ed6dcc0a58d31cfbcdc37182889b6a6c233e5179b30649ad6ffcb29a80",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "12b9eee2f746e0474807",
          "headline": "AMAT의 EPIC 센터 협력을 통해 기술 우위를 강화할 수 있습니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796309580,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d648b831dbf9d032d45cd33cd61dca6e56632aacff72ed725c1d20f15520f168",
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
    "LRCX": {
      "ticker": "LRCX",
      "updatedAt": 1796392871.1966321,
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
      "updatedAt": 1796392871.1966321,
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
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796378120,
      "signal": "중립·확인 대기",
      "netScore": 0.34,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "score": -3.67,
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
          "eventId": "7e002e9010964c3fa991",
          "headline": "시장의 대화: Alphabet의 사우디 데이터 센터, 재융자에 앞서 정치적 폭력 보험 확보",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796378120,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8b52f06c281fe191f3ec33265d460c574bf151e7f39f83f7041dbf0272478222",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "cfa0e0997501da374310",
          "headline": "Jensen Huang의 의회 굽이, AI 암호화 경고 및 Salesforce 결과로 인해 투자자들이 바빠졌습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796377328,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fe207bb6c965c75650a84037db5ec3c7db6ef1ce00ee606f842c74d873522271",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "5e7a9106281c60d2e8b6",
          "headline": "ASML Holding(NasdaqGS:ASML)은 AI로 확장하기 위해 13억 유로를 투자하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796371928,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8402d7e36ff39b45eed3ffd21f07576898972bad8f0bba1a3f97348ab461bfdf",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "24aac88f46caffe20c27",
          "headline": "S&P 500, Nasdaq은 투자자들이 Jensen Huang의 공개 증언을 소화함에 따라 상승 마감 — NVDA, COIN, AI, TSLA In Focus",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796339307,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f6a7e308d8e6876ad86375d81026ed8256eb02879f80836b9c70d5ea4ce7845",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "0e32e3a23b29f2a4f017",
          "headline": "Jim Cramer, SK 하이닉스보다 Micron을 선택해 둘 다 5% 상승; SanDisk 급증 11%",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796328689,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22b4190f682c3c2de16f3c98652cfe4477aba333465e08fadcf03a7317dc4f72",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7f8e9e0423edc62b7659",
          "headline": "억만장자 Ray Dalio의 Bridgewater는 SanDisk 지분을 317주에서 66,756주로 늘렸습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796326405,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bd22dc4dfd5b767b75553e51a4c5722ec97c444347cc667b656bcf9ef8ba1116",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "7cd551237b9ead5f2874",
          "headline": "Marvell의 22% 장기 하락세: 이 월스트리트 투자 은행은 수익 및 전체 주식 Lumentum 거래 후에도 125%의 이익이 올 것이라고 단호하게 남아 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796319952,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b46e568c10a1f45a922104a7f45371597770c5b114fae49e22e96034e57d3b92",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "c2c93ef5b42748aa355a",
          "headline": "AI 노출을 줄이기 위해 MOD(Modine Manufacturing Company)가 매각되었습니다. 이는 투자자에게 무엇을 의미합니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796319571,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8a48b7524065e6b96398c6ec150304952beae6b4dcb3ae6b50698b47af0a645b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "6757196acde26f9889e7",
          "headline": "Apple은 이제 유일한 5조 달러 규모의 회사입니다. 하지만 구매인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796319303,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=03260db793d5c2da454a86bc4c7e6c78e962c22b24698669368fada8162cb764",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리 ASP와 이익률 개선 가능성"
        },
        {
          "eventId": "215cdc9f6d75e259d556",
          "headline": "IDC가 2027년까지 메모리 부족을 보고 SK하이닉스가 8% 급등, 골드만은 마이크론을 업그레이드",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796316242,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e1102a1c4367b7d16cadcd04a8ad64b55f125c8b0497fb80ce8e3b18b56b8a60",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8f4fcc608bc4dbeebf04",
          "headline": "브로드컴은 AI 매출 217억 달러를 약속했다. 12월 9일은 Google의 우려가 지나친 것인지 보여줄 것입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796314837,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b4dc3dc867837668bfba6af28d5cdd300a4fd26a6deef0c8db366f927737f225",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "adf7d176221c5b46ed3a",
          "headline": "강력한 판매 및 투자 이익으로 Salesforce Q3 수익이 앞섰습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796312640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=67baee7a49433e893343233acb4e465eeedfaf689f88d2fac6a1b77e71c30b05",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 29,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796335022,
      "signal": "중립·확인 대기",
      "netScore": 1.33,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.1,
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
          "score": -1.22,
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
          "eventId": "4bbfe3f50e53b28ff357",
          "headline": "Sandisk의 CEO는 투자자들이 플래시 메모리 현물 가격 하락을 너무 많이 읽고 있다고 말했습니다. 여기 주식에 대한 나의 의견이 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796335022,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=faf8365999571a54bd8993461b781287a3f142356b9bb7fd2b130823fb595ca7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "fdb1aa654084f51f2e85",
          "headline": "SanDisk 주식의 격변하는 해에 변화가 있을까요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796225748,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6dd2ac013dbcba081cd78e084287e7d3807ba4d30f1c685d7a2690ce58813d42",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6cf4c3c6ba91b2b3e15a",
          "headline": "마이크론이 아닙니다. 샌디스크가 아닙니다. 2027년 메모리 붐의 가장 큰 승자가 될 인공지능(AI) 칩 주식",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796223542,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=27f2a0065a4896eebf0ad9bf9df12d9dee358f49bf2cd16e47b77caf6d48dad0",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796339610,
      "signal": "중립·확인 대기",
      "netScore": -0.48,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.18,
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
          "eventId": "e797a68ae21a95b40c5c",
          "headline": "Western Digital, 수요 둔화 없을 것으로 보고 2031년까지 공급 거래 논의",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796339610,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4d769dd17beec477aff4486ce8f9ccc8270966afa49361a054cc9597dfcec507",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6757196acde26f9889e7",
          "headline": "Apple은 이제 유일한 5조 달러 규모의 회사입니다. 하지만 구매인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796319303,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=03260db793d5c2da454a86bc4c7e6c78e962c22b24698669368fada8162cb764",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리·스토리지 가격 강세 수혜 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796309041,
      "signal": "중립·확인 대기",
      "netScore": -0.48,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.18,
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
          "score": 0.18,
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
          "eventId": "92cdcf3d818531cdff99",
          "headline": "Arista Networks 대 Synopsys: 2027년에는 어떤 기술주를 구매하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796309041,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa5906c5b32a72474b836404819db93f166e5863aed854d1988252b0cd187e9e",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e612d314a80298cf8b4d",
          "headline": "Arista Networks, AI 패브릭 매출이 두 배로 증가함에 따라 185억 달러 전망 재확인",
          "eventLabel": "실적 전망 변경",
          "publishedAt": 1796209938,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=914e1ecf45ff5e99ed08cdb9eb7a173c97ad99ce81e07cc58f1a5adf67ed232e",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "COHR": {
      "ticker": "COHR",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796332327,
      "signal": "중립·확인 대기",
      "netScore": -1.39,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "eventId": "d6da2eeeadd99ae7615b",
          "headline": "칩 주식 반등으로 Marvell은 5% 상승했지만 투자자들은 여전히 ​​Lumentum 수학을 의심합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796332327,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46431fbf4a182e341c0db4e4a54137eeb7e368176f832f7d688e3c35d5c04eba",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a362dbdee5b4247a2102",
          "headline": "Lumentum은 Marvell을 칩 랠리로 활용하고 STMicro의 포토닉스 딜 리프트 AI 광학으로 6% 급등",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796321151,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=01ccc85c459642a7dd704e594201838990822308083b3d117ae7fb1023ecde71",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2c0e2588370a3331c8e1",
          "headline": "AI Optics가 반등하고 이사가 5천만 달러 이상의 주식을 매입함에 따라 Coherent는 일주일 만에 41% 급등했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796315773,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=34348925f265e303f8b9dee3a61af674e28671b3755ad627925168fc473e22ee",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c307744511be40467681",
          "headline": "Marvell의 보고서가 광학 및 네트워킹 주식에 영향을 미치면서 Applied Optoelectronics는 6% 하락했습니다. 코히어런트 드롭 3%, 루멘텀 슬라이드 2%",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796226818,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=89b97ee8b33627e03faced3a3ae0605ba3c0513af66457f4d15c2635a9e6a129",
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
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796321461,
      "signal": "우호적 변화",
      "netScore": 6.89,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 3.85,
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
          "score": -1.4,
          "level": "주의"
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
          "eventId": "f58b603267e01121a276",
          "headline": "분석가들이 AI 전망과 Lumentum 거래를 평가함에 따라 Marvell(MRVL) 주식 공정 가치가 하락합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796321461,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=32a48f571cfe18b087a5120431f148bf38597681769d71c04d8be39bba15309e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a362dbdee5b4247a2102",
          "headline": "Lumentum은 Marvell을 칩 랠리로 활용하고 STMicro의 포토닉스 딜 리프트 AI 광학으로 6% 급등",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796321151,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=01ccc85c459642a7dd704e594201838990822308083b3d117ae7fb1023ecde71",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7cd551237b9ead5f2874",
          "headline": "Marvell의 22% 장기 하락세: 이 월스트리트 투자 은행은 수익 및 전체 주식 Lumentum 거래 후에도 125%의 이익이 올 것이라고 단호하게 남아 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796319952,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b46e568c10a1f45a922104a7f45371597770c5b114fae49e22e96034e57d3b92",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f007129570999540eda9",
          "headline": "Marvell은 기록적인 분기가 Lumentum 거래의 수학에 대한 의심을 능가함에 따라 6%의 시판 전 하락을 지웠습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796265657,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=602900e254f4250d8f0ed2b49dc01753ab3affaf9af3f16c737633ff8709933f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "542dfe29669f09be82b1",
          "headline": "Lumentum은 프리마켓 슬라이드 이후 Marvell과 함께 더 높게 마감됩니다. Marvell의 CEO는 \"점점 더 낙관적\"입니다. 거래는 2027년까지 종료됩니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796265624,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90b78d40c96da24a229df93b4483f6dd4c7644694433b3c4be0d0ddc5e2cad53",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aae745afc243efeb986e",
          "headline": "Marvell Technology, Lumentum 거래 방어, 600억 달러 규모의 AI 연결 기회 확인",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796260377,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=234fb3fb55ee3f47f4a995622fbd63fdec543caf4f0a9cbe03864cef7fe9422e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0a7d950f1d70edf42c87",
          "headline": "Marvell Technology는 Lumentum 거래로 인해 희석 위험에 직면했다고 BofA는 말합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796234299,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b0120cf0a16f25c13c4e5fb2c57d111c1b8623d6f92f28a04d044ce167096902",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c307744511be40467681",
          "headline": "Marvell의 보고서가 광학 및 네트워킹 주식에 영향을 미치면서 Applied Optoelectronics는 6% 하락했습니다. 코히어런트 드롭 3%, 루멘텀 슬라이드 2%",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796226818,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=89b97ee8b33627e03faced3a3ae0605ba3c0513af66457f4d15c2635a9e6a129",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d51fa5c3d18feb318fda",
          "headline": "Lumentum 거래로 AI 전망이 어두워지면서 Marvell 주가 하락",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796219700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3737d38c9b06584b98604d9fcfacd038c8d35ec642ede4db88fa7600a612d657",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796337302,
      "signal": "우호적 변화",
      "netScore": 3.63,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.1,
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
          "score": -0.7,
          "level": "중립"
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
          "eventId": "7114c7d9966ae789b4f5",
          "headline": "GE Vernova 대 Eaton: 어느 전기화 주식이 더 강한 수주 잔고를 갖고 있나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796337302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8a7233a273454cd13024a6d86c6cb93bbe34dda69b2e600cfd0715e18d63c40b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "22047bba524a416df23e",
          "headline": "Morgan Stanley가 \"강세장의 다음 단계가 시작되고 있다\"고 말하자 GE Vernova는 일주일 만에 15% 급등했습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796292281,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ff6b8b68f33e48425197d5d3a15efd0d575bce8931211ec7c07ee895b62f85d6",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "46135bf19d436fa8d347",
          "headline": "트럼프는 개혁 허용을 “빅딜”이라고 말했다. GE Vernova에게는 좋은 소식입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796289542,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b8e478545130327d944e5a02ecfbb60bec756f2f63953ae3703da3a232c2e8ec",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796294922,
      "signal": "중립·확인 대기",
      "netScore": 1.05,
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
          "eventId": "5c5fb5bb160418a0d08d",
          "headline": "AI 전력주가 반등하면서 비스트라와 컨스텔레이션 에너지가 일주일 만에 11% 급등했습니다. 구매할 시간인가요?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796294922,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2ad38010de5a0606c4a740914abe60f48ed43bdf4f9becc82bfec17339093b6e",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "862b2b8d3c43c07877e3",
          "headline": "Constellation Energy 주식은 이제 Nvidia 베팅인가요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796217672,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4d964773829a58a708cc86317bc08751aa868281733bfdc0e065388e7b17aaf2",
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
    "VST": {
      "ticker": "VST",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796318100,
      "signal": "우호적 변화",
      "netScore": 5.59,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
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
          "eventId": "d9abbf687f096ce82982",
          "headline": "23억 달러 규모의 텍사스 AI 전력 프로젝트에 Vistra와 Diamondback이 협력",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796318100,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3162d08f6976cd2271047f168f6b8ad863e603e6ef3591463d0553c188ae1be8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "eed6d03020582e82ebaf",
          "headline": "Vistra와 Diamondback은 23억 달러 규모의 텍사스 데이터 센터에서 KKR 부서와 파트너십을 맺었습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796229155,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=239f67c845b9b3ab7d1bdf91c1e9d460727c7665199825b2d1cb6f581c70e0f1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5109c77b80fda7612c67",
          "headline": "Vistra의 Enphase 거래가 텍사스 홈 배터리 사업을 강화할 수 있습니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796220120,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=efd9ee736edff60b967ca0d0ace38d2a455f987c524edb8315423179aca855b0",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "ba93a4471eef708aabe8",
          "headline": "Vistra, Diamondback Energy 및 Helix Digital Infrastructure, 서부 텍사스의 데이터 센터 캠퍼스에 대한 파트너십 및 다중 기술 전력 계약 발표",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796212800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2a6bb32c93906678aaa5fe74e6664ac57d91597e68a712aa4fbe813c393242ee",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796337302,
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
          "eventId": "7114c7d9966ae789b4f5",
          "headline": "GE Vernova 대 Eaton: 어느 전기화 주식이 더 강한 수주 잔고를 갖고 있나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796337302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8a7233a273454cd13024a6d86c6cb93bbe34dda69b2e600cfd0715e18d63c40b",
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
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796225915,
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
          "eventId": "cc160a0f3a47065386a3",
          "headline": "퀀타는 9% 상승했습니다. 허가 법안에서 누가 승리합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796225915,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=499eafd96936c011b1c0663c434a7aac0054b528e0dcc2819df90a3c4b042515",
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
    "HUBB": {
      "ticker": "HUBB",
      "updatedAt": 1796392871.1966321,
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
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796292281,
      "signal": "중립·확인 대기",
      "netScore": -1.26,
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
          "eventId": "22047bba524a416df23e",
          "headline": "Morgan Stanley가 \"강세장의 다음 단계가 시작되고 있다\"고 말하자 GE Vernova는 일주일 만에 15% 급등했습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796292281,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ff6b8b68f33e48425197d5d3a15efd0d575bce8931211ec7c07ee895b62f85d6",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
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
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796319571,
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
          "eventId": "c2c93ef5b42748aa355a",
          "headline": "AI 노출을 줄이기 위해 MOD(Modine Manufacturing Company)가 매각되었습니다. 이는 투자자에게 무엇을 의미합니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796319571,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8a48b7524065e6b96398c6ec150304952beae6b4dcb3ae6b50698b47af0a645b",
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
    "STX": {
      "ticker": "STX",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796301225,
      "signal": "중립·확인 대기",
      "netScore": -1.39,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "eventId": "66d64e89a5db8af79444",
          "headline": "Seagate CEO는 수익이 기록적인 기록을 세웠다고 밝혔습니다. 진실?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796301225,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bb07569cf708060040dbd808c8d11c22898350953777b7e7302c1a7652564c37",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b7ad0ef5719b957a2744",
          "headline": "Nvidia China 조사가 AI 주식을 공격함에 따라 Sandisk는 8% 하락했습니다: 국회의원들은 Huang이 \"의도적인 실명\"을 비난했습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796225367,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=414cfae3684ab1cea60d38ff5166bd95312f7dd67b140560e6b07ff501c5ecc5",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ece8abfc0595314704a0",
          "headline": "Seagate CEO, 고점 대비 48% 주가 하락한 가운데 5천만 달러 상당의 주식 매도",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796217184,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cee6df20f4b74c0ff28b4774fe5b49e04d2df979810e6bce1379019b492c194",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "EME": {
      "ticker": "EME",
      "updatedAt": 1796392871.1966321,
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
      "updatedAt": 1796392871.1966321,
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
    "BE": {
      "ticker": "BE",
      "updatedAt": 1796392871.1966321,
      "dataAsOf": 1796223900,
      "signal": "중립·확인 대기",
      "netScore": -0.21,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.05,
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
          "eventId": "ca08c79bfe8a2aff663f",
          "headline": "Bloom Energy는 일주일 만에 45% 상승했습니다. BE 주식의 다음 가격은 300달러인가요, 아니면 150달러인가요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796223900,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d39b3d5abc4e12d071830e7e6e6eaa28188cabfd5fb69cde6fd3062e67ef2435",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a33f647d34eca8c37de9",
          "headline": "BE 주식은 SpaceX 거래 버즈에서 1개월 최고치 기록 — Ross Gerber는 Bloom을 'AI 구축에 중요'라고 부릅니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796174062,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4ad05ad1ec21b38c1540e2f2c0b03df123999b5cfb46e5c5fccef92c90e8b600",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    }
  }
};
