// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1796675914.3233004,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796622213,
      "signal": "주의 강화",
      "netScore": -6.16,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.35,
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
          "eventId": "8ab01f4e41de313a1657",
          "headline": "MSFT는 6년 만에 최악의 한 주를 보냈습니다: CEO Satya Nadella, 저렴한 AI 추진",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796622213,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cb855f37f58868aa13f697c808450f1a4253573c66b7a229a93d5e287a0b54c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "14ee45f12bc84164b09a",
          "headline": "머스크는 Anthropic의 창립자들이 \"합당한 이유 때문에 Sam Altman을 신뢰하지 않았기 때문에\" OpenAI를 떠났다고 말했습니다. 마이크로소프트, OpenAI 지원",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796591118,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=84c8996a70dbcebb330f9798289bccbf7fb7115ecd70193e556ab3698373e4b3",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796665528,
      "signal": "주의 강화",
      "netScore": -10,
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
          "score": -4.9,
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
          "eventId": "c5c1611e963025cb2e79",
          "headline": "대만 반도체 대 Broadcom: 하나의 병목 현상으로 맞춤형 AI 칩과 파운드리 규모가 분리됩니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796665528,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=44c29588dd86bc1425f1bec164d3a859581bf9516a0df34d4d218d3eaa55aa35",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1d366b71ed06e675b3a8",
          "headline": "애플 대 알파벳: 2027년을 앞두고 억만장자들이 하나를 사고 다른 하나를 팔고 있다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796664002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2f4a50050d666283b7a1d5429b466a82b9722098129c4ecd072a606bf223bf4e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "cfed8c66048905723be5",
          "headline": "알파벳은 3개월 만에 16% 급락했지만 존경받는 월스트리트 팀은 향후 12개월 동안 60%의 상승을 기록할 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796658301,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf78d81df537337034dcd6596e14c87b0b11388ff75b692de790517aca18fa78",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ac1df9b2e58b9e64f5b8",
          "headline": "Arm Stock은 5분기 연속 20% 이상의 성장을 이룬 후 또 다른 큰 해를 맞이할 수 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796655852,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dc43d072a8d289b1258490488c0a1eab3113d227b1102ed0acae2dd5c0709dc8",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "df264a234425e334ef53",
          "headline": "GE Vernova 주식은 기록 대비 33% 하락했습니다. 딥을 매수할 시간인가?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796655151,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3b3e174f1de289e25f352cfe2d6526a49c68d29c8bde9f3b572432c4afd10b59",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "63c32cac890995a48805",
          "headline": "암 재고는 고점 대비 64% 하락했습니다. 딥을 매수할 시간인가?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796652798,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3b5d7f7440416962b8cb34a71896116aa97e3f36ea7511a9ab0e2220924c6e77",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "101709c0d0528c9fe026",
          "headline": "CEG 주식 하락이 매수 기회인가?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796641490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8252299e0828a19962cccf376fb8188b53eb588870b32c8fd9eb4675e762c9b4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "96723a5ea4d2e30f641a",
          "headline": "'나는 당신을 그 직장에서 쫓아내고 아마도 뉴욕시에서 쫓아낼 것입니다': 데이브 램지(Dave Ramsey)가 시간당 21달러를 버는 31세 아마존 운전자에게",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796635997,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc72cd3618aee3dfd3e1b362c33ac7bd83aa2146f465463becb784470e0ccd01",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "60307d35396d4fdee3e1",
          "headline": "AWS CEO는 개방형 가중치 모델에서 워크로드의 \"50~90%\"를 확인합니다. Amazon과 Alphabet에 좋은 소식입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796570481,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dd08237f17abb27399974d657da3fedcc754dbca39d269d249fc60deea887a17",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 15,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796641490,
      "signal": "주의 강화",
      "netScore": -8.82,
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
          "eventId": "101709c0d0528c9fe026",
          "headline": "CEG 주식 하락이 매수 기회인가?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796641490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8252299e0828a19962cccf376fb8188b53eb588870b32c8fd9eb4675e762c9b4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "60307d35396d4fdee3e1",
          "headline": "AWS CEO는 개방형 가중치 모델에서 워크로드의 \"50~90%\"를 확인합니다. Amazon과 Alphabet에 좋은 소식입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796570481,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dd08237f17abb27399974d657da3fedcc754dbca39d269d249fc60deea887a17",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8ea7de66cee1326d5ede",
          "headline": "제프 베조스는 2026년 최고치를 기록한 날 아마존 주식을 매도했습니다. 그의 지분은 이후 260억 달러 손실을 입었습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796565060,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b5f36ba7416650c305f607f0b7d2b7fe6281a7aff8ee6f2ab5a436bc129fdd2c",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796656958,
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
          "eventId": "b70886e7d98281659816",
          "headline": "GEV 주식은 JPMorgan에서 다운 그레이드됩니다 — 분석가는 가치 평가에 대한 우려를 표명합니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796656958,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=70bf622d40e540d4764e21e5abd87238aa9ec5dfda7b46e97d9495f6ff848e14",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796664002,
      "signal": "주의 강화",
      "netScore": -9.53,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.4,
          "level": "주의"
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
          "eventId": "1d366b71ed06e675b3a8",
          "headline": "애플 대 알파벳: 2027년을 앞두고 억만장자들이 하나를 사고 다른 하나를 팔고 있다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796664002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2f4a50050d666283b7a1d5429b466a82b9722098129c4ecd072a606bf223bf4e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "47a45d2eb6beba955f2c",
          "headline": "Morgan Stanley가 '와일드카드' Apple 주식보다 잘 알려지지 않은 AI 공급업체를 선호하는 이유",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796662980,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=daa7ae7ed636fc393f9a1805e43a8be6777c9cd0a7042e1c6f5b693dba849bed",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bbbcd95129d3a960bfbd",
          "headline": "지갑 소송에서 애플의 책략",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796657940,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e246bcca4b06d1453a09d13dfcc3470c1934de65fea27ca037708c466b6a877",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "5bf685cf364d4a4df792",
          "headline": "Apple 대 ASML: 2027년에는 어떤 주식을 구매하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796584699,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c2f7c18f4f94611b72ae048985812113450ccd4d33aebb3aa6c127bcbb217871",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "593a158f44998ffc86cd",
          "headline": "Apple(AAPL), 출시 후 6주 만에 iPhone Duo 수리 부품 부족 직면",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796569768,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fe089e025c0631859cd82814813666062523afbe1e0851c502e5313bdde4f093",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796666039,
      "signal": "주의 강화",
      "netScore": -10,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -3.67,
          "level": "주의"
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
          "eventId": "e8d46d90d02f03fbf9c0",
          "headline": "Tesla, GM 공급업체 LG 에너지, 사이버 공격으로 생산 중단 후 재설정",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796666039,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5b3d5e7fe28a7df1cd5b95bd029a2f7df961d9eb759c32300e1c7ef2d2d30ab9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b70886e7d98281659816",
          "headline": "GEV 주식은 JPMorgan에서 다운 그레이드됩니다 — 분석가는 가치 평가에 대한 우려를 표명합니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796656958,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=70bf622d40e540d4764e21e5abd87238aa9ec5dfda7b46e97d9495f6ff848e14",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3522f9474b4927fb9abb",
          "headline": "SpaceX 합병 후 Tesla 주식의 가치는 다음과 같습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796634602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c6db4bf5292388b378f117e6c2d8217c06b9429d41b6220fa07c344acdab568",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bb43f344ae9b81acd8fe",
          "headline": "Bernstein, Micron 등급 인하",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796634474,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=101d035b1b2967d5a802c8705249c8c032da69c2d1ae4ec03cc19440319b74cd",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5f5fc4459a1233977caf",
          "headline": "Nvidia가 직기를 위험에 빠뜨리면서 Jensen Huang이 워싱턴으로 돌아왔습니다; Adobe와 Broadcom의 수익으로 투자자의 관심을 끌 수 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796630837,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=178ab4700014351039903ad3fe139a8b35e35d1d8f9d883d834299e1f7468547",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c86cf69908bd2a95792e",
          "headline": "삼성과 SK 하이닉스는 더 비싼 부품에 직면한 것으로 알려졌습니다. 중국의 마이크론 라이벌이 AI 메모리 수율 추정치를 능가했습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796630765,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1477fdc24dacfc9b9b28f7dbde3c7007f040c4bc9898431e35873fb79c83d05b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aa062cd6d84276a1148d",
          "headline": "지난 주 PANW, CRWD, SNDK, MU를 능가한 후 BE 주식 하락 — Morningstar는 52%의 하락세를 보았지만 소매업체는 하락세를 '매수'라고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796630350,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8c25e3002b8fce6cac89c590f0c7fdfd680d23787825959f6c3d08f503efbfb1",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8ab01f4e41de313a1657",
          "headline": "MSFT는 6년 만에 최악의 한 주를 보냈습니다: CEO Satya Nadella, 저렴한 AI 추진",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796622213,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cb855f37f58868aa13f697c808450f1a4253573c66b7a229a93d5e287a0b54c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9a28eafd5560c6eb40b2",
          "headline": "NVDA 대. AMD: 이 분석가가 Nvidia가 AMD에 비해 AI 칩 우위를 유지한다고 보는 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796620549,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=63cc0d5844afdb7ca48992edd3d3ed072d110e0312ab38caf8c1e603c1d81a77",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "858899a911cc78e14d3f",
          "headline": "TSLA SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1796569200.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1318605/000162828026077532/tsla-20261207.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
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
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 18,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796664122,
      "signal": "주의 강화",
      "netScore": -4.27,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.22,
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
          "score": -2.1,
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
          "eventId": "a09071dcc0831e565988",
          "headline": "오라클 주식이 100달러 아래로 하락: 포기하기에는 너무 저렴합니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796664122,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ae63becf760c960909ed5258f696a9fe80c01d09948931d68af26455f1a6be14",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "640f25413975300f13c9",
          "headline": "맞춤형 AI 가속기 시장 전망은 Marvell과 Qualcomm이 2차 소스 좌석에 대한 하이퍼스케일러 주식 보증을 부여함에 따라 2025년 157억 달러에서 2030년까지 2,330억 달러로 성장할 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796659080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3a973e419523839f245bd9e56734d962dfc673749aacba2fc8bb6b2750a5450a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "클라우드 수요와 자본 부담 동시 확대"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796429232,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796634000,
      "signal": "중립·확인 대기",
      "netScore": 0.31,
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
          "score": 0.0,
          "level": "중립"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": -0.52,
          "level": "중립"
        },
        "competitiveRisk": {
          "label": "경쟁 심화 리스크",
          "score": -1.05,
          "level": "주의"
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
          "eventId": "c8868a4bac29406148ed",
          "headline": "Palantir의 영국 라이벌, Schroders의 지원을 받아 3천만 달러 자금 조달 계약",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1796634000,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b295e4b1ca6f925f7bfec305cb06913ddb34998c9c1b89ce00ccd57880bb0c28",
          "factorChanges": {
            "competitiveRisk": -2,
            "customerConcentration": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "520f0280c9adf7a5dc41",
          "headline": "Palantir의 3억 달러 폴란드 거래로 월스트리트가 놓치고 있는 것이 무엇인지 드러날 수 있음",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796570700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=14a46f8c8e4b07447dc65c419da04dbab07af1d1f7d3c70f7944e8e2ed22a89d",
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
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796665770,
      "signal": "우호적 변화",
      "netScore": 2.61,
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
          "score": -2.98,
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
          "score": 4.55,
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
          "eventId": "3de72e930347badb1680",
          "headline": "Broadcom 주식은 217억 달러 규모의 AI 테스트 이틀 전에 3.75% 하락했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796665770,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6fa7996466d90b62cb036ea90db935a0054d30bb0638f64195882b3a5edda249",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "6a26dcef4742cf093c81",
          "headline": "오늘, 12월 7일 주식 시장: Nvidia의 문제가 심화되고 Tesla가 SpaceX 합병 낙진으로 인해 10% 급락하면서 Nasdaq은 하락했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796665459,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f9d9d0438371ca2fc2be865d45c712f9b6fe699c7fc14e052fb1a71a6e9fd1c6",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "18ed0108d09cac05523f",
          "headline": "Nvidia 주식 1,000달러 대 AMD 1,000달러: 2030년까지 어느 쪽의 가치가 더 높아질 수 있을까요?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796664796,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b6119184188ce0ff8d276995c9d38490d7abecde6978233cb438302865dd54a9",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1d366b71ed06e675b3a8",
          "headline": "애플 대 알파벳: 2027년을 앞두고 억만장자들이 하나를 사고 다른 하나를 팔고 있다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796664002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2f4a50050d666283b7a1d5429b466a82b9722098129c4ecd072a606bf223bf4e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "640f25413975300f13c9",
          "headline": "맞춤형 AI 가속기 시장 전망은 Marvell과 Qualcomm이 2차 소스 좌석에 대한 하이퍼스케일러 주식 보증을 부여함에 따라 2025년 157억 달러에서 2030년까지 2,330억 달러로 성장할 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796659080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3a973e419523839f245bd9e56734d962dfc673749aacba2fc8bb6b2750a5450a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "520ffa995b9882b597f2",
          "headline": "미국 하이퍼스케일러 원자력 오프테이크 시장은 Constellation Energy와 PSEG가 나머지 판매 가능한 공급량을 모두 보유함에 따라 2026년 79억 달러에서 2036년까지 198억 달러로 성장할 것으로 예측됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796657700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=80efbc1677c52e78b2f15526d36643e0ad3e1e4e3e0adbbc005d4cc685cb86dd",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "6fe95cc6fdb96a482c19",
          "headline": "데이터 센터 액체 냉각 시장 예측은 2026년 63억 달러에서 2032년까지 149억 5천만 달러로 성장할 것입니다(Vertiv, Schneider Electric, CoolIT Systems 및 기타 31개 주요 기업 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796655000,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ac52f128f69173c00443cae703c40d93fd89da672bdca7b6dc7b044b7803ff1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "7c440df51a54ff51c6d0",
          "headline": "Nvidia의 제출 누락으로 AI Optics가 타격을 입으면서 Coherent가 9% 하락: Citi는 \"거버넌스 및 규정 준수 오버행\"을 표시",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796653972,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d239c570bf305bd7938469f61edc186470fd43622e2002cf7870d083823eeda0",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f093adf27a2288ec2c9b",
          "headline": "Lumentum과 Marvell, 거래 방어, 비용 시너지 효과 및 AI 수요 10억 달러 지적",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796649148,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f79216337654713ebae2f1b528784ede23304a62251c5bf3c8432afacb3cd78",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "5f5fc4459a1233977caf",
          "headline": "Nvidia가 직기를 위험에 빠뜨리면서 Jensen Huang이 워싱턴으로 돌아왔습니다; Adobe와 Broadcom의 수익으로 투자자의 관심을 끌 수 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796630837,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=178ab4700014351039903ad3fe139a8b35e35d1d8f9d883d834299e1f7468547",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8ab01f4e41de313a1657",
          "headline": "MSFT는 6년 만에 최악의 한 주를 보냈습니다: CEO Satya Nadella, 저렴한 AI 추진",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796622213,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cb855f37f58868aa13f697c808450f1a4253573c66b7a229a93d5e287a0b54c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9a28eafd5560c6eb40b2",
          "headline": "NVDA 대. AMD: 이 분석가가 Nvidia가 AMD에 비해 AI 칩 우위를 유지한다고 보는 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796620549,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=63cc0d5844afdb7ca48992edd3d3ed072d110e0312ab38caf8c1e603c1d81a77",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 38,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796665770,
      "signal": "우호적 변화",
      "netScore": 5.2,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -3.85,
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
          "eventId": "3de72e930347badb1680",
          "headline": "Broadcom 주식은 217억 달러 규모의 AI 테스트 이틀 전에 3.75% 하락했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796665770,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6fa7996466d90b62cb036ea90db935a0054d30bb0638f64195882b3a5edda249",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "1d366b71ed06e675b3a8",
          "headline": "애플 대 알파벳: 2027년을 앞두고 억만장자들이 하나를 사고 다른 하나를 팔고 있다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796664002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2f4a50050d666283b7a1d5429b466a82b9722098129c4ecd072a606bf223bf4e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "cb7602b960b496d81a6c",
          "headline": "AMD 대 Dell: 하나는 폭발적인 AI 성장을 제공하고 다른 하나는 저렴한 가치를 제공합니다. 2027년에는 어느 것이 더 나은 구매입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796662163,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=86599b3785d62cabd793b3d472fa4e011cfe21fa72904f27cc4b9de262c7e5f4",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "640f25413975300f13c9",
          "headline": "맞춤형 AI 가속기 시장 전망은 Marvell과 Qualcomm이 2차 소스 좌석에 대한 하이퍼스케일러 주식 보증을 부여함에 따라 2025년 157억 달러에서 2030년까지 2,330억 달러로 성장할 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796659080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3a973e419523839f245bd9e56734d962dfc673749aacba2fc8bb6b2750a5450a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "520ffa995b9882b597f2",
          "headline": "미국 하이퍼스케일러 원자력 오프테이크 시장은 Constellation Energy와 PSEG가 나머지 판매 가능한 공급량을 모두 보유함에 따라 2026년 79억 달러에서 2036년까지 198억 달러로 성장할 것으로 예측됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796657700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=80efbc1677c52e78b2f15526d36643e0ad3e1e4e3e0adbbc005d4cc685cb86dd",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "6fe95cc6fdb96a482c19",
          "headline": "데이터 센터 액체 냉각 시장 예측은 2026년 63억 달러에서 2032년까지 149억 5천만 달러로 성장할 것입니다(Vertiv, Schneider Electric, CoolIT Systems 및 기타 31개 주요 기업 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796655000,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ac52f128f69173c00443cae703c40d93fd89da672bdca7b6dc7b044b7803ff1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "f093adf27a2288ec2c9b",
          "headline": "Lumentum과 Marvell, 거래 방어, 비용 시너지 효과 및 AI 수요 10억 달러 지적",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796649148,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f79216337654713ebae2f1b528784ede23304a62251c5bf3c8432afacb3cd78",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "9a28eafd5560c6eb40b2",
          "headline": "NVDA 대. AMD: 이 분석가가 Nvidia가 AMD에 비해 AI 칩 우위를 유지한다고 보는 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796620549,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=63cc0d5844afdb7ca48992edd3d3ed072d110e0312ab38caf8c1e603c1d81a77",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "81b652af36c910ed2ae2",
          "headline": "AI 헤지펀드가 인텔(INTC)에서 수익을 냈다. 컴백 끝났나요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796605502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cdeaef75853aacf8c4c9379ff1913d011a546fd552df9ea566423ae74ea0a4b0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "cc4f25d9832943189caf",
          "headline": "10년 전 AMD의 1,000달러는 현재 52,889달러의 가치가 있습니다. S&P 500에 1,000달러? 단돈 $3,329",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796604616,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6d7d06a3168e08e0fdae353f4dd67e16e4cd70fbbfe0fc1c9219c910c0107012",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "33441ecb918087c8551d",
          "headline": "억만장자 루이스 베이컨의 무어 캐피탈(Moore Capital)은 2억 600만 달러 규모의 메타 지분을 개설하고 마이크로소프트 주식을 710.9% 인상했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796578439,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=32fc236654bbd696906a928695ebff7869154360ecb378df830f7595d9e07b96",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "1835751bbc7daeecf1a0",
          "headline": "Meta, Reddit 또는 AppLovin? 투자자들이 지금 당장 이 광고 주식 중 2개를 구매하고 싶지만 세 번째는 기다리려는 이유.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796577602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6dcdc53692a21e2d98f80db50a02ec0c3cbd31d6614430c2b2e80621f62113cc",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 33,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796665770,
      "signal": "주의 강화",
      "netScore": -9.87,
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
          "score": -4.02,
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
          "eventId": "3de72e930347badb1680",
          "headline": "Broadcom 주식은 217억 달러 규모의 AI 테스트 이틀 전에 3.75% 하락했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796665770,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6fa7996466d90b62cb036ea90db935a0054d30bb0638f64195882b3a5edda249",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c5c1611e963025cb2e79",
          "headline": "대만 반도체 대 Broadcom: 하나의 병목 현상으로 맞춤형 AI 칩과 파운드리 규모가 분리됩니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796665528,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=44c29588dd86bc1425f1bec164d3a859581bf9516a0df34d4d218d3eaa55aa35",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5f5fc4459a1233977caf",
          "headline": "Nvidia가 직기를 위험에 빠뜨리면서 Jensen Huang이 워싱턴으로 돌아왔습니다; Adobe와 Broadcom의 수익으로 투자자의 관심을 끌 수 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796630837,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=178ab4700014351039903ad3fe139a8b35e35d1d8f9d883d834299e1f7468547",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1be94a5c1b40f20b0b8e",
          "headline": "17개 배당 성장 기업 중 브로드컴, 12월 둘째주에 연간 배당금 인상 발표 예정",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796617290,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=890a67a2af0f205f2f359e4392a0cae23acfea5cf642d36ae6008bb7e509bac6",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796659080,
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
          "score": -2.45,
          "level": "주의"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -4.37,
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
          "eventId": "640f25413975300f13c9",
          "headline": "맞춤형 AI 가속기 시장 전망은 Marvell과 Qualcomm이 2차 소스 좌석에 대한 하이퍼스케일러 주식 보증을 부여함에 따라 2025년 157억 달러에서 2030년까지 2,330억 달러로 성장할 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796659080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3a973e419523839f245bd9e56734d962dfc673749aacba2fc8bb6b2750a5450a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bb43f344ae9b81acd8fe",
          "headline": "Bernstein, Micron 등급 인하",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796634474,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=101d035b1b2967d5a802c8705249c8c032da69c2d1ae4ec03cc19440319b74cd",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c86cf69908bd2a95792e",
          "headline": "삼성과 SK 하이닉스는 더 비싼 부품에 직면한 것으로 알려졌습니다. 중국의 마이크론 라이벌이 AI 메모리 수율 추정치를 능가했습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796630765,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1477fdc24dacfc9b9b28f7dbde3c7007f040c4bc9898431e35873fb79c83d05b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9a28eafd5560c6eb40b2",
          "headline": "NVDA 대. AMD: 이 분석가가 Nvidia가 AMD에 비해 AI 칩 우위를 유지한다고 보는 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796620549,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=63cc0d5844afdb7ca48992edd3d3ed072d110e0312ab38caf8c1e603c1d81a77",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "595e0109368aefec7883",
          "headline": "Qualcomm: 극도의 AI 칩 불확실성과 마진 압박 우려",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796598127,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bd59b20dbd58ce77d1fce680e538bc618d2862bc8e1446d0e2df69149857eb52",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a9f9488b187ef306008b",
          "headline": "Qualcomm은 하이퍼스케일러에서 AI 데이터 센터 수익을 추가하고 있지만 주가는 여전히 저평가되어 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796546700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9dbe7e49c1cb7b9a780abf632ca8ec917664a3ed6a61ad52579eeaa7d55fc619",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
          "eventId": "7d5608ae75bf0024ec74",
          "headline": "MOD 주식은 150억 달러 규모의 삼성 인수 보고서에서 시간외 급등",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796424753,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2fbf4e845fb6126ed10b542f3fb62b275de6ac2d0e832df6f81d63bf99c1fda8",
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
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1796675914.3233004,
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
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796659080,
      "signal": "주의 강화",
      "netScore": -8.48,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.57,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -4.9,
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
          "score": -4.2,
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
          "eventId": "640f25413975300f13c9",
          "headline": "맞춤형 AI 가속기 시장 전망은 Marvell과 Qualcomm이 2차 소스 좌석에 대한 하이퍼스케일러 주식 보증을 부여함에 따라 2025년 157억 달러에서 2030년까지 2,330억 달러로 성장할 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796659080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3a973e419523839f245bd9e56734d962dfc673749aacba2fc8bb6b2750a5450a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f093adf27a2288ec2c9b",
          "headline": "Lumentum과 Marvell, 거래 방어, 비용 시너지 효과 및 AI 수요 10억 달러 지적",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796649148,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f79216337654713ebae2f1b528784ede23304a62251c5bf3c8432afacb3cd78",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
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
          "eventId": "4a072a2c70e280c92b1c",
          "headline": "Marvell의 Lumentum 거래는 위험을 감수할 가치가 있나요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796397680,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9213c2d210d8e37b095ee750fb950deadf76bc4cd0cb58297d6d7e590d7bfd01",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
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
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796659627,
      "signal": "우호적 변화",
      "netScore": 2.24,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "eventId": "83fcb9f2ce9e2a8bb0da",
          "headline": "Amazon.com은 인공 지능 스택 확장으로 이익을 얻을 것이라고 Wedbush는 말합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796659627,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9ab827bffe3887301d228220c6659662c5a729f41c03bf40470013d70c40bd4d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "49922df4644a6f8ef5e5",
          "headline": "Meta가 \"개인 초지능\"을 추진하기 위해 Muse AI 에이전트를 유럽으로 가져가면서 Shopify는 9% 급등했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796658481,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1a1952a3b25391d1dd1ceb035fa949e1923e1c6dc98c4f290230767f460ac263",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "81b652af36c910ed2ae2",
          "headline": "AI 헤지펀드가 인텔(INTC)에서 수익을 냈다. 컴백 끝났나요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796605502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cdeaef75853aacf8c4c9379ff1913d011a546fd552df9ea566423ae74ea0a4b0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796665528,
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
          "eventId": "c5c1611e963025cb2e79",
          "headline": "대만 반도체 대 Broadcom: 하나의 병목 현상으로 맞춤형 AI 칩과 파운드리 규모가 분리됩니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796665528,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=44c29588dd86bc1425f1bec164d3a859581bf9516a0df34d4d218d3eaa55aa35",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1dcc5008d45cf2ec50b4",
          "headline": "TSMC는 고점 대비 26% 하락했습니다. 다음 주 11월 판매는 중국의 억제가 해를 끼치는지 보여줄 것입니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796506368,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0b65618ae251d1e6c38684b07a68d6e9d9bf9b6e0fc1500b201f5ae04e77bc8d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796584699,
      "signal": "중립·확인 대기",
      "netScore": -1.74,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.17,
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
          "eventId": "5bf685cf364d4a4df792",
          "headline": "Apple 대 ASML: 2027년에는 어떤 주식을 구매하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796584699,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c2f7c18f4f94611b72ae048985812113450ccd4d33aebb3aa6c127bcbb217871",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1796675914.3233004,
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
      "updatedAt": 1796675914.3233004,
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
      "updatedAt": 1796675914.3233004,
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
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796665770,
      "signal": "우호적 변화",
      "netScore": 5.96,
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
          "eventId": "3de72e930347badb1680",
          "headline": "Broadcom 주식은 217억 달러 규모의 AI 테스트 이틀 전에 3.75% 하락했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796665770,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6fa7996466d90b62cb036ea90db935a0054d30bb0638f64195882b3a5edda249",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "1d366b71ed06e675b3a8",
          "headline": "애플 대 알파벳: 2027년을 앞두고 억만장자들이 하나를 사고 다른 하나를 팔고 있다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796664002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2f4a50050d666283b7a1d5429b466a82b9722098129c4ecd072a606bf223bf4e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "640f25413975300f13c9",
          "headline": "맞춤형 AI 가속기 시장 전망은 Marvell과 Qualcomm이 2차 소스 좌석에 대한 하이퍼스케일러 주식 보증을 부여함에 따라 2025년 157억 달러에서 2030년까지 2,330억 달러로 성장할 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796659080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3a973e419523839f245bd9e56734d962dfc673749aacba2fc8bb6b2750a5450a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "520ffa995b9882b597f2",
          "headline": "미국 하이퍼스케일러 원자력 오프테이크 시장은 Constellation Energy와 PSEG가 나머지 판매 가능한 공급량을 모두 보유함에 따라 2026년 79억 달러에서 2036년까지 198억 달러로 성장할 것으로 예측됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796657700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=80efbc1677c52e78b2f15526d36643e0ad3e1e4e3e0adbbc005d4cc685cb86dd",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "6fe95cc6fdb96a482c19",
          "headline": "데이터 센터 액체 냉각 시장 예측은 2026년 63억 달러에서 2032년까지 149억 5천만 달러로 성장할 것입니다(Vertiv, Schneider Electric, CoolIT Systems 및 기타 31개 주요 기업 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796655000,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ac52f128f69173c00443cae703c40d93fd89da672bdca7b6dc7b044b7803ff1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "f093adf27a2288ec2c9b",
          "headline": "Lumentum과 Marvell, 거래 방어, 비용 시너지 효과 및 AI 수요 10억 달러 지적",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796649148,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f79216337654713ebae2f1b528784ede23304a62251c5bf3c8432afacb3cd78",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "079327fff9a410478d43",
          "headline": "예측: 12월 17일은 Nvidia 주식에 중요한 순간이 될 것입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796635802,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=511b202ccd1f25e6a1586232475c20b7d9c4bfb027e383c98b88f4161b02f355",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f05e3399d78b6dcc7161",
          "headline": "Micron 주식 투자자를 위한 환상적인 소식!",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796633222,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b8c4a184bfd40c24584278d15ef00091d8bc859e4f6fdbe907bad2ced931812d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5f5fc4459a1233977caf",
          "headline": "Nvidia가 직기를 위험에 빠뜨리면서 Jensen Huang이 워싱턴으로 돌아왔습니다; Adobe와 Broadcom의 수익으로 투자자의 관심을 끌 수 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796630837,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=178ab4700014351039903ad3fe139a8b35e35d1d8f9d883d834299e1f7468547",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c86cf69908bd2a95792e",
          "headline": "삼성과 SK 하이닉스는 더 비싼 부품에 직면한 것으로 알려졌습니다. 중국의 마이크론 라이벌이 AI 메모리 수율 추정치를 능가했습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796630765,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1477fdc24dacfc9b9b28f7dbde3c7007f040c4bc9898431e35873fb79c83d05b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "aa062cd6d84276a1148d",
          "headline": "지난 주 PANW, CRWD, SNDK, MU를 능가한 후 BE 주식 하락 — Morningstar는 52%의 하락세를 보았지만 소매업체는 하락세를 '매수'라고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796630350,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8c25e3002b8fce6cac89c590f0c7fdfd680d23787825959f6c3d08f503efbfb1",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8ab01f4e41de313a1657",
          "headline": "MSFT는 6년 만에 최악의 한 주를 보냈습니다: CEO Satya Nadella, 저렴한 AI 추진",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796622213,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cb855f37f58868aa13f697c808450f1a4253573c66b7a229a93d5e287a0b54c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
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
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796630350,
      "signal": "중립·확인 대기",
      "netScore": -0.35,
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
          "eventId": "aa062cd6d84276a1148d",
          "headline": "지난 주 PANW, CRWD, SNDK, MU를 능가한 후 BE 주식 하락 — Morningstar는 52%의 하락세를 보았지만 소매업체는 하락세를 '매수'라고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796630350,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8c25e3002b8fce6cac89c590f0c7fdfd680d23787825959f6c3d08f503efbfb1",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0067f807ebb7e54a9fba",
          "headline": "Sandisk는 하이퍼스케일러 거래가 80%의 총 이익을 지원함에 따라 강력한 AI 수요를 확인합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796569928,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecb8f46532a22f2faa07f46840e6e8d89614fa254e5070337e5197be790b5dc1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796538462,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796595826,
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
          "eventId": "594135ce9771df78ee24",
          "headline": "Adobe vs. Arista Networks: 2027년에는 어떤 주식을 구매하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796595826,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fa88d09a5dc24e9835c6927bed3f906153ef73d202d7377d826e83fa6c2bb13e",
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
      "updatedAt": 1796675914.3233004,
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
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796653972,
      "signal": "주의 강화",
      "netScore": -4.19,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.05,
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
          "eventId": "7c440df51a54ff51c6d0",
          "headline": "Nvidia의 제출 누락으로 AI Optics가 타격을 입으면서 Coherent가 9% 하락: Citi는 \"거버넌스 및 규정 준수 오버행\"을 표시",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796653972,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d239c570bf305bd7938469f61edc186470fd43622e2002cf7870d083823eeda0",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f093adf27a2288ec2c9b",
          "headline": "Lumentum과 Marvell, 거래 방어, 비용 시너지 효과 및 AI 수요 10억 달러 지적",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796649148,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f79216337654713ebae2f1b528784ede23304a62251c5bf3c8432afacb3cd78",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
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
          "eventId": "4a072a2c70e280c92b1c",
          "headline": "Marvell의 Lumentum 거래는 위험을 감수할 가치가 있나요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796397680,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9213c2d210d8e37b095ee750fb950deadf76bc4cd0cb58297d6d7e590d7bfd01",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796654647,
      "signal": "우호적 변화",
      "netScore": 5.04,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "score": 1.75,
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
          "eventId": "1a21e4482e720d9be86b",
          "headline": "GE Vernova, 150MW 캐나다 전력 프로젝트에 3개의 가스 터빈 공급 계약 체결",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796654647,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6c547f9b7d0f6a317570d058dd4ac65ae923d40e97ddc68fffc8d27b38507b6f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "dd6694b5522ee7c57780",
          "headline": "머스크는 테슬라의 파워코어가 \"변전소를 대체할 것\"이라고 말했다. 그것은 GE Vernova와 Eaton의 영역입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796424016,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1b857893cd494db3ea2aba65eb92fdd2052787e6116e481c1acd63d7cfc81600",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796659620,
      "signal": "중립·확인 대기",
      "netScore": 1.12,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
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
          "score": -2.1,
          "level": "주의"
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
          "eventId": "7ad12d63ebb2f9466e00",
          "headline": "별자리 에너지 주식이 하락한 이유는 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796659620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=244a6f36328528ec5e085f48fc490931b160e11bcd83b8d2b617c407e85560a9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "520ffa995b9882b597f2",
          "headline": "미국 하이퍼스케일러 원자력 오프테이크 시장은 Constellation Energy와 PSEG가 나머지 판매 가능한 공급량을 모두 보유함에 따라 2026년 79억 달러에서 2036년까지 198억 달러로 성장할 것으로 예측됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796657700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=80efbc1677c52e78b2f15526d36643e0ad3e1e4e3e0adbbc005d4cc685cb86dd",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "101709c0d0528c9fe026",
          "headline": "CEG 주식 하락이 매수 기회인가?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796641490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8252299e0828a19962cccf376fb8188b53eb588870b32c8fd9eb4675e762c9b4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7c20f761c7b2451fa2a1",
          "headline": "Bloom Energy 대 Constellation Energy: 어떤 에너지 주식을 매수하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796562836,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=550d66ebab443883adc20c4778fc3efc835986d01a4947a42204565bcfc0db35",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "VST": {
      "ticker": "VST",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796384066,
      "signal": "중립·확인 대기",
      "netScore": 0.35,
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
          "eventId": "1b146aa39d2af6d0d9d2",
          "headline": "BMO Capital은 Vistra 대비 우수한 성과를 유지하고 목표 가격을 190달러로 낮췄습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796384066,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e3fa0a39278d9177aaa06d082d2ef66835e22d2921e0c14a9a6791a271ed4b52",
          "factorChanges": {
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796424016,
      "signal": "중립·확인 대기",
      "netScore": -0.56,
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
          "score": -0.7,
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
          "eventId": "dd6694b5522ee7c57780",
          "headline": "머스크는 테슬라의 파워코어가 \"변전소를 대체할 것\"이라고 말했다. 그것은 GE Vernova와 Eaton의 영역입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796424016,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1b857893cd494db3ea2aba65eb92fdd2052787e6116e481c1acd63d7cfc81600",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1796675914.3233004,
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
      "updatedAt": 1796675914.3233004,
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
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796658445,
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
          "score": -0.17,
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
          "eventId": "b67864c35596f99de64c",
          "headline": "GE Vernova, JPMorgan 다운그레이드로 7% 하락: 분석가는 \"피크 전력 주문 및 FCF\"를 표시",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796658445,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=54c623f1d2cd6733e23bf3802fda435e21ae9ad10a7c49a4e7fb71d6cf76bfd7",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b70886e7d98281659816",
          "headline": "GEV 주식은 JPMorgan에서 다운 그레이드됩니다 — 분석가는 가치 평가에 대한 우려를 표명합니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796656958,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=70bf622d40e540d4764e21e5abd87238aa9ec5dfda7b46e97d9495f6ff848e14",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6fe95cc6fdb96a482c19",
          "headline": "데이터 센터 액체 냉각 시장 예측은 2026년 63억 달러에서 2032년까지 149억 5천만 달러로 성장할 것입니다(Vertiv, Schneider Electric, CoolIT Systems 및 기타 31개 주요 기업 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796655000,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ac52f128f69173c00443cae703c40d93fd89da672bdca7b6dc7b044b7803ff1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aa062cd6d84276a1148d",
          "headline": "지난 주 PANW, CRWD, SNDK, MU를 능가한 후 BE 주식 하락 — Morningstar는 52%의 하락세를 보았지만 소매업체는 하락세를 '매수'라고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796630350,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8c25e3002b8fce6cac89c590f0c7fdfd680d23787825959f6c3d08f503efbfb1",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MOD": {
      "ticker": "MOD",
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796424753,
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
          "eventId": "7d5608ae75bf0024ec74",
          "headline": "MOD 주식은 150억 달러 규모의 삼성 인수 보고서에서 시간외 급등",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796424753,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2fbf4e845fb6126ed10b542f3fb62b275de6ac2d0e832df6f81d63bf99c1fda8",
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
    "STX": {
      "ticker": "STX",
      "updatedAt": 1796675914.3233004,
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
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796400666,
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
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "FIX": {
      "ticker": "FIX",
      "updatedAt": 1796675914.3233004,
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
      "updatedAt": 1796675914.3233004,
      "dataAsOf": 1796502902,
      "signal": "중립·확인 대기",
      "netScore": -1.74,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.17,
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
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    }
  }
};
