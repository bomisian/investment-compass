// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1798826459.6103544,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798783915,
      "signal": "주의 강화",
      "netScore": -3.77,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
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
          "score": -3.67,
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
          "eventId": "95448ee206bed8695413",
          "headline": "Microsoft: 2027년 나의 최고 선택",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798783915,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=637bc59e0800fe1f2d0034cbbc885f3cb3b07ffd173dfac7fffbb63de841d99d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4d6e757bb0071449ac5f",
          "headline": "마이크로소프트의 AI 책임자는 “우리가 보고 있는 것에 크게 충격을 받았습니다.” 이는 Microsoft의 AI 지출에 규제 위험을 추가합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798738963,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7bfa58eb194780dfb683babcd46883b84c95b9bd70d7575d81676107f1b60c73",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "a66ec1b2555d5ae5b874",
          "headline": "IREN 공동 CEO는 비트코인 ​​채굴 시대가 끝나감에 따라 Microsoft와 Nvidia가 승리할 것이라고 선전합니다. 그런데 투자자들이 여전히 걱정하는 이유는 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798694988,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=abbcca34f88fa82fb4a6a405fbf252a1c76da84d2006201877d2cc0457c8b69e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1dab64bddf5c4957c995",
          "headline": "Microsoft의 AI 수익화 추진이 탄력을 받고 있습니다. 헤지펀드가 주목하고 있다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798662131,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc8b4e3eb6e00d5138d71e24979a217369a53e252ed268e84b44181faa806984",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b5e6d89a149d598cd671",
          "headline": "CoreWeave는 구축 비용에 가까운 Microsoft 인수 대상이 될 수 있습니다. 620억 달러의 부채가 문제입니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798642253,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ddda0a0569ffcaaca71629f02d3d5e1397eee8433ec3fc14d8aa7c49ee07dd64",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6ca2e1804d3091ad4333",
          "headline": "마이크로소프트의 리더들은 AI에 대해 걱정하고 있습니다. 주식 투자자는 되어야 하는가?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798604918,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cfd542808c2fb3d91e3f95c1130d299c91d7cf76b43a56fe2e8ccbe30484161f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "74cb1f43b7f72cdbfba8",
          "headline": "마이크로소프트: 여전히 질 좋은 성장주",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798600230,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=631e2e488d283f5aa2845433c2c30223bc9a0808bc481edf09e45af4b15fc678",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cb7e8d621328c9326c4c",
          "headline": "Microsoft는 배당금을 계산하기 전 10년 동안 1,000달러를 7,300달러 이상으로 전환했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798570022,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b28ff83477a21809b2918305b3d6ea94d3ec26c0153f7bcac88adfebf459c4cb",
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
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798724744,
      "signal": "주의 강화",
      "netScore": -9.3,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": -0.17,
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
          "score": -1.05,
          "level": "주의"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -2.62,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.32,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -2.1,
          "level": "주의"
        }
      },
      "evidence": [
        {
          "eventId": "583c3758581a83e4c371",
          "headline": "28개 펀드는 알파벳을 버리고 14개 펀드는 메타에 쌓였습니다. 패자의 딥 매수를 중단하세요",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798724744,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35b71be53a44fedd0cecc51210c5732dfa0b9052c795f77972fdc800ae5c980f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ededba69e371db8f82f1",
          "headline": "새로운 칩 커브와 Gemini AI 해킹으로 2026년이 마감되면서 기술 투자자들이 경계심을 갖게 됩니다.",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1798708656,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=03ca560acc04c8da9f2b9caa1913c9218d3f9002f7d9d3bdc8c2eb68a172c890",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "104fb577d3be47b66d4b",
          "headline": "공격자가 Gemini 모델 2개에서 코드를 복사한 후 Alphabet 주식을 판매해야 합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798691282,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=29c6633d639d8f472c29d615991d9f14124890ee22f2a0d7209f5b2882198c5d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1a74f7f18df46c2b0752",
          "headline": "나는 알파벳과 아마존 주식을 소유하고 있습니다. 나 역시 Anthropic을 소유해야 합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798655701,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc8beeb8f923a47e89b3324d8cfd54ba779859c61911c31d96281d8d90515468",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "454ad564e3e4cd218c2a",
          "headline": "SK하이닉스 주가 70억 달러 ASML 주문 후 시판 전 상승",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798622667,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ce4fed438be7f3af277f3bb1cabf7958f79f2f874c1bed94614803699660d7fb",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "29c54ed47ca20d7601e7",
          "headline": "Bill Ackman은 Palantir 보안 책임자가 Google Gemini AI 해킹 후 팁을 게시하면서 '대규모 글로벌 사이버 보안 문제'를 표시합니다 — CRWD, PANW, OKTA Inch Higher",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798613066,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=66045a8c2b7a48c98feda2776f4147880c6a14268c45bcf87afe9cd94d655b41",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6d542fd6f3a4de4d4357",
          "headline": "S&P 500, Nasdaq은 사이버 공격이 Google의 Gemini를 목표로 한 후 일주일 만에 가장 많이 하락했습니다 — NVDA, GOOG, SBUX, SPCX, COIN In Focus",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798584805,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa433dac53d0e45b9d02403ef65d020b4866aa189f42e0534dcc08a41b88ee14",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f1c5db5b24d050bdab82",
          "headline": "S&P 500, Nasdaq은 사이버 공격이 Google의 Gemini를 목표로 한 후 일주일 만에 가장 많이 하락했습니다 — NVDA, GOOG, SBUX, SPCX, COIN In Focus",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798584805,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa433dac53d0e45b9d02403ef65d020b4866aa189f42e0534dcc08a41b88ee14",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798738202,
      "signal": "우호적 변화",
      "netScore": 3.56,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.67,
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
          "score": 1.05,
          "level": "우호적"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "4cdb62cc591cb499f3fd",
          "headline": "엔비디아가 아닙니다. 알파벳이 아닙니다. 이 주식은 AI 시대의 나의 최고 보유 주식입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798738202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0030e0da9397a4fbba4ab74d722acdbbf250f693cef16e54dfdc62ed5dc0b6e7",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "abb925c39f138728ede3",
          "headline": "Amazon.com(AMZN)의 데이터 센터 ROI 신뢰도가 자본 지출 우려를 상쇄합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798735344,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4efff4be6f9a8a970e5f8f896e4df0ddac1e2ddbd75b6d05ddfb70778e362f50",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "484632fe6903aaf91afb",
          "headline": "RGA Investment Advisors, AI 애플리케이션 계층에서 Amazon.com(AMZN) 가치 창출 개요",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798729128,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c640ceeb4ce650d53923a42c795664fea0b1078899d7b48fc5309433471040a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "675a1e3cc5938733d0f4",
          "headline": "아마존은 2,970억 달러 규모의 인류 대박을 터뜨리고 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798726046,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2581c076133e70310b884f742caeff4c79fc56fd9783b09ed6afdaef8aecc3b9",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a0938818c67a413b8f91",
          "headline": "아마존의 본능적 거래는 판매에 작은 영향을 미칠 가능성이 높지만 큰 전략적 활용을 제공합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798667287,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6569e77d6dd3075ecfb7278d023261649fd88a8ff26ebb1cc26c75d311531401",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "da32629f42522174faa4",
          "headline": "Goldman은 Amazon의 AI 비즈니스가 2028년에 약 1,370억 달러에 달할 것으로 보고 있으며, 이는 2025년에는 AWS 전체보다 더 많은 금액입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798665599,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=865675de4575b5621a3cfabba5f0d80f39e85363f0d7417a684791247a9600c7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1a74f7f18df46c2b0752",
          "headline": "나는 알파벳과 아마존 주식을 소유하고 있습니다. 나 역시 Anthropic을 소유해야 합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798655701,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc8beeb8f923a47e89b3324d8cfd54ba779859c61911c31d96281d8d90515468",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "691bbbaf8fdf8216f769",
          "headline": "아마존, 원자력 발전 20년 계약을 체결했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798619581,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=82b23d42fa282046ccf858940143405c06371d100ff2bbe0cc5e55d04536810b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c206727b9db527bde244",
          "headline": "AMZN, VZ, T는 미국 기업의 부채 순위를 주도합니다. AI 지출로 Amazon이 통신 대기업을 제치고",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798614149,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=98d8e7d35fe193bff492a220f42b70266c0ddf8fd2ea0f064011be09e376ab10",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c2163ce6aa8b55f7f664",
          "headline": "엘리자베스 워렌은 수십억 달러의 관세 환급을 유지하기 위해 아마존과 기타 소매업체를 비난했습니다: '대기업이 당신을 속이고 있습니다'",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798590606,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aab7879c28f62afded73f7264bf7aa6d05d70a2f99611a1db9cbb6867324151b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798752027,
      "signal": "주의 강화",
      "netScore": -2.09,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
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
          "score": -1.57,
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
          "eventId": "5f79880c9421beb07ea9",
          "headline": "메타의 나쁜 타이밍: AI 책임자는 Zuckerberg가 증언하기 전에 AI가 \"비즈니스 구축에서\" 인간을 이길 것이라고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798752027,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf879275ceb38c3bf87772e7009bce0830d1f93f17297c0b2c16eee54a93cc71",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a12c1f0e12cd2491265e",
          "headline": "메타플랫폼(META)의 새로운 AI 에이전트 Muse가 AI 전략에 대한 투자자의 신뢰를 강화하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798740140,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6dc1b62aa27e22a9e5e36937b91ecb3e5228e1fe1bc5de10c65df1235deb1c0c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "583c3758581a83e4c371",
          "headline": "28개 펀드는 알파벳을 버리고 14개 펀드는 메타에 쌓였습니다. 패자의 딥 매수를 중단하세요",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798724744,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35b71be53a44fedd0cecc51210c5732dfa0b9052c795f77972fdc800ae5c980f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4d2d2747a5b03bc21041",
          "headline": "알렉산드르 왕(Alexander Wang)이 '멍청하고 잘못된' 발언에 대해 사과했습니다. 메타 투자자들에게 그의 AI 결과는 더 큰 의미를 갖습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798644078,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=620f1bd3fc3563a98e5ccc789ab04b956111910e4ab458ec84c0756d0473e8bb",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e76760725fd00ecc6bfa",
          "headline": "'완전히 멍청하고 틀렸다': 메타 AI 수석 알렉산드르 왕, 인간을 대체하는 AI, 자본주의의 미래에 대한 발언 유출에 대해 사과",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798600837,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc73f129ec56c46782c149a8d374fca5a27d20574caa876ef13c0391f58a8697",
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
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798728451,
      "signal": "주의 강화",
      "netScore": -9.17,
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
          "score": -4.9,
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
          "eventId": "9ce310e34fdfea455934",
          "headline": "Jim Cramer는 Apple의 2016년 매각이 주가 하락과 사업 실패를 혼동할 위험이 있음을 보여준다고 말했습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798728451,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2dfbebf834aadadfe7572564501fa71476777abc582939625ec9f057377df466",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "가격 전가 시 마진 방어, 판매량·교체주기 둔화 위험"
        },
        {
          "eventId": "46f412556ef1fc870469",
          "headline": "Apple 주식 1,000주가 매각되지 않고 IRA에서 Roth로 이동할 수 있습니다. 주당 약 341달러로 과세 소득에 약 341,500달러가 추가됩니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798627364,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b7cfc9d3a827a0c9de85efa8ebcf968443ec670619b12bea6a8c5c17243a121f",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "eff88a6853ac33815695",
          "headline": "애플, 공급 부족에 따라 모바일 DRAM에 대해 삼성에 약 30% 추가 지불 - 보고서",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798622672,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=56af8abb7e141007f25626278fa7595389abff7336e8083b1aca91e3de6dcc8e",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8881af41bd7767b6f85f",
          "headline": "Dow, S&P 500, Nasdaq 선물은 연준의 12월 회의록을 앞두고 밤새 회복되었습니다 — PANW, RBLX, AAPL, FTNT 집중",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798602443,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=01391259be6c2cb77eeed7e908d0b64a47858a4f0eae07ebbf75a89e7f8bfbd3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "be3361d5810cbcc0cc4c",
          "headline": "알파벳 대 애플: 2027년 이후에는 어느 AI 주식이 더 나은 매수인가?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798566602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f08dfde3992b828407b4b465ac2491694e6f498e3c9e25244600a372064fdf6",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d57ba325e9e67c14ac57",
          "headline": "애플은 CXMT 칩을 원했고 미 국방부는 이를 중국군 목록에서 제외했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798564424,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1ff8eb1f4f98258d293921043eaf8377124871f573daa7bff7fbceb209e288f6",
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
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798800361,
      "signal": "주의 강화",
      "netScore": -2.45,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.05,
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
          "eventId": "7fbb57cfd0742f24dbf8",
          "headline": "$29,990의 Cybercab이 $29,990의 Tesla 주식보다 더 나은 투자입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798800361,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=435179ef294e7c1e5434da4b2694814c14fb6f05dbb40a439de64e40415f901e",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d47f60577fcb82ca13e5",
          "headline": "Tesla의 Robotaxi 함대가 2천만 자율주행 마일을 통과했습니다. 그렇다면 마일리지는 언제 수익으로 표시되나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798748768,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0a95e32f520c86e3fcaedb2b5a19b568092ff16e70eb18fa0b8f0a8189e0b4b3",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "be9d5ecafa208e37d264",
          "headline": "Tesla에게는 좋지 않은 타이밍: Tesla의 도어 핸들 프로브는 이제 5개 모델에 걸쳐 370만 대의 차량을 커버합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798673788,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5b577ebc1f13fa559f346fe50ddbaaeaf5fa43351be6bb178939bf5c88ab2f4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cc291f657da8b7641d19",
          "headline": "머스크: “테슬라 상하이는 정말 대단합니다.” 2026년에 100만 대의 자동차를 생산하고 기록적인 해가 다가오고 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798663477,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=169f7bf5461e1003e687cbb01ce51e04124911bd64841f5df132f3078dc3e007",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7ea6e5d9ccf04de57768",
          "headline": "엘론 머스크는 컨슈머리포트가 승리한 뒤 '테슬라 소유주들이 가장 행복하다'고 말했다. Tesla 주가는 연준 회의록이 시장을 뒤흔들면서 올해 15% 하락했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798660335,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4f317250cfc401ff5b6680abf5ba9d37b8ac5f0c84f1ccbf9b3c0b6d733bee2e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5bae0762005adcc7ebfe",
          "headline": "SpaceX 거래 없이 Tesla 주식을 400달러 미만으로 구매할 수 있나요? 여기 내 솔직한 의견이 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798639501,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8451c57622292ed932bc434c5b79969d3f995909b6199b286bfceda9fdf9d6e9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "2705ecdec98679c8dc92",
          "headline": "Amazon은 2027년을 앞두고 Tom Lee의 최고 Mag 7 베팅으로 Tesla를 축출했습니다. Ron Baron은 Robotaxi당 연간 10만 달러의 매출을 기록했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798597587,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ba9b1698b3b66c4c48b3ccec8439dab073bc3bfb9b05d943168fe6c6298d153a",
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
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798777766,
      "signal": "중립·확인 대기",
      "netScore": -0.64,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.97,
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
          "score": -1.05,
          "level": "주의"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -1.4,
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
          "eventId": "67b331c7e0bcec16a6ee",
          "headline": "오라클은 1년 동안 43% 하락했습니다. $195로 돌아가려면 무엇이 필요합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798777766,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f9d3e24a3d084137c76f8c421ce7ae12ce6bdc7ec236506a81c4b78dc0825eea",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "435219c81727c2247dc0",
          "headline": "Broadcom의 보고된 157억 달러 규모의 Oracle 거래로 Nvidia가 막혔습니다. 맞춤형 실리콘 브레이크아웃을 구입하세요",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798739708,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4c2bba5a94c9b322b52771791b46efa276a5f2a31b0fcf99ea144944d557d2b9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ededba69e371db8f82f1",
          "headline": "새로운 칩 커브와 Gemini AI 해킹으로 2026년이 마감되면서 기술 투자자들이 경계심을 갖게 됩니다.",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1798708656,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=03ca560acc04c8da9f2b9caa1913c9218d3f9002f7d9d3bdc8c2eb68a172c890",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "클라우드 수요와 자본 부담 동시 확대"
        },
        {
          "eventId": "1385d4f7ee766af396d9",
          "headline": "Broadcom이 Oracle에 최대 157억 달러를 대출하기로 합의한 후 Broadcom 주식을 구입해야 합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798678321,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7a7a5da5244d89e700fcefd44654bf7b138cf01076904f4aeefe927d2b2ac350",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c7b20c75a6d46cd2d1a3",
          "headline": "AI 구축은 “기본 금리 문제가 아닌 신용 문제”입니다. 오라클과 메타 보유자는 스프레드를 관찰해야 합니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798656883,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=caa6e5a20ecf3b78bacaa714f5674f5ce2c986a91457129cfa33afffd37c3b02",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "20021f43fb7da1e15832",
          "headline": "Broadcom 주식, 157억 달러 규모의 Oracle 칩 거래에서 중심 무대 차지",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798638604,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a5aed32df164bf2dfe36d45942f44f8dcbeb51ff003d29eb87ce4e455e97acee",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4bd856dcdb61d2fe9c31",
          "headline": "Oracle Commodity Holding Corp.(TSXV: ORCL), $150,000에 대한 사모 모집 종료",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798582741,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dfbf2e8ea465d6d2695f2f1fe7f9b8fa6616be01cf3298c355eb1e36a643f18a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4d6428f6ae191b73963c",
          "headline": "AMD 주식에 대한 OpenAI의 영장 가치는 770억 달러입니다. AMD는 무엇을 얻나요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798577733,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=32c709e7a09b4882e1fcb566e673c62c670a1627f4c5000237439cfcd58f1482",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "클라우드 수요와 자본 부담 동시 확대"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1798826459.6103544,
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
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798734902,
      "signal": "중립·확인 대기",
      "netScore": -1.75,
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
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "f436575e33d4019575f1",
          "headline": "Figma vs. Palantir Technologies: 2027년에는 어떤 기술주를 구매하는 것이 더 나을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798734902,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0216af883d983aa8dc0d3af50f656d3d85fd1c9ddfb360691a71fd9223b93707",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "034676ba9d22524a7c20",
          "headline": "Palantir 주가는 Pentagon 계약이 급등하면서 사상 최고치를 기록했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798724196,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cfc0d60dd60fc32e52105ae051b3577ca625d3c4496f386de9f3377291a8629b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "25ebe194b026f820bad7",
          "headline": "미국이 새로운 수출 규제를 강화함에 따라 ASML이 하락하고 중국은 외국 칩 기계에 크게 의존하고 있다고 보고서는 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798710077,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4b6fdbe3b37ca651b9243a1e8d961d19ea45f50b062c0b116449d89d7bbcad11",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d545b61585d7dbf340cc",
          "headline": "Nvidia의 비즈니스 강점, Trump 지원 및 증가하는 조사 — 월스트리트의 2027년 가격 목표는 167%의 틈을 보여줍니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798705875,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8b35afc3b40509a0601312903a58bc0595aae47c1cc322194c75667144a25ced",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a66ec1b2555d5ae5b874",
          "headline": "IREN 공동 CEO는 비트코인 ​​채굴 시대가 끝나감에 따라 Microsoft와 Nvidia가 승리할 것이라고 선전합니다. 그런데 투자자들이 여전히 걱정하는 이유는 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798694988,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=abbcca34f88fa82fb4a6a405fbf252a1c76da84d2006201877d2cc0457c8b69e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3f4d647b6dc5ce565a2c",
          "headline": "Dan Ives는 MSFT가 힘든 2026년에도 불구하고 700달러 주식이 될 수 있다고 말하며 MSFT는 '아마도 가장 과소평가된' 대형주라고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798690177,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ec268ce9fd65b8495681c43ebc9ab62fb8c9fb0ca84d3eafa246f85321353fac",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5ce4da9ed539ad879c99",
          "headline": "Chamath Palihapitiya, Micron, Samsung 및 SK Hynix 2026의 주요 우승자 — MU CEO가 투자자에게 거의 6000억 달러를 벌어들였다고 말합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798683912,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7da51f737f17960639583de4c46ad98380e54c98278dc354a9d1de0d9497916c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8be024c8dd0e6da07576",
          "headline": "Tesla의 오랜 회의론자는 수년간의 저조한 실적이 그의 새로운 상승세를 부채질하고 있다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798674636,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=542a2414cf7e55ee336520e1779846828917d3a341337b9f3fd88dc5b546e5c1",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0ff9d5841b721ca2fda8",
          "headline": "인텔, CPU 판매 증대 위해 칩 스타트업 RosaicLabs 인수 검토",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798654029,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ff037b25786e38657b1a9b7afe89cd01dca1974a338d68b8881fbbd1be2f8a8",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fafc34bd5deeb3eddfec",
          "headline": "Palantir의 계약 부채는 미래 성장에 대해 무엇을 밝혀줍니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798653000,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5757c856005d26cc78e0f5a72cf171227d9a6d68dee9fdd5676761526c7f2006",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "29c54ed47ca20d7601e7",
          "headline": "Bill Ackman은 Palantir 보안 책임자가 Google Gemini AI 해킹 후 팁을 게시하면서 '대규모 글로벌 사이버 보안 문제'를 표시합니다 — CRWD, PANW, OKTA Inch Higher",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798613066,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=66045a8c2b7a48c98feda2776f4147880c6a14268c45bcf87afe9cd94d655b41",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6d542fd6f3a4de4d4357",
          "headline": "S&P 500, Nasdaq은 사이버 공격이 Google의 Gemini를 목표로 한 후 일주일 만에 가장 많이 하락했습니다 — NVDA, GOOG, SBUX, SPCX, COIN In Focus",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798584805,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa433dac53d0e45b9d02403ef65d020b4866aa189f42e0534dcc08a41b88ee14",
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
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798798622,
      "signal": "중립·확인 대기",
      "netScore": 0.09,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.58,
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
          "score": -1.05,
          "level": "주의"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 3.67,
          "level": "우호적"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -2.8,
          "level": "주의"
        }
      },
      "evidence": [
        {
          "eventId": "d1605f29dacac31dd83b",
          "headline": "트럼프 대통령의 포트폴리오는 브로드컴 주식을 매도하고 60% 이상 급등할 수 있는 AI 주식을 매입합니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798798622,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2cd590e397ce32920a0adf585962406e8edff1789cfbc54403dca0e7453a1d6e",
          "factorChanges": {
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "dc21e74ce8dd055ead3e",
          "headline": "Nvidia 검사관은 소송에서 \"돈을 갚았습니다\"라고 주장합니다. 슈퍼마이크로는 잃을 것이 더 많다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798794018,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b92bbf82e6f3021c9630070c4bd35f1e8ca88eaf46517a6e163def6efda01864",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0ec892dbc8d26030b6b8",
          "headline": "Quanta Services의 637억 달러 백로그 설명",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798768621,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f48089fde927297cffd4702b9643402d4a40018b89e35b1fba88af0fdea30bbc",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "4fe252aba331ac5d6051",
          "headline": "억만장자 체이스 콜먼의 펀드는 아마존 경쟁사 지분을 43% 줄이고 다른 경쟁사 지분을 거의 60% 늘렸다.",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1798752269,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d12573f5f308d3d70eeca7c448597a3a54e8fcd12533eba24a0cdfbc8c0cbb3e",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "011deaaa806849e62899",
          "headline": "Broadcom은 Nvidia가 반발함에 따라 OpenAI 칩에 대해 Oracle에 최대 157억 달러를 빌려주는 데 동의한 것으로 알려졌습니다. Broadcom의 OpenAI 위험이 더 커졌습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798752025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=18c6b8e16d6e88466d57f6a6867c6fbd5dbe1da9de0bdd8368dee9e912979af9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "80b3eefccccfb19c74d0",
          "headline": "OpenAI의 자체 칩은 157억 달러의 Broadcom 자금 조달을 받았습니다. AMD에는 큰 문제가 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798749435,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=62202ad6c09094336cdcace74cfdc95797ada06e8ae2a4250c74cfa5b8dff531",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "2fb39f720450adf9ee89",
          "headline": "SK하이닉스는 AI 칩 생산량을 늘리기 위해 70억 달러 규모의 ASML 장비를 구입하기로 합의했습니다. 내가 이것을 자신감의 주요 신호로 보는 이유.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798746104,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d47be90cb8f6a63c2b3f3ff584cf70c31ac791bece87343a08536f7b7d19e35e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "a12c1f0e12cd2491265e",
          "headline": "메타플랫폼(META)의 새로운 AI 에이전트 Muse가 AI 전략에 대한 투자자의 신뢰를 강화하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798740140,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6dc1b62aa27e22a9e5e36937b91ecb3e5228e1fe1bc5de10c65df1235deb1c0c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "db1abfc0c6ab7c3277b7",
          "headline": "Broadcom의 보고된 157억 달러 규모의 Oracle 거래로 Nvidia가 막혔습니다. 맞춤형 실리콘 브레이크아웃을 구입하세요",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798739708,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4c2bba5a94c9b322b52771791b46efa276a5f2a31b0fcf99ea144944d557d2b9",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "435219c81727c2247dc0",
          "headline": "Broadcom의 보고된 157억 달러 규모의 Oracle 거래로 Nvidia가 막혔습니다. 맞춤형 실리콘 브레이크아웃을 구입하세요",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798739708,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4c2bba5a94c9b322b52771791b46efa276a5f2a31b0fcf99ea144944d557d2b9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4cdb62cc591cb499f3fd",
          "headline": "엔비디아가 아닙니다. 알파벳이 아닙니다. 이 주식은 AI 시대의 나의 최고 보유 주식입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798738202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0030e0da9397a4fbba4ab74d722acdbbf250f693cef16e54dfdc62ed5dc0b6e7",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "abb925c39f138728ede3",
          "headline": "Amazon.com(AMZN)의 데이터 센터 ROI 신뢰도가 자본 지출 우려를 상쇄합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798735344,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4efff4be6f9a8a970e5f8f896e4df0ddac1e2ddbd75b6d05ddfb70778e362f50",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 53,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798768621,
      "signal": "우호적 변화",
      "netScore": 4.23,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": -0.17,
          "level": "중립"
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
          "score": -1.05,
          "level": "주의"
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
          "eventId": "0ec892dbc8d26030b6b8",
          "headline": "Quanta Services의 637억 달러 백로그 설명",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798768621,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f48089fde927297cffd4702b9643402d4a40018b89e35b1fba88af0fdea30bbc",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "4fe252aba331ac5d6051",
          "headline": "억만장자 체이스 콜먼의 펀드는 아마존 경쟁사 지분을 43% 줄이고 다른 경쟁사 지분을 거의 60% 늘렸다.",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1798752269,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d12573f5f308d3d70eeca7c448597a3a54e8fcd12533eba24a0cdfbc8c0cbb3e",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "5f79880c9421beb07ea9",
          "headline": "메타의 나쁜 타이밍: AI 책임자는 Zuckerberg가 증언하기 전에 AI가 \"비즈니스 구축에서\" 인간을 이길 것이라고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798752027,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf879275ceb38c3bf87772e7009bce0830d1f93f17297c0b2c16eee54a93cc71",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "011deaaa806849e62899",
          "headline": "Broadcom은 Nvidia가 반발함에 따라 OpenAI 칩에 대해 Oracle에 최대 157억 달러를 빌려주는 데 동의한 것으로 알려졌습니다. Broadcom의 OpenAI 위험이 더 커졌습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798752025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=18c6b8e16d6e88466d57f6a6867c6fbd5dbe1da9de0bdd8368dee9e912979af9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "80b3eefccccfb19c74d0",
          "headline": "OpenAI의 자체 칩은 157억 달러의 Broadcom 자금 조달을 받았습니다. AMD에는 큰 문제가 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798749435,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=62202ad6c09094336cdcace74cfdc95797ada06e8ae2a4250c74cfa5b8dff531",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "2fb39f720450adf9ee89",
          "headline": "SK하이닉스는 AI 칩 생산량을 늘리기 위해 70억 달러 규모의 ASML 장비를 구입하기로 합의했습니다. 내가 이것을 자신감의 주요 신호로 보는 이유.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798746104,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d47be90cb8f6a63c2b3f3ff584cf70c31ac791bece87343a08536f7b7d19e35e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "a12c1f0e12cd2491265e",
          "headline": "메타플랫폼(META)의 새로운 AI 에이전트 Muse가 AI 전략에 대한 투자자의 신뢰를 강화하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798740140,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6dc1b62aa27e22a9e5e36937b91ecb3e5228e1fe1bc5de10c65df1235deb1c0c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "abb925c39f138728ede3",
          "headline": "Amazon.com(AMZN)의 데이터 센터 ROI 신뢰도가 자본 지출 우려를 상쇄합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798735344,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4efff4be6f9a8a970e5f8f896e4df0ddac1e2ddbd75b6d05ddfb70778e362f50",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "b6e1592f7677a43acaa4",
          "headline": "Broadcom은 OpenAI의 Jalapeño 칩을 위해 오라클에 최대 157억 달러를 빌려주는 데 동의한 것으로 알려졌습니다. 세레브라는 진짜 패자다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798730193,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=70938b783c5861ce9d28576ab7bf1c94134e7222fd5c22e2cfc671e0fc7edcda",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "484632fe6903aaf91afb",
          "headline": "RGA Investment Advisors, AI 애플리케이션 계층에서 Amazon.com(AMZN) 가치 창출 개요",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798729128,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c640ceeb4ce650d53923a42c795664fea0b1078899d7b48fc5309433471040a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "1c6a23daa14b3e52df05",
          "headline": "CBRS 하이퍼스케일러 거래로 수요 가시성 향상: AMD 및 INTC를 이길 수 있을까요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798726200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90adcba688590aaafb336eb1f57c855bfc401f92659e64d90c8b1653e659697c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a780aa7bc0b13d53caed",
          "headline": "Advanced Micro Devices vs. Taiwan Semiconductor Manufacturing: 2027년에는 어느 주식을 매수하는 것이 더 나을까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798720442,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=99c0312d3ee2835d40b3389f91c70695a3b6c502ae4b66ea825cb444b671f926",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 34,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798739708,
      "signal": "중립·확인 대기",
      "netScore": 1.19,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.45,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.5,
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
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "db1abfc0c6ab7c3277b7",
          "headline": "Broadcom의 보고된 157억 달러 규모의 Oracle 거래로 Nvidia가 막혔습니다. 맞춤형 실리콘 브레이크아웃을 구입하세요",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798739708,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4c2bba5a94c9b322b52771791b46efa276a5f2a31b0fcf99ea144944d557d2b9",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "435219c81727c2247dc0",
          "headline": "Broadcom의 보고된 157억 달러 규모의 Oracle 거래로 Nvidia가 막혔습니다. 맞춤형 실리콘 브레이크아웃을 구입하세요",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798739708,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4c2bba5a94c9b322b52771791b46efa276a5f2a31b0fcf99ea144944d557d2b9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "8b013938ed7f3f45a91a",
          "headline": "Broadcom vs. Dell Technologies: 2027년에는 어떤 AI 기반 주식이 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798680003,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b1c93f6c42da81440f398cf14703afbec94cc62285daa76b2abaca13f8cc72eb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1385d4f7ee766af396d9",
          "headline": "Broadcom이 Oracle에 최대 157억 달러를 대출하기로 합의한 후 Broadcom 주식을 구입해야 합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798678321,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7a7a5da5244d89e700fcefd44654bf7b138cf01076904f4aeefe927d2b2ac350",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0d046d4bfda2301e4a2e",
          "headline": "\"DSP 칩 부족\"은 Marvell의 예상 점유율 60~70%에 비해 Credo가 시작하는 것입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798666598,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=990d9a40af968d5a529ee5bc09a4710e9a9eec707a72838f3d7af8eb09648ab4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "345f8a3ede89373f32db",
          "headline": "Broadcom의 157억 달러 AI 대출을 자세히 살펴볼 가치가 있는 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798666380,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=54bae536c0c595d9a26207cd274d237ead91118ad3884348faf03b09fa8d88f7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "dfb848081f4f8dbc53d9",
          "headline": "Micron의 2027년 이익이 \"50% 감소\"하더라도 여전히 Broadcom보다 더 많은 수익을 올릴 것입니다. 그렇다면 어느 것이 가격이 잘못 책정되어 있습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798661753,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=704a95193cb3336161a9b70843190c3fc5e06e53403d856f6e6549c2fb158d71",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6e00477264c7c6baa00a",
          "headline": "Michael Burry는 지난주 NVIDIA에서 Broadcom으로 전화를 바꿨습니다. Broadcom은 한 달 만에 26% 상승한 반면 NVIDIA는 오늘 3% 하락했습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798660592,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cfd8d679eeeddcce8a31f5ae0ff2a4fc41c44855e3d280fca28e73b9648387c0",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "20021f43fb7da1e15832",
          "headline": "Broadcom 주식, 157억 달러 규모의 Oracle 칩 거래에서 중심 무대 차지",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798638604,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a5aed32df164bf2dfe36d45942f44f8dcbeb51ff003d29eb87ce4e455e97acee",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "54b13f44caf481f92f6b",
          "headline": "NVDA 대. AVGO — 전략가는 주식이 '쌍처럼 잘 작동'함에도 불구하고 Broadcom보다 Nvidia를 선택합니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798601047,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d00d9de23f150d39aff7155c65bec58f3672411c7e0670e2f3c8d9a1d405aaa3",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5725b5456e5e4aae7683",
          "headline": "NVDA 대. AVGO — 전략가는 주식이 '쌍처럼 잘 작동'함에도 불구하고 Broadcom보다 Nvidia를 선택합니다",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798601047,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d00d9de23f150d39aff7155c65bec58f3672411c7e0670e2f3c8d9a1d405aaa3",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "095b81365f5787be1a2e",
          "headline": "Erste, 계약 수익이 1,860억 달러에 도달함에 따라 Broadcom 주식을 매수로 업그레이드",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798577616,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=156260b6d0640e9e7829ca49be00c1d254652e1a189eb762b568e6dec188415d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798731181,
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
          "eventId": "c21ec2e0da0947668cd6",
          "headline": "Qualcomm vs. Western Digital: 2027년에는 어느 기술 주식이 더 나은 매수인가요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798731181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=86eb0091babda721d11c939a203c01b764e5db121a8e86d8f5c4fffe3d9f974c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9ce310e34fdfea455934",
          "headline": "Jim Cramer는 Apple의 2016년 매각이 주가 하락과 사업 실패를 혼동할 위험이 있음을 보여준다고 말했습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798728451,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2dfbebf834aadadfe7572564501fa71476777abc582939625ec9f057377df466",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "스마트폰 수요가 줄면 고객 칩 수요에 부담"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798570521,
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
          "eventId": "333f0cce146739952e44",
          "headline": "ARM 대 Western Digital: 고성장 매출 대비 꾸준한 수익 확대",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798570521,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=61f405ffdcb7bf701f12780a9d7807a791262dcd4eeb560ce7254a6483df891a",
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
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798729331,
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
          "score": -3.15,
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
          "eventId": "92fd858b1fb5b851d42d",
          "headline": "Marvell Technology vs. SK Hynix: 2027년에는 어느 기술주를 매수하는 것이 더 나을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798729331,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=87bf028c388cf482caf9ead082a5048f92698932b2b448477cac28efec565da0",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0d046d4bfda2301e4a2e",
          "headline": "\"DSP 칩 부족\"은 Marvell의 예상 점유율 60~70%에 비해 Credo가 시작하는 것입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798666598,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=990d9a40af968d5a529ee5bc09a4710e9a9eec707a72838f3d7af8eb09648ab4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0177a69e6a6c0fc3bacf",
          "headline": "Lumentum(LITE)은 Marvell의 인수 제안 이전에 3분기에 11명의 헤지 펀드 보유자를 확보했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798659756,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bb19faf10d8082482b888ed588bebd3b6c1e14bcda3706d0da7e0e150888be92",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6a680076732b4cd1ed3d",
          "headline": "광모듈 제조사들은 DSP 부족으로 1.6T 가격을 25~30% 인상한 것으로 알려졌다. Marvell에게는 좋은 소식입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798644366,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=febc67f906f87d8ed538d413ce7f7f4664c55d75d845437acb57472d32124b1f",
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
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798749842,
      "signal": "주의 강화",
      "netScore": -2.74,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.27,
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
          "score": -2.8,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.75,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "0350ce728db84969602a",
          "headline": "AMD 대 Intel: 2027년에 구매하고 싶은 제품은 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798749842,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=febcdedbf951e514b50932aefb91a5a876861a678c5f6e155ac79cc096254137",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1f75fd6ba126993e5c84",
          "headline": "인텔 주식: 분석가들은 53%의 상승 여력을 보지만 단기적인 어려움으로 인해 주의가 필요함",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798736214,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cba56205c001790c792fff3f1e902de3dd77de1f3adae88449c3fb7016c26f3b",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "5489f87e827c3bc4ea4b",
          "headline": "Jensen Huang의 Intel 베팅은 거의 150% 상승했습니다. 인텔의 8월 주식 매각에 참여한 투자자는 40% 하락했습니다. Nvidia가 더 나은 거래를 한 이유",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798735151,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fd689515e12e97fdfe8799a89953757c36292480d8f9d957b29aed40fba6a7f4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "1c6a23daa14b3e52df05",
          "headline": "CBRS 하이퍼스케일러 거래로 수요 가시성 향상: AMD 및 INTC를 이길 수 있을까요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798726200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90adcba688590aaafb336eb1f57c855bfc401f92659e64d90c8b1653e659697c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8d46b17911da11066cbf",
          "headline": "PC가 아닌 서버 공급으로 인텔 주가 상승 가능",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798725631,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=faff4edf31b8222a9690d52dfe9de8f048af721a69470bf391fb3c754ea7302d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b7b69c0f62b91e993528",
          "headline": "Nvidia 대 SpaceX: 지금 1,000달러로 구매할 수 있는 더 나은 인공 지능(AI) 주식은 다음과 같습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798666501,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2a26c49ad6def50c5912fc77cbb71bf7e6f74711d3485110656719eb42f52b70",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "330792ad110bb732c190",
          "headline": "인텔(INTC)은 9월 이후 53% 하락했습니다. 억만장자들이 최고가를 샀는가?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798663383,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8b7b716fc54b85b348b5158c1a56034ae33107654d64e50ea443998c2651470a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9b788a11540388c1d62a",
          "headline": "INTC SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1798642800.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086326000199/intc-20261224.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
        {
          "eventId": "3df56c82476c2bf771ce",
          "headline": "AMD는 올해 123% 상승한 반면 Intel은 56% 상승에 그쳤습니다. 어느 것이 더 나은 구매입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798632395,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=200b25e9ab89d5e357b3eac1a7bef8abc939886d75b8ebf5730200582903c82e",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7217a151a1db14496dba",
          "headline": "NVDA, INTC, MU 얼굴은 2027년 중국을 대담하게 만들었습니다. Huawei는 올해 1,500억 달러의 매출을 기록하고 추가 투자를 발표했습니다.",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798619197,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0c6b83f2693eb34888a2fa57156a6a226eab70d895f3f3921a927b25a02f1957",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "72e0845debce7f8774ca",
          "headline": "인텔(INTC)은 미국 칩 공급 보안의 중심입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798611099,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cfa2f7b82ade2199e826a67c649382389aa1802b3effad324940a19a495ba343",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1d8d8f6d798e041414c6",
          "headline": "예측: 이 인공지능(AI) 메모리 주식은 2027년에 마이크론을 이길 것입니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798568222,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=70bbb625d1532e66fb3cbfca6ec8bb72d6c483793643f619ce1bdd5267e3e5f9",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798720442,
      "signal": "주의 강화",
      "netScore": -4.61,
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
          "score": -1.22,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "a780aa7bc0b13d53caed",
          "headline": "Advanced Micro Devices vs. Taiwan Semiconductor Manufacturing: 2027년에는 어느 주식을 매수하는 것이 더 나을까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798720442,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=99c0312d3ee2835d40b3389f91c70695a3b6c502ae4b66ea825cb444b671f926",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d60f72148c5f92b51feb",
          "headline": "중국의 이트륨은 \"반도체 공급망의 상당 부분을 중단시킬 수 있습니다.\" Lam Research와 TSMC가 노출되었습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798704217,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9ce62fa3d43e360eba70563f4b7181a64b2ee386c9bc683b124fc0dc6a9c2704",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "591e3da6d78a37978e7a",
          "headline": "800억 달러의 자본 지출과 더 높은 칩 가격으로 대만 반도체 제조(TSM)가 신호를 보내는 것은 무엇입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798661250,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6020b74cba0a2a5ed1be457738a911ac36281b611dac5a7074f5086c6e71795c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "39f8b36c309c081faa0c",
          "headline": "중국, 미국의 칩 억제로 인해 대만의 칩 공급망이 손상될 수 있다고 말함 — TSM, NVDA가 밤새 구제 펌프에서 이익을 얻음",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798616499,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9b4f07efe58ba46b6c52692cee133c53283d040c5b670b2988c2fda584543cb1",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8a4dc36435cde88dc011",
          "headline": "TSMC: 대만 실리콘 실드의 균열을 조심하세요",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798615063,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bee3510d46a7037b3b8c837605ead221ed55235af89c7bae9b215896c865523f",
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
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798746104,
      "signal": "우호적 변화",
      "netScore": 3.01,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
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
          "score": -2.1,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.7,
          "level": "중립"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "2fb39f720450adf9ee89",
          "headline": "SK하이닉스는 AI 칩 생산량을 늘리기 위해 70억 달러 규모의 ASML 장비를 구입하기로 합의했습니다. 내가 이것을 자신감의 주요 신호로 보는 이유.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798746104,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d47be90cb8f6a63c2b3f3ff584cf70c31ac791bece87343a08536f7b7d19e35e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f8543c2c1025fd23abc3",
          "headline": "SK하이닉스, 올해 70억 달러 규모의 ASML 기계 추가 주문, 150억 달러 마이크론의 공급 부족 스토리가 더욱 어려워졌습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798743083,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=936ab9e814905a6c4f97a1685ac068c64ec842d79b25329c3ba7f7167b8b21f2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2e2ed46e94706a8ed8f0",
          "headline": "어플라이드 머티어리얼즈 vs. ASML: 2027년에는 어떤 칩 하드웨어 주식이 더 나은 구매일까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798724988,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c55767447cc4a3fe9e907c4c3c55eada8c1e61e0c6c72b011454a6b4db527d7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ee56fce6b48448b10d27",
          "headline": "AI 메모리 경쟁이 심화됨에 따라 SK하이닉스의 70억 달러 ASML 거래로 마이크론의 지분이 높아졌습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798660774,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c1d793b7a29773d9e8d6d13cdb793bba1e70f583c73ee0f62c7115d73a637652",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "4357ce0c680393d7871b",
          "headline": "트럼프가 칩 법안 서명을 거부했습니다. 그 조용한 움직임으로 인해 지금 ASML을 구매하게 된 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798644441,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c58ba83dd37f0de41ea1eca7e7e112969cb314ee96f1bcd8af705efe6e53b51f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "253f865ede418f922aaa",
          "headline": "ASML, SK 하이닉스로부터 69억 4천만 달러 규모의 칩 장비 계약 성사",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798644371,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=699497e2b61febfd0baeade4adb6ec51a1fd6d17f1d2e123cd57f9977c421beb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ef4122be9fe6007b9896",
          "headline": "70억 달러 규모의 ASML 장비 거래로 SK하이닉스 주가 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798632582,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=497e53d3f70095a33cc31148dd567497c35065f7c0bf9a634a13caf01b9e232d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "454ad564e3e4cd218c2a",
          "headline": "SK하이닉스 주가 70억 달러 ASML 주문 후 시판 전 상승",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798622667,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ce4fed438be7f3af277f3bb1cabf7958f79f2f874c1bed94614803699660d7fb",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798732815,
      "signal": "중립·확인 대기",
      "netScore": 0.2,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "eventId": "d98b36ed13eef73a71b4",
          "headline": "기록적인 분기에도 불구하고 어플라이드 머티리얼즈 주가는 반토막이 났습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798732815,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5ed04d709778e433d07c4a16976b123985e2d2be9d2a239f15ab0e3d0513c792",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2e2ed46e94706a8ed8f0",
          "headline": "어플라이드 머티어리얼즈 vs. ASML: 2027년에는 어떤 칩 하드웨어 주식이 더 나은 구매일까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798724988,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c55767447cc4a3fe9e907c4c3c55eada8c1e61e0c6c72b011454a6b4db527d7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "LRCX": {
      "ticker": "LRCX",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798704217,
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
          "eventId": "d60f72148c5f92b51feb",
          "headline": "중국의 이트륨은 \"반도체 공급망의 상당 부분을 중단시킬 수 있습니다.\" Lam Research와 TSMC가 노출되었습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798704217,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9ce62fa3d43e360eba70563f4b7181a64b2ee386c9bc683b124fc0dc6a9c2704",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6480ff6414db9e34dd54",
          "headline": "Lam Research에서는 에이전트 및 물리적 AI가 \"NAND 소비의 가장 큰 동인\"이라고 말합니다. 2028년 NAND 과잉은 사라질 수 있다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798615303,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=30ba7cf2668928d956e0e624c311256a3e33f01bf609d32beb5eaa1751c5e252",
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
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798641638,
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
          "eventId": "fbc13a94bcb9180d49b1",
          "headline": "KLA와 Teradyne은 모두 최고치보다 55% 하락했습니다. 어느 것이 더 나은 구매입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798641638,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c6ea13cfc8bd5d44cc6760538d44f12565daa221bf35f771d722d4ff1b074318",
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
    "MU": {
      "ticker": "MU",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798800361,
      "signal": "우호적 변화",
      "netScore": 5.83,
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
          "score": -1.05,
          "level": "주의"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -2.97,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 5,
          "level": "우호적"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -1.4,
          "level": "주의"
        }
      },
      "evidence": [
        {
          "eventId": "92759a3f183b868eeea2",
          "headline": "한 주요 조사 회사는 메모리 가격이 냉각되고 있다고 말합니다: 이것이 Micron을 매도하게 만들까요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798800361,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e27c3616db47afe265f3b6ba50e2a4c759124c47ce10c5e1345e5b5dd049eb2d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0ec892dbc8d26030b6b8",
          "headline": "Quanta Services의 637억 달러 백로그 설명",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798768621,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f48089fde927297cffd4702b9643402d4a40018b89e35b1fba88af0fdea30bbc",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "4fe252aba331ac5d6051",
          "headline": "억만장자 체이스 콜먼의 펀드는 아마존 경쟁사 지분을 43% 줄이고 다른 경쟁사 지분을 거의 60% 늘렸다.",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1798752269,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d12573f5f308d3d70eeca7c448597a3a54e8fcd12533eba24a0cdfbc8c0cbb3e",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "011deaaa806849e62899",
          "headline": "Broadcom은 Nvidia가 반발함에 따라 OpenAI 칩에 대해 Oracle에 최대 157억 달러를 빌려주는 데 동의한 것으로 알려졌습니다. Broadcom의 OpenAI 위험이 더 커졌습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798752025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=18c6b8e16d6e88466d57f6a6867c6fbd5dbe1da9de0bdd8368dee9e912979af9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "80b3eefccccfb19c74d0",
          "headline": "OpenAI의 자체 칩은 157억 달러의 Broadcom 자금 조달을 받았습니다. AMD에는 큰 문제가 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798749435,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=62202ad6c09094336cdcace74cfdc95797ada06e8ae2a4250c74cfa5b8dff531",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "2fb39f720450adf9ee89",
          "headline": "SK하이닉스는 AI 칩 생산량을 늘리기 위해 70억 달러 규모의 ASML 장비를 구입하기로 합의했습니다. 내가 이것을 자신감의 주요 신호로 보는 이유.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798746104,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d47be90cb8f6a63c2b3f3ff584cf70c31ac791bece87343a08536f7b7d19e35e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "f8543c2c1025fd23abc3",
          "headline": "SK하이닉스, 올해 70억 달러 규모의 ASML 기계 추가 주문, 150억 달러 마이크론의 공급 부족 스토리가 더욱 어려워졌습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798743083,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=936ab9e814905a6c4f97a1685ac068c64ec842d79b25329c3ba7f7167b8b21f2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a12c1f0e12cd2491265e",
          "headline": "메타플랫폼(META)의 새로운 AI 에이전트 Muse가 AI 전략에 대한 투자자의 신뢰를 강화하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798740140,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6dc1b62aa27e22a9e5e36937b91ecb3e5228e1fe1bc5de10c65df1235deb1c0c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "abb925c39f138728ede3",
          "headline": "Amazon.com(AMZN)의 데이터 센터 ROI 신뢰도가 자본 지출 우려를 상쇄합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798735344,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4efff4be6f9a8a970e5f8f896e4df0ddac1e2ddbd75b6d05ddfb70778e362f50",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "5dc24ff6c7680c871f34",
          "headline": "분석가들이 방어하는 동안 마이크론은 2026년 최장 연속 손실을 노리고 있습니다. 저는 매수하고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798730956,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7002824acd09d1251e5e7970723a5a2ac8e5993bdfe5e777c304a5a5dd3ea65c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b6e1592f7677a43acaa4",
          "headline": "Broadcom은 OpenAI의 Jalapeño 칩을 위해 오라클에 최대 157억 달러를 빌려주는 데 동의한 것으로 알려졌습니다. 세레브라는 진짜 패자다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798730193,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=70938b783c5861ce9d28576ab7bf1c94134e7222fd5c22e2cfc671e0fc7edcda",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "484632fe6903aaf91afb",
          "headline": "RGA Investment Advisors, AI 애플리케이션 계층에서 Amazon.com(AMZN) 가치 창출 개요",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798729128,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c640ceeb4ce650d53923a42c795664fea0b1078899d7b48fc5309433471040a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 38,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798801862,
      "signal": "우호적 변화",
      "netScore": 2.02,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 2.1,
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
          "score": -0.7,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -0.35,
          "level": "중립"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 0.17,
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
          "eventId": "d5cfb3f0676b0ac13456",
          "headline": "마이크론 대 샌디스크: 2027년 AI 메모리 붐이 주요 테스트에 직면함에 따라 어떤 주식이 큰 승리를 거둘 수 있을까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798801862,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b02e31805a61eb78d695f34a391168ff34cc71361bb3f6119b176a00854d794b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5ba1e75c19f33a854cf5",
          "headline": "샌디스크는 올해 급등하다가 70% 하락했다. 2027년에 다시 등반을 시작할 수 있는 이유는 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798726201,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=668f20c3e1c28b8e2abdcc024695b3b88a65a9bfbeff0bd706465894f0144fb6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f407203055acaf06bf42",
          "headline": "TrendForce는 NAND 가격이 3~8% 하락하고 2027년 공급 과잉이 발생할 것으로 예상합니다. Sandisk는 Micron의 AI 메모리보다 먼저 그것을 느낍니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798647098,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1945bd957008c67837205eec01c405c3c6a09276164de1e52c41f57761341a5e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d345921d8902c2409663",
          "headline": "Sandisk는 2026년 S&P 500 기업 중 두 번째로 좋은 기업이었습니다. 2027년에도 Sandisk가 최고가 될 수 있을까요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798644961,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=32b65e72e940bf5a7c3b94856c11030785fbb42ccf236ebfa2336c28c64f6cee",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6151330641aaad56ca37",
          "headline": "예측: Sandisk 및 Micron에 대한 1,000달러 투자는 2027년 말까지 이만큼 가치가 있을 것입니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798590002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dbac9f9f64956b81610e975c632f8faae72781635954640c9159b9a16b6572c8",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9736a6e55a86a3c6f9c6",
          "headline": "SanDisk는 2026년에 거의 3배 증가했습니다. 새로운 칩 커브에서 살아남을 수 있을까요?",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1798561988,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=953d6c9d61f41a08305d0355e6c7d7f75a3826af8efd93c7a08a7aeccf6ff088",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798731181,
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
          "eventId": "c21ec2e0da0947668cd6",
          "headline": "Qualcomm vs. Western Digital: 2027년에는 어느 기술 주식이 더 나은 매수인가요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798731181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=86eb0091babda721d11c939a203c01b764e5db121a8e86d8f5c4fffe3d9f974c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9ce310e34fdfea455934",
          "headline": "Jim Cramer는 Apple의 2016년 매각이 주가 하락과 사업 실패를 혼동할 위험이 있음을 보여준다고 말했습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798728451,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2dfbebf834aadadfe7572564501fa71476777abc582939625ec9f057377df466",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리·스토리지 가격 강세 수혜 가능성"
        },
        {
          "eventId": "333f0cce146739952e44",
          "headline": "ARM 대 Western Digital: 고성장 매출 대비 꾸준한 수익 확대",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798570521,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=61f405ffdcb7bf701f12780a9d7807a791262dcd4eeb560ce7254a6483df891a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798752027,
      "signal": "주의 강화",
      "netScore": -3.78,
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
          "score": -2.1,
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
          "eventId": "5f79880c9421beb07ea9",
          "headline": "메타의 나쁜 타이밍: AI 책임자는 Zuckerberg가 증언하기 전에 AI가 \"비즈니스 구축에서\" 인간을 이길 것이라고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798752027,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf879275ceb38c3bf87772e7009bce0830d1f93f17297c0b2c16eee54a93cc71",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a4488c6a3b766d53956a",
          "headline": "Arista Networks 대 ServiceNow: 2027년에는 어떤 기술 주식을 구매하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798742146,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=936abf445815f7e7f40fa86dc1da887b5b4e2b2083a4ec163cc3e328d5bc118e",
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
      "updatedAt": 1798826459.6103544,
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
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798730453,
      "signal": "중립·확인 대기",
      "netScore": -0.34,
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
          "eventId": "b47243dcb6fba4023f3e",
          "headline": "Google의 TPU 램프는 Google이 수익의 약 15~20%를 차지하는 Lumentum에게는 희소식입니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1798730453,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7a769a9ba50567176146ad428ec898546ea4c5bcda51e58b52a1133256ef8e05",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0177a69e6a6c0fc3bacf",
          "headline": "Lumentum(LITE)은 Marvell의 인수 제안 이전에 3분기에 11명의 헤지 펀드 보유자를 확보했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798659756,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bb19faf10d8082482b888ed588bebd3b6c1e14bcda3706d0da7e0e150888be92",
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
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798661289,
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
          "eventId": "c1598582b1699b38e571",
          "headline": "2001년에 매입한 GE의 주식 1,000주는 이제 GE Aerospace의 125주, GE HealthCare의 41주, GE Vernova의 31주가 되었습니다. 그 중 하나를 판매하기 전에 이전 가격을 세 가지 방법으로 나누어야 합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798661289,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=08d37d2fced7eefe1798bb6433769eca7621dcbacb73d29e2860a25ed4ee0c73",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a7c95d863f99f93cbec4",
          "headline": "Bloom Energy, GE Vernova는 데이터 센터가 자체 전력 확보를 위해 경쟁함에 따라 2027년에 AI의 큰 승자가 될 수 있다고 Baird의 Ross Mayfield는 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798561735,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6a8ad0318be348df525c92cb0cc391916dea19851caa0a0caadcc4925ce57461",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798640418,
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
          "eventId": "c3e068596f13c4bd8a3f",
          "headline": "Constellation Energy의 가장 좋은 사례는 이미 생산하고 있는 전력입니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798640418,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9d7bcd6f2ced098e33748f2b2eb41d7df742463e48001dd9d14bc629904219bc",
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
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798589528,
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
          "eventId": "824517fd59364dd5a408",
          "headline": "비스트라(VST) 주식은 새로운 원자력 거래 이후 합리적으로 보입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798589528,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf46d65b38055203d53e773dbf2569de6c0dd6939ba3b8d5303d108f995ab3b7",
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
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798665356,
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
          "eventId": "7eda2515cc8f6c778e85",
          "headline": "이튼 대 코닝: 2027년에는 어느 주식을 사는 것이 더 나을까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798665356,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0a5f95be1b261c5863ea77bfb0496cdc5cf314a6bfc54b38a4d2eaf5be699808",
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
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798768621,
      "signal": "중립·확인 대기",
      "netScore": 1.04,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.52,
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
          "eventId": "0ec892dbc8d26030b6b8",
          "headline": "Quanta Services의 637억 달러 백로그 설명",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798768621,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f48089fde927297cffd4702b9643402d4a40018b89e35b1fba88af0fdea30bbc",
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
    "HUBB": {
      "ticker": "HUBB",
      "updatedAt": 1798826459.6103544,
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
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798733102,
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
          "eventId": "8f2a15cc059100825b31",
          "headline": "Honeywell Technologies vs. Vertiv: 2027년에는 어느 산업 기술 주식이 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798733102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cd0d0896042a0c8e2c79edc488042b6041862ef077636188083bdbc18617d53f",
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
    "MOD": {
      "ticker": "MOD",
      "updatedAt": 1798826459.6103544,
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
      "updatedAt": 1798826459.6103544,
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
      "updatedAt": 1798826459.6103544,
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
      "updatedAt": 1798826459.6103544,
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
      "updatedAt": 1798826459.6103544,
      "dataAsOf": 1798561735,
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
          "eventId": "a7c95d863f99f93cbec4",
          "headline": "Bloom Energy, GE Vernova는 데이터 센터가 자체 전력 확보를 위해 경쟁함에 따라 2027년에 AI의 큰 승자가 될 수 있다고 Baird의 Ross Mayfield는 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798561735,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6a8ad0318be348df525c92cb0cc391916dea19851caa0a0caadcc4925ce57461",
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
    }
  }
};
