// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1797863632.3029606,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797834490,
      "signal": "중립·확인 대기",
      "netScore": 1.89,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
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
          "score": -0.52,
          "level": "중립"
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
          "eventId": "e84737a5f9383622e385",
          "headline": "Nvidia, Broadcom, Microsoft 및 Micron은 S&P 수익에서 \"예상 16% 성장의 절반\"을 제공할 것이라고 Talkington이 말합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797834490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1f75ba50562b4935131184e1f153ad219082dd6f40e514f06c6219532712c121",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "14ab80b5aa830e29cb21",
          "headline": "최고치에 도달한 IREN 주식의 1,000달러는 현재 약 174달러의 가치가 있습니다. 97억 달러 규모의 Microsoft 거래는 Bulls가 포기하지 않은 이유를 설명합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797784203,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d233663f04efb5ffeddd35d049cfd24a88e94d9866114c7f7d185fc0c51b2663",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aeea2bf73ddadd196ae9",
          "headline": "Citi는 Microsoft 목표를 하향 조정했지만 여전히 44% 상승 여력이 있습니다. 방법은 다음과 같습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797657557,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f53bf64ad16280dd835bd04d3bc13de5b91bdb9a516c42f002c5997c176da127",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e7cd29356ae9f59afa05",
          "headline": "4K UHD AI 기반 웹캠 시장 전망은 2026년 10억 8천만 달러에서 2032년까지 24억 8천만 달러로 성장할 것입니다. Logitech, Microsoft, Sony 및 기타 22개 주요 업체 프로파일링",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797629280,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c27c27bc47d9a651617e2715acc7abddd908d13df604d989bff192fd2003d79d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9274ac2541d43f6fc442",
          "headline": "2035년까지 글로벌 AI 콘텐츠 생성 시장 기회 및 전략 | OpenAI, Google, Microsoft 및 Adobe를 통해 클라우드, 비디오 및 SME 성장을 활용하세요",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797603900,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d8e991395b143bb84a6c7e3726f8e2e77f6f4f06f0ad5b617154a59359d802bb",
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
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797860004,
      "signal": "중립·확인 대기",
      "netScore": -0.15,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.62,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.85,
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
          "eventId": "78adfdb54288d080f8ba",
          "headline": "Palantir 주식은 주당 5000억 달러에서 약 3달러입니다. 이익을 얻을 시간인가?",
          "eventLabel": "내부자 매도",
          "publishedAt": 1797860004,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e3e8f4664359cb154572c8bc1e2cdfda143288b5d92e518d7513a3a202b3fcc",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c9d6f92058300bd55c37",
          "headline": "Amazon의 소매 사업은 훨씬 더 가치 있는 주식 이야기를 숨기고 있을 수 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797857241,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=140933cd77f0f2dc5afa9d34ef3d6d4185b61bc2edd2802c89a0cd5d5ff4d49e",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fb34118ca6d26ff9758f",
          "headline": "NowVertical, Google Cloud와 협력하여 AI 기반 사기 및 담합 인텔리전스 솔루션인 Atalaya 출시",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797856200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=68827e78186dcceea298082210e85b149d0a81b05a211c4be08698a168a23421",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "4f7e4d371c33bb54509b",
          "headline": "나스닥은 데드크로스를 얻었고 주식은 폭락했습니다. S&P 500이 다음 차례인가?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797854834,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c37d8f359cc2cb507757ca08327a9187a75762926c2999b3c9281641124b8a2a",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b47e106b1ad99c4d5eb9",
          "headline": "알파벳: 네온, 나노 바나나, 확신의 시험, 그리고 너무 매력적인 가격(등급 업그레이드)",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797798075,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c8a55463d425909b403ea88877d0caa6bdcce219921af2ac634f5a13b0c701ac",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "619aa0c2bf463adda074",
          "headline": "아마존과 구글은 현재 약 5,750억 달러 규모의 인류주식을 소유하고 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797781110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b65f6e22cedb16f8fa5093f96e44d79db7c3bbda3ed47458a75c3424cea69fc8",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "03a66da71896f3e03fcf",
          "headline": "버크셔 해서웨이는 알파벳을 소유하고 있습니다. 워렌 버핏의 후계자가 더 많은 주식을 매입할 수 있는 이유는 다음과 같습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797763681,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=77ade137388052fca7d9ed9891e74f4b463b1d8b3116a530d64790618066d062",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1fab3153a15a0f484af3",
          "headline": "B. Riley에 따르면 Reddit은 업데이트로 Google 거래 추측이 \"잠잠해지자\" 일주일 만에 14% 급등했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797736796,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=14db7c57fba7032fc3978fcc7b40049b97ffd7adcaab5802b573f57e580f6d82",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "0f7cd3e5a9d8aaf68e2b",
          "headline": "투자자들이 알파벳의 AI 잠재력을 인식하기 시작함에 따라 Google 주식은 $ 515 목표를 가지고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797696003,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eb6407dcdbecdb62c0d22c5d121f91551c2ae3def63f6238eb99fb1c1f6d5c9a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1bc4d929931771c36f2a",
          "headline": "Meta의 2027년 계획은 \"현재의 리더와 동일한 수준\"의 모델을 교육하는 것입니다. 메타의 Capex가 완료되지 않았습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797685597,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1b922560703a946b371165b2a4b5ba42d19b2116cbc9ec25d356f176c7004c6b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6dbe3481743faafd7dd5",
          "headline": "알파벳(GOOGL)이 첨단 AI 개발과 관련하여 4개 주로부터 소송을 당하고 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797642955,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5950bf9c8cb8ca7d0297fe70c8599a761c5efa0a393e275b0fce7c3b1b9705a4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b0bbd9ffd2706ce9947d",
          "headline": "미래에 대한 또 다른 위협, Tesla Robotaxi 충돌",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797608317,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1de0e6143db51eb1f82854dc31ea120393af39c1a0a8921acd8899565ee3f17c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 19,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797854808,
      "signal": "주의 강화",
      "netScore": -3.78,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.1,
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
          "score": -4.2,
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
          "eventId": "3371ddb6f44af3aebe03",
          "headline": "XE, 960MW 원자력 프로젝트에서 Vistra, Amazon과 X-Energy 파트너로 시작",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797854808,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8ac84e3f37e7025b03e7c1697caecc5f44a17d4962b22af2e718cf3681f01ca1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5e836d24b77d3cfc89cc",
          "headline": "Vistra와 X-Energy 주가는 Beaver Valley에서 960MW 원자력 개발을 탐색하기 위한 Amazon 계약에 따라 상승",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797853102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e2b31449e041f07cb2617c00cea7b0ec57f169991a1b43f53f920f06613ff21a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0c7af9c1f19f176b7417",
          "headline": "대출 기관이 OpenAI에 조건을 부과한 것으로 보고됨에 따라 ORCL, AMZN 주식에 초점이 맞춰졌습니다. Broadcom은 Jalapeno 칩 배포를 지원하기로 동의했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797845632,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c8ceb70f7295591797b45835ca61862c7d07be612b83c60a01e7e1fb4d67b089",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e726b7033e31bc0affdd",
          "headline": "다우 선물 하락, S&P 500, 나스닥 선물은 월스트리트에서 한 주간 승리한 후 밤새 상승합니다 — ANT, META, GOOGL, AMZN 주식에 초점",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797825693,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=940e41a050a267213bbfaf4a96ca7c665e3b682e4e62b46ee23a9c807738421e",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5ad56fc4e73f28932da6",
          "headline": "AI부채 1조달러 온다. Oracle과 CoreWeave는 이를 얻기 위해 비용을 지불할 것입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797794463,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be53fdde5cd29ebba47911d4d7ed183531cc53b47e99fe9a265cf8bebad92123",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "619aa0c2bf463adda074",
          "headline": "아마존과 구글은 현재 약 5,750억 달러 규모의 인류주식을 소유하고 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797781110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b65f6e22cedb16f8fa5093f96e44d79db7c3bbda3ed47458a75c3424cea69fc8",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aecd5abaceab4cf844d9",
          "headline": "Amazon은 Vistra 공장에 12개의 소형 원자로를 지원할 계획입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797770852,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cc44de9791ee0e78cff8ad6c76245e8f6b4dced3c2bef3da69aada6451de9c2e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4aab544b15357995f881",
          "headline": "주간 검토: Lutnick이 증언하고 NYC가 Amazon 및 새로운 경제 데이터를 인수합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797716130,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b14b986c933e4ff011f48ee64fd4ad10382dead1b935ccfd70f7fb65beca4902",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "03ed93ef9a56174b9059",
          "headline": "펜실베니아의 Amazon-Vistra 원자력 프로젝트에 X-Energy SMR 홍보",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797702235,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8c889f2be3d48ac5d12d4afa53a76289e856822d70cbd0558658f129a802c9e3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8a50a766c23de0bf407a",
          "headline": "Amazon의 인류 지분은 현재 약 5,050억 달러 가치가 있나요? Amazon의 거의 10년 최저 P/E는 이를 보여주지 않습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797700901,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=805a222b7fba0a7d69c4ceaff841637b31741ad92bd2223c62fd6e45a2bbed2d",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7a0d40eb116d785c0479",
          "headline": "S&P 500은 3개월 연속 하락세를 마감하기까지 43포인트 남았습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797682671,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4d664ed71e95d3fd160085c4704238effe5c50d029bf4e5e90884bfc01774af2",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9ee3352036277bdbc2c5",
          "headline": "Amazon은 \"대신 주변 지역에서\" 뉴욕시에 서비스를 제공하겠다고 위협합니다. UPS가 진정한 승자가 될 수 있습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797608490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ef10c58151eb509c7250932e84ab7e96b7c1e253d5111674b2dccfbd8708135d",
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
    "META": {
      "ticker": "META",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797825693,
      "signal": "주의 강화",
      "netScore": -8.48,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -2.1,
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
          "eventId": "e726b7033e31bc0affdd",
          "headline": "다우 선물 하락, S&P 500, 나스닥 선물은 월스트리트에서 한 주간 승리한 후 밤새 상승합니다 — ANT, META, GOOGL, AMZN 주식에 초점",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797825693,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=940e41a050a267213bbfaf4a96ca7c665e3b682e4e62b46ee23a9c807738421e",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "21ace25c9844492edd31",
          "headline": "242달러의 Constellation 또는 129달러의 Vistra: 2036년까지 어느 전력주가 1,000달러를 더 많은 돈으로 바꿀 수 있을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797788102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5b90104002d0bd20debea5c850717e685a6776aefd6dd7292609be624ea00ce",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8249b731dfee39daa442",
          "headline": "메타 파워 거래로 인해 Vistra(VST) 투자 사례가 바뀔 수 있음",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797739961,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c1be8b0f0da7145361618fbba5f5f7548d869d8758a799fcce130d288f27a498",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b8b6f686f3a4264cee43",
          "headline": "Meta의 새로운 AI 비디오 도구는 Meta 주식 투자자에게 신호를 보냅니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797701580,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=20cf8cfc1dc52c4da3a8bb6efbce3a5162ef31007ed6813bc633df4e33fa452e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d871030c40b18826eecd",
          "headline": "법원, 소비자 사기 사건 기각 시도를 기각",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797644460,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a4a24f9f006c9fbe99b73a42be56a3cc1e5bc6b879c8bf571382ee099e90a200",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c2bffe427eeaa8c9decb",
          "headline": "Meta, 10% 이상의 수익 페널티 규칙에 대한 영국 법원 싸움에서 패소",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797617571,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6e95a1a23ed3d88e933b5df1f66eb01d52117cbc4e8933a8f38c0aeb7fd580cd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "1fd02d08b5a442e78e55",
          "headline": "메타, 온라인 안전법을 둘러싼 고등법원에서 패소",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797599064,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2198087b37318574cd2da74bab19a7e2aaff805b7afae7ba7b0f8d7cdbca913d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4162d1615eeed6830b52",
          "headline": "Meta는 온라인 안전법 수수료 및 벌금에 대해 Ofcom을 상대로 고등법원에서 패소했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797598282,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cdeca195d4d14bc2f6b75a0c2ec18bfce8a00b9956696cf23d756a7b6beed287",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f758e8683efb290e0652",
          "headline": "시장 잡담: Meta Platform은 Ofcom 수수료 및 잠재적 벌금에 대한 영국의 법적 소송에서 패함",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797593221,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ba1dbcac0bda0e8d0839f7ca014bc1fdddf72cff5b3f7d639175e4a8ee9a93b5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797855617,
      "signal": "주의 강화",
      "netScore": -2.66,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
          "level": "우호적"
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
          "score": -5,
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
          "eventId": "4fd4dd6f2f903ec30cd1",
          "headline": "Apple 소송: 2억 5천만 달러의 iPhone 16 합의금 일부를 청구하는 방법",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797855617,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c71329be23a3233d95c592aac008c124c6ac98a53512a6225b44d95f1e62549f",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "87d2736f8e33f178240c",
          "headline": "Apple은 Micron에게 85억 달러의 기회를 제공했습니다. 3 MU 주식에 대한 누락된 세부 정보 문제입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797791403,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be333b792a3afc1bade41c63aa3846864ccc255d91dccd8e73655a6825b80e8b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "94ab0fac392ddba10ad8",
          "headline": "의견: Dan Ives에 따르면 AI는 Apple 서비스의 \"15~20%\"가 될 것입니다. 구매할 시간인가요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797771929,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ad25d2b9344416fc69fc54942ff333524ad2b99aa87e412c75092683bce6262b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9bb83a9afa7f61245c8f",
          "headline": "애플은 “AI 분야에서 아무것도 하지 않고” 올해에도 여전히 빅테크를 주도하고 있다. Microsoft의 Capex에는 몇 가지 설명이 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797693653,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5bab757c722f701dd42c73011076e803c2d715464334f128ffb4cf3637c720b9",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1a939276d750b4c7c9fa",
          "headline": "팀 쿡(Tim Cook)은 Apple이 6000억 달러 규모의 약속에 따라 휴스턴에서 Mac Mini 조립을 시작하면서 이를 '자랑스러운 이정표'라고 부릅니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797640446,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d445917669a6a4ee02373c196674050045eb5fe6e0e29e8c0ea25ef54d79d4f3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "45a77d7a68753dc5f398",
          "headline": "Apple의 최신 iPhone이 대규모 업그레이드 주기를 시작할 수 있습니다. 주식은 2027년 이전에 매수할 수 있나요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797636601,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90cc47e061e7f4a1c9ba52a6a0f9f9595b49d6c74d184cd5fe485d3be2ec4aac",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "가격 전가 시 마진 방어, 판매량·교체주기 둔화 위험"
        },
        {
          "eventId": "6c0e6165b01fb16fc0ed",
          "headline": "오늘, 12월 18일 주식 시장: Apple, Micron 메모리 칩 공급 계약에 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797632110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=31a1f6fff51f8320559c3ea83fb2c77bf58027979106536772c0e8a6bf4d9919",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "464d728a62127bdf75b7",
          "headline": "Apple과 Nvidia가 동일한 P/E 가치로 거래된다면 Nvidia의 주식 가치는 얼마나 될까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797629522,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1ca0d49a7bd8ef795f5046476f622e4b41af504edea3543b31bbcd8ff67b6799",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1303f6abcae3dfdf362b",
          "headline": "MU Q1 수익: 환매, GARP 항소 및 Apple 거래",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797606480,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=519d3e52dbe5c3e5015225acfc2cad8ba5f97ff40ab77fc0789c527303b93497",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "68cdbb8398e0383a66cb",
          "headline": "새로운 칩 거래에도 불구하고 Apple(AAPL) 주식은 36% 과대평가될 수 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797595931,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=385c88204fd4bf90a1243b5ddc09906aa438902ed2ffdc0bba308aa6971333ad",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3c736a770d8883ff4d92",
          "headline": "Apple은 예상치 못한 거대 기술의 승자로 부상했습니다. 이제 2027년에 대한 큰 계획을 가지고 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797582973,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=10edbc2ece8ec5738631a92eee60aec136a8320eb2fe0fee1ea847c36722cebf",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "가격 전가 시 마진 방어, 판매량·교체주기 둔화 위험"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797753549,
      "signal": "주의 강화",
      "netScore": -6.86,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": -0.18,
          "level": "중립"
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
          "eventId": "1ff0797afd9e2c680a87",
          "headline": "Tesla의 Robotaxi 선두는 EV의 길을 갈 수 있습니다: \"이제 모두가 하나를 제공합니다\"라고 Gary Black이 경고합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797753549,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c0c82c4c67c3937c8c2796c4c7c37e06ad77d0d05c6018e2249826dbff6d3d95",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ead215e5a18e508dda8a",
          "headline": "SpaceX 합병을 위해 Tesla 주식을 샀나요? 이제 3가지 옵션이 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797723301,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2188bc53bec05b729a30601970a1ce6efe3f480968f4ac230306d68fd8c20d19",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "549d109aeb7709264ef1",
          "headline": "호주 전기 자동차 충전 인프라 시장 예측은 AUD 6억 4천만(2025년)에서 2035년까지 AUD 23억 7천만 달러로 성장할 것입니다(Tesla, Ampol, Chargefox 및 기타 6개 주요 업체 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797629760,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=39554ab162ddd91a25fd7439cb41b9cde8a3eef9a7d7fb765e5fdf254acea13a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9bcabbbe73cb9aad6707",
          "headline": "아마존을 소유하고 계십니까? 인류의 이익은 현금이 아니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797621694,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cacee7dd2cc25ff47166dc8cbbb59d197b4727adbec26e6fbe02c244f61854af",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0c92569b30484aac7b37",
          "headline": "QQQ는 35% 하락에도 불구하고 5년 만에 SPY를 제압했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797618711,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=84e3204166407f3d2e6d7c39fed0a55891462fce95d52afdc07448b553ce3309",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0655b6256480cf258090",
          "headline": "칩 주식 랠리로 이튼 주식 급등",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797610442,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a8e357733f539c6f0dcaad540d7565b9ade9598e8d5740cdcece6f8490ddba6d",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "99fe11e58a0162155ae6",
          "headline": "Marvell 주식을 더 높게 보낸 이유는 무엇입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797608504,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=074255c880468642cece094455871268114f7a923125b66ed4cda6cf2c0d26c8",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b0bbd9ffd2706ce9947d",
          "headline": "미래에 대한 또 다른 위협, Tesla Robotaxi 충돌",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797608317,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1de0e6143db51eb1f82854dc31ea120393af39c1a0a8921acd8899565ee3f17c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cc62fface9e444f47583",
          "headline": "무엇이 AMD 주식을 움직였습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797607848,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=189c5d09f84fa9e6c2eebe534ca6e7d635024fb140d356b0cb83013cde0950e6",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c2b94634d9172cd0e38c",
          "headline": "5번의 경기침체: 글로벌 상승 후 S&P 500",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797601126,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=53d0b86ca7dd6600cdf05b33a3362ac1c17ab199e5e11275ebf7cb3eccae2e4e",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b8d901f6c8cedf19c541",
          "headline": "Broadcom 주식을 구매하기 전에 이 문제를 해결하십시오.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797596871,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=50dae6c7f8b8d4c829b1cef80e4c10e36975ee954c852729d714518db7bb4f36",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2526b1d646009254958d",
          "headline": "Tesla와 SpaceX는 합병되지 않습니다. 이는 투자자에게 무엇을 의미합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797581102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4b055c2205a2ebdf77c639f263fb8c268665de8697f88b71aaef3f899986a372",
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
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797845632,
      "signal": "주의 강화",
      "netScore": -10,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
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
          "eventId": "0c7af9c1f19f176b7417",
          "headline": "대출 기관이 OpenAI에 조건을 부과한 것으로 보고됨에 따라 ORCL, AMZN 주식에 초점이 맞춰졌습니다. Broadcom은 Jalapeno 칩 배포를 지원하기로 동의했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797845632,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c8ceb70f7295591797b45835ca61862c7d07be612b83c60a01e7e1fb4d67b089",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8afa9f909825f705f718",
          "headline": "SPCX, NVDA, TSLA, MU, ORCL: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797819658,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6b4d448b03c8fd53632dc38c474160360950c135680d9c73c76ac37f0e421af",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5ad56fc4e73f28932da6",
          "headline": "AI부채 1조달러 온다. Oracle과 CoreWeave는 이를 얻기 위해 비용을 지불할 것입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797794463,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be53fdde5cd29ebba47911d4d7ed183531cc53b47e99fe9a265cf8bebad92123",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "51d442ee8a32559bc510",
          "headline": "오라클의 Jupiter 파이프라인은 3개월 늦춰졌습니다. Bloom Energy의 대기 용량은 최대 2.45GW입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797778234,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=93a862e0601f0b850d9337ba3e147e0590978d8bf3556193c9b05ae6d57f3808",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1120c34d030d4eddd977",
          "headline": "오라클은 1년 만에 33% 하락했습니다. ORCL 주식을 175달러로 되돌리려면 무엇이 필요합니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797756643,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=18fe150dc900e0efffd92406fe3f0c2189f24cf10eda9298fdd196f56f56ff66",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b978389b6f2f02f2408d",
          "headline": "Oracle: 위험 보상 역학은 여전히 ​​구매자에게 유리합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797739311,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=70c45a057b5c50671fd21658f4190aa56d41fedab7a896e50dc9f130b64012d7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4aab544b15357995f881",
          "headline": "주간 검토: Lutnick이 증언하고 NYC가 Amazon 및 새로운 경제 데이터를 인수합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797716130,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b14b986c933e4ff011f48ee64fd4ad10382dead1b935ccfd70f7fb65beca4902",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7a0d40eb116d785c0479",
          "headline": "S&P 500은 3개월 연속 하락세를 마감하기까지 43포인트 남았습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797682671,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4d664ed71e95d3fd160085c4704238effe5c50d029bf4e5e90884bfc01774af2",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0aeb2bdd9528c81d9f13",
          "headline": "Oracle의 Jupiter 파이프라인 승인은 Oracle보다 Bloom Energy에게 더 큰 뉴스입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797678413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a7854ee47a572ad253cc926fc370a4dd3f37bfa194380b5226b58901e4110258",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4986f58c3e004f701425",
          "headline": "Oracle은 OpenAI의 IPO에서 가장 많은 부분을 차지하고 있습니다. OpenAI는 \"백로그의 절반 정도\"",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797671990,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3928b2548dc2cd6629d570ddb90f679a7f92ee1a6c3c35e71f60076089c5f5ee",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cf3983982f4ade1f48db",
          "headline": "에너지 이전 재고: 규제 기관에서 Oracle 데이터 센터에 대한 파이프라인 승인",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797620542,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b4600dcebb11229816eb10c01ff8dcce188f1bb2614d32f86f44607e432f6184",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "24faac25e75a36937787",
          "headline": "이번 주 오라클 주가가 20% 이상 급등한 이유",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797609024,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=566a3864690decbb1e96e51a4d6453caafdf5cd85a79d4b3e98d34ed81c7a5c4",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 14,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797754165,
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
          "eventId": "b27f08f6991d43485411",
          "headline": "의견: Dan Ives에 따르면 AI는 \"IT 예산의 30~40%\"가 될 것입니다. Microsoft는 수집합니다. Salesforce는 싸워야 합니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797754165,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9f4b4ebf7d1dc1a81a30902ddf57537460cb978e3570b42883bbeea920a8f92f",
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
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797860004,
      "signal": "우호적 변화",
      "netScore": 4.55,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.33,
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
          "eventId": "78adfdb54288d080f8ba",
          "headline": "Palantir 주식은 주당 5000억 달러에서 약 3달러입니다. 이익을 얻을 시간인가?",
          "eventLabel": "내부자 매도",
          "publishedAt": 1797860004,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e3e8f4664359cb154572c8bc1e2cdfda143288b5d92e518d7513a3a202b3fcc",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "26d27064a4f517ece74e",
          "headline": "Palantir 주가는 FAA 계약 관련 소문과 기업 AI 수요 급증으로 52주 최고가에 근접했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797844247,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e816b87e240a72fa3975b27d3c567cb47eea704ffa55120ea2c8f0b39e2ab91f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "e6ee627e66d6e8c6813e",
          "headline": "머스크가 중고 모델 S와 X가 새 모델보다 가격이 더 비싼 것을 보고 Tom Lee는 Tesla를 '할머니 샷'이라고 부릅니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797819781,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=09173c1eaa06ab3798022190aeaa6b0b6d1f178248bc57d7c1c303a25bf37616",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8afa9f909825f705f718",
          "headline": "SPCX, NVDA, TSLA, MU, ORCL: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797819658,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6b4d448b03c8fd53632dc38c474160360950c135680d9c73c76ac37f0e421af",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e2a8ded7974f473bce3e",
          "headline": "Palantir의 억만장자 Peter Thiel은 포트폴리오의 62%를 초대형 AI 주식과 AI 인덱스 펀드로 분할했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797675421,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d5a15e43ec133fada853f689b48cf65bf7cb4dfa7cc96c4c52963b2a0679f5d4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6807ad568c39fc336868",
          "headline": "Palantir의 계약 성장 둔화는 경고 신호입니까 아니면 오해의 소지가 있는 지표입니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797603600,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9b80ae2babdf5ea5ff4d8843118b030b7f170a511c22a6a1cc437720755ed26d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ea5f3371d941b0f82284",
          "headline": "이것은 억만장자 자금 관리자가 2027년에 소유하고 싶어하는 AI 주식입니다(Nvidia나 Palantir가 아닙니다).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797596642,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0e5fabf68d5a099edfb2af48731e28832bd408a6e11e765b7a3e33b6075a77a0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5c95397d0e0762db0c93",
          "headline": "Michael Burry의 최근 버블 경고 이후 Palantir 주식을 매도해야 합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797577921,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a7a8f3cf4fd25a93cbce1c0bbac5c3b65e04fa96d3a52bc15982160f17c129c5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "32b182cf2200062ecece",
          "headline": "Palantir의 실제 테스트는 다음 거래가 아니라 첫 번째 갱신입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797562344,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=411997d5b1e3377993de02911675b051b8570005f4d3e73e3858d2e2c6886dc3",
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
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797859800,
      "signal": "우호적 변화",
      "netScore": 7.01,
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
          "eventId": "277e3292900d5f5cc0b2",
          "headline": "Exascale과 SUNON, 820만 달러 규모의 NVIDIA B300 클러스터 계약으로 파트너 소유 모델 확립",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797859800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=72d92c57c9fa7bec7ec6829bfd21800f41b1f2c30068f7fa1eb1080aa40c1c10",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "85cf6a38c36e6979ed1d",
          "headline": "S&P 500 펀드를 소유하고 계십니까? Nvidia의 몰락은 당신의 소유입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797852013,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bd34d10ff195746f2ed1ba1ec0d262392f468bd9c11899fed068f4bcd5ad4577",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e84737a5f9383622e385",
          "headline": "Nvidia, Broadcom, Microsoft 및 Micron은 S&P 수익에서 \"예상 16% 성장의 절반\"을 제공할 것이라고 Talkington이 말합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797834490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1f75ba50562b4935131184e1f153ad219082dd6f40e514f06c6219532712c121",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e726b7033e31bc0affdd",
          "headline": "다우 선물 하락, S&P 500, 나스닥 선물은 월스트리트에서 한 주간 승리한 후 밤새 상승합니다 — ANT, META, GOOGL, AMZN 주식에 초점",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797825693,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=940e41a050a267213bbfaf4a96ca7c665e3b682e4e62b46ee23a9c807738421e",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9374c9e78d2f1c72bdfa",
          "headline": "Bernstein은 Nvidia의 칩 임대 모델이 '실질적으로 더 매력적인 경제성'을 제공할 수 있다고 말합니다. AI 수출 규정에 따라 월요일에 하우스 테스트가 진행됩니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797823869,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=11f536d7bb4a7e4e7356b12fed07ddf2f78a928301c1cabac7277ff5cefeb628",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8afa9f909825f705f718",
          "headline": "SPCX, NVDA, TSLA, MU, ORCL: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797819658,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6b4d448b03c8fd53632dc38c474160360950c135680d9c73c76ac37f0e421af",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5ad56fc4e73f28932da6",
          "headline": "AI부채 1조달러 온다. Oracle과 CoreWeave는 이를 얻기 위해 비용을 지불할 것입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797794463,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be53fdde5cd29ebba47911d4d7ed183531cc53b47e99fe9a265cf8bebad92123",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "데이터센터 투자 지속 시 AI 컴퓨팅 수요 유지 가능성"
        },
        {
          "eventId": "87d2736f8e33f178240c",
          "headline": "Apple은 Micron에게 85억 달러의 기회를 제공했습니다. 3 MU 주식에 대한 누락된 세부 정보 문제입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797791403,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be333b792a3afc1bade41c63aa3846864ccc255d91dccd8e73655a6825b80e8b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "14ab80b5aa830e29cb21",
          "headline": "최고치에 도달한 IREN 주식의 1,000달러는 현재 약 174달러의 가치가 있습니다. 97억 달러 규모의 Microsoft 거래는 Bulls가 포기하지 않은 이유를 설명합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797784203,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d233663f04efb5ffeddd35d049cfd24a88e94d9866114c7f7d185fc0c51b2663",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "0e4b05bfb4796b64c5e0",
          "headline": "오라클은 Nvidia 투자자들에게 AI 주식을 쉽게 구매할 수 있는 놀라운 소식을 전했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797767761,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=399a420237d1e2db1ecf0e035eabaa246cdcc53c90911dcececf85972835c4a0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "7027a57f26626923cfb5",
          "headline": "Stanley Druckenmiller는 아직 Nvidia로 돌아오지 않았습니다. 하지만 그는 방금 이 고성장 AI 빅 스펜더에 포지션을 열었습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797764702,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6a9bc300d1d5a384db0dfd90f601662fe672b4bc6a314b6a618805e2c67da76b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9851190df65c33e41a1c",
          "headline": "Cramer의 OpenAI 경고는 Oracle 주식 투자자에게 신호를 보냅니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797721620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=041801a93663b91cfae968565c88b856987ef1cac879b00d5ba87a34634ab14e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 34,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797791403,
      "signal": "우호적 변화",
      "netScore": 5.98,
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
          "score": 4.55,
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
          "eventId": "87d2736f8e33f178240c",
          "headline": "Apple은 Micron에게 85억 달러의 기회를 제공했습니다. 3 MU 주식에 대한 누락된 세부 정보 문제입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797791403,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be333b792a3afc1bade41c63aa3846864ccc255d91dccd8e73655a6825b80e8b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "14ab80b5aa830e29cb21",
          "headline": "최고치에 도달한 IREN 주식의 1,000달러는 현재 약 174달러의 가치가 있습니다. 97억 달러 규모의 Microsoft 거래는 Bulls가 포기하지 않은 이유를 설명합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797784203,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d233663f04efb5ffeddd35d049cfd24a88e94d9866114c7f7d185fc0c51b2663",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "0e4b05bfb4796b64c5e0",
          "headline": "오라클은 Nvidia 투자자들에게 AI 주식을 쉽게 구매할 수 있는 놀라운 소식을 전했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797767761,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=399a420237d1e2db1ecf0e035eabaa246cdcc53c90911dcececf85972835c4a0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "38b9b361f257e2d0dfb6",
          "headline": "Cathie Wood는 방금 Nvidia를 팔고 이 칩 스톡을 샀습니다. 그녀의 지시를 따라야합니까?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797764702,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be7e9b3b3cae67b935ba738f4461c932100d891f129130d69ffca5c3ca667c21",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9851190df65c33e41a1c",
          "headline": "Cramer의 OpenAI 경고는 Oracle 주식 투자자에게 신호를 보냅니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797721620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=041801a93663b91cfae968565c88b856987ef1cac879b00d5ba87a34634ab14e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "6132a18552563bdf43a2",
          "headline": "Satya Nadella는 워싱턴의 7% 양도소득세가 부과되기 몇 주 전인 2021년에 자신의 Microsoft 주식 절반을 2억 8,500만 달러에 매각했습니다. 2,500주를 보유한 66세 노인은 절반을 팔고 주정부에 0달러의 빚을 지게 될 수 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797711420,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=105cc255be00d42198dd282d61945c9649027cde943bda8245762e709c62520f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "b8b6f686f3a4264cee43",
          "headline": "Meta의 새로운 AI 비디오 도구는 Meta 주식 투자자에게 신호를 보냅니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797701580,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=20cf8cfc1dc52c4da3a8bb6efbce3a5162ef31007ed6813bc633df4e33fa452e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "0f7cd3e5a9d8aaf68e2b",
          "headline": "투자자들이 알파벳의 AI 잠재력을 인식하기 시작함에 따라 Google 주식은 $ 515 목표를 가지고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797696003,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eb6407dcdbecdb62c0d22c5d121f91551c2ae3def63f6238eb99fb1c1f6d5c9a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "b557ef8a1709f38f2f77",
          "headline": "Josh Brown에 따르면 Nvidia는 \"500억 달러의 벌금\"을 지불할 수 있습니다. 데이터 센터 유예가 진짜 위협입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797693698,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=871a00fab798865a4e231bc4f751ab1814f358cbfc9c7c5afd4740b627811462",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "bcc7a0ea0caa751b14d8",
          "headline": "아침 뉴스: AMD를 둘러싼 두 바보의 결투",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797684602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e56a670ed263d31d5448919d31847bbb5ced7f3270a5cbf544a78426a3f5e06d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0f924330afada7ab4aed",
          "headline": "Nvidia 주식이 40% 하락한 후 투자자들이 주목하고 있는 3가지 AI 인프라 주식",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797678667,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=71934ff93ca13ad9c9b808afbd4c7bdec950415834e9b42f891e787a61467b49",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "e2a8ded7974f473bce3e",
          "headline": "Palantir의 억만장자 Peter Thiel은 포트폴리오의 62%를 초대형 AI 주식과 AI 인덱스 펀드로 분할했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797675421,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d5a15e43ec133fada853f689b48cf65bf7cb4dfa7cc96c4c52963b2a0679f5d4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 26,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797855509,
      "signal": "중립·확인 대기",
      "netScore": -1.12,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.0,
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
          "eventId": "6d9bebb3a462a1a605fd",
          "headline": "대출기관이 OpenAI에 대한 규제를 강화함에 따라 Broadcom이 개입하는 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797855509,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6c389ab9d3fd100b59ea45c3b8729e784dd2ed7bd0cf579539e96a574a4ea07c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e84737a5f9383622e385",
          "headline": "Nvidia, Broadcom, Microsoft 및 Micron은 S&P 수익에서 \"예상 16% 성장의 절반\"을 제공할 것이라고 Talkington이 말합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797834490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1f75ba50562b4935131184e1f153ad219082dd6f40e514f06c6219532712c121",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b8d901f6c8cedf19c541",
          "headline": "Broadcom 주식을 구매하기 전에 이 문제를 해결하십시오.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797596871,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=50dae6c7f8b8d4c829b1cef80e4c10e36975ee954c852729d714518db7bb4f36",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4c1ffb3a608f92509695",
          "headline": "Broadcom CEO Hock Tan이 Nvidia 주식 투자자들에게 끔찍한 소식을 전했습니다.",
          "eventLabel": "실적 전망 변경",
          "publishedAt": 1797582001,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=003d1e35669f913bd8eece1f532c8f1873c284da8c4a0585b84584532eb9f5f0",
          "factorChanges": {
            "growth": -2,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a9a82246cf9678a0ef73",
          "headline": "칩 주식 강세장 진입 – CRDO, LSCC, COHR, MRVL이 연말 반등 주도",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797573290,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=53ff7607811b563498cc8573045ac4ac3e6ca7f5ff1bc2e2c06dc8eaf234fc8e",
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
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797636601,
      "signal": "주의 강화",
      "netScore": -3.42,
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
          "score": -2.1,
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
          "eventId": "45a77d7a68753dc5f398",
          "headline": "Apple의 최신 iPhone이 대규모 업그레이드 주기를 시작할 수 있습니다. 주식은 2027년 이전에 매수할 수 있나요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797636601,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90cc47e061e7f4a1c9ba52a6a0f9f9595b49d6c74d184cd5fe485d3be2ec4aac",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "스마트폰 수요가 줄면 고객 칩 수요에 부담"
        },
        {
          "eventId": "c0ba6569dbc85813871a",
          "headline": "SoC(시스템 온 칩) - 2026년 글로벌 전략 비즈니스 보고서: Apple, NVIDIA, Qualcomm, Samsung 및 Intel과 함께 2032년까지 1,266억 달러 규모의 수익 급증 공유 확보",
          "eventLabel": "실적 발표",
          "publishedAt": 1797604800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=60e0bb1a3c3ef1b104f832712b1c6d7d7da79c065001c254869f519ed2fd5b67",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3c736a770d8883ff4d92",
          "headline": "Apple은 예상치 못한 거대 기술의 승자로 부상했습니다. 이제 2027년에 대한 큰 계획을 가지고 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797582973,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=10edbc2ece8ec5738631a92eee60aec136a8320eb2fe0fee1ea847c36722cebf",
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
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797670666,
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
          "eventId": "0a6f1d7598bcb702aa03",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 일주일 만에 20%, Marvell은 18% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797670666,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=67fb8bf00d6321b44d326e14332c0718b4dfe2a13cefb24d10869548bc51d74e",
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
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797856200,
      "signal": "중립·확인 대기",
      "netScore": 1.95,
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
          "eventId": "fb34118ca6d26ff9758f",
          "headline": "NowVertical, Google Cloud와 협력하여 AI 기반 사기 및 담합 인텔리전스 솔루션인 Atalaya 출시",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797856200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=68827e78186dcceea298082210e85b149d0a81b05a211c4be08698a168a23421",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "03ed93ef9a56174b9059",
          "headline": "펜실베니아의 Amazon-Vistra 원자력 프로젝트에 X-Energy SMR 홍보",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797702235,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8c889f2be3d48ac5d12d4afa53a76289e856822d70cbd0558658f129a802c9e3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c0ba6569dbc85813871a",
          "headline": "SoC(시스템 온 칩) - 2026년 글로벌 전략 비즈니스 보고서: Apple, NVIDIA, Qualcomm, Samsung 및 Intel과 함께 2032년까지 1,266억 달러 규모의 수익 급증 공유 확보",
          "eventLabel": "실적 발표",
          "publishedAt": 1797604800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=60e0bb1a3c3ef1b104f832712b1c6d7d7da79c065001c254869f519ed2fd5b67",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a9479d8943f49ea5bdda",
          "headline": "CGC Landran, Intel India와 협력하여 Agentic AI 연구소 설립",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797564600,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c8c61731712f299a3fa17234ac3719c63c93a668adbc69c56c53a648f5dcf334",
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
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797712382,
      "signal": "주의 강화",
      "netScore": -2.65,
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
          "eventId": "3e2ad32c01b33c48b009",
          "headline": "새로운 칩 공장을 위해 텍사스를 선택한 후 대만 반도체 주식을 매수할 수 있나요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797712382,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=913c7ebf3da3e9c7db873b284aaa9821df05017d314d5f3b262aad338e5e27fd",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "552332a1a006c8acf685",
          "headline": "Taiwan Semiconductor Manufacturing(TSM), 주 보조금으로 230억 달러 규모의 텍사스 칩 캠퍼스 계획 계획",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797628242,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6321e900a6e74e9791dc44713bfb3f0906b2eeacb20907d3a0751dd3a1fdd963",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9357aebb89eb91adcf2e",
          "headline": "TSMC 11월 매출 또다시 급증. 이것은 Nvidia 주식을 매수하라는 신호입니까?",
          "eventLabel": "실적 발표",
          "publishedAt": 1797607202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9c27753fe24feba1ba8fed42e1ad44ec71c35389bab5866f7bfc86dd51a92d39",
          "factorChanges": {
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
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797601666,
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
          "eventId": "bffa06f938a38e5cb3e3",
          "headline": "Lam Research는 중국의 규제 이후에도 여전히 최고점에서 거의 58% 떨어져 있습니다. 헤지 펀드가 분할되어 200달러에 매수를 멈출 수 없는 이유를 설명합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797601666,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e6d1e6681752d8f515c19355c4e9f34fbb1f2cb129e2849a5306a5f5f2a6b9f9",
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
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797849749,
      "signal": "우호적 변화",
      "netScore": 10,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 5,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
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
          "eventId": "ec2afbcb78442c01ba95",
          "headline": "Talkington은 마이크론이 S&P 수익 성장의 \"2.5% 포인트\"라고 말합니다. 인덱스 펀드 라이드 메모리 가격",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797849749,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa3ebdfc82e276a8c106370a39e2b612cf4c027502bf9174ab4bad8caebaefd8",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e84737a5f9383622e385",
          "headline": "Nvidia, Broadcom, Microsoft 및 Micron은 S&P 수익에서 \"예상 16% 성장의 절반\"을 제공할 것이라고 Talkington이 말합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797834490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1f75ba50562b4935131184e1f153ad219082dd6f40e514f06c6219532712c121",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8afa9f909825f705f718",
          "headline": "SPCX, NVDA, TSLA, MU, ORCL: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797819658,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6b4d448b03c8fd53632dc38c474160360950c135680d9c73c76ac37f0e421af",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "87d2736f8e33f178240c",
          "headline": "Apple은 Micron에게 85억 달러의 기회를 제공했습니다. 3 MU 주식에 대한 누락된 세부 정보 문제입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797791403,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be333b792a3afc1bade41c63aa3846864ccc255d91dccd8e73655a6825b80e8b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "14ab80b5aa830e29cb21",
          "headline": "최고치에 도달한 IREN 주식의 1,000달러는 현재 약 174달러의 가치가 있습니다. 97억 달러 규모의 Microsoft 거래는 Bulls가 포기하지 않은 이유를 설명합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797784203,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d233663f04efb5ffeddd35d049cfd24a88e94d9866114c7f7d185fc0c51b2663",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "c33a592575c19c1c9074",
          "headline": "\"165억 달러의 고객 보장\"은 Sandisk의 889억 달러 최저 가격 계약을 뒷받침합니다. Micron의 NAND 경고가 더 부드러워졌습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797779181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=52635b2f7da6de8913dd7775202e5f3cfb8d240ac7387c0118cad522cc56434d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7e923d9581fa24f6dd88",
          "headline": "\"165억 달러의 고객 보장\"은 Sandisk의 889억 달러 최저 가격 계약을 뒷받침합니다. Micron의 NAND 경고가 더 부드러워졌습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797779181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=52635b2f7da6de8913dd7775202e5f3cfb8d240ac7387c0118cad522cc56434d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "cde8758f63148d05d988",
          "headline": "Micron의 Capex Trim은 Lam Research에 나쁜 소식입니다. 중요한 숫자는 다음과 같습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797779176,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c815efad0300d508be60caf8ca5faba915c60235384db57100c40c53d2364702",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0e4b05bfb4796b64c5e0",
          "headline": "오라클은 Nvidia 투자자들에게 AI 주식을 쉽게 구매할 수 있는 놀라운 소식을 전했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797767761,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=399a420237d1e2db1ecf0e035eabaa246cdcc53c90911dcececf85972835c4a0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "efe522d571022fcda1ca",
          "headline": "$1,000 미만일 때 Micron Technology 주식을 매수해야 할까요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797760261,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=da3bbfd617df31cd9514aa78c0638feda14c76c95302e1cfc79bdb6fd4c95f9a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9ea5d809b5b96af09f61",
          "headline": "Micron 주가 밤새 거의 7% 하락: Sanjay Mehrotra는 2028년까지 메모리 시장이 '완전히 공급 부족'이라고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797733804,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e4d6c3282c8755407072106e84ebe5f3688e6a85f3f0624d51b496e60c4b123c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b4ad5e49bf8447539fc8",
          "headline": "마이크론 “큰 비트 앤 레이즈 없었다” 가격 상한선 계약은 앞으로의 폭발 감소를 의미합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797722463,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0c479004719d1797396b32ad8dd317c342cfebc775670a7cb05b9b1ed742fbd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 48,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797779181,
      "signal": "주의 강화",
      "netScore": -2.59,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 0.88,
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
          "score": -5,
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
          "eventId": "c33a592575c19c1c9074",
          "headline": "\"165억 달러의 고객 보장\"은 Sandisk의 889억 달러 최저 가격 계약을 뒷받침합니다. Micron의 NAND 경고가 더 부드러워졌습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797779181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=52635b2f7da6de8913dd7775202e5f3cfb8d240ac7387c0118cad522cc56434d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "7e923d9581fa24f6dd88",
          "headline": "\"165억 달러의 고객 보장\"은 Sandisk의 889억 달러 최저 가격 계약을 뒷받침합니다. Micron의 NAND 경고가 더 부드러워졌습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797779181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=52635b2f7da6de8913dd7775202e5f3cfb8d240ac7387c0118cad522cc56434d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "28b72413ec932ea32bf3",
          "headline": "Micron의 CEO는 NAND 수요가 2028년까지 \"가용 공급량을 초과\"한다고 말했습니다. Sandisk의 단기 히트는 일시적인 것으로 보입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797706237,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ccac2c195f7575c9929cabab8c2e1f2eac9d51db795f387ccb97da3cdc9a9336",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "948e7ecbbb08ed5efea3",
          "headline": "Micron이 방금 플래시 시장에 대해 말한 이후 Sandisk 주식을 매수할 수 있나요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797698462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=96a46cc42748a8b3682e0ecfdb38bef50a5693c57dd52cbbbf0d6b05a9c98159",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "82aa6c3ac1c98729c0de",
          "headline": "NAND “DRAM 과잉으로 초과 수익” Sandisk의 기록적인 이익은 차입되었을 수 있습니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797693648,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=78f0f1e54a562ee623d138685b1865f67568027a96d5c859aa5c201da3693fd8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d4b823793f647062cfe0",
          "headline": "MU, SNDK, 기타 메모리 주식이 압박을 받고 있나요? Dan Ives, 메모리 이름에 '무죄가 입증될 때까지 유죄' 테스트 경고",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797666677,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d027abfc24a126612ad55a4ac830d59ac5374368c58b4fbb27eda1910c86ce97",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4beb4d1ee1c2ced87481",
          "headline": "SanDisk가 계속 떨어지는 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797619441,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=56d266ab9c56f14925268943a667422756a403abc9d8fb81eb56d190ff3801a1",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9baac82e6ab33fd45eff",
          "headline": "마이크론이 수출 억제와 약한 소비자 수요가 DRAM보다 NAND에 더 큰 타격을 준다고 말한 후 SanDisk가 10% 급락했습니다. 마이크론, 기록적인 분기에도 불구하고 10% 하락",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797608595,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7d3048fea182e80475c9727dda8fc56600becfc041c2368a550808e564e07c5f",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d709bb553a9c7decb76f",
          "headline": "SanDisk는 80%의 총 마진으로 97달러에 거래되므로 메모리의 다음 가격이 재설정되기 전에 계속 구매합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797601170,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=598b05bd91a6992f16652356d4207f1d0e07c4c99363c02b5e3d9241f839d3d1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2a10a58b28f1238808d2",
          "headline": "Micron은 1분기 보고서 이후 MU 주식이 하락하고 NVDA, SNDK, DELL을 끌면서 '훨씬 더 큰 규모의 환매가 필요했습니다'라고 Jim Cramer는 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797561844,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1b88a1d56008d85a0f795bb2c55ea73817e66812d2cee4fe1cf50bbbaaed5ffa",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797636601,
      "signal": "주의 강화",
      "netScore": -4.13,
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
          "eventId": "45a77d7a68753dc5f398",
          "headline": "Apple의 최신 iPhone이 대규모 업그레이드 주기를 시작할 수 있습니다. 주식은 2027년 이전에 매수할 수 있나요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797636601,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=90cc47e061e7f4a1c9ba52a6a0f9f9595b49d6c74d184cd5fe485d3be2ec4aac",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "메모리·스토리지 가격 강세 수혜 가능성"
        },
        {
          "eventId": "55e12da48099af992384",
          "headline": "NAND 가격은 “매우 빠르게 붕괴”되고 있습니다. Sandisk의 계약 층이 곧 이익을 얻을 예정입니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797628275,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6fa04748ae221bbc780e485a7fdada301f911f1f709618ca198bb36c00a4f6b",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3c736a770d8883ff4d92",
          "headline": "Apple은 예상치 못한 거대 기술의 승자로 부상했습니다. 이제 2027년에 대한 큰 계획을 가지고 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797582973,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=10edbc2ece8ec5738631a92eee60aec136a8320eb2fe0fee1ea847c36722cebf",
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
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797573290,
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
          "eventId": "a9a82246cf9678a0ef73",
          "headline": "칩 주식 강세장 진입 – CRDO, LSCC, COHR, MRVL이 연말 반등 주도",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797573290,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=53ff7607811b563498cc8573045ac4ac3e6ca7f5ff1bc2e2c06dc8eaf234fc8e",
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
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797670666,
      "signal": "중립·확인 대기",
      "netScore": -1.18,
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
          "eventId": "0a6f1d7598bcb702aa03",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 일주일 만에 20%, Marvell은 18% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797670666,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=67fb8bf00d6321b44d326e14332c0718b4dfe2a13cefb24d10869548bc51d74e",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e9af61c6bd103e089ab1",
          "headline": "Lumentum Holdings (LITE), 제안된 합병의 공정성에 대해 법적 조사 실시",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797635696,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=42a482caff029a22b606b49a61fc64a33cca9a918372c0309a52d58fd67d3b8a",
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
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797788102,
      "signal": "중립·확인 대기",
      "netScore": 0.92,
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
          "eventId": "21ace25c9844492edd31",
          "headline": "242달러의 Constellation 또는 129달러의 Vistra: 2036년까지 어느 전력주가 1,000달러를 더 많은 돈으로 바꿀 수 있을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797788102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5b90104002d0bd20debea5c850717e685a6776aefd6dd7292609be624ea00ce",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "817db724136e64aaeb20",
          "headline": "5년 후 Constellation Energy 주식은 어디에 있을까요? 이 3가지 핵 협상이 답을 쥐고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797635101,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=827cb0eef88aa0573ba69acc5b954e280b36ab421766796fbdf1a4de701afbea",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "030b3af7f550da76c460",
          "headline": "별자리 에너지 주식을 움직인 것은 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797609155,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=51a1259c17aa9e74af36edd0a824fce48cc6168527186bc8996d7c6b72633c0b",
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
    "VST": {
      "ticker": "VST",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797854808,
      "signal": "우호적 변화",
      "netScore": 3.22,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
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
          "eventId": "3371ddb6f44af3aebe03",
          "headline": "XE, 960MW 원자력 프로젝트에서 Vistra, Amazon과 X-Energy 파트너로 시작",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797854808,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8ac84e3f37e7025b03e7c1697caecc5f44a17d4962b22af2e718cf3681f01ca1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5e836d24b77d3cfc89cc",
          "headline": "Vistra와 X-Energy 주가는 Beaver Valley에서 960MW 원자력 개발을 탐색하기 위한 Amazon 계약에 따라 상승",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797853102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e2b31449e041f07cb2617c00cea7b0ec57f169991a1b43f53f920f06613ff21a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "21ace25c9844492edd31",
          "headline": "242달러의 Constellation 또는 129달러의 Vistra: 2036년까지 어느 전력주가 1,000달러를 더 많은 돈으로 바꿀 수 있을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797788102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5b90104002d0bd20debea5c850717e685a6776aefd6dd7292609be624ea00ce",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aecd5abaceab4cf844d9",
          "headline": "Amazon은 Vistra 공장에 12개의 소형 원자로를 지원할 계획입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797770852,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cc44de9791ee0e78cff8ad6c76245e8f6b4dced3c2bef3da69aada6451de9c2e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "72eded05a6a8f0d4f4dc",
          "headline": "Vistra(VST), 12기 원자로 및 20년 전력 계약 계획 체결",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797743677,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=849652e05736f631d72e9dd6d206d2533b64481c42d624681083c3355ddf18ce",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8249b731dfee39daa442",
          "headline": "메타 파워 거래로 인해 Vistra(VST) 투자 사례가 바뀔 수 있음",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797739961,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c1be8b0f0da7145361618fbba5f5f7548d869d8758a799fcce130d288f27a498",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "03ed93ef9a56174b9059",
          "headline": "펜실베니아의 Amazon-Vistra 원자력 프로젝트에 X-Energy SMR 홍보",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797702235,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8c889f2be3d48ac5d12d4afa53a76289e856822d70cbd0558658f129a802c9e3",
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
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797688201,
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
          "eventId": "3cb3077f65d58ad4b122",
          "headline": "캐터필러 또는 이튼? 오늘 내가 $10,000를 투자할 곳은 다음과 같습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797688201,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a5513bfe597bb904ba19ef5090bd12d8e6da742f71dbf1698afdb54f6eab129d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2fe9fe570cd427ca8d05",
          "headline": "Caterpillar 대 Eaton: 어느 거대 산업계가 더 나은 수익 추세를 누리고 있습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797597002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e22d2016975ffec8bef0fe46e8044eb3dc2b1d49c355624d82b58af257bc55c3",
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
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
      "dataAsOf": 1797628275,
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
          "eventId": "55e12da48099af992384",
          "headline": "NAND 가격은 “매우 빠르게 붕괴”되고 있습니다. Sandisk의 계약 층이 곧 이익을 얻을 예정입니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797628275,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6fa04748ae221bbc780e485a7fdada301f911f1f709618ca198bb36c00a4f6b",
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
    "EME": {
      "ticker": "EME",
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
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
      "updatedAt": 1797863632.3029606,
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
