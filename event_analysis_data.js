// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1796565654.5518699,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796504909,
      "signal": "중립·확인 대기",
      "netScore": -0.35,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.1,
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
          "score": -2.97,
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
          "eventId": "da867bb44924f696db67",
          "headline": "Microsoft(MSFT), 다년간의 Azure 약속으로 AI 협력 강화",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796504909,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2ee940b4826b8b0dcbcc065a62e19c6104274d29703212437f4393fd285b0cdb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "246334d74c9981cced48",
          "headline": "OpenAI의 보고된 매출 부진으로 Oracle, Broadcom 및 Microsoft가 하락했습니다. 이들의 배당금은 얼마나 안전한가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796499326,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d0679cd5b97f125ea77f517687be5a79ac4d5b05988e4fd80fc678cac02f3448",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5263621cd502f1d39b04",
          "headline": "Adobe와 Microsoft는 모두 Anthropic에 답해야 합니다. 내가 보기에는 단 1개만 잘 보호되어 있는 것 같습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796451182,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5750b56416947f01135b5da0829fdc7d4cf7f2b4ad12e7f08f66a2c656779eb2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c79fa93c1626446ecc69",
          "headline": "Vineland 주민들은 \"62개의 가스 발생기\"에 대해 소송을 제기했습니다. Nebius는 사이트에서 174억 달러 규모의 Microsoft 거래를 진행하고 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796441091,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=21c8f013d117ddd6332d2e8a8f966e9ffabfa49f6b49d327c957bea706c7718d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796517910,
      "signal": "주의 강화",
      "netScore": -3.85,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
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
          "score": -1.92,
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
          "eventId": "ad7495ecb887b96ef389",
          "headline": "Constellation의 Google 거래는 규모가 큽니다. 최초의 전력 추가는 아직 수년 남았습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796517910,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=57155bd4d9fa0a817381740354d2733160caad2504d0a4a103540bbdc1800fab",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "90125a48e9014b01d9e2",
          "headline": "버핏은 “바보도 운영할 수 있을 만큼 잘나가는 사업을 사세요. 조만간 사람이 그렇게 될 것이기 때문입니다.”라고 말했습니다. 1,000개의 Nvidia S로 무엇을 할지 결정하려는 62세 노인에게 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796489387,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=abbda7b540886965b22a727a3054581e8fd500b48ba416652884e45a3a37f2bc",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b8d9078b564464cff88d",
          "headline": "Tesla App Store 없음: Musk는 자사의 설치 기반이 iOS에서 \"몇 배 정도 차이가 난다\"고 말합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796482265,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a968d99b0edd3df8ace2e1d08980e9764ba9f9f2a46b573d834d40b2ca3d7491",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b493ec122f6d5eddad75",
          "headline": "메타가 아이폰을 장악할 수 있을까? CTO는 전화와 유사한 장치를 고려할 것이라고 말했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796412126,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=00983a0210516b0dde0604424292d239b8a0832ba88e46e0a090f4c2a7383f23",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796443152,
      "signal": "중립·확인 대기",
      "netScore": -0.92,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.18,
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
          "eventId": "7929393d6d0944f56f30",
          "headline": "Cathie Wood가 주도하는 ARK Invest는 PLTR, AMZN, SHOP, NET 주식을 판매하지만 CRISPR 기술을 연구하는 이 생명공학 회사에 부담을 줍니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796443152,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0900f75cdd13e6ff6eb5f177833c896ace9c174aa8bb2c424fbb655a01d33e8",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2008426a9189e2f99fdf",
          "headline": "오늘의 Nasdaq Composite: OpenAI가 흔들리고 매출이 부진한 후 기술이 흔들립니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1796393853,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e0dc1dbc12f7eb4ecc7d1fed29e1554205020c5f1ecfd4a4b5d1e81a978977d",
          "factorChanges": {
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
          "eventId": "0b296452b6e65d682ec0",
          "headline": "AMZN SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1796310000.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1018724/000110465926134848/tm2631152d1_8k.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796496602,
      "signal": "중립·확인 대기",
      "netScore": -0.07,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "eventId": "c6b468b27dfd2a2da4a6",
          "headline": "메타 플랫폼은 올해 완전히 돈을 잃었습니다. 딥을 구매해야 하는 이유는 다음과 같습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796496602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4edc62336d595ae6306030da7db6c68ead00430e7cdefb3562acca8628c8a5bf",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8645970740fad5c4c515",
          "headline": "수십억 개의 AI 푸시 이후 메타 플랫폼(META)이 합리적인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796411736,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46f21e43ebe45514dff689d4bc617e4e1fe665a81c2473dc92844b9cdbfbda5d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796540663,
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
          "score": -1.4,
          "level": "주의"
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
          "score": -4.2,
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
          "eventId": "5198fa789a6abd26234d",
          "headline": "QUALCOMM: 장기 투자자를 위한 3가지 주요 시사점",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796540663,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=888015204c4f707ae4033cd1fbd87b711a2951d92e2f6d6c06ef81f8e29c0a0f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1c8c39eec9d260ad8de3",
          "headline": "Dan Ives는 Apple을 \"단일 Best Buy Here\"라고 부릅니다. 제공해야 할 사항은 다음과 같습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796538462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb6b95fdd7e5cad62b1eeced5068681f067f883a068e61f219da632f53703dea",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "가격 전가 시 마진 방어, 판매량·교체주기 둔화 위험"
        },
        {
          "eventId": "b8d9078b564464cff88d",
          "headline": "Tesla App Store 없음: Musk는 자사의 설치 기반이 iOS에서 \"몇 배 정도 차이가 난다\"고 말합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796482265,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a968d99b0edd3df8ace2e1d08980e9764ba9f9f2a46b573d834d40b2ca3d7491",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b493ec122f6d5eddad75",
          "headline": "메타가 아이폰을 장악할 수 있을까? CTO는 전화와 유사한 장치를 고려할 것이라고 말했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796412126,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=00983a0210516b0dde0604424292d239b8a0832ba88e46e0a090f4c2a7383f23",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796549702,
      "signal": "주의 강화",
      "netScore": -6.94,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.88,
          "level": "중립"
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
          "score": -2.45,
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
          "eventId": "4bb4a1ab863a12b01eb2",
          "headline": "SpaceX와 Tesla가 합병을 마무리하고 있습니다. SpaceX 주식을 구매하기 전에 구매해야 할까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796549702,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a7d9d3689e24b825dec91deda5e74dc1aa55cb55be75a416c105faf4923de57e",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a63d728818a15cc530a8",
          "headline": "SpaceX가 Tesla를 인수할까요? 게리 블랙(Gary Black), 연말 거래를 보고 SpaceX 주가가 최대 20% 하락할 수 있다고 경고",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796531406,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9196cb86242ec5f00f6c483cad86fa62069d3c08a1b81794279e2ec5f6adeb00",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "d26ac7ccd40883eea068",
          "headline": "S&P 500 ETF 대신 Tesla에 10,000달러를 투자했다면 현재 얼마를 갖게 될까요?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796481226,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=58c9d1858bd6ccdd2f66ec026e7557284a18b258759f963d32c1fa6fde423a02",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c176e35968077a8d3919",
          "headline": "머스크는 Tesla의 차세대 AI 칩에 대해 \"메모리 대역폭은 제약 조건\"이라고 말합니다. 마이크론에게는 좋은 소식입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796474649,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6024f886a13b4edfd811610c0774804e4fc483cac4b7018ca39ebc7a8c76d63",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7e894cfe4a9b3297d964",
          "headline": "S&P 500, Nasdaq은 Nvidia 약점으로 인해 하락 마감하고 Quantum 보안 위험은 Bitcoin을 압박합니다 — NVDA, TSLA, IBM, ANT In Focus",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796425088,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cf3153a64c2245f177d96aea2b918b6be95aed7f2b61a01d7ca654d62aeb87c4",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796483640,
      "signal": "중립·확인 대기",
      "netScore": 0.84,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.1,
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
          "score": -2.27,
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
          "eventId": "3514d671094c80937c06",
          "headline": "Bloom Energy(BE)는 스칸듐 공급망 공개에 대해 조사를 받고 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796483640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d03c8b69603c18cbcfe5622d31f0ece9eeb4c4d92a4aa0866eaa8e8abc7858ec",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "클라우드 수요와 자본 부담 동시 확대"
        },
        {
          "eventId": "beaabde91a1fb9d7912e",
          "headline": "Michael Burry는 Oracle 구매 가격을 찾을 수 없어 \"WorldCom\"을 인용합니다. 신용 교환이 기록을 세웠습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796433848,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5b6e1ff33bdb301d856d0eba42caaae405f73f3c1e2e1391a1f79834577f30db",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8b2e1d67b7a1dd636266",
          "headline": "OpenAI는 성장 목표를 놓치고 있습니다. 이는 오라클 주식에 있어서 끔찍한 소식이 될 수 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796422742,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9746cdc23a012711f097339ee75f3631ee504da879c230f77167b29b8bb3b983",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
          "eventId": "2008426a9189e2f99fdf",
          "headline": "오늘의 Nasdaq Composite: OpenAI가 흔들리고 매출이 부진한 후 기술이 흔들립니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1796393853,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e0dc1dbc12f7eb4ecc7d1fed29e1554205020c5f1ecfd4a4b5d1e81a978977d",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796429232,
      "signal": "우호적 변화",
      "netScore": 3.5,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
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
          "score": 1.05,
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
          "eventId": "7a4a20fbadd6c9b59e1d",
          "headline": "Salesforce의 매출은 올해 13% 증가했지만 주가는 30% 하락했습니다. 한 CNBC 트레이더가 구매 중",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796429232,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=89b8bcaf1ecb8fb4f195b123f87e5dc826f07c3b625bc1fb4ec2b8647f3ec5cb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1796565654.5518699,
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
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796519820,
      "signal": "우호적 변화",
      "netScore": 4.84,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.92,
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
          "eventId": "5b0c5e435d54c539c3a4",
          "headline": "OpenAI에 대한 Oracle의 투자가 무엇으로 입증될 수 있는지에 대해 'Big Short' 투자자인 Steve Eisman은 '비즈니스 역사상 최악의 결정 중 하나'라고 말합니다. 주가는 202년 이후 처음으로 100달러 아래로 마감됐다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796519820,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=44d309c1e7977d48006e8ab96f375616060b79d69ac75edf9bfe14474273d873",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "3514d671094c80937c06",
          "headline": "Bloom Energy(BE)는 스칸듐 공급망 공개에 대해 조사를 받고 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796483640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d03c8b69603c18cbcfe5622d31f0ece9eeb4c4d92a4aa0866eaa8e8abc7858ec",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "7ce9750074892d981654",
          "headline": "Amazon은 자체 칩에서 완전히 실행되는 Frontier AI 모델을 출시했습니다. Nvidia 투자자에게 이것이 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796480462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ba9e252bacdd65c4d56a5ee94da862d45686162b3250642951994e098db6986",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "4cf389720cfef487a5c2",
          "headline": "Nvidia 주식의 대안을 찾는 투자자를 위한 3가지 AI 인프라 주식",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796454882,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5c42049fa0e67f0133806ada0f541b6eaf8bd578b51e40660405e99b910353a8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "3b6ddc4c5dc604c11f04",
          "headline": "GE Vernova, 가스 계약 전망 상향 조정, 2027년까지 2,500억 달러 잔고 예상",
          "eventLabel": "실적 전망 변경",
          "publishedAt": 1796454730,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d8eaac4bb41d0ab502f2e31a2194233bfef996147fb44619fa07cc5b782ef6bf",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 2
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "f3bd6e2609aac6251b25",
          "headline": "Jensen Huang은 Nvidia의 새로운 칩 추적 기술이 중국 밀수 우려 속에서 100,000개의 GPU를 모니터링하고 있음을 밝힙니다.",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1796446539,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a09039e52a782c39b8d34cf370bb993ebd8265c8a88eca58105271f5a7a034ca",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "f216f9dc269013770734",
          "headline": "TSMC가 애리조나 칩 증설을 확장함에 따라 소매 투자자들이 주목하고 있는 3가지 주식",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796429742,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c26ac3cc1f8fb174b7792382adc51fcd8eb2f6e275fc168ee4ffb82341c994d6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "7e894cfe4a9b3297d964",
          "headline": "S&P 500, Nasdaq은 Nvidia 약점으로 인해 하락 마감하고 Quantum 보안 위험은 Bitcoin을 압박합니다 — NVDA, TSLA, IBM, ANT In Focus",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796425088,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cf3153a64c2245f177d96aea2b918b6be95aed7f2b61a01d7ca654d62aeb87c4",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "956c7cfcdb3061fecdc5",
          "headline": "오늘, 12월 4일 주식 시장: OpenAI 수익이 500억 달러 가까이 정체된 보고서 이후 Oracle 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796422639,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97f834832f96c29dce8bbf9733d404a4a4c38c956beec823ceef75bb37b3bac7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "6dab386d7ff93815ba2b",
          "headline": "63세에 그는 401(k)에서 $800,000를 스포츠팀 기금으로 옮깁니다. 팀은 20년 동안 S&P 500을 이겼습니다. 관리자 수수료를 제외하고 일반 S&P 500 펀드를 통해 10년 동안 181,000달러 더 많은 수익을 남김",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796414576,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36d1a475eb8f994a9dab7dce3fe829f92188799d7b50be78dc692ef9f081d292",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "8645970740fad5c4c515",
          "headline": "수십억 개의 AI 푸시 이후 메타 플랫폼(META)이 합리적인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796411736,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46f21e43ebe45514dff689d4bc617e4e1fe665a81c2473dc92844b9cdbfbda5d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 39,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796519820,
      "signal": "우호적 변화",
      "netScore": 8.67,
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
          "eventId": "5b0c5e435d54c539c3a4",
          "headline": "OpenAI에 대한 Oracle의 투자가 무엇으로 입증될 수 있는지에 대해 'Big Short' 투자자인 Steve Eisman은 '비즈니스 역사상 최악의 결정 중 하나'라고 말합니다. 주가는 202년 이후 처음으로 100달러 아래로 마감됐다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796519820,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=44d309c1e7977d48006e8ab96f375616060b79d69ac75edf9bfe14474273d873",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "3514d671094c80937c06",
          "headline": "Bloom Energy(BE)는 스칸듐 공급망 공개에 대해 조사를 받고 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796483640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d03c8b69603c18cbcfe5622d31f0ece9eeb4c4d92a4aa0866eaa8e8abc7858ec",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "7ce9750074892d981654",
          "headline": "Amazon은 자체 칩에서 완전히 실행되는 Frontier AI 모델을 출시했습니다. Nvidia 투자자에게 이것이 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796480462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ba9e252bacdd65c4d56a5ee94da862d45686162b3250642951994e098db6986",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "4cf389720cfef487a5c2",
          "headline": "Nvidia 주식의 대안을 찾는 투자자를 위한 3가지 AI 인프라 주식",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796454882,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5c42049fa0e67f0133806ada0f541b6eaf8bd578b51e40660405e99b910353a8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "3b6ddc4c5dc604c11f04",
          "headline": "GE Vernova, 가스 계약 전망 상향 조정, 2027년까지 2,500억 달러 잔고 예상",
          "eventLabel": "실적 전망 변경",
          "publishedAt": 1796454730,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d8eaac4bb41d0ab502f2e31a2194233bfef996147fb44619fa07cc5b782ef6bf",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 2
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "f216f9dc269013770734",
          "headline": "TSMC가 애리조나 칩 증설을 확장함에 따라 소매 투자자들이 주목하고 있는 3가지 주식",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796429742,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c26ac3cc1f8fb174b7792382adc51fcd8eb2f6e275fc168ee4ffb82341c994d6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "969c67084bd9633f7454",
          "headline": "Core Scientific CEO는 신용 시장 강화, AMD 거래 자금 조달, CoreWeave 신용 위험에 대해 연설합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796423532,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0e168d2a16cda273354bb191d57e4e2e423db60a6d2a2038610e51b6d5ec8b5d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "956c7cfcdb3061fecdc5",
          "headline": "오늘, 12월 4일 주식 시장: OpenAI 수익이 500억 달러 가까이 정체된 보고서 이후 Oracle 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796422639,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97f834832f96c29dce8bbf9733d404a4a4c38c956beec823ceef75bb37b3bac7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "fa959f01859d42caddce",
          "headline": "AMD 주식은 사상 최고치에서 약 30% 하락했습니다. 이제 패배한 AI 거인을 매수할 시간인가?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796417582,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=484b4bbb6c8bd539d0d7d55672387addbc915d48343666b5bff45de55a4b499d",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6dab386d7ff93815ba2b",
          "headline": "63세에 그는 401(k)에서 $800,000를 스포츠팀 기금으로 옮깁니다. 팀은 20년 동안 S&P 500을 이겼습니다. 관리자 수수료를 제외하고 일반 S&P 500 펀드를 통해 10년 동안 181,000달러 더 많은 수익을 남김",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796414576,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36d1a475eb8f994a9dab7dce3fe829f92188799d7b50be78dc692ef9f081d292",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "8645970740fad5c4c515",
          "headline": "수십억 개의 AI 푸시 이후 메타 플랫폼(META)이 합리적인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796411736,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46f21e43ebe45514dff689d4bc617e4e1fe665a81c2473dc92844b9cdbfbda5d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "1fdf80c77dbef0e45f84",
          "headline": "오늘 Advanced Micro Devices 주식이 하락한 이유",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796409302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=053a4ec902b1c28c1753e659b8f25d49feed417d0626d2d58da9617ce7ae5b51",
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
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796499326,
      "signal": "주의 강화",
      "netScore": -3.08,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.05,
          "level": "우호적"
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
          "score": -1.4,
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
          "eventId": "246334d74c9981cced48",
          "headline": "OpenAI의 보고된 매출 부진으로 Oracle, Broadcom 및 Microsoft가 하락했습니다. 이들의 배당금은 얼마나 안전한가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796499326,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d0679cd5b97f125ea77f517687be5a79ac4d5b05988e4fd80fc678cac02f3448",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "67217696e9e2a7da3efd",
          "headline": "Broadcom vs. Marvell Technology: 향후 5년간 보유하기에 더 나은 맞춤형 ASIC 주식은 무엇입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796492102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c24c9c0b22c38eb4b7d238b556fb9f8ae522ca54eafe27586ef021b5b6ecb7dc",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796540663,
      "signal": "주의 강화",
      "netScore": -6.09,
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
          "score": -2.62,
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
          "eventId": "5198fa789a6abd26234d",
          "headline": "QUALCOMM: 장기 투자자를 위한 3가지 주요 시사점",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796540663,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=888015204c4f707ae4033cd1fbd87b711a2951d92e2f6d6c06ef81f8e29c0a0f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1c8c39eec9d260ad8de3",
          "headline": "Dan Ives는 Apple을 \"단일 Best Buy Here\"라고 부릅니다. 제공해야 할 사항은 다음과 같습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796538462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb6b95fdd7e5cad62b1eeced5068681f067f883a068e61f219da632f53703dea",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "스마트폰 수요가 줄면 고객 칩 수요에 부담"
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
          "reason": "스마트폰 수요가 줄면 고객 칩 수요에 부담"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796316720,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796492102,
      "signal": "주의 강화",
      "netScore": -4.92,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.27,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.02,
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
          "score": -4.2,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.85,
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
          "eventId": "67217696e9e2a7da3efd",
          "headline": "Broadcom vs. Marvell Technology: 향후 5년간 보유하기에 더 나은 맞춤형 ASIC 주식은 무엇입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796492102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c24c9c0b22c38eb4b7d238b556fb9f8ae522ca54eafe27586ef021b5b6ecb7dc",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "80d3ee240cea901b399f",
          "headline": "Marvell 주식은 6월 이후 1,400억 달러 이상 하락했습니다. 무엇이 잘못되었나요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796481602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d76ffbca0bea8f531d4a4e0726e9496c570bc94ec8d1ca2357b96c5ff2414026",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1e0bf7309a34f2662e34",
          "headline": "Jim Cramer는 Marvell의 Lumentum 거래를 \"내가 본 것 중 최악의 거래 중 하나\"라고 부릅니다. Marvell의 자체 예측이 이유를 설명합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796433390,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e98c61021d86733c5f02c3ce37f483d28fa403edb8107047b15648dd3466f961",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "bab021c34bf38a23facd",
          "headline": "Jim Cramer는 Marvell의 Lumentum 거래를 \"내가 본 것 중 최악의 거래 중 하나\"라고 부릅니다. Marvell의 자체 예측이 이유를 설명합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796433390,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e98c61021d86733c5f02c3ce37f483d28fa403edb8107047b15648dd3466f961",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 14,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796403865,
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
          "score": -0.7,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796433602,
      "signal": "주의 강화",
      "netScore": -3.99,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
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
          "score": -2.1,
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
          "eventId": "6e2d7059574998f7551a",
          "headline": "마이크론 대 대만 반도체: Capex 슈퍼사이클은 두 가지 모두에 충분합니다. 여기 Better Buy가 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796433602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b827280c035f05446c5f53253bd94760c0c174d3320a3a833b4beaf70f5dc9b9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f216f9dc269013770734",
          "headline": "TSMC가 애리조나 칩 증설을 확장함에 따라 소매 투자자들이 주목하고 있는 3가지 주식",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796429742,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c26ac3cc1f8fb174b7792382adc51fcd8eb2f6e275fc168ee4ffb82341c994d6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796447984,
      "signal": "중립·확인 대기",
      "netScore": 0.84,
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
          "score": -0.7,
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
          "eventId": "05116c64f48264d99788",
          "headline": "Musk의 Terafab에는 100개의 EUV 기계가 필요할 수 있습니다. ASML은 이를 \"너무 야심적\"이라고 봅니다. 그렇지 않은 경우 장점은 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796447984,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=787b77ccd804f72c428c9de990a191aa236f5b369e65a0352e27149c015ea189",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1796565654.5518699,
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
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796497592,
      "signal": "주의 강화",
      "netScore": -2.22,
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
          "eventId": "e80f9e30b11a76b2d508",
          "headline": "Lam Research는 한 달 동안 11% 하락했습니다. TSMC CEO, 고객에게 \"더 이상 공유할 웨이퍼 없다\"",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796497592,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=182b4f74b370ad07add46399b406fb6e3fceb27287a27d3c6bda45964e817430",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1796565654.5518699,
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
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796548636,
      "signal": "우호적 변화",
      "netScore": 7.08,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.92,
          "level": "우호적"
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
          "eventId": "4b04939f20369cebc2eb",
          "headline": "MU, SNDK 가치는 분석가들이 메모리 붕괴에 베팅함에 따라 하락합니다 - Beth Kindig가 월스트리트가 틀릴 수 있는 이유를 설명합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796548636,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9e9543dcc16ec30daa6bcada2883187ac7aecca73aa244c714d34c9945c54853",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1c8c39eec9d260ad8de3",
          "headline": "Dan Ives는 Apple을 \"단일 Best Buy Here\"라고 부릅니다. 제공해야 할 사항은 다음과 같습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796538462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb6b95fdd7e5cad62b1eeced5068681f067f883a068e61f219da632f53703dea",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리 ASP와 이익률 개선 가능성"
        },
        {
          "eventId": "5b0c5e435d54c539c3a4",
          "headline": "OpenAI에 대한 Oracle의 투자가 무엇으로 입증될 수 있는지에 대해 'Big Short' 투자자인 Steve Eisman은 '비즈니스 역사상 최악의 결정 중 하나'라고 말합니다. 주가는 202년 이후 처음으로 100달러 아래로 마감됐다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796519820,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=44d309c1e7977d48006e8ab96f375616060b79d69ac75edf9bfe14474273d873",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "3514d671094c80937c06",
          "headline": "Bloom Energy(BE)는 스칸듐 공급망 공개에 대해 조사를 받고 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796483640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d03c8b69603c18cbcfe5622d31f0ece9eeb4c4d92a4aa0866eaa8e8abc7858ec",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "b686d4d9fa1f9d4f4a5c",
          "headline": "Micron의 사장은 2000년에 \"10~15개\"의 DRAM 경쟁사가 있었다고 말했습니다. 이제 2개가 되었습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796483170,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=93000e66ffa808fddc79546554bfa1c90e284274113491c2e8ba16a47ba12932",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7ce9750074892d981654",
          "headline": "Amazon은 자체 칩에서 완전히 실행되는 Frontier AI 모델을 출시했습니다. Nvidia 투자자에게 이것이 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796480462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ba9e252bacdd65c4d56a5ee94da862d45686162b3250642951994e098db6986",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "4cf389720cfef487a5c2",
          "headline": "Nvidia 주식의 대안을 찾는 투자자를 위한 3가지 AI 인프라 주식",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796454882,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5c42049fa0e67f0133806ada0f541b6eaf8bd578b51e40660405e99b910353a8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "3b6ddc4c5dc604c11f04",
          "headline": "GE Vernova, 가스 계약 전망 상향 조정, 2027년까지 2,500억 달러 잔고 예상",
          "eventLabel": "실적 전망 변경",
          "publishedAt": 1796454730,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d8eaac4bb41d0ab502f2e31a2194233bfef996147fb44619fa07cc5b782ef6bf",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 2
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "530521a24f5c01365032",
          "headline": "Micron은 잊어버리세요: Kioxia의 미국 상장으로 공유 플래시 벤처 지분 49.9%를 소유한 Sandisk가 인수되었습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796447175,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e481c7ceece8312f8b8bf8f50a68744611d6875841758015aed3748a345c4115",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6e2d7059574998f7551a",
          "headline": "마이크론 대 대만 반도체: Capex 슈퍼사이클은 두 가지 모두에 충분합니다. 여기 Better Buy가 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796433602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b827280c035f05446c5f53253bd94760c0c174d3320a3a833b4beaf70f5dc9b9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f216f9dc269013770734",
          "headline": "TSMC가 애리조나 칩 증설을 확장함에 따라 소매 투자자들이 주목하고 있는 3가지 주식",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796429742,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c26ac3cc1f8fb174b7792382adc51fcd8eb2f6e275fc168ee4ffb82341c994d6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "956c7cfcdb3061fecdc5",
          "headline": "오늘, 12월 4일 주식 시장: OpenAI 수익이 500억 달러 가까이 정체된 보고서 이후 Oracle 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796422639,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97f834832f96c29dce8bbf9733d404a4a4c38c956beec823ceef75bb37b3bac7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 34,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796548636,
      "signal": "중립·확인 대기",
      "netScore": 0.0,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "eventId": "4b04939f20369cebc2eb",
          "headline": "MU, SNDK 가치는 분석가들이 메모리 붕괴에 베팅함에 따라 하락합니다 - Beth Kindig가 월스트리트가 틀릴 수 있는 이유를 설명합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796548636,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9e9543dcc16ec30daa6bcada2883187ac7aecca73aa244c714d34c9945c54853",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "530521a24f5c01365032",
          "headline": "Micron은 잊어버리세요: Kioxia의 미국 상장으로 공유 플래시 벤처 지분 49.9%를 소유한 Sandisk가 인수되었습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796447175,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e481c7ceece8312f8b8bf8f50a68744611d6875841758015aed3748a345c4115",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ae801631b35e623d9d81",
          "headline": "NAND 경고가 마이크론을 강타했습니다. 그 대통령은 기억이 균형을 이루는 \"시간을 보지 않는다\"고 말했습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796431817,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90d3bd87c57d51f9ba33a0ec48cecd86765b46aef16889a3893065997e5c0857",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796538462,
      "signal": "주의 강화",
      "netScore": -2.38,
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
          "eventId": "1c8c39eec9d260ad8de3",
          "headline": "Dan Ives는 Apple을 \"단일 Best Buy Here\"라고 부릅니다. 제공해야 할 사항은 다음과 같습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796538462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb6b95fdd7e5cad62b1eeced5068681f067f883a068e61f219da632f53703dea",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리·스토리지 가격 강세 수혜 가능성"
        },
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
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796309041,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "COHR": {
      "ticker": "COHR",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796332327,
      "signal": "중립·확인 대기",
      "netScore": 0.93,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796492102,
      "signal": "우호적 변화",
      "netScore": 2.58,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.27,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.02,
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
          "eventId": "67217696e9e2a7da3efd",
          "headline": "Broadcom vs. Marvell Technology: 향후 5년간 보유하기에 더 나은 맞춤형 ASIC 주식은 무엇입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796492102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c24c9c0b22c38eb4b7d238b556fb9f8ae522ca54eafe27586ef021b5b6ecb7dc",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1e0bf7309a34f2662e34",
          "headline": "Jim Cramer는 Marvell의 Lumentum 거래를 \"내가 본 것 중 최악의 거래 중 하나\"라고 부릅니다. Marvell의 자체 예측이 이유를 설명합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796433390,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e98c61021d86733c5f02c3ce37f483d28fa403edb8107047b15648dd3466f961",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bab021c34bf38a23facd",
          "headline": "Jim Cramer는 Marvell의 Lumentum 거래를 \"내가 본 것 중 최악의 거래 중 하나\"라고 부릅니다. Marvell의 자체 예측이 이유를 설명합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796433390,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e98c61021d86733c5f02c3ce37f483d28fa403edb8107047b15648dd3466f961",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796454730,
      "signal": "우호적 변화",
      "netScore": 6.44,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.5,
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
          "eventId": "3b6ddc4c5dc604c11f04",
          "headline": "GE Vernova, 가스 계약 전망 상향 조정, 2027년까지 2,500억 달러 잔고 예상",
          "eventLabel": "실적 전망 변경",
          "publishedAt": 1796454730,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d8eaac4bb41d0ab502f2e31a2194233bfef996147fb44619fa07cc5b782ef6bf",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d573ea70c243473ae5fd",
          "headline": "GE Vernova 주가는 Redburn이 가스 터빈 공급 과잉을 경고하면서 6.73% 하락했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796410405,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cb6c0ac193bbfda0905a731f0c33aac67b9532b4a37aa9ba4a1f77ad602013a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796517910,
      "signal": "우호적 변화",
      "netScore": 2.45,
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
          "eventId": "ad7495ecb887b96ef389",
          "headline": "Constellation의 Google 거래는 규모가 큽니다. 최초의 전력 추가는 아직 수년 남았습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796517910,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=57155bd4d9fa0a817381740354d2733160caad2504d0a4a103540bbdc1800fab",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ebab6fb3c1faa747f095",
          "headline": "Oklo 대 Constellation: 새로운 원자로를 건설할 것인가, 아니면 기존 원자로를 소유할 것인가? 어떤 핵 베팅이 더 안전한가요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796510462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f915cf91805ce3e0369b1d125b7025cc5014786d2b18af35f7bbaefc916567f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "VST": {
      "ticker": "VST",
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796318100,
      "signal": "우호적 변화",
      "netScore": 2.09,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1796565654.5518699,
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
      "updatedAt": 1796565654.5518699,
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
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796310000.0,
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
      "evidence": [
        {
          "eventId": "9d462297a8390cdca92a",
          "headline": "HUBB SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1796310000.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000119312526488507/d80607d8k.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "VRT": {
      "ticker": "VRT",
      "updatedAt": 1796565654.5518699,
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
      "updatedAt": 1796565654.5518699,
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
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796301225,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "EME": {
      "ticker": "EME",
      "updatedAt": 1796565654.5518699,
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
      "updatedAt": 1796565654.5518699,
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
      "updatedAt": 1796565654.5518699,
      "dataAsOf": 1796502902,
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
          "eventId": "accf5dd994da37b403a0",
          "headline": "Elon Musk의 SpaceX는 Bloom Energy 투자자들에게 낙관적인 43억 가지 이유를 제공했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796502902,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a45c38d07f1049392774f3844847ccaa38af166a7565b9b42b8d6bcb9b6bf8af",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3514d671094c80937c06",
          "headline": "Bloom Energy(BE)는 스칸듐 공급망 공개에 대해 조사를 받고 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796483640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d03c8b69603c18cbcfe5622d31f0ece9eeb4c4d92a4aa0866eaa8e8abc7858ec",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    }
  }
};
