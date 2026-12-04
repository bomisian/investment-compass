// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1796425224.5969186,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796404628,
      "signal": "우호적 변화",
      "netScore": 2.1,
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
          "eventId": "166e2569ae28c5982e4d",
          "headline": "Marvell은 6월 이후 49% 하락한 후에도 10년 만에 $1,000를 $11,516로 전환했습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796404628,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ba2acbbed568372d283ebab4cf9503129b481208554790048b57dfeab456dd49",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796405597,
      "signal": "주의 강화",
      "netScore": -3.64,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.8,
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
          "score": -1.92,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.15,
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
          "eventId": "22c05ca2b5dd70a59bc9",
          "headline": "이 Fidelity Value ETF는 Nvidia, Apple 및 Microsoft를 약 17배의 수익으로 상위 3대 보유 및 거래로 간주합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796405597,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b1c3693fd7a500d24d5dd5e7cdf436ecd4466d1f6404b187c02b9e651885d4f6",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "173aec3ce706e5a5c6af",
          "headline": "수면 단편화 분석 시장 전망 보고서 2026~2030년: Apple, Google, Samsung, Garmin 및 ResMed를 통해 AI 및 웨어러블 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796395080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=807294cff63f1bd381db4fb3652e8847e1ea484af86b8fd9165aedf4515a35a1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 15,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796351951,
      "signal": "우호적 변화",
      "netScore": 4.19,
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
          "score": 0.0,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796400360,
      "signal": "우호적 변화",
      "netScore": 2.24,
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
          "eventId": "c3a50fc05adf5ccf117d",
          "headline": "Videowise는 Meta와 협력하여 브랜드가 라이브 쇼핑 스트림을 광고로 실행할 수 있도록 지원합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796400360,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c8231bb814af7cfa3e5bcee3d7fa9a4538cf9198c9141fa4632347b0489a98ad",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796405597,
      "signal": "주의 강화",
      "netScore": -6.36,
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
          "eventId": "22c05ca2b5dd70a59bc9",
          "headline": "이 Fidelity Value ETF는 Nvidia, Apple 및 Microsoft를 약 17배의 수익으로 상위 3대 보유 및 거래로 간주합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796405597,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b1c3693fd7a500d24d5dd5e7cdf436ecd4466d1f6404b187c02b9e651885d4f6",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "173aec3ce706e5a5c6af",
          "headline": "수면 단편화 분석 시장 전망 보고서 2026~2030년: Apple, Google, Samsung, Garmin 및 ResMed를 통해 AI 및 웨어러블 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796395080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=807294cff63f1bd381db4fb3652e8847e1ea484af86b8fd9165aedf4515a35a1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796403358,
      "signal": "주의 강화",
      "netScore": -5.1,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.57,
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
          "eventId": "93ac7da3552ce4877ec0",
          "headline": "Elon Musk의 Terafab은 이번 주에 Tesla AI 칩 제조에 대해 인텔과 이야기했습니다. 오늘 Intel은 OpenAI의 수익 보고서가 칩 주식에 영향을 미치면서 7% 하락했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796403358,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=48875c266aeb182dc2fa268bd6b3b353477a3849d92cee8b49e314c08088b62d",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3dffbce8bbaea2cab9a8",
          "headline": "머스크는 Terafab을 \"미국 국가 안보에 가장 중요한 것 중 하나\"라고 부릅니다. 인텔도 같은 주장을 했습니다",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796402796,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c05700135c35a16da05fc41470b83f7d80b1012485f20177a43ea2871b2c9fd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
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
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796405746,
      "signal": "중립·확인 대기",
      "netScore": -0.92,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.57,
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
          "score": -2.27,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.23,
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
          "eventId": "fbe174fb2191026c4736",
          "headline": "Larry Ellison의 Oracle 지분은 6월 이후 1,630억 달러의 손실을 입었습니다. 그의 약속된 주식은 3억 4,600만 달러에서 4억 1,300만 달러로 증가했습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796405746,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=18ecbcc32b757384feea7cae3df7ce4067cf6470f2d9f73f1a6516f4ea3c0057",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bc84d361d43a381713ec",
          "headline": "Nvidia, Oracle, Micron, Intel, AMD 및 Broadcom이 오늘날 모두 무너지는 이유(그리고 투자자에게 의미하는 바)",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796403865,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b21c9baec2d94274b082c5644214e285cbad8da4649969a4ee1f46f0abef4644",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796403937,
      "signal": "주의 강화",
      "netScore": -2.3,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.05,
          "level": "우호적"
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
          "score": -1.3,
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
          "eventId": "7bed56ff4a60079ee1ff",
          "headline": "HubSpot CEO: 소프트웨어는 Claude의 \"팔과 다리\"가 됩니다. Salesforce 테스트입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796403937,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=65c7a437324fc81d2081fa7480a6622c24b2e784053fc93f79531b58ce370c9f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796242802,
      "signal": "우호적 변화",
      "netScore": 3.49,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796406334,
      "signal": "우호적 변화",
      "netScore": 4.34,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "score": 4.72,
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
          "eventId": "6b5e2654d8f2d3ee6d8c",
          "headline": "의회는 엔비디아를 십자선에 넣었지만 억만장자 리 에인슬리(Lee Ainslie)는 이를 따라가고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796406334,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c3153535e678d932aa5cb08147bf9ed7145dd977494d7689217711147421dcce",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "82e52c47fa7e669604d7",
          "headline": "억만장자들은 알파벳을 팔고 아마존과 오라클에 몰려들었습니다. 검색이 기관의 대중을 잃는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796406326,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a034f6b9356257e0aa2f865049caaf19407c6722374d14d55feb6f045ab6b24a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "22c05ca2b5dd70a59bc9",
          "headline": "이 Fidelity Value ETF는 Nvidia, Apple 및 Microsoft를 약 17배의 수익으로 상위 3대 보유 및 거래로 간주합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796405597,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b1c3693fd7a500d24d5dd5e7cdf436ecd4466d1f6404b187c02b9e651885d4f6",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b852f9b87c17deb4148a",
          "headline": "OpenAI 매출이 500억 달러에 가까워지면서 Arm은 9% 하락해 목표치에 거의 20% 밑돌았습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796404421,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=214b0bd5f559e4dd05c9b394bb7f5cc1f293d3e91fce3da28471183db5ed0635",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "bc84d361d43a381713ec",
          "headline": "Nvidia, Oracle, Micron, Intel, AMD 및 Broadcom이 오늘날 모두 무너지는 이유(그리고 투자자에게 의미하는 바)",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796403865,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b21c9baec2d94274b082c5644214e285cbad8da4649969a4ee1f46f0abef4644",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a9f4cfe158b377cba70d",
          "headline": "데이터 센터 및 인프라 수요가 가속화됨에 따라 글로벌 버스바 시스템 시장은 2036년까지 276억 달러에 달할 것입니다 - ABB, Siemens, Schneider Electric, Eaton Corp., Legrand, GE Vernova 및",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796399400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f1a77a4b32b81faf2104bd2922bf67ebce6a76db132f37881dedb33c6dc53c2",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "173aec3ce706e5a5c6af",
          "headline": "수면 단편화 분석 시장 전망 보고서 2026~2030년: Apple, Google, Samsung, Garmin 및 ResMed를 통해 AI 및 웨어러블 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796395080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=807294cff63f1bd381db4fb3652e8847e1ea484af86b8fd9165aedf4515a35a1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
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
          "eventId": "70f1451590676f0aa315",
          "headline": "나스닥 선물은 OpenAI 보고서 이후 오늘 2% 하락했습니다. QQQ에 100만 달러를 보유하고 있는 66세 퇴직자에게 드는 비용과 2000년 이후 펀드의 최고의 날 중 20일이 모두 이렇게 하락한 며칠 내에 온 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796382420,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df794550e7073f14f4c2f146d2f0d7cfe724ca827adeb49fe9c0c7b5c3d8229c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 40,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796406334,
      "signal": "우호적 변화",
      "netScore": 7.79,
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
          "eventId": "6b5e2654d8f2d3ee6d8c",
          "headline": "의회는 엔비디아를 십자선에 넣었지만 억만장자 리 에인슬리(Lee Ainslie)는 이를 따라가고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796406334,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c3153535e678d932aa5cb08147bf9ed7145dd977494d7689217711147421dcce",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "82e52c47fa7e669604d7",
          "headline": "억만장자들은 알파벳을 팔고 아마존과 오라클에 몰려들었습니다. 검색이 기관의 대중을 잃는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796406326,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a034f6b9356257e0aa2f865049caaf19407c6722374d14d55feb6f045ab6b24a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "3a748d11d806c5bf388d",
          "headline": "12월 4일 정오 주식 시장: Nvidia와 AMD가 AI 매도세를 주도하면서 Nasdaq은 거의 2% 급락했습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796406051,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=38ad8255661bc7c3dfb615030599a0165b0549db473c961560a1fd5ee84a07ca",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b852f9b87c17deb4148a",
          "headline": "OpenAI 매출이 500억 달러에 가까워지면서 Arm은 9% 하락해 목표치에 거의 20% 밑돌았습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796404421,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=214b0bd5f559e4dd05c9b394bb7f5cc1f293d3e91fce3da28471183db5ed0635",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "bc84d361d43a381713ec",
          "headline": "Nvidia, Oracle, Micron, Intel, AMD 및 Broadcom이 오늘날 모두 무너지는 이유(그리고 투자자에게 의미하는 바)",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796403865,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b21c9baec2d94274b082c5644214e285cbad8da4649969a4ee1f46f0abef4644",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a9f4cfe158b377cba70d",
          "headline": "데이터 센터 및 인프라 수요가 가속화됨에 따라 글로벌 버스바 시스템 시장은 2036년까지 276억 달러에 달할 것입니다 - ABB, Siemens, Schneider Electric, Eaton Corp., Legrand, GE Vernova 및",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796399400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f1a77a4b32b81faf2104bd2922bf67ebce6a76db132f37881dedb33c6dc53c2",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "173aec3ce706e5a5c6af",
          "headline": "수면 단편화 분석 시장 전망 보고서 2026~2030년: Apple, Google, Samsung, Garmin 및 ResMed를 통해 AI 및 웨어러블 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796395080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=807294cff63f1bd381db4fb3652e8847e1ea484af86b8fd9165aedf4515a35a1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "70f1451590676f0aa315",
          "headline": "나스닥 선물은 OpenAI 보고서 이후 오늘 2% 하락했습니다. QQQ에 100만 달러를 보유하고 있는 66세 퇴직자에게 드는 비용과 2000년 이후 펀드의 최고의 날 중 20일이 모두 이렇게 하락한 며칠 내에 온 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796382420,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df794550e7073f14f4c2f146d2f0d7cfe724ca827adeb49fe9c0c7b5c3d8229c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 28,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796404628,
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
          "eventId": "166e2569ae28c5982e4d",
          "headline": "Marvell은 6월 이후 49% 하락한 후에도 10년 만에 $1,000를 $11,516로 전환했습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796404628,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ba2acbbed568372d283ebab4cf9503129b481208554790048b57dfeab456dd49",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bc84d361d43a381713ec",
          "headline": "Nvidia, Oracle, Micron, Intel, AMD 및 Broadcom이 오늘날 모두 무너지는 이유(그리고 투자자에게 의미하는 바)",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796403865,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b21c9baec2d94274b082c5644214e285cbad8da4649969a4ee1f46f0abef4644",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796319303,
      "signal": "주의 강화",
      "netScore": -3.14,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796316720,
      "signal": "우호적 변화",
      "netScore": 2.1,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.05,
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
          "eventId": "95d6a8a59de060c5e48f",
          "headline": "AI 성장이 높은 가치 평가와 충돌할 때 투자자는 ARM을 구입해야 할까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796222880,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=93c3ddc65f58d32414dce690d4621cd5ec139f08688129bb16a7d2f0b396d70b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796404628,
      "signal": "주의 강화",
      "netScore": -2.12,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 4.38,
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
          "score": -3.5,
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
          "eventId": "166e2569ae28c5982e4d",
          "headline": "Marvell은 6월 이후 49% 하락한 후에도 10년 만에 $1,000를 $11,516로 전환했습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796404628,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ba2acbbed568372d283ebab4cf9503129b481208554790048b57dfeab456dd49",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f8bb52376ace31a8155a",
          "headline": "Marvell의 Lumentum 거래는 위험을 감수할 가치가 있나요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796397680,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9213c2d210d8e37b095ee750fb950deadf76bc4cd0cb58297d6d7e590d7bfd01",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9227619ed0814b253c21",
          "headline": "OpenAI의 보고된 수익 부족으로 AI 주식이 타격을 입으면서 Lumentum은 7% 하락했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796395057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c2cd59675211dbfbd4255f83829639849581f306d3c4c79efce689a23d0aa3d6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
          "eventId": "54fa745e8e74cf11501e",
          "headline": "Lumentum은 Marvell을 칩 랠리로 활용하고 STMicro의 포토닉스 딜 리프트 AI 광학으로 6% 급등",
          "eventLabel": "주요 고객 계약",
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 20,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796403865,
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
          "score": -1.57,
          "level": "주의"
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
          "score": -4.55,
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
          "eventId": "bc84d361d43a381713ec",
          "headline": "Nvidia, Oracle, Micron, Intel, AMD 및 Broadcom이 오늘날 모두 무너지는 이유(그리고 투자자에게 의미하는 바)",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796403865,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b21c9baec2d94274b082c5644214e285cbad8da4649969a4ee1f46f0abef4644",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3dffbce8bbaea2cab9a8",
          "headline": "머스크는 Terafab을 \"미국 국가 안보에 가장 중요한 것 중 하나\"라고 부릅니다. 인텔도 같은 주장을 했습니다",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796402796,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c05700135c35a16da05fc41470b83f7d80b1012485f20177a43ea2871b2c9fd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796405697,
      "signal": "주의 강화",
      "netScore": -5.95,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.7,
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
          "score": -2.8,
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
          "eventId": "07fa4c0350468770781a",
          "headline": "머스크는 테슬라의 AI5 칩이 \"내년 2분기에 대량 생산에 도달할 것으로 기대한다\"고 말했다. 옵티머스가 먼저 얻습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796405697,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=95910e817f4120fad4febe98c9763eeb9c4f6e443bc1e58cc507ecbb8330e18e",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796401719,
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
          "score": -0.87,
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
          "eventId": "9e16ed72c3be2ac2de91",
          "headline": "네덜란드는 ASML 중국의 경기 규제에 대한 미국의 조정을 거부했다고 Bloomberg는 보도했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796401719,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0fe232bdc3dd786e3a788a3b0f1222aacef2ecc5c842ea05fb1bcb14846324e8",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796396934,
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
          "eventId": "e324090869d60bc93ad3",
          "headline": "OpenAI 수익 부족으로 칩 재고가 타격을 입으면서 Applied Materials는 6% 하락, Lam Research는 7% 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796396934,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=903c0c007ad9422c0509a1dfafd8575a0811b67e93490259f26d527e991c6fe0",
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
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796406334,
      "signal": "우호적 변화",
      "netScore": 3.97,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.62,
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
          "score": 4.2,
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
          "eventId": "6b5e2654d8f2d3ee6d8c",
          "headline": "의회는 엔비디아를 십자선에 넣었지만 억만장자 리 에인슬리(Lee Ainslie)는 이를 따라가고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796406334,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c3153535e678d932aa5cb08147bf9ed7145dd977494d7689217711147421dcce",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "82e52c47fa7e669604d7",
          "headline": "억만장자들은 알파벳을 팔고 아마존과 오라클에 몰려들었습니다. 검색이 기관의 대중을 잃는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796406326,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a034f6b9356257e0aa2f865049caaf19407c6722374d14d55feb6f045ab6b24a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "b852f9b87c17deb4148a",
          "headline": "OpenAI 매출이 500억 달러에 가까워지면서 Arm은 9% 하락해 목표치에 거의 20% 밑돌았습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796404421,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=214b0bd5f559e4dd05c9b394bb7f5cc1f293d3e91fce3da28471183db5ed0635",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "bc84d361d43a381713ec",
          "headline": "Nvidia, Oracle, Micron, Intel, AMD 및 Broadcom이 오늘날 모두 무너지는 이유(그리고 투자자에게 의미하는 바)",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796403865,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b21c9baec2d94274b082c5644214e285cbad8da4649969a4ee1f46f0abef4644",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a9f4cfe158b377cba70d",
          "headline": "데이터 센터 및 인프라 수요가 가속화됨에 따라 글로벌 버스바 시스템 시장은 2036년까지 276억 달러에 달할 것입니다 - ABB, Siemens, Schneider Electric, Eaton Corp., Legrand, GE Vernova 및",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796399400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f1a77a4b32b81faf2104bd2922bf67ebce6a76db132f37881dedb33c6dc53c2",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "173aec3ce706e5a5c6af",
          "headline": "수면 단편화 분석 시장 전망 보고서 2026~2030년: Apple, Google, Samsung, Garmin 및 ResMed를 통해 AI 및 웨어러블 활용",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796395080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=807294cff63f1bd381db4fb3652e8847e1ea484af86b8fd9165aedf4515a35a1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "70f1451590676f0aa315",
          "headline": "나스닥 선물은 OpenAI 보고서 이후 오늘 2% 하락했습니다. QQQ에 100만 달러를 보유하고 있는 66세 퇴직자에게 드는 비용과 2000년 이후 펀드의 최고의 날 중 20일이 모두 이렇게 하락한 며칠 내에 온 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796382420,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df794550e7073f14f4c2f146d2f0d7cfe724ca827adeb49fe9c0c7b5c3d8229c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 32,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796397428,
      "signal": "우호적 변화",
      "netScore": 2.94,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "eventId": "a7c02060707b8cedbc85",
          "headline": "SanDisk 주가가 오르는 이유는 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796397428,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=87071e97d70016c81a4cda33fa523ebc896b8ddea81b1dd0903f050e189af5f8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796397680,
      "signal": "우호적 변화",
      "netScore": 8.54,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 4.38,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.75,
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
          "eventId": "f8bb52376ace31a8155a",
          "headline": "Marvell의 Lumentum 거래는 위험을 감수할 가치가 있나요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796397680,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9213c2d210d8e37b095ee750fb950deadf76bc4cd0cb58297d6d7e590d7bfd01",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9227619ed0814b253c21",
          "headline": "OpenAI의 보고된 수익 부족으로 AI 주식이 타격을 입으면서 Lumentum은 7% 하락했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796395057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c2cd59675211dbfbd4255f83829639849581f306d3c4c79efce689a23d0aa3d6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "54fa745e8e74cf11501e",
          "headline": "Lumentum은 Marvell을 칩 랠리로 활용하고 STMicro의 포토닉스 딜 리프트 AI 광학으로 6% 급등",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796321151,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=01ccc85c459642a7dd704e594201838990822308083b3d117ae7fb1023ecde71",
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796399400,
      "signal": "우호적 변화",
      "netScore": 2.93,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "eventId": "a9f4cfe158b377cba70d",
          "headline": "데이터 센터 및 인프라 수요가 가속화됨에 따라 글로벌 버스바 시스템 시장은 2036년까지 276억 달러에 달할 것입니다 - ABB, Siemens, Schneider Electric, Eaton Corp., Legrand, GE Vernova 및",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796399400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f1a77a4b32b81faf2104bd2922bf67ebce6a76db132f37881dedb33c6dc53c2",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796318100,
      "signal": "우호적 변화",
      "netScore": 4.9,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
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
          "reason": "회사 실적과의 연결고리 확인"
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
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796399400,
      "signal": "우호적 변화",
      "netScore": 2.1,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.05,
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
          "eventId": "a9f4cfe158b377cba70d",
          "headline": "데이터 센터 및 인프라 수요가 가속화됨에 따라 글로벌 버스바 시스템 시장은 2036년까지 276억 달러에 달할 것입니다 - ABB, Siemens, Schneider Electric, Eaton Corp., Legrand, GE Vernova 및",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796399400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f1a77a4b32b81faf2104bd2922bf67ebce6a76db132f37881dedb33c6dc53c2",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796301225,
      "signal": "주의 강화",
      "netScore": -2.79,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "EME": {
      "ticker": "EME",
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796400666,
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
          "eventId": "62fa0e1919faa6b5b4d7",
          "headline": "EMCOR 그룹(EME) 주식은 P1 거래에서 할인된 가격으로 거래될 수 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796400666,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90a1b707f1ce81f3b48b703a66e1dad4a940ec51205448f019a0f9165d163eca",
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
    "FIX": {
      "ticker": "FIX",
      "updatedAt": 1796425224.5969186,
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
      "updatedAt": 1796425224.5969186,
      "dataAsOf": 1796390021,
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
          "eventId": "b8eb9fc1261ee552c6ca",
          "headline": "Bloom Energy(BE)는 240억 달러 규모의 SpaceX 파트너십에 따른 거래입니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796390021,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=862e5f916794d0e84f67e27343a3068654be957c7d0fe39db5692d8603ec2843",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    }
  }
};
