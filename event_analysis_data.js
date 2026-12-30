// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1798641234.1161807,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798604918,
      "signal": "중립·확인 대기",
      "netScore": 1.82,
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
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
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
        },
        {
          "eventId": "5728f86271c9741d0bee",
          "headline": "이 무너진 NeoCloud 주식은 2027년까지 3배가 될 수 있습니다. Microsoft와 Nvidia는 AI 미래에 수십억 달러를 쏟아 붓고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798495706,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=db997f8243faefaf896ce1c08e7a0e81e85be27aad240ac53c8c1db6cc2b44a6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "000a72b957baf8c5153e",
          "headline": "Microsoft CEO Satya Nadella는 AI 에이전트에 긴급 제동을 원합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798464160,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e704242c170808683dae5f25aa22dcce0359e971beaa7321e2865425c3d97003",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c099fbc5335dbd64a8b1",
          "headline": "Apple이 AI의 가장 큰 해에 Nvidia를 이겼습니다. Dan Niles는 AI 주식이 반등하기 전인 2027년 1분기에 '어려운' 패치를 칠 수 있다고 말했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798445502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecc0f1edb556d5197e631e532a1e704ffbfa181ace6a0f7ab17412a2238f0865",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ee6c119f65315202d875",
          "headline": "Microsoft CEO Satya Nadella는 AI가 실제로 사람들의 삶을 더 좋게 만드는지 의문을 제기하고 '황금 시대'에는 대행사가 필요하다고 경고합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798429971,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e4053c06be44f32ce8147f8dd702889b5c0813abec1e3de0a1c36fe5ae25a10e",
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
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798622667,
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
          "score": -2.8,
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
          "score": -5,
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
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3c8e088257cefc9ceab5",
          "headline": "Alphabet의 Waymo Robotaxis는 Tesla 또는 Zoox보다 앞서 펜실베니아에서 승인을 받았습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1798503801,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a25a336978df2d17679e8993cfac6454b1cb721dc26c855a14485af2e60319c7",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "02eea8dfff223e45ee71",
          "headline": "스트리밍 거대 기업의 진출로 독일의 TV 광고 시장이 활짝 열렸다고 Google의 올리버 프리드리히(Oliver Friedrich)가 말했습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798482902,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=771e98836396a84bc00ed9db1dee803dbd8aaca1406f16c146cc2f429b23788e",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a96e3b133fb0ace254a9",
          "headline": "알파벳 주식은 월스트리트의 많은 지원을 받고 있습니다. 하지만 문제가 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798479224,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7e8fed3f9dd119efbe656a9ac619084f65fe086a3c0f662eaa33b38639a64e8e",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ea401301a7f208ea75f7",
          "headline": "GOOGL SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1798470000.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
        {
          "eventId": "c099fbc5335dbd64a8b1",
          "headline": "Apple이 AI의 가장 큰 해에 Nvidia를 이겼습니다. Dan Niles는 AI 주식이 반등하기 전인 2027년 1분기에 '어려운' 패치를 칠 수 있다고 말했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798445502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecc0f1edb556d5197e631e532a1e704ffbfa181ace6a0f7ab17412a2238f0865",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "213a13072813ba7d02f3",
          "headline": "4분기에 매일 세 가지 새로운 AI 모델이 출시된 것으로 알려졌지만 Anthropic, OpenAI, Google 및 xAI는 가장 큰 개발자가 아니었습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798441520,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=456bfd3125a3f6178ce7fc1c40c1b6ae9c4f27e060301cb8d97043bf72f98e71",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a0598c1ec2e66cb26164",
          "headline": "SPCX, GOOGL, AMZN, META, INTC — 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798424025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=86964a056f92decc4097bc080c66a36cb15bca2ff3dc105ba5d493f33eee41ba",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4eab9e01795c10becab2",
          "headline": "SanDisk는 차세대 스토리지 붐의 가장 큰 승자가 될 수 있습니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798392816,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1388a7b4c2499378cca13a418b220d85fbe74fcf369d2abec2651ff1f6ca0077",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798619581,
      "signal": "우호적 변화",
      "netScore": 4.9,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.8,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.9,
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
        },
        {
          "eventId": "1765b4cdc92af737ecf8",
          "headline": "아마존이 원자력을 구매하는 동안 이 소규모 원자력 주식은 우라늄 자산을 구매하고 있습니다. 투자할 가치가 있나요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798559809,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a7d69def593e80f2d4ce22ea448d10f1c27f45efbc59076afe55c5523fa9d9cb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5132a589a96e3a9a0842",
          "headline": "엔비디아는 “AI 붐의 공동 서명자가 되었습니다.” 이제 보유자가 고객의 부채를 지고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798551166,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9fde6c20f96580d638e24fe165048196f98fad246af7d7d57585475950c1e279",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "ad342ce2d5721ce78f90",
          "headline": "감가상각비가 AI Capex를 따라잡을 때 Meta와 Amazon의 수익에 어떤 일이 발생합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798546053,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a3958e106a644836938fd9ab9c8e80cffe26614de2a488db9709a7e8e0dfef7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "b3baa173561a7ff68e30",
          "headline": "위험한 사업: 아마존이 엔비디아와 800억 달러 규모의 칩 대출 계약을 개시할 예정",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798497752,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fdfe0ffefd0a1e96f7e01118c4432fd20281024555eff4cec1362a2ad9c8747a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2927421dda0a865c5e80",
          "headline": "예측: Vistra의 Amazon 거래는 2027년에 이야기를 바꾸기 시작할 수 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798460402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dbfc9366bc9f8d5ddf34195972b9dbc1f315fa105b00429740d333cd78c5a5f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ed25cc4c830e2a2d1991",
          "headline": "예측: Vistra의 Amazon 거래는 2027년에 이야기를 바꾸기 시작할 수 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798460402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dbfc9366bc9f8d5ddf34195972b9dbc1f315fa105b00429740d333cd78c5a5f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c099fbc5335dbd64a8b1",
          "headline": "Apple이 AI의 가장 큰 해에 Nvidia를 이겼습니다. Dan Niles는 AI 주식이 반등하기 전인 2027년 1분기에 '어려운' 패치를 칠 수 있다고 말했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798445502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecc0f1edb556d5197e631e532a1e704ffbfa181ace6a0f7ab17412a2238f0865",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a0598c1ec2e66cb26164",
          "headline": "SPCX, GOOGL, AMZN, META, INTC — 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798424025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=86964a056f92decc4097bc080c66a36cb15bca2ff3dc105ba5d493f33eee41ba",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798600837,
      "signal": "주의 강화",
      "netScore": -3.83,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 0.18,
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
          "score": -4.72,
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
        },
        {
          "eventId": "76f41b879fd4344f4708",
          "headline": "Meta의 2026년 법적 법안은 458억 달러에 달할 수 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798553256,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cb6faff2fcdc37fc92b82876b2bdfacc04fed6ed711f8da9bf94722a0ee8dcff",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0f14a5c43a92769e7034",
          "headline": "Apple vs. Meta: 꾸준한 30% 상승 vs. 분석가 상승 20% - 두 가지 모두 \"안전한\" AI 플레이라고 부르지 마세요",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798552767,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3b9587d2ffc31fd9438c726751b94ab1bb4da2f90e3add881da457a223bf0bd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ad342ce2d5721ce78f90",
          "headline": "감가상각비가 AI Capex를 따라잡을 때 Meta와 Amazon의 수익에 어떤 일이 발생합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798546053,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a3958e106a644836938fd9ab9c8e80cffe26614de2a488db9709a7e8e0dfef7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "693f1f4b4ae92f988f98",
          "headline": "메타 또는 알파벳? 미디어 펀드 XLC의 가장 큰 주식은 2019년 이후 15차례 변동했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798545656,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90e9a118ba7e52d3ce4895df69ebd23c17567eb6fa9110289fbb93e0480c62bf",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c099fbc5335dbd64a8b1",
          "headline": "Apple이 AI의 가장 큰 해에 Nvidia를 이겼습니다. Dan Niles는 AI 주식이 반등하기 전인 2027년 1분기에 '어려운' 패치를 칠 수 있다고 말했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798445502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecc0f1edb556d5197e631e532a1e704ffbfa181ace6a0f7ab17412a2238f0865",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a0598c1ec2e66cb26164",
          "headline": "SPCX, GOOGL, AMZN, META, INTC — 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798424025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=86964a056f92decc4097bc080c66a36cb15bca2ff3dc105ba5d493f33eee41ba",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "57f469ce959d8d3a6180",
          "headline": "Pixelworks, Meta와 TrueCut 라이선스 계약 체결",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798390739,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c82d103b69c9c93159d2f815773b46844e9daa129d0d77e14f415f30bedf6fed",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bc866888a7827beecab5",
          "headline": "짐 크레이머: “국내 반도체 사용자가 승자이다.” 이는 Meta와 Microsoft에게 좋은 소식입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798387643,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1b955f7cf9cddc8a971a68e765b84593d44b8bcae14a6606447d3bb7336e17e7",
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
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798622672,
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
          "score": -2.98,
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
        },
        {
          "eventId": "0f14a5c43a92769e7034",
          "headline": "Apple vs. Meta: 꾸준한 30% 상승 vs. 분석가 상승 20% - 두 가지 모두 \"안전한\" AI 플레이라고 부르지 마세요",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798552767,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3b9587d2ffc31fd9438c726751b94ab1bb4da2f90e3add881da457a223bf0bd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "가격 전가 시 마진 방어, 판매량·교체주기 둔화 위험"
        },
        {
          "eventId": "99107f31ab44a39e2b93",
          "headline": "아마존, 애플, 코카콜라 간에 3,000달러를 나누는 방법",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798545002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d420739e2a8f564bcf9f113a20232d255159fcf989e053354760a5a0027dced7",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "95be79f00513ec0e4580",
          "headline": "마이크론과 SK하이닉스에는 압력이 가해졌지만 애플에게는 이익이 될까? 미 국방부, 군사 블랙리스트에서 중국 최대 DRAM 공급업체 제외",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798510903,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=85ca1f03f25ce3e544d22ed6030bc762b34502dbe5ecf2b49bb7981452d89687",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9ff8b3066f92f0778e39",
          "headline": "Apple이 금지한 중국 AI 동반 ​​앱, 가치 10억 달러 기록",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798507583,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8e2f16592d6c85e1be8e6c54ca5c073492dae2e59a82a66f1002409a46169591",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9d4dbb31b3356a7df0e0",
          "headline": "지정학이 중심이 되면서 S&P 500, 나스닥 선물 하락 — BE, NVDA, ASML, AAPL, IONQ 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798503590,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1ea6c5e4fe6da38763cf8e7405a7663d7fa03517a3c32ff58dc6ec143811c5ce",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9290152d442bb023403e",
          "headline": "지정학이 중심이 되면서 S&P 500, 나스닥 선물 하락 — BE, NVDA, ASML, AAPL, IONQ 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798503590,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1ea6c5e4fe6da38763cf8e7405a7663d7fa03517a3c32ff58dc6ec143811c5ce",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "eaa76b1bb4af88ba1d9c",
          "headline": "국회의원들이 중국 칩 규제가 대만을 위협할 수 있다고 경고한 후 애플(AAPL)이 주목받고 있습니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798499524,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=64cebe65a22f9d4df25825666a747f2d0c6f9915c698d1324ebc912fbfb07720",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8909c746ece5463016ed",
          "headline": "올해의 주식: 애플",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798470808,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7adfb336092e1cf4ccdaf67b24a00bf0a7fff068df4b535baaca4ff7272a1354",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "가격 전가 시 마진 방어, 판매량·교체주기 둔화 위험"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 17,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798597587,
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
          "score": -3.15,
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
          "score": -5,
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
        },
        {
          "eventId": "e1b69f320b76e2a87efb",
          "headline": "수익을 내기 전에 Tesla 주식을 구매해야 합니까?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798509001,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=47659374645457caac642164b60e4b02d3e716f50c3d2005ce6157d53015a7d1",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2776db0b0cb1d8b103d2",
          "headline": "Tesla는 \"최초 대응자와 협력하여\" Cybercab의 수동 제어 장치를 구축했습니다. 하나의 Robotaxi 위험을 완화하는 방법",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798499451,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0241cd65ad306cbe59bec1903cd15220ec76ac61e6c2691f49e15b0a1f0a62ee",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c099fbc5335dbd64a8b1",
          "headline": "Apple이 AI의 가장 큰 해에 Nvidia를 이겼습니다. Dan Niles는 AI 주식이 반등하기 전인 2027년 1분기에 '어려운' 패치를 칠 수 있다고 말했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798445502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecc0f1edb556d5197e631e532a1e704ffbfa181ace6a0f7ab17412a2238f0865",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "38c757a408266be919db",
          "headline": "Tesla는 최초의 Cybercab을 29,990달러에 판매했습니다. 이제 1월 2일 배송은 477,000을 완료해야 합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798392031,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6866fa4ec0e7664421777decfd8009ea9b6e523125453543d151b2cac9b8387f",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "663f6e2230d1b2eb6009",
          "headline": "트럼프의 에너지부는 위험한 외국 그리드 배터리 및 인버터를 차단하기 위해 이동합니다. 이는 Tesla와 GE Vernova에게 좋은 소식입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798377010,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22017b973e97df34c3a10e9a21f9f196a7e96d566aec7f04a1fdd78b3cb56357",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "24b6025b2f0247e657c0",
          "headline": "Tesla, Uber 및 Lyft의 Robotaxis로 인해 더 많은 트래픽이 발생할 수 있습니다. ARK Invest가 Elon Musk의 터널이 승리하는 것으로 보는 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798363028,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=244ff61fe919a00d6a3ee497fc93a0ee03f66516db03d7846bd7d510472a06b5",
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
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798582741,
      "signal": "중립·확인 대기",
      "netScore": -1.54,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.1,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.15,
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
          "score": -3.5,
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
        },
        {
          "eventId": "233fba2087d0c3e628ea",
          "headline": "오라클 주식은 1986년 IPO 이후 최장 분기 손실 기록을 3일 만에 기록했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798558716,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e505638a8e9748627e27129870d7b0e12b4d1b4c856d685ca5940af988646838",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5132a589a96e3a9a0842",
          "headline": "엔비디아는 “AI 붐의 공동 서명자가 되었습니다.” 이제 보유자가 고객의 부채를 지고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798551166,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9fde6c20f96580d638e24fe165048196f98fad246af7d7d57585475950c1e279",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "ad342ce2d5721ce78f90",
          "headline": "감가상각비가 AI Capex를 따라잡을 때 Meta와 Amazon의 수익에 어떤 일이 발생합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798546053,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a3958e106a644836938fd9ab9c8e80cffe26614de2a488db9709a7e8e0dfef7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "c9ce5b2dcba86675b223",
          "headline": "오라클은 6,380억 달러 규모의 백로그에서 칩 규칙을 제거하여 계약을 대체했다고 밝혔습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798490284,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=83166e67f2a369dd5e9db41bd5407e966a6d24248fc00887b9ce2646b6b1b92e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f493ada43300ae226092",
          "headline": "Oracle에 대한 나쁜 소식: OpenAI는 \"내년에 공개되어야 하며\" 4분기 목표를 놓친 것으로 알려짐",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798477562,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=63ddaabbe242463c8bf160ece175c1718e4c1c273b8a48b7323f9fd442c46658",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8838eecfee7e36c82f06",
          "headline": "오라클 주식은 AI 버블이 어디에서 터질지 보여줍니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798465206,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3fd5a7f079eded527459bd7b63adb1b17dc412233818a6715801e16ee444e6f0",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b698320dd37ebbecfabb",
          "headline": "CRWV, NBIS, ORCL: AI 연구소가 내부 Q4 목표를 달성하지 못한 것으로 알려지면서 OpenAI 공급업체는 사전 시장에서 급락",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798448697,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=53e40bcd26aa7026e9655305cacf74e6e821602a81a4ce1ed5471cbfc3403633",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9e2561d5ee10e3714a0d",
          "headline": "미국의 칩 봉쇄는 중국의 \"희토류에 대한 초크홀드\"를 불러옵니다. Micron의 30억 달러 공급망 계획은 스마트 보험처럼 보입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798370701,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=75b4e24720218fececeb7b1157835493a4d5a4deb928e22a86959184d727c477",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "클라우드 수요와 자본 부담 동시 확대"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798555960,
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
          "eventId": "9d2549773ff7d04e4a17",
          "headline": "Anthropic은 Salesforce를 구매할 예정입니까? Anthropic 시장 가치의 6%에 불과합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798555960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e1692bea605358c41f0b6871a9ca9b735af54d754dcdbf3b2770a6c272b11e01",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3cf398e231d30ef090ff",
          "headline": "Salesforce(CRM), 소프트웨어 가격 재작성으로 36억 달러 규모의 Fin 거래 종료",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798553188,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=17988b6964481739a6439163f6904f8885c8537640fab77673aadc5b4cda0b01",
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
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798613066,
      "signal": "우호적 변화",
      "netScore": 5.53,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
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
          "score": 1.4,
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
          "eventId": "09346fd61aa0b96b56fe",
          "headline": "Michael Burry는 Palantir 주식을 5000억 달러 가치로 다시 공매도하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798578287,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c4c5122ceef757820e75f2a30ad4b3a9e14a0a3eb7a4e391e6da19a2f6f7985a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4303823ae230a8e3ecd6",
          "headline": "Palantir 주식은 3년 만에 약 12배 상승했습니다. 3개를 더 추가하면 가치가 있을 것이라고 생각하는 내용은 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798534862,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e2517d9acfb769b50aa0aab45eea0883ef865c9644d2b4443ffbba24bd287700",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d783e8c3af7ee70682f1",
          "headline": "Palantir와 Nvidia는 잊어버리세요: Comfort Systems가 5년 동안 모든 S&P 500 주식을 능가했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798474322,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1057bd8d3d45744968c038faef9b20f11a323aa3934e7aeaea929019037108c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7117dc3f56d7eda2cd1b",
          "headline": "다우, S&P 500, 나스닥 선물은 트럼프가 서명 없이 더욱 엄격한 칩 수출 통제를 추진하자 밤새 하락했습니다. — INTC, USAR, ANT, IREN 주식에 집중",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798428395,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=95c14c43f8d603571e10045332c01b937962d08d3c7d46e8c764492bf49de9bf",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7cb61d009cb75d726ccf",
          "headline": "JPMorgan은 Palantir를 262달러로 보고 있습니다. 마이클 버리(Michael Burry)는 키가 작다. 새로운 계약으로 해결될 것입니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798385771,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=011aa422ef4943c487100aecd6f3234251e871d93089fd8e6a2bed5abcd951a3",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2104fc039ad7df7f19b7",
          "headline": "예측: Palo Alto Networks는 2027년 말까지 Palantir보다 더 가치가 있을 것입니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798381861,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c3dc857ca1a561c4e196bc6f588e414057dd404145f340c6b0e5321ffd219041",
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
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798619197,
      "signal": "주의 강화",
      "netScore": -6.74,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.8,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.9,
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
          "score": -4.2,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -2.8,
          "level": "주의"
        }
      },
      "evidence": [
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
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "906ba8a743ed92501dd4",
          "headline": "오라클은 2030년까지 더 이상 자본 조달을 하지 않겠다고 말한 후 OpenAI의 AI 칩을 구매하기 위해 160억 달러의 대출을 요청한 것으로 알려졌습니다. – ORCL 주식은 2001년 이후 최악의 해를 기록했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798607104,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7132537c4887be1e8a2e1e5aeba3166fd860f5c2a8c4ad888a84bb93730fae7b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "84d3485ea0a35bd4b07c",
          "headline": "Rapid7 Stock, NVIDIA 거래로 새로운 AI 테스트 도구 확보",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798596669,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b93268a6e6eb29a1a66c218ebd9bd31f970bddb28e3e0b89dd95360e2425b542",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "8942346da5e978cef7b4",
          "headline": "AMD 대 Nvidia: 2027년에 더 나은 구매를 결정하는 요소는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798586702,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b997ef4e6645a4c5afc63222fda38877bc49a8e68f4eec9989cc4e5346c9663c",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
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
          "eventId": "09346fd61aa0b96b56fe",
          "headline": "Michael Burry는 Palantir 주식을 5000억 달러 가치로 다시 공매도하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798578287,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c4c5122ceef757820e75f2a30ad4b3a9e14a0a3eb7a4e391e6da19a2f6f7985a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 50,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798607104,
      "signal": "중립·확인 대기",
      "netScore": -0.67,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": -0.35,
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
          "score": -1.4,
          "level": "주의"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -3.5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 1.4,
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
          "eventId": "906ba8a743ed92501dd4",
          "headline": "오라클은 2030년까지 더 이상 자본 조달을 하지 않겠다고 말한 후 OpenAI의 AI 칩을 구매하기 위해 160억 달러의 대출을 요청한 것으로 알려졌습니다. – ORCL 주식은 2001년 이후 최악의 해를 기록했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798607104,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7132537c4887be1e8a2e1e5aeba3166fd860f5c2a8c4ad888a84bb93730fae7b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "09346fd61aa0b96b56fe",
          "headline": "Michael Burry는 Palantir 주식을 5000억 달러 가치로 다시 공매도하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798578287,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c4c5122ceef757820e75f2a30ad4b3a9e14a0a3eb7a4e391e6da19a2f6f7985a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "e6668eccdbe9122f2646",
          "headline": "Oracle Stock: OpenAI의 보고된 누락으로 인해 6,380억 달러 규모의 백로그가 주목을 받고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798577392,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d6dea600eade1c7cc06a177dc7908fff6f36f09c5ea149eb97de6ac89162febf",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "9016d2ad9f80f8468774",
          "headline": "황이 워싱턴 낙진에 직면함에 따라 Google, AMD가 Nvidia에서 입지를 굳힌 것으로 알려졌습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1798573137,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=75b8add8e9bd4a6fa1334f529c68786a8eabd649d9db2f6c6efc36f3165f682a",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4d94165f6b64673d53c9",
          "headline": "메타 플랫폼(META)에는 360억 달러의 AI 칩 회계 위험이 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798553170,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1ea1a90cf6095836cde833bbd2b3cc114619f487b31713a2b74e34f8511c65e8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "f3c4d26e9754e1fede58",
          "headline": "의견: Morgan Stanley는 “AI 투자 주기의 갑작스러운 종료”를 조심하십시오. 오라클 채권이 먼저 매도될 것",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798551422,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=81d772bbad88ca501f283b52db3c0d3e27cb65b74f8c650a0b36d9cabe9719ec",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "ff7f38e48ddfd49eca4a",
          "headline": "Amazon vs. Alibaba: 둘 다 AI에 수십억 달러를 투자하고 있지만 2027년에는 어떤 주식을 사는 것이 더 현명한가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798542361,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c0300f59b9f06e03e8f282c8ac1d21f218f8fabc13277ee188b3fdc81f872934",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "9ff8b3066f92f0778e39",
          "headline": "Apple이 금지한 중국 AI 동반 ​​앱, 가치 10억 달러 기록",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798507583,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8e2f16592d6c85e1be8e6c54ca5c073492dae2e59a82a66f1002409a46169591",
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
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798601047,
      "signal": "중립·확인 대기",
      "netScore": -1.48,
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
          "score": -1.05,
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
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "9a78e42dbeaa51f22af6",
          "headline": "Frore Systems는 Broadcom과 협력하여 차세대 3.5D AI XPU 냉각을 위한 LiquidJet 제공",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798541460,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=20613b1dc99e703f3d30829eeea6de7f41a46a070d555612706149fb163bb958",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "36293903bd7ad7b5a380",
          "headline": "USAR, MP, UUUU 주식은 트럼프의 중국 칩 이전 이후 하룻밤 사이에 급등했습니다: 소매 거래자들은 Nvidia, Micron, Sandisk, Broadcom이 미국 공급업체를 지원할 수 있다고 추측합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798434147,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f286013ddac4072e32f9dd18a9e72dfab07beeaa3c4cec2446e4dfeace810ade",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "677cb3b09191e7f65a93",
          "headline": "Barclays는 Anthropic의 성장 둔화를 보고 있습니다. 랙을 막는 Broadcom에게는 나쁜 소식입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798374019,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=120bb0dbe6ceb0dfc6c6846727287587e9ed05f486ee63a1eb4dff4d753d148e",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c84f647583da9ae9dd62",
          "headline": "Michael Burry는 일주일 이내에 Nvidia 지분을 매각하고 대신 이 AI 칩 주식에서 새로운 위치를 구축하고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798318202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0dd2a7dbd41e278c83c29f0cb94999b6f105d0c84f14f4d37082d91a0a096dc5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798552767,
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
          "eventId": "0f14a5c43a92769e7034",
          "headline": "Apple vs. Meta: 꾸준한 30% 상승 vs. 분석가 상승 20% - 두 가지 모두 \"안전한\" AI 플레이라고 부르지 마세요",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798552767,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3b9587d2ffc31fd9438c726751b94ab1bb4da2f90e3add881da457a223bf0bd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "스마트폰 수요가 줄면 고객 칩 수요에 부담"
        },
        {
          "eventId": "8909c746ece5463016ed",
          "headline": "올해의 주식: 애플",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798470808,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7adfb336092e1cf4ccdaf67b24a00bf0a7fff068df4b535baaca4ff7272a1354",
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
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798570521,
      "signal": "주의 강화",
      "netScore": -4.19,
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
        },
        {
          "eventId": "bbddd556abac667783b0",
          "headline": "AI 에이전트에는 \"40배 정도\" 더 많은 CPU가 필요할 것이라고 Cloudflare의 CEO가 말했습니다. 이는 AMD와 Arm에게 좋은 소식입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798536212,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8a8180b8272b37422f4037629de2984a188965277c22e45f87be266104cfc608",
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
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798473083,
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
          "eventId": "97d57d4007defbe0c095",
          "headline": "트럼프가 \"많은 문제를 일으킬 수 있는\" 칩 수출 법안을 법으로 제정하자 마벨 주가는 1% 하락",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798473083,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7e50842410314e3dc22a0fa86d0b4e2ae830daf4dbf8de8e20a76ee82d52ab96",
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
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798619197,
      "signal": "주의 강화",
      "netScore": -9.02,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.75,
          "level": "주의"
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
          "score": -4.37,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.15,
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
        },
        {
          "eventId": "11dd6611636e7e2d6ded",
          "headline": "미국 주식은 아침 거래에서 하락 – 칩 수출 통제, 쿠바 파업 속에서 NVDA, INTC, USAR, CRML 주식에 집중",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798470682,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dab0772530e7984283932718d81585518cde9d516350275ffef1527103507005",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e9e3a88b589217224a6a",
          "headline": "NVDA, INTC, MU 재평가 예정? World Trade Securities는 2027년 칩 회복을 수익으로 보고, 주가 조정에도 불구하고 잔고 신호 확대",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798434636,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d29ef3ed486934fea9abb14ef155793ba01db31bc543d721fbbb4fe64b4f0fe1",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7117dc3f56d7eda2cd1b",
          "headline": "다우, S&P 500, 나스닥 선물은 트럼프가 서명 없이 더욱 엄격한 칩 수출 통제를 추진하자 밤새 하락했습니다. — INTC, USAR, ANT, IREN 주식에 집중",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798428395,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=95c14c43f8d603571e10045332c01b937962d08d3c7d46e8c764492bf49de9bf",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a0598c1ec2e66cb26164",
          "headline": "SPCX, GOOGL, AMZN, META, INTC — 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798424025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=86964a056f92decc4097bc080c66a36cb15bca2ff3dc105ba5d493f33eee41ba",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5252c85ac35eaf250d15",
          "headline": "트럼프는 중국 칩 법안이 '나쁘고 위험하다'고 말했지만 통과시킬 것입니다 – NVDA, AMD, INTC 주식은 하락하는 반면 USAR, UUUU, MP 주식은 상승합니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798422740,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=27ed6ebd4cae4181b3c31fcac6e4ccd8c74cb061b4de48f3ddbf405a647d76fa",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "70f29e513426f1d6b79d",
          "headline": "5년 후에 엔비디아보다 가치가 더 높아질 수 있는 인공지능(AI) 주식 1가지",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798377721,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2f3659dbcbe8c3634f29a92df10e2739b8ea7962429a26a4d2dcfec06fd5abc3",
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
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798616499,
      "signal": "주의 강화",
      "netScore": -2.1,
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
          "score": 0.0,
          "level": "중립"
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
          "eventId": "f80fd20763be9fdc3fe7",
          "headline": "엔비디아가 아닙니다. 대만 세미가 아닙니다. 이 네덜란드 회사는 모든 AI 칩 뒤에 있는 기계를 제어합니다.",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1798393802,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5fab23ea18d200f113af34c7d739b666bd87ad53d4a6bae9f824451989e5cf60",
          "factorChanges": {
            "competitiveRisk": -2,
            "customerConcentration": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798622667,
      "signal": "주의 강화",
      "netScore": -2.17,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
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
        },
        {
          "eventId": "9d4dbb31b3356a7df0e0",
          "headline": "지정학이 중심이 되면서 S&P 500, 나스닥 선물 하락 — BE, NVDA, ASML, AAPL, IONQ 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798503590,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1ea6c5e4fe6da38763cf8e7405a7663d7fa03517a3c32ff58dc6ec143811c5ce",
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
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798453562,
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
          "eventId": "89f5a8ade7717cb7283c",
          "headline": "Dell 대 Applied Materials: Dell의 수익은 72% 급증하고 있지만 Applied Materials가 2027년에 구매하기에 더 스마트한 AI 주식입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798453562,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4c892e144b6a1b5a6e0037decfccd975fa0840a51ec7f6d98243872ea4b2f30a",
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
    "LRCX": {
      "ticker": "LRCX",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798336340,
      "signal": "주의 강화",
      "netScore": -4.19,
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
          "eventId": "bbea491aa48cea681f61",
          "headline": "Micron의 \"훌륭한 수익\"은 AI 지출 \"조사\"로 인해 보상을 받지 못했습니다. Oracle의 24% Week에서는 메모리가 진짜 걱정거리라고 밝혔습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798336340,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca1ae16cfe8e0465550ca8d3b05ddbbbe94c2967d5b8719ffba33b4ab21ca1c1",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "054cbbe0c4df6b85a698",
          "headline": "\"회사는 당신에게 기다리라고 돈을 지불하고 있습니다\": Micron의 자사주 매입을 통해 보유자들은 사이클 토론에 참여할 수 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798329536,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=704e9ce13a0acdb7f1100cb4daf7f6e624b825feb80129076a1ca2eaa782ea4f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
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
      "updatedAt": 1798641234.1161807,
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
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798619197,
      "signal": "우호적 변화",
      "netScore": 3.86,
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
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 2.97,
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
          "eventId": "906ba8a743ed92501dd4",
          "headline": "오라클은 2030년까지 더 이상 자본 조달을 하지 않겠다고 말한 후 OpenAI의 AI 칩을 구매하기 위해 160억 달러의 대출을 요청한 것으로 알려졌습니다. – ORCL 주식은 2001년 이후 최악의 해를 기록했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798607104,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7132537c4887be1e8a2e1e5aeba3166fd860f5c2a8c4ad888a84bb93730fae7b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "09346fd61aa0b96b56fe",
          "headline": "Michael Burry는 Palantir 주식을 5000억 달러 가치로 다시 공매도하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798578287,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c4c5122ceef757820e75f2a30ad4b3a9e14a0a3eb7a4e391e6da19a2f6f7985a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "e6668eccdbe9122f2646",
          "headline": "Oracle Stock: OpenAI의 보고된 누락으로 인해 6,380억 달러 규모의 백로그가 주목을 받고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798577392,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d6dea600eade1c7cc06a177dc7908fff6f36f09c5ea149eb97de6ac89162febf",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "307e056d297b0f9cdeb6",
          "headline": "Counterpoint의 Neil Shah는 '자격을 갖춘 네 번째 공급업체는 구매자에게 실질적인 영향력을 제공합니다.'라고 말합니다. 마이크론은 일주일 만에 8% 하락했다. MU에 $200,000가 있는 65세 노인에게 의미하는 바는 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798553494,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d6ffdda484a212063dbe8f87e8b368d57f3b43c92d7cae30f1c6500e06b6bbf4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "4d94165f6b64673d53c9",
          "headline": "메타 플랫폼(META)에는 360억 달러의 AI 칩 회계 위험이 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798553170,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1ea1a90cf6095836cde833bbd2b3cc114619f487b31713a2b74e34f8511c65e8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "0f14a5c43a92769e7034",
          "headline": "Apple vs. Meta: 꾸준한 30% 상승 vs. 분석가 상승 20% - 두 가지 모두 \"안전한\" AI 플레이라고 부르지 마세요",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798552767,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3b9587d2ffc31fd9438c726751b94ab1bb4da2f90e3add881da457a223bf0bd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리 ASP와 이익률 개선 가능성"
        },
        {
          "eventId": "f3c4d26e9754e1fede58",
          "headline": "의견: Morgan Stanley는 “AI 투자 주기의 갑작스러운 종료”를 조심하십시오. 오라클 채권이 먼저 매도될 것",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798551422,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=81d772bbad88ca501f283b52db3c0d3e27cb65b74f8c650a0b36d9cabe9719ec",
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
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798590002,
      "signal": "중립·확인 대기",
      "netScore": -1.19,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "score": -0.7,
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
        },
        {
          "eventId": "34079dc9497ef0715094",
          "headline": "Josh Brown에 따르면 Micron과 Sandisk의 \"초과 수익성\"은 하이퍼스케일러 지출입니다. 메모리의 붐은 이제 거대 기술 기업의 마진을 타고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798549593,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=06f92ca97fc94170e28c65a135b5615fa6bdc37547d60ecf49d16dc10943d4e4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c19bf92c58a17d910525",
          "headline": "Sandisk의 889억 달러 장기 계약으로 칩 점유율 대폭 하락",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798545247,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2846c2ade888210f9dbc46e91a2a6d1096fae88c202a80cc3e16e45638bdfcaa",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "737555da0ca70e8a5f38",
          "headline": "Sandisk 주식은 오늘날 부진했습니다. 이로 인해 매도가 가능합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798507914,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6c771b66b69b90cbbe842563e39e87af6f8b368d22be9e0489babaff8b14f41",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "01cbbc5733a0ab751870",
          "headline": "Sandisk는 2026년에 195%의 성과를 거둔 후 매수하기에는 너무 늦었나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798460402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fba7c1bcd517826cdcd3d8fdfe157399007a9cd1233e04b05e4093463404f55e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "36293903bd7ad7b5a380",
          "headline": "USAR, MP, UUUU 주식은 트럼프의 중국 칩 이전 이후 하룻밤 사이에 급등했습니다: 소매 거래자들은 Nvidia, Micron, Sandisk, Broadcom이 미국 공급업체를 지원할 수 있다고 추측합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798434147,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f286013ddac4072e32f9dd18a9e72dfab07beeaa3c4cec2446e4dfeace810ade",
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
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798570521,
      "signal": "주의 강화",
      "netScore": -5.04,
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
        },
        {
          "eventId": "87e7ebe2ff6ffc706043",
          "headline": "Western Digital 주식 투자자가 주목해야 할 한 가지 숫자",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798554623,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=15f1bc5501ed5bea719ad1c9959d78688cb142a00a8d6179e6459b3845568a41",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0f14a5c43a92769e7034",
          "headline": "Apple vs. Meta: 꾸준한 30% 상승 vs. 분석가 상승 20% - 두 가지 모두 \"안전한\" AI 플레이라고 부르지 마세요",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798552767,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3b9587d2ffc31fd9438c726751b94ab1bb4da2f90e3add881da457a223bf0bd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리·스토리지 가격 강세 수혜 가능성"
        },
        {
          "eventId": "b7f9dbaf8824fe46e0e7",
          "headline": "이 메모리 약자는 2026년에 MU, WDC, DRAM을 압도했습니다. 월스트리트는 또 다른 140% 상승 여력을 보고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798525026,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a250d65f6e1bd634d63dbd56565aa5b3f4ab2b0f6ead05ec206f40de234c47c5",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8909c746ece5463016ed",
          "headline": "올해의 주식: 애플",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798470808,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7adfb336092e1cf4ccdaf67b24a00bf0a7fff068df4b535baaca4ff7272a1354",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리·스토리지 가격 강세 수혜 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1798641234.1161807,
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
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798551020,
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
          "eventId": "239cfea52630c9ab20b1",
          "headline": "코히런트가 9억 6천만 달러의 이익을 현금으로 가져오지 못한 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798551020,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b8359aaf4ab475c08879738c0bf11fd6ed8121e9cbc39b3d8411415434270d73",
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
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798473083,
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
          "eventId": "97d57d4007defbe0c095",
          "headline": "트럼프가 \"많은 문제를 일으킬 수 있는\" 칩 수출 법안을 법으로 제정하자 마벨 주가는 1% 하락",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798473083,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7e50842410314e3dc22a0fa86d0b4e2ae830daf4dbf8de8e20a76ee82d52ab96",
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
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798561735,
      "signal": "주의 강화",
      "netScore": -4.05,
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
          "eventId": "80472edd86700fbfee85",
          "headline": "Bloom Energy, GE Vernova는 데이터 센터가 자체 전력 확보를 위해 경쟁함에 따라 2027년에 AI의 큰 승자가 될 수 있다고 Baird의 Ross Mayfield는 말합니다.",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798561735,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6a8ad0318be348df525c92cb0cc391916dea19851caa0a0caadcc4925ce57461",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c22180fde0bd9eb48913",
          "headline": "GE Vernova는 2032년까지 가스 터빈 예약을 보유하고 있습니다. 이것이 해자입니까 아니면 2027년으로 향하는 위험입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798421701,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=17af7742d6c432d93b3bc15980cf5c7bba040f4b66f111dfcd73c47547578142",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "663f6e2230d1b2eb6009",
          "headline": "트럼프의 에너지부는 위험한 외국 그리드 배터리 및 인버터를 차단하기 위해 이동합니다. 이는 Tesla와 GE Vernova에게 좋은 소식입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798377010,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22017b973e97df34c3a10e9a21f9f196a7e96d566aec7f04a1fdd78b3cb56357",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1798641234.1161807,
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
    "VST": {
      "ticker": "VST",
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798589528,
      "signal": "우호적 변화",
      "netScore": 3.0,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
        },
        {
          "eventId": "11b02d5718f78162baa2",
          "headline": "Bloom Energy 대 Vistra: 2027년에 어떤 에너지 주식을 매수하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798479301,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c73d5ecc3911cbb02b03ab465102d067a530fd6d58affa4fc20a7d4e6c3bddd8",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2927421dda0a865c5e80",
          "headline": "예측: Vistra의 Amazon 거래는 2027년에 이야기를 바꾸기 시작할 수 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798460402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dbfc9366bc9f8d5ddf34195972b9dbc1f315fa105b00429740d333cd78c5a5f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ed25cc4c830e2a2d1991",
          "headline": "예측: Vistra의 Amazon 거래는 2027년에 이야기를 바꾸기 시작할 수 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798460402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dbfc9366bc9f8d5ddf34195972b9dbc1f315fa105b00429740d333cd78c5a5f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1798641234.1161807,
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
      "updatedAt": 1798641234.1161807,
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
      "updatedAt": 1798641234.1161807,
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
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798467765,
      "signal": "중립·확인 대기",
      "netScore": -0.91,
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
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "94103f264c88c7c5f83b",
          "headline": "Vertiv 주식은 5월 이후 절반으로 줄었고 주문은 두 배로 늘어났습니다. 딥을 구매하시겠습니까?",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798467765,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ef4a5a686404373ab0faf4511998673c6ad49facf64b9bafd4e4269b9fd0d568",
          "factorChanges": {
            "insiderSignal": -2,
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
      "updatedAt": 1798641234.1161807,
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
      "updatedAt": 1798641234.1161807,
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
      "updatedAt": 1798641234.1161807,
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
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798474322,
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
          "eventId": "d783e8c3af7ee70682f1",
          "headline": "Palantir와 Nvidia는 잊어버리세요: Comfort Systems가 5년 동안 모든 S&P 500 주식을 능가했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798474322,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1057bd8d3d45744968c038faef9b20f11a323aa3934e7aeaea929019037108c",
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
      "updatedAt": 1798641234.1161807,
      "dataAsOf": 1798561735,
      "signal": "중립·확인 대기",
      "netScore": -0.91,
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
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "80472edd86700fbfee85",
          "headline": "Bloom Energy, GE Vernova는 데이터 센터가 자체 전력 확보를 위해 경쟁함에 따라 2027년에 AI의 큰 승자가 될 수 있다고 Baird의 Ross Mayfield는 말합니다.",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798561735,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6a8ad0318be348df525c92cb0cc391916dea19851caa0a0caadcc4925ce57461",
          "factorChanges": {
            "insiderSignal": -2,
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
