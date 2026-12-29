// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1798512019.3085215,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798464160,
      "signal": "우호적 변화",
      "netScore": 3.22,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.57,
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
          "score": -2.1,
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
        },
        {
          "eventId": "743117aae39ebe63debd",
          "headline": "Microsoft(MSFT)는 Bosch AI 파트너십에 따라 완전히 가치를 인정받고 있습니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798225660,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0edfffdf21d90f4a2d0311bf54ee1d8dcdb1d43804af4992a16dad169e1cc488",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "39a2076f356667d47c6b",
          "headline": "78세 노인이 마이크로소프트가 1996년에 인수한 80만 달러의 위험을 줄일 수 있는 3가지 방법",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798189937,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b1b03bf1998a6d88dca4533b3a9d18f1ed85049b9bb1257d9d3600c1abfc5ffc",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b4211f50f7d0763f4718",
          "headline": "Microsoft는 공급할 수 있는 것보다 더 많은 수요를 가지고 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798130128,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ccf3221d8e20819f1bdce78f61e569e9c7d963c2b83920fdd72f39aa024beaef",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "52a526452517a967da7e",
          "headline": "Microsoft Corp.(MSFT), AI 투자로 수익 성장 가속화로 탁월한 성과 달성",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798128490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=38ca7351033d9d32f5d418a8a7c2242f2a1b2c53a2fc7f5dedfb7dade99c29fa",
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
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798482902,
      "signal": "주의 강화",
      "netScore": -9.81,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.27,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -4.02,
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
          "score": -0.7,
          "level": "중립"
        }
      },
      "evidence": [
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
        },
        {
          "eventId": "6a40788d05ee3e605917",
          "headline": "AMD의 데이터 센터 기회는 CPU 사업보다 더 클 수 있습니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798383877,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8995efa2a8f7a3591f0dfce2c75f100e704151ae2cdbd2afaeb61a50172e94d7",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "db869d98892a7140bf3f",
          "headline": "AI가 데이터 스토리지에 대한 수요를 주도함에 따라 Seagate는 중요한 기회를 잡을 수 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798304643,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=21f6face779efae2d50690bee1833df05f85459c3ff5951d19abaf637bfef907",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0c77acfbc00b6e722e60",
          "headline": "Apple은 Microsoft, Meta, Alphabet 및 Amazon을 합친 것보다 두 배나 많은 잉여 현금 흐름을 창출했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798299520,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7256d4f2d939f1ceedd51cb72d9c4187ac682a99ea891612abc17214252ebc64",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7a91eae24d8b65e406d2",
          "headline": "예측: 이 주식은 2027년 최고 성과를 내는 \"Magnificent Seven\" 주식이 될 것입니다(힌트: Nvidia가 아닙니다)",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798237501,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=26120c41ee122ff708d63a6e65802a303767b440f772edd658f1e0b9c3b1a301",
          "factorChanges": {
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f79e8af21c580fbe324d",
          "headline": "마이클 버리(Michael Burry), 구글에 칩 공급업체 인수",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798224420,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4b6197a265dab3fae4287f775eb9a2a4790052a1bbf386656f98a297342a1918",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 21,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798460402,
      "signal": "주의 강화",
      "netScore": -4.69,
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
          "score": -4.02,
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
        },
        {
          "eventId": "0c77acfbc00b6e722e60",
          "headline": "Apple은 Microsoft, Meta, Alphabet 및 Amazon을 합친 것보다 두 배나 많은 잉여 현금 흐름을 창출했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798299520,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7256d4f2d939f1ceedd51cb72d9c4187ac682a99ea891612abc17214252ebc64",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0b8f5a939e2a8f824033",
          "headline": "Amazon: AWS 성장 가속화, 맞춤형 실리콘, 소매 마진 개선 및 매력적인 가치 평가",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798268077,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ab80cfe48f376d231911dfeebf49d7145a87b32bf270b2e98fcbf929351e4421",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "72a238abc84af125fcbe",
          "headline": "예측: 역사에 따르면 Nvidia 주식은 다음 수익 보고서 이후에 이러한 움직임을 보일 것입니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1798230482,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f2f287c487c04d08b89c88d9ce9293470e20c3b7ae11480403de77c3a64a585c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9154f2abee1de2388e51",
          "headline": "의견: AI 부채발행은 3기 '1기로 끝났다'. Meta와 Oracle로부터 훨씬 더 많은 채권을 기대합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798202181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a752ae3e87559142aa002bdb3ef42f19b1293bce2a732929cfe92417e9bf475f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "e838f1fe94ae6bdd78a8",
          "headline": "Alphabet의 TPU 칩은 \"새로운 AWS가 될 수 있습니다.\" 이는 Nvidia의 가격 결정력에 대한 나쁜 소식입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798193559,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ac8355e0ee75d89151cdcb9bb4f0a2f90a9d560da17627caa576edba6ef72bc4",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798445502,
      "signal": "주의 강화",
      "netScore": -4.34,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 0.52,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.92,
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
        },
        {
          "eventId": "0c77acfbc00b6e722e60",
          "headline": "Apple은 Microsoft, Meta, Alphabet 및 Amazon을 합친 것보다 두 배나 많은 잉여 현금 흐름을 창출했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798299520,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7256d4f2d939f1ceedd51cb72d9c4187ac682a99ea891612abc17214252ebc64",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bbe8584955b4f1f377ec",
          "headline": "Anthropic은 이제 수익의 15%로 Meta보다 더 많은 가치가 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798207427,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=96a885973654642808bfcfd90b1239d62677d39cc55e6d1cc279383c482b4eaf",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9154f2abee1de2388e51",
          "headline": "의견: AI 부채발행은 3기 '1기로 끝났다'. Meta와 Oracle로부터 훨씬 더 많은 채권을 기대합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798202181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a752ae3e87559142aa002bdb3ef42f19b1293bce2a732929cfe92417e9bf475f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "cb08448a8ad81ba8c82f",
          "headline": "Muse AI 에이전트의 신속한 채택으로 투자자 심리가 메타 플랫폼(META) 주가 상승",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798129745,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2d3fbaa5d5a898606a3a05c01172b0a5baa2bddbe81fb6f41d104765b952f087",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798470808,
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
          "score": -2.62,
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
        },
        {
          "eventId": "0ac93718f5ec0f8a8f0c",
          "headline": "Qualcomm 소유자는 Apple보다 휴대폰에 대해 더 걱정해야 합니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798466413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ced6aac9ea461a70ff7592c791e69b5190666b96dabd55324ca2f64ecf3f6b7e",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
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
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d50ffd06e18d7f0cd765",
          "headline": "5년 후 마이크론 주식은 어디에 있을까요?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798395782,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b228725b1d5cd96c3490e9975e6ec3b6e530183f7ee2c79cb0f78edd14550a20",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "df9a766ce8fcc173a607",
          "headline": "애플이 아닙니다. 엔비디아가 아닙니다. 이것은 2027년 최대 주식 승자가 될 수 있습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798389192,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a9cadf433d70f98b36aefe42c265f29c88f9a1e8fc5d8d12722634f445c07902",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "df0bc7545392a9795081",
          "headline": "애플의 다음 수익 사이클이 월스트리트를 놀라게 할 수도 있다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798358352,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=83aadb29bac7f0331965118f6660fc48b5051b561ed52ad778c84bbaf745961f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6b5090a561431f7fd523",
          "headline": "알파벳 대 애플: 2027년에는 어느 워렌 버핏 주식이 더 나은 매수인가?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798305602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ff79e1f27400a4b3b9af51572010550cf8f9e00d7696691abb4624dc11aa0251",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0c77acfbc00b6e722e60",
          "headline": "Apple은 Microsoft, Meta, Alphabet 및 Amazon을 합친 것보다 두 배나 많은 잉여 현금 흐름을 창출했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798299520,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7256d4f2d939f1ceedd51cb72d9c4187ac682a99ea891612abc17214252ebc64",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d6198d9952a218f56f6f",
          "headline": "Apple의 새로운 iPhone 결제 방식으로 2027년에도 업그레이드가 계속될 수 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798147202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0a824887eb4a250eef9865f546b1c8f5227c2081daf5e8eed7dd8c6dd535ee1",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "가격 전가 시 마진 방어, 판매량·교체주기 둔화 위험"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798445502,
      "signal": "주의 강화",
      "netScore": -7.84,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.92,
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
        },
        {
          "eventId": "f648dafa8dd4edaabdae",
          "headline": "투자자들이 Tesla와 SpaceX 합병을 지나치면서 Elon Musk의 순자산이 다시 1조 달러에 가까워졌습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798252207,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a27848b3d99e502309416fde833b0c706fbd2542e42ce8ad824a44673439b90f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0925b0731458fc07a2cb",
          "headline": "Cybercab을 위해 200MPGe를 띄웠던 Elon Musk는 'Tesla FSD는 정말 놀랍습니다'라고 말했습니다. 테슬라, 일주일 만에 8% 상승",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798218437,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d2889b312182f8c5a1b19627fc053a3a316bbdcf5542ce6d35acb9b08a4b2879",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2e1b6ddd897a0461619e",
          "headline": "Jim Chanos에 따르면 Tesla는 개인 소유 Cybercabs에 대해 \"제조물 책임을 지지 않습니다\". 그렇다면 충돌이 발생하면 누가 비용을 지불합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798192506,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=17dd4dac30297f96f8a153b9d894585e6e843028fc809236be58b2104c2ffda4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4246c8b9f745b0a34522",
          "headline": "The Future Fund의 Gary Black은 SpaceX 합병에 대해 '새해 이후 거래 협상이 재개되는 것을 볼 수 있습니다'라고 말합니다. Tesla는 일주일 만에 9% 상승했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798134946,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d7dc66921d8acf0cb63625546b16c16499096fb6084020216c249ba8515a1401",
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
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798477562,
      "signal": "주의 강화",
      "netScore": -4.41,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "score": -3.67,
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
          "eventId": "cdb5779c8f2e8a11a5d3",
          "headline": "오라클: 2~3년간 마이너스 FCF가 예상되는 정크보다 한 단계 높은 수준",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798473985,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=acd5738d2fb73ffa8f4262249279799d9caa3e2c67adefa3786dd03b05cdea09",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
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
        },
        {
          "eventId": "02a5122021e362847ec8",
          "headline": "Michael Burry가 '실패할 수 있다' 경고를 발표하는 동안 Oracle은 올해 38% 하락했습니다. ORCL 주식을 150달러로 되돌리려면 무엇이 필요합니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798218558,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d6a9ea6486d01af0147e19eb6654e013d9754c8f29b79f068f20bb72bfc69899",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "143fe28333f43f15d06b",
          "headline": "OpenAI 거래 위험이 증가함에 따라 2025년에 1백만 달러 이상을 벌어들인 Oracle 직원이 떠날 것입니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798210800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=78b43c1c1756cf4edca36ef70fc75090f06091d2baa1ed2b43bb59b0bf042c64",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9154f2abee1de2388e51",
          "headline": "의견: AI 부채발행은 3기 '1기로 끝났다'. Meta와 Oracle로부터 훨씬 더 많은 채권을 기대합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798202181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a752ae3e87559142aa002bdb3ef42f19b1293bce2a732929cfe92417e9bf475f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "89541073b0816c0563ec",
          "headline": "오라클 주식은 6,380억 달러 계약으로 상승했습니다. 현금은 언제 도착하나요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798139865,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eeb4bd9aa68de17d319768064184d7e4522901a480935d169e885190807d0755",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798474322,
      "signal": "우호적 변화",
      "netScore": 5.95,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.1,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.68,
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
        },
        {
          "eventId": "22b66fa7c7ec6bb9faca",
          "headline": "Okta 대 Palantir Technologies: 2027년에는 어떤 인프라 소프트웨어 주식이 더 나은 구매입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798293306,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2db066bc8839a89ab5442c560eb1e0de29d9c4a9cb465e63a0d3a32e41c2569a",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4fb2de24f210764aeb1a",
          "headline": "Palantir의 Cult Premium과 Western Digital의 69.2% 마진 - 이러한 배수 중 하나는 허구입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798205230,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=700e13a6c3656f61cec116b85b72ca503047a903d9c4275d85327ab553998834",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a68227c41171b0c7aad4",
          "headline": "Palantir 주식은 매출 성장이 아닌 계약에 달려 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798141515,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=26f740228c487b2b995fb77f26833a0f6fc42dcfb8048466136de5f527bd1b17",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "661218d4f637b63c7b3e",
          "headline": "Michael Burry는 Palantir 주식을 다시 공매도하고 5000억 달러 가치를 '웃기다'라고 부릅니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798133304,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2de9551342f409d22f81a0e8773d100ff8469b83ddb6399d6f1366076c256563",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798483824,
      "signal": "중립·확인 대기",
      "netScore": -1.95,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "eventId": "d391c82d73fe0ce9c87e",
          "headline": "머스크: AI의 \"지능 밀도 잠재력은 훨씬 더 큽니다.\" 이로 인해 SpaceX의 보고된 2,500억 달러 규모의 Nvidia 주문이 더욱 진전되었습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798483824,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3157cc5a41e08119a84ca242de1353241fc0da1dbeb68e007fa9bb37492d1e41",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "7b3660ed6d42f8c05fc5",
          "headline": "머스크: AI의 제한 요소는 '기본적으로 전력'입니다. GE Vernova에게는 좋은 소식입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798481187,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dae1e6bcebfe2d554bc838da47038ed57eb32bc14f4aac49341660e957c94767",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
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
          "eventId": "c76bc9a54c419833c0a5",
          "headline": "미국 주식은 아침 거래에서 하락 – 칩 수출 통제, 쿠바 파업 속에서 NVDA, INTC, USAR, CRML 주식에 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798470682,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dab0772530e7984283932718d81585518cde9d516350275ffef1527103507005",
          "factorChanges": {
            "shortTermMomentum": -1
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
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ca85a0ee6b0e78963422",
          "headline": "엔비디아(NVDA)가 129억 3천만 달러 규모의 AI 거래를 통해 오픈 소스 AI를 다시 그릴 예정인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798417047,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2aab3120be7e63a3678fc3ad9215f3e66199f9002d126c7ff8d6bcee08707e90",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "00405c886d8f40487e84",
          "headline": "한 Nvidia 공급업체가 2027년에 NVDA 주가를 높일 수 있는 조치를 취했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798414200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=31fa5fd30db85fe9b6346811b534489bde6d939bae2661078ff6519ed6ae2a68",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bb7b8e79005b86b4fd9c",
          "headline": "Nvidia와 Amazon을 넘어서: 2027년에 사고 싶은 AI 주식 3개",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798389481,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=199c3ea314a8adbd90695f629af9899d439c19219bd847f05aab8297ed6352cd",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "df9a766ce8fcc173a607",
          "headline": "애플이 아닙니다. 엔비디아가 아닙니다. 이것은 2027년 최대 주식 승자가 될 수 있습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798389192,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a9cadf433d70f98b36aefe42c265f29c88f9a1e8fc5d8d12722634f445c07902",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8c1dbefc3497d6e7b6d7",
          "headline": "Microsoft, Nvidia 및 4개의 자이언츠가 4,700억 달러 이상을 벌어들입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798387205,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4169f5e3ad7b171dc2936459bfdaa3efa2ee237e0d5b2deae4221f12dfb59bab",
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
      "unverifiedEvidenceCount": 47,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798483824,
      "signal": "중립·확인 대기",
      "netScore": 1.22,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "score": -3.67,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 2.8,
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
          "eventId": "d391c82d73fe0ce9c87e",
          "headline": "머스크: AI의 \"지능 밀도 잠재력은 훨씬 더 큽니다.\" 이로 인해 SpaceX의 보고된 2,500억 달러 규모의 Nvidia 주문이 더욱 진전되었습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798483824,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3157cc5a41e08119a84ca242de1353241fc0da1dbeb68e007fa9bb37492d1e41",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "7b3660ed6d42f8c05fc5",
          "headline": "머스크: AI의 제한 요소는 '기본적으로 전력'입니다. GE Vernova에게는 좋은 소식입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798481187,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dae1e6bcebfe2d554bc838da47038ed57eb32bc14f4aac49341660e957c94767",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "f2aa548c95f0433f0299",
          "headline": "AMD CEO Lisa Su는 이달 초 1,600만 달러의 주식을 매각했습니다. 주간 7% 하락에도 불구하고 주가는 올해 여전히 120% 상승",
          "eventLabel": "내부자 매도",
          "publishedAt": 1798480417,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0b5b23edb0007c0b125296e8391429f5ad4b26ac71ef5eef16d7c0cdc1ac459f",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c76bc9a54c419833c0a5",
          "headline": "미국 주식은 아침 거래에서 하락 – 칩 수출 통제, 쿠바 파업 속에서 NVDA, INTC, USAR, CRML 주식에 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798470682,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dab0772530e7984283932718d81585518cde9d516350275ffef1527103507005",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "dbd82131aecb20d2395c",
          "headline": "AMD(Advanced Micro Devices) 주가는 2027년을 앞두고 26% 하락했습니다. 하락세를 매수해야 할까요, 아니면 언덕을 향해 달려야 할까요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798458182,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cb1cdd58a9c65a8b53ffe8310be363c80b779cbda28853e52a1c8e792d6ab8d4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "652d148a9bd6c5edbda5",
          "headline": "AMD 대 SK 하이닉스: 하나는 폭발적인 성장 잠재력을 제공하고 다른 하나는 매력적인 가치 평가를 제공합니다. 2027년에는 어떤 주식이 승리할까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798450981,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b16a1756597bfd589273e14dea1ba9a33a05606bdc254e395bfe033d2b0f70fb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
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
          "eventId": "ca85a0ee6b0e78963422",
          "headline": "엔비디아(NVDA)가 129억 3천만 달러 규모의 AI 거래를 통해 오픈 소스 AI를 다시 그릴 예정인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798417047,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2aab3120be7e63a3678fc3ad9215f3e66199f9002d126c7ff8d6bcee08707e90",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "bcca687bbc0c2c03486f",
          "headline": "AMD는 새로운 칩 억제로 일주일 만에 6.2% 하락했습니다. 170억 달러 예측이 실제 테스트입니다",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1798384809,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecd891d9dc46a8d201f8186656f1b03f84c7ea63ed5aea1b529a418dbfe8052a",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "32686a86b050071d3c99",
          "headline": "Jeff Bezos는 Amazon 창업자의 주식을 10,000달러에 구입했습니다. MacKenzie Scott은 세금 없이 380억 달러를 받고 이혼했습니다. 동일한 IRS 규정에 따라 자신의 주식 2,000주를 취득한 69세 노인이",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798339620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3811e527a8703b0d6e613ac42f429d7ba936a9b20d58bf0a3d806895cce834e3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "f648dafa8dd4edaabdae",
          "headline": "투자자들이 Tesla와 SpaceX 합병을 지나치면서 Elon Musk의 순자산이 다시 1조 달러에 가까워졌습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798252207,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a27848b3d99e502309416fde833b0c706fbd2542e42ce8ad824a44673439b90f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 27,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798434147,
      "signal": "주의 강화",
      "netScore": -7.28,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
        },
        {
          "eventId": "b59988503114b9bac229",
          "headline": "Michael Burry는 Warner Bros Discovery의 좌절 이후 Netflix가 '큰 멍청한 거래'를 할 수 있다고 경고했습니다. Broadcom은 낙관적으로 변했습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798269593,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2354ceb493fb5e1cfb751017d67cc45ca2bd2a91b9ecd146e90198f9a477aa03",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2f337a729c7f2e07b38b",
          "headline": "투자자들이 Broadcom(AVGO) AI 칩 성장에 어떻게 반응하고 있습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798240144,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a616a238084114a42c7234ef7b7fc56b2e46563fc5c0198b228b3c71b2df7569",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3e2509549a0b130400a8",
          "headline": "AI 칩 성장에는 Broadcom(AVGO) 투자자의 조치가 필요합니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798236469,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1c7fdc4e67a345dd4d88a33696f9d86283f5ada6f6b8b13e7db687ca1e15a8c3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "72a238abc84af125fcbe",
          "headline": "예측: 역사에 따르면 Nvidia 주식은 다음 수익 보고서 이후에 이러한 움직임을 보일 것입니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1798230482,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f2f287c487c04d08b89c88d9ce9293470e20c3b7ae11480403de77c3a64a585c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f52f2e5e8a48fed8b555",
          "headline": "Broadcom은 한 달 만에 32%의 이익을 얻었습니다. 이익을 얻겠습니까, 아니면 더 많이 사겠습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798215666,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5d6d701c4dd2b96732a23cd7d1825b2d9a821823c1fb1d2842ca2f678e0cbe60",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bab4cea127fb76ac0454",
          "headline": "엔비디아가 아닙니다. 브로드컴이 아닙니다. 이 주식은 AI 칩 전쟁에서 어느 쪽이든 지급됩니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798147202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ede991bfa043123e367fac4a43b58db673102f16199e2333946b161ea8b75f65",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798470808,
      "signal": "주의 강화",
      "netScore": -5.66,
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
        },
        {
          "eventId": "d6198d9952a218f56f6f",
          "headline": "Apple의 새로운 iPhone 결제 방식으로 2027년에도 업그레이드가 계속될 수 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798147202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0a824887eb4a250eef9865f546b1c8f5227c2081daf5e8eed7dd8c6dd535ee1",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "스마트폰 수요가 줄면 고객 칩 수요에 부담"
        },
        {
          "eventId": "2815fd5305477293e8cf",
          "headline": "새로운 AI 칩 수출 제한 이후 투자자들이 Qualcomm 주식에 어떻게 반응하고 있습니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798132119,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c4fb7a023516fae33b0d4ab071a939a63e23905911c88642011d02871ec2c4f5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798300658,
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
          "eventId": "f436794b814caea3b690",
          "headline": "Nvidia의 최고 직위에 연결된 Arm의 CEO는 이제 2억 7,300만 달러의 패키지를 받을 예정입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798300658,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9e76022b281d0d0516b9a617c59ac7c9167249984ddcbb3a6d5dd1d465fc17ac",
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
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798473083,
      "signal": "중립·확인 대기",
      "netScore": -0.36,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
        },
        {
          "eventId": "14da9e3cb081abd6cd94",
          "headline": "Marvell Technology 주식은 2026년에 80% 급등했습니다. 2027년 말에 주식이 여기에 있을 것입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798295161,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=69f1c0852cf6b6daa4fab9b87e59eb59cc41f5b9659b044eb9c4d5e3cc78b160",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "fa0bbb08cbb7c88a4126",
          "headline": "Lumentum: 시장이 2027년 수익을 잘못 평가하고 있습니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798275600,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b3209d6c295306da615fce3c5eb8972cbb237c4bfaeee99db7bcda7353c0b046",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8e5cb1c6bc460743f5d7",
          "headline": "Marvell은 2026년에 89% 상승했지만 최고치는 절반에 불과합니다. Jim Cramer는 \"여기서 포지션의 절반을 구매하세요\"라고 말합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798207614,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=26548f3758c2f52d135717349a575145b5317ce7cd16a8ade50a8f3357366edf",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a74d5e0ce1ea5c4d4584",
          "headline": "트럼프는 칩 법안에 서명할 것이다. Lumentum의 1,150억 달러 규모의 Marvell 거래에는 여전히 베이징의 승인이 필요함",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798192165,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ad30327cd7db8eecbad4e230c7f5001a02c2ffe59443a5399d9dac78576e912b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "38dcadfb20a753e5058d",
          "headline": "Marvell의 61억 달러 규모 데이터 센터 사업으로 AI 성장 촉진",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798133847,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=92027179f2b4d61a5c61100bc31d8ecfa5225a82d5fc6cedc6dad41e18ff886d",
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
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798434636,
      "signal": "주의 강화",
      "netScore": -6.42,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.22,
          "level": "주의"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -0.87,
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
          "score": -3.67,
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
        },
        {
          "eventId": "1fa2477219892faa58dd",
          "headline": "인텔은 AI 칩 투자를 최대 220억 달러로 약속했습니다. 배달할 수 있나요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798139868,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0dc4fe53179034e7f2cdead80fd423a75a461a1930612b037d0640714bd05c9c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f200d5aca44b80bf7dc9",
          "headline": "엔비디아가 아닙니다. 알파벳이 아닙니다. Micron이 현재 가장 저렴한 인공지능(AI) 칩 주식이 될 수 있는 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798139102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=657fb61a7ad5ff287f776a558f3bddc329f998ea9150392fb8d205fe70452a55",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1cb73e87ea1627b2f2c4",
          "headline": "Stanley Druckenmiller는 인공 지능(AI) 혁명 초기에 Palantir 주식을 버렸습니다. 그가 방금 다시 구입한 이유는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798136402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5077af943da7cf948abe05cf35deafef1457351df818d6b356a6d86b543f0c6a",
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
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798393802,
      "signal": "중립·확인 대기",
      "netScore": -1.19,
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
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1798512019.3085215,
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
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798485722,
      "signal": "우호적 변화",
      "netScore": 4.01,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 3.5,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -4.55,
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
          "score": 3.15,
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
          "eventId": "280c897ae3db005f5115",
          "headline": "Micron 주식은 2027년으로 향하면서 엄청나게 저렴해 보입니다. 투자자들이 놓칠 수 있는 사항은 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798485722,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=486d7c3544816f7132f13d107f7fe9658a750f7a9f76f0bd7b1f8ec6645e947f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d391c82d73fe0ce9c87e",
          "headline": "머스크: AI의 \"지능 밀도 잠재력은 훨씬 더 큽니다.\" 이로 인해 SpaceX의 보고된 2,500억 달러 규모의 Nvidia 주문이 더욱 진전되었습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798483824,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3157cc5a41e08119a84ca242de1353241fc0da1dbeb68e007fa9bb37492d1e41",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "7b3660ed6d42f8c05fc5",
          "headline": "머스크: AI의 제한 요소는 '기본적으로 전력'입니다. GE Vernova에게는 좋은 소식입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798481187,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dae1e6bcebfe2d554bc838da47038ed57eb32bc14f4aac49341660e957c94767",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "메모리 ASP와 이익률 개선 가능성"
        },
        {
          "eventId": "695598d3d8bbbd3e8f43",
          "headline": "마이크론 대 인텔: 메모리 사이클과 수출 리스크 속에서 MU가 실적 질을 주도",
          "eventLabel": "실적 발표",
          "publishedAt": 1798464400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3495ac265abf367d6125386a398b74f116a0ea4d7d63804f5be79328a09ea632",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b3a0efc899934d7fe63b",
          "headline": "마이크론이 아닙니다. AMD가 아닙니다. S&P 500에서 가장 인기 있는 주식은 올해 약 750% 상승한 코로나19입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798444082,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c5431cb0d48e890d3a4b67403bd5b95540220d11b91142f86614de0e2ec598de",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
          "eventId": "ca85a0ee6b0e78963422",
          "headline": "엔비디아(NVDA)가 129억 3천만 달러 규모의 AI 거래를 통해 오픈 소스 AI를 다시 그릴 예정인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798417047,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2aab3120be7e63a3678fc3ad9215f3e66199f9002d126c7ff8d6bcee08707e90",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "238f0604611010dd08b2",
          "headline": "마이크론 주식이 2027년에 급등할 수 있는 이유",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798394702,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6b87e677520600c309ea065c0d99f5ef9c3669aa045100950536e008e1f6a59a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7df849ea53d8cbb1b6d2",
          "headline": "Nick Timiraos에 따르면 \"수요가 공급을 앞서기\" 때문에 메모리 가격이 고착됩니다. 연준의 인상은 마이크론의 마진을 겨냥합니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798391203,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c88e66eee2ca6bc3858f82f7b22309b1900b5bb3ae54c0f4929d668311ea086f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 40,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798460402,
      "signal": "우호적 변화",
      "netScore": 2.09,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
        },
        {
          "eventId": "be22d0d7f03860a2f835",
          "headline": "Sandisk는 2026년에 154.2% 상승했지만 최고치보다 70% 낮습니다. 889억 달러 규모의 계약을 유지해야 함",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798307427,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4937b5d7c08b7b3955eeb3f5cd1063caaa12892c77ec1d026947118fe0afa854",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "49a9d2ebce808812898c",
          "headline": "Josh Brown에 따르면 하이퍼스케일러 이익은 \"마이크론과 샌디스크로 흘러들어가고 있습니다\". 그들의 Capex 계획은 실제 지침입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798287670,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3417f0d916462edaa1d7c857bee84c37bba2cb2095d25a56c1d824f56b504137",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6de125f37744ea6f4aa7",
          "headline": "2028년이 끝나면 Sandisk 주식의 가치는 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798197182,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=af90c0276ad138416c95c387a5ea8c7a42aae00d63cece20f0559e2d6c8510f4",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "94cbaa2b78dbd8436167",
          "headline": "Sandisk 주식을 사기에는 너무 이르나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798129816,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f01b9f6554818fa7f594547b196ee1b7f618d10867cc33084500e88be2d585f9",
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
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798470808,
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
        },
        {
          "eventId": "4fb2de24f210764aeb1a",
          "headline": "Palantir의 Cult Premium과 Western Digital의 69.2% 마진 - 이러한 배수 중 하나는 허구입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798205230,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=700e13a6c3656f61cec116b85b72ca503047a903d9c4275d85327ab553998834",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d6198d9952a218f56f6f",
          "headline": "Apple의 새로운 iPhone 결제 방식으로 2027년에도 업그레이드가 계속될 수 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798147202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0a824887eb4a250eef9865f546b1c8f5227c2081daf5e8eed7dd8c6dd535ee1",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리·스토리지 가격 강세 수혜 가능성"
        },
        {
          "eventId": "b5b773b8fd46def6533b",
          "headline": "Western Digital 주식은 정말 비싼가요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798137605,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8eda6b389cdbf28bf89c3671194e75c1efbf189ee488aacf4ecf7d6937c71d34",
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
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798470682,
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
          "eventId": "c76bc9a54c419833c0a5",
          "headline": "미국 주식은 아침 거래에서 하락 – 칩 수출 통제, 쿠바 파업 속에서 NVDA, INTC, USAR, CRML 주식에 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798470682,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dab0772530e7984283932718d81585518cde9d516350275ffef1527103507005",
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
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798473083,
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
        },
        {
          "eventId": "a74d5e0ce1ea5c4d4584",
          "headline": "트럼프는 칩 법안에 서명할 것이다. Lumentum의 1,150억 달러 규모의 Marvell 거래에는 여전히 베이징의 승인이 필요함",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798192165,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ad30327cd7db8eecbad4e230c7f5001a02c2ffe59443a5399d9dac78576e912b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "63bdc8d609910e038a76",
          "headline": "Lumentum (LITE) 주식은 거래 조사에도 불구하고 35% 저평가될 수 있습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798135758,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ce0a765d623e9919fdd49b829218d43aa4621f0d5265f96db5cb86710d289f0",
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
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798421701,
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
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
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
        },
        {
          "eventId": "d1a9ea91f0763e3f2f95",
          "headline": "1 2027년 GE Vernova의 과감한 예측",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798226402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0929a00181673137c81e7a20527d51400e64ae3ed7de53a81ab94dc1282cae4c",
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
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798479301,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
      "dataAsOf": 1798304643,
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
          "eventId": "db869d98892a7140bf3f",
          "headline": "AI가 데이터 스토리지에 대한 수요를 주도함에 따라 Seagate는 중요한 기회를 잡을 수 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798304643,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=21f6face779efae2d50690bee1833df05f85459c3ff5951d19abaf637bfef907",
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
    "EME": {
      "ticker": "EME",
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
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
      "updatedAt": 1798512019.3085215,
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
