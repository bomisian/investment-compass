// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1798559494.1644452,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798495706,
      "signal": "우호적 변화",
      "netScore": 3.01,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798503801,
      "signal": "주의 강화",
      "netScore": -5.54,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.92,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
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
          "score": -5,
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
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 16,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798551166,
      "signal": "우호적 변화",
      "netScore": 3.22,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.27,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.15,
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
          "score": -3.5,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798546053,
      "signal": "주의 강화",
      "netScore": -2.25,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.57,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.57,
          "level": "우호적"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798545002,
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
          "score": -1.4,
          "level": "주의"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 13,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798509001,
      "signal": "주의 강화",
      "netScore": -7.85,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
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
          "eventId": "1486152215f1312f42b6",
          "headline": "Tesla는 \"최초 대응자와 협력하여\" Cybercab의 수동 제어 장치를 구축했습니다. 하나의 Robotaxi 위험을 완화하는 방법",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798499451,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0241cd65ad306cbe59bec1903cd15220ec76ac61e6c2691f49e15b0a1f0a62ee",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798551166,
      "signal": "우호적 변화",
      "netScore": 2.1,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.62,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.2,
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
          "score": -3.15,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798534862,
      "signal": "우호적 변화",
      "netScore": 5.25,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.1,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.32,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798551166,
      "signal": "주의 강화",
      "netScore": -3.7,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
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
          "reason": "데이터센터 투자 지속 시 AI 컴퓨팅 수요 유지 가능성"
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
          "reason": "데이터센터 투자 지속 시 AI 컴퓨팅 수요 유지 가능성"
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "b75298942e21ca1666d6",
          "headline": "Broadcom CEO Hock Tan은 Nvidia 주식 투자자들에게 나쁜 소식을 전합니다. 매도할 시간인가?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798539182,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc2459ad5b2529e5a0e2b42bef68d47d3e9bff910af2ec14877702a8434f210c",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "20352032f2d2e6cc7a14",
          "headline": "Beth Kindig는 2027년 AI 칩 경쟁에서 Google이 Nvidia와 경쟁할 것이라고 보고 있지만 Micron이 주목하는 더 큰 위협을 보고 있습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1798522156,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ae9916b9160a5f33974c0fcd9f730974cf5c11ebed2c6713a74d5c017e9d0194",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e0bb84f8cf74ca30efaa",
          "headline": "예측: 현재 이루어진 Nvidia에 대한 5,000달러 투자는 최상의 시나리오에서 2027년 말까지 이만큼 가치가 있을 것입니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798521602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f7d78e9b1b6df8d93a1a4e07d3699bb2caa887fb51f34d2df16c01e6f129db2b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "2bea68e1d6bd76f56df3",
          "headline": "Anthropic이 방금 Nvidia에게 \"장군\"이라고 말했습니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798507203,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f145c0028b76ab7eb4d83ee22a6690f38acb5673e33912757e84ee207d3dec9",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "사업·실적 연결 경로 확인 필요"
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
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 46,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798542361,
      "signal": "중립·확인 대기",
      "netScore": -0.22,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.17,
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
          "score": -1.4,
          "level": "주의"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -3.67,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 1.75,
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
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "0a1bb33fbed035da71f6",
          "headline": "“그들은 돈이 필요하다”: OpenAI가 보고한 4분기 미스 테스트에서 AMD의 최대 6기가와트 딜",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798491020,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=25b4fa440ea34e15b8f6b93b88761e26ab7d1e2f8ad99105b43ff00f359cc8fb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "65a7a9d8de8c9370ee95",
          "headline": "“그들은 돈이 필요하다”: OpenAI가 보고한 4분기 미스 테스트에서 AMD의 최대 6기가와트 딜",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798491020,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=25b4fa440ea34e15b8f6b93b88761e26ab7d1e2f8ad99105b43ff00f359cc8fb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f04e239941b9746d991a",
          "headline": "AMD의 170억 달러 예측은 1월 1일에 새로운 칩 수출 규정을 충족합니다.",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1798490271,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=12148bab3b0bd18a5cd7429704d6ccae3972ace2c58571873fa88184dc7c97a1",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 24,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798541460,
      "signal": "주의 강화",
      "netScore": -3.57,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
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
          "score": -2.62,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798470808,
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
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798536212,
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
        },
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
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798473083,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798470682,
      "signal": "주의 강화",
      "netScore": -9.16,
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
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798503590,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798549593,
      "signal": "우호적 변화",
      "netScore": 5.9,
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
          "score": 3.85,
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
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "20352032f2d2e6cc7a14",
          "headline": "Beth Kindig는 2027년 AI 칩 경쟁에서 Google이 Nvidia와 경쟁할 것이라고 보고 있지만 Micron이 주목하는 더 큰 위협을 보고 있습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1798522156,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ae9916b9160a5f33974c0fcd9f730974cf5c11ebed2c6713a74d5c017e9d0194",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "48fac6e8091fe8020e66",
          "headline": "Micron Technology(MU)는 메모리 공급을 위해 대규모 고객 자금을 확보합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798513734,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=88276fba499d1c6b143877f2aa29144b2b0698d3002501029c4d0911d009728c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "사업·실적 연결 경로 확인 필요"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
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
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 34,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798549593,
      "signal": "우호적 변화",
      "netScore": 3.92,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.92,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1798559494.1644452,
      "dataAsOf": 1798525026,
      "signal": "중립·확인 대기",
      "netScore": -0.83,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
      "updatedAt": 1798559494.1644452,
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
