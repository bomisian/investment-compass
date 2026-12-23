// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1798046153.9533987,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798038493,
      "signal": "주의 강화",
      "netScore": -5.39,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "score": -2.45,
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
          "eventId": "7758cc4c93d5fa239303",
          "headline": "마이크로소프트와 알파벳은 2022년 이후 첫 손실을 피하기 위해 6거래일을 갖는다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798038493,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=083bfb5e3371c60adce4899d78f7153f06d70e10680b9678e4e99a221b03cd5a",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b70649cdc562dfa0d144",
          "headline": "'부당하게 부담스러운 규제': 백악관은 Microsoft, OpenAI, Anthropic이 더 엄격한 규칙을 추구함에 따라 기존 법률을 사용하여 AI를 경찰에 명령합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797995438,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a9690355ad693c151f237ae0289e1fab468280e1184731ef1ce423f2b4f89f3f",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "06bf5d19e5dd1db8ed13",
          "headline": "관리형 AI-SOC 운영 서비스 시장 예측은 2026년 85억 2천만 달러에서 2032년까지 263억 8천만 달러로 성장할 것입니다. IBM, Microsoft, CrowdStrike 및 기타 16개 주요 업체 프로파일링",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797959760,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2b68887c84d8836b359ebd3fbed9da5f453278fa3ea7e1aafe3e08235293d623",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b959015c8b6b2a7a6d46",
          "headline": "Apple 주식이 Nvidia와 Microsoft를 능가하는 이유와 그 다음 단계",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797945046,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4329c929138c7383cd8026e0513bfc0b173de091ead9b6fee271e41657358436",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "02bff97eb68d8f70bab4",
          "headline": "Google Cloud의 백로그는 100% 이상의 성장으로 5,000억 달러를 넘었습니다. 그렇다면 AWS와 Azure는 어떻게 될까요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797943091,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1311e823cd3ecfe28db09b2493459ec2ea89140d17004c794d65d81e5ce378a1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8c9359a58c4cc0436193",
          "headline": "의견: Luke Gromen에 따르면 AI 거래는 인플레이션을 촉진하여 \"동시에 더 높은 금리를 요구합니다\". Meta와 Microsoft의 빌드가 더 비싸집니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797939390,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ac1e5f50cdf700016c6349ae13ea74e2d8e9524370405ae0d033f23f5e1d544b",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6fe78a91e0cfd38c649c",
          "headline": "SpaceX/Tesla 합병은 현재 중단되었으며 Microsoft는 더 많은 AI 안전성을 원합니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797897901,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7aabf10c38cf0318b57a20220103250bd4516f3c0ffe4d96ebb63c289b5fb139",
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
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798039980,
      "signal": "주의 강화",
      "netScore": -3.44,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.92,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.32,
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
          "score": -2.8,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -2.8,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -1.4,
          "level": "주의"
        }
      },
      "evidence": [
        {
          "eventId": "59dc313fe805e2bd869d",
          "headline": "AMD는 차세대 Nvidia가 되지 못하더라도 큰 승리를 거둘 수 있습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798039980,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=88256ab681e241054f5ff54684b63038156b0ba2919ca63c203c3eb63bbb6ea9",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5f17634e7fc2ad6cbff0",
          "headline": "Google, Meta, Tesla가 다시 시장 선두주자가 되었으며 Dan Niles는 투자자들이 랠리를 따라야 할 수도 있다고 말했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798018200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3868e8a8e814fddb6636cd25517576ffd0df8117c5bd9544d206a841ab44f584",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "464d0c408f5ed505f14b",
          "headline": "Tesla의 80억 달러 칩 도박: 주주들은 무엇을 얻나요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970575,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d866399bc36196292d5b053a407a5a83d7413938da5f45b69111f56e70e675db",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "64c28444bc7e9baee3b2",
          "headline": "Google의 2000억 달러 규모의 AI 법안으로 인해 귀하가 판매되어야 합니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797966003,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b067fe64dcf6796e0ee2fa603eeee62970386f48d0de16cf50d1f7b67ed9ba73",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3a99d58be9ad6c30c725",
          "headline": "지난 5년 동안 비트코인이 S&P 500을 능가한 경우가 얼마나 자주 있었습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797959234,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bafc884dc94eeb97cf4dc1708866ac0cce05275eef97c008438c48b37d201252",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "dc4bebf94ed0987a39d0",
          "headline": "Qualcomm의 다음 성장 스토리는 스마트폰과 거의 관련이 없을 수 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797957232,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=665d709c60389b66d068bc3b424b2d1255d7f0ea254f765e1d733303d9179acc",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f829df5d91d121604b0e",
          "headline": "이 AI 주식은 2027년에 Nvidia를 이길 것입니다(힌트: Alphabet이나 Broadcom이 아닙니다)",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797957121,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1b487fbd32fecb613c5b009948556743b4e52e23acc1aeef521ec4ad75fdb1c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b66ab5f5cf481aa38591",
          "headline": "Stanley Druckenmiller는 방금 Seagate에 7.1%의 스토리지 베팅을 했습니다. 그가 예상하는 것은 Amazon과 비교하여 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797953146,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e28f345678b90de52bbf40f9906200f617fb7ec51fee5696deaad35952c68559",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "37e57c4cb6c077068c73",
          "headline": "인텔은 의회가 트럼프에게 중국 칩 규제를 전면적으로 보냄으로써 6% 하락하여 올해 주가를 54% 상승시킨 랠리를 냉각시켰습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797952014,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df58dd040cc49411ae8f33c3f079152195742145dedee24d7a1df4516d0f449d",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3841c808b1d8581e8edd",
          "headline": "Arm Holdings는 다음 번 주식 시장의 순간을 향해 나아가고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797951838,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=16eb342ef6adea8c06a95d4f4112e7ae889e248bfa0478b7086a862fc7d663a9",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e2358929ea5cd7b34360",
          "headline": "Palantir는 월스트리트가 면밀히 관찰하면서 더 큰 게임을 하고 있습니다.",
          "eventLabel": "내부자 매도",
          "publishedAt": 1797946413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=95375c81c66c9fa7a4f2550ff01cc4c2f7f9c03898b6543a4a3b2be251266142",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8ce0de49d46443084aaf",
          "headline": "Opera와 Google이 검색 배포 계약을 갱신했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797946200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=966e3d9c58960498de5e7d37c230c11f0f33aa7977e9bedb5d38d4011ad11cc1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 19,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798040135,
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
          "eventId": "e1ae2de4ae4315cb5b9e",
          "headline": "Amazon, Uber, 판사가 배달원을 보호하는 Adams 시대의 NYC 법률을 저지함에 따라 법적 승리를 거두었습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798040135,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=30837c57230f7acdaba7303141c4d824e907e9547b472c2d337098aad5ed02be",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b3c1a3cf3753180e3175",
          "headline": "Amazon vs. Alphabet: 향후 10년 동안 소유하기에 더 나은 AI 클라우드 주식은 무엇입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798039202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8e90667fd2fa3b2c98a098f36a6094563a3a4923026d6928474c97c6c06a4225",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a352efcf76df0ebd67c8",
          "headline": "SpaceX에서 Apple까지: Jim Cramer가 이번 크리스마스에 아이들에게 선물할 가치가 있는 5가지 주식을 선정했습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797989242,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fa366fd32b0cd620afd4cef7c6402d2328b24f1e3b4db7d8305ad9e98f777efc",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d780325ccffa0aba48cc",
          "headline": "Gary Vaynerchuk에 따르면 AI 쇼핑 에이전트는 Amazon의 광고 횡재에 \"거대한 위협을 가합니다\". 본능적 거래가 답이다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797979940,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fef9cb6fd87255dd53fd063f581c54ff13a442b28d581115dcaeb28b0c06f694",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1935b206430198cea6ff",
          "headline": "Amazon(AMZN), 장기 원자력 거래에서 펜실베이니아 SMR 12개를 지원",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797973907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=772d04e272a7142286c3821887bce016b6324f13388d83427eaede14a02e074e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "d7474938418545335bb9",
          "headline": "아마존은 12월에 매수하고 20년 동안 보유할 수 있는 최고의 대형 성장주 중 하나입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797967921,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c24fe9901b02fd7bdb434223ee7ce68ce6dfe11cc1d2d9db6ae440acbb497a1a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0d7f048e22f64200b710",
          "headline": "수입을 위해 Vistra를 소유하고 계십니까? 아마존 거래는 도움이 되지 않습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797967806,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2d267093e164382531312804134ebff1226788261aa6922e436838f5103ba466",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "562baab9641616f392c5",
          "headline": "오라클(ORCL), 임상 시험으로 확장하면서 연방 AI 인력 역할 확보",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797966547,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c1114cea0d9e515c01c2cdcf49ed6bf7d1f667d9238482b53c35d98368d056d9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "bd644ab47d590a7dba9a",
          "headline": "아마존, 펜실베니아 시설의 새로운 원자력 개발 지원 계약 체결",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797961680,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f2f36682b57b06387fdb41b649947553d88719f76f46ed910ea2e742cb3e1ace",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b66ab5f5cf481aa38591",
          "headline": "Stanley Druckenmiller는 방금 Seagate에 7.1%의 스토리지 베팅을 했습니다. 그가 예상하는 것은 Amazon과 비교하여 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797953146,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e28f345678b90de52bbf40f9906200f617fb7ec51fee5696deaad35952c68559",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "edb02e0f5a77cfb9ed39",
          "headline": "X-energy CEO는 원자력이 Amazon-Vistra 거래 이후 전력 가격을 '보다 정상적인 수준'으로 되돌릴 수 있다고 말합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797945442,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cf734c5b76cce1817404bab6901b6a5401459697a2576ccf1c7732030e94bd0d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3905fe940822fabe53bd",
          "headline": "Customer Paradigm은 DesignRush 기능에 대한 AWS의 10억 달러 AI 투자에 대한 통찰력을 공유합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797945300,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e9b78fecaef81cfaf12d07f3a1903f4afb924f0c979dd4f2de6f5d58f5fc6efb",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 24,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798032784,
      "signal": "주의 강화",
      "netScore": -6.51,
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
          "score": -3.5,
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
          "eventId": "0e3db74ce35601735998",
          "headline": "Meta의 Muse는 \"말 그대로 서비스 비용에 따라 요금이 제한됩니다.\" 더 저렴한 칩은 Meta의 이익을 가속화할 것입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798032784,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7b42cf225ec67b835cd8311dfabd0c31e255788b6b149769401b45c8c3e5e86c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5f17634e7fc2ad6cbff0",
          "headline": "Google, Meta, Tesla가 다시 시장 선두주자가 되었으며 Dan Niles는 투자자들이 랠리를 따라야 할 수도 있다고 말했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798018200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3868e8a8e814fddb6636cd25517576ffd0df8117c5bd9544d206a841ab44f584",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "df5700f6b29b346ed232",
          "headline": "Meta(META), 경쟁 AI 보조원에 대해 새로운 인도 독점 금지 조사 실시",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797959363,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2bcf1226ba598eacd8153bd3e6c7a7332a3798de2f9515c5110fd428b06e6e23",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2976fe6f43a08142e90a",
          "headline": "판사: 옹호자들은 메타에 대한 '사기 광고' 소송을 진행할 수 있습니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797955189,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=34eb0a81d1629b72be252eb5625fe767f1445a917fc018ed3952959baa2f1d01",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4b0c5ccf64dfaff9d6d3",
          "headline": "규제 당국이 대규모 AI 투자를 목표로 삼으면서 메타 주식은 거래일 7일 만에 11% 상승했습니다. 지금 구매해야 할까요, 아니면 기다려야 할까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797952593,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c43e5dd5938ebc174d6c902b39f0fa5a8c6f241f794ec750e6f8142c1f75cb76",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "8c9359a58c4cc0436193",
          "headline": "의견: Luke Gromen에 따르면 AI 거래는 인플레이션을 촉진하여 \"동시에 더 높은 금리를 요구합니다\". Meta와 Microsoft의 빌드가 더 비싸집니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797939390,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ac1e5f50cdf700016c6349ae13ea74e2d8e9524370405ae0d033f23f5e1d544b",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2f3da1058e854413e151",
          "headline": "의견: 2027년은 \"기술을 위한 쇼미 시장\"이 될 것입니다. Microsoft와 Meta는 대화가 아니라 전달해야 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797919015,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d6a19cb4e211b2565e59acedcfcbb2d22035bff9118f8d0e9480a06035cc7892",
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
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797986161,
      "signal": "주의 강화",
      "netScore": -3.79,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.52,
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
          "eventId": "07ba8d809ede6e1a3ff1",
          "headline": "Apple vs. Broadcom: 2027년에는 어느 주식을 사는 것이 더 나을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797986161,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=292a1e4fc8b3c5dd5c94ed6f71c960d5c16138b1a98a8222ab4c6e1f9e8a5083",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b959015c8b6b2a7a6d46",
          "headline": "Apple 주식이 Nvidia와 Microsoft를 능가하는 이유와 그 다음 단계",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797945046,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4329c929138c7383cd8026e0513bfc0b173de091ead9b6fee271e41657358436",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9014d320f43c012ba566",
          "headline": "Mark Gurman에 따르면 Apple이 AI를 따라잡는 것은 \"불가능할 것\"입니다. 프리미엄이 살아남을 수 있을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797943830,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=66a990bfeb573091b56058aace02c3dfc1564f0f9fe8cd901117f039f73d5b96",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "48c90717a3ed3d3be4e3",
          "headline": "마이클 버리 대. Steve Eisman — '빅쇼트' 투자자들은 AI 주식에서 어려움을 겪었지만 2026년에는 매우 다른 NVDA, MU 및 AAPL 베팅을 했습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797920106,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bb5625bc99120e43cbee3f0bb4aca6d8cffb415391190623d884a68820131906",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "01ee213511c26bfaa6eb",
          "headline": "10년 만에 1,000달러에서 12,000달러 이상으로: Apple의 성장은 계속되며 2026년에는 주가가 20% 이상 상승합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797889908,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=23ec94544d84559ecd52bbfd0fedd81df1c27a3555bc7455d3425fb47f99e629",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cf45d5fbbdd72f2fd2b9",
          "headline": "애플 CEO 존 터너스가 마이크론과 85억 달러 규모의 거래를 성사시켰습니다. Apple 주식은 12월에 매수인가요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797886202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e23d161a78829f95d6cf56b05ff60e1dec38294fd9f247951767030d1ecda9df",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "97a717fe7da2770cf99a",
          "headline": "수백만 명의 iPhone 구매자가 Apple의 2억 5천만 달러 Siri 합의금에서 현금을 청구할 수 있는 마지막 기회",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797882739,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=caed6c99a7a1f8306cadba996ac9156bce241ee2404455b167ab4c6bbc0dce18",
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
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798018200,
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
          "eventId": "5f17634e7fc2ad6cbff0",
          "headline": "Google, Meta, Tesla가 다시 시장 선두주자가 되었으며 Dan Niles는 투자자들이 랠리를 따라야 할 수도 있다고 말했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798018200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3868e8a8e814fddb6636cd25517576ffd0df8117c5bd9544d206a841ab44f584",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "99892805c2ff89c871dd",
          "headline": "일리노이주 의사, 44세, 테슬라가 오토파일럿으로 세미트럭을 위해 멈추지 않아 참수했다고 가족들이 소송 제기",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797985800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0803c719e785b67c2748625dd6673a6d00335ae26c7b3091f8d007c6d33d9ba3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6fe78a91e0cfd38c649c",
          "headline": "SpaceX/Tesla 합병은 현재 중단되었으며 Microsoft는 더 많은 AI 안전성을 원합니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797897901,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7aabf10c38cf0318b57a20220103250bd4516f3c0ffe4d96ebb63c289b5fb139",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "255aec42b77fcdf069aa",
          "headline": "중국산 EV에 대한 Tesla의 FSD는 EU의 결정적인 승리 이후 한국에서 규제 검토를 받고 있는 것으로 알려졌습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797874056,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=50a5a0b3c4fbb79df13e721e81b242b497304635b7ecd85643761b272c613b93",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797966547,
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
          "score": 0.18,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -4.37,
          "level": "주의"
        },
        "customerConcentration": {
          "label": "고객 집중도",
          "score": -1.05,
          "level": "주의"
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
          "score": -4.55,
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
          "eventId": "562baab9641616f392c5",
          "headline": "오라클(ORCL), 임상 시험으로 확장하면서 연방 AI 인력 역할 확보",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797966547,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c1114cea0d9e515c01c2cdcf49ed6bf7d1f667d9238482b53c35d98368d056d9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "d1e5c7b878d3585df347",
          "headline": "마이클 버리(Michael Burry): “AI 버블이 터졌습니다.” 그는 다시 Palantir를 단락시키고 Anthropic을 돌고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797952218,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=916bacfb1953bb741a1529cf2ce15f7dcae9aaf9232f796488f899ee0accd05b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "01f83eaa2adf95d62d11",
          "headline": "현금이 늦게 도착할 경우 Oracle 주식은 얼마나 하락할 수 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797943832,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=37178b791de34196da98f87fd746a13b853b89c23f64631fc91a63ba54aa70e3",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "24b40430b7d9702cd997",
          "headline": "SpaceX 대 Oracle: David Tepper가 두 가지 모두에 성공했습니다. 단 하나만이 2027년 현금 흐름 수학을 가지고 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797943011,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4d4b5e697f7b8b7bbe3268e6ec552c15386f882a2b80a1ee079be5a87d3127cd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2f9e288cefcdd21d6284",
          "headline": "Oracle Commodity, 미지급 보증 수정안 발표",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797898620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b1ae997f4da17e7bcfc8cf159ada1c9a63e16104c0ab5ebf33eba58359659f94",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2c9c4e79729012762f5e",
          "headline": "오라클의 부외 약속은 6.9년의 현금과 같습니다",
          "eventLabel": "고객 이탈",
          "publishedAt": 1797885616,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=38d380b572f222089a6127786369d8df7af10cbab9db8ff75fdbaebcf4c45dd7",
          "factorChanges": {
            "growth": -2,
            "customerConcentration": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bfd2f7133d3c31ba8a33",
          "headline": "Oracle: AI 인프라 붐이 여전히 구매를 보장하는 이유",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797866056,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=85fb937dfb4bdabc47f47ae6a607870590ee91179345eac601a57ce373a0a431",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "9ec134be1e7d7d0d168e",
          "headline": "오라클 주가가 170달러에 도달할 수 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797859813,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1dd2265797018267a48f8b15aa14518ffbb0274c9077acca10c4b3cfdb638d59",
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
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797879301,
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
          "eventId": "c30a9bccd3498a77745b",
          "headline": "Arista Networks 대 Salesforce: 어느 기술 주식이 더 나은 수익 추세를 누리고 있습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797879301,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c4d10194cb8cfeba1d9a1f4bbf490247daa00d0b6abbea1b1a121a657578c15",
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
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797946413,
      "signal": "중립·확인 대기",
      "netScore": -1.2,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.92,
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
          "score": -1.05,
          "level": "주의"
        },
        "insiderSignal": {
          "label": "내부자 거래 신호",
          "score": -1.4,
          "level": "주의"
        }
      },
      "evidence": [
        {
          "eventId": "e2358929ea5cd7b34360",
          "headline": "Palantir는 월스트리트가 면밀히 관찰하면서 더 큰 게임을 하고 있습니다.",
          "eventLabel": "내부자 매도",
          "publishedAt": 1797946413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=95375c81c66c9fa7a4f2550ff01cc4c2f7f9c03898b6543a4a3b2be251266142",
          "factorChanges": {
            "insiderSignal": -2,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0d764666d7585ba4d43d",
          "headline": "2027년에 Palantir에 투자하는 것을 막는 한 가지 이유는 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797944101,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=41b29972d2098c57b3e41c5c51abfa7c2084c1385ad4567194c4e4891dd31835",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "306bf5f462736618f6e9",
          "headline": "Surf Air Mobility는 Palantir가 제공하는 Flexjet 모기업과 최대 2,700만 달러 규모의 SurfOS 엔터프라이즈 소프트웨어 계약을 체결했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797924729,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f919fd5c459e7dd8f788a5fc169aa1820d4c1c939e67a37dd333f8eadac85102",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "fc9159527f6afc49ea80",
          "headline": "AI 랠리가 부활하는 가운데 S&P 500이 네 번째 세션으로 뛰어올랐습니다 — NVDA, ANT, DKNG, AMZN, UBER 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797898666,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4aea3c0fa7c251b26dd1899d4fc5f768eb195608ec46d2db102f2472e7a5331f",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "41bba3f6253cfd348df8",
          "headline": "Anthropic vs. Palantir: 어떤 가치 평가가 더 정당화하기 어려운가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797888301,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1a71ae5337469e91021af4c97bedda658f3398f91fb0b724bf28e190231c926",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "23da9ab86ec599c9154d",
          "headline": "Palantir 대 Snowflake: AI 데이터 회사에 대한 수익 추세가 투자자에게 알려주는 드문 현상",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797882030,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9130204c4928ec6323753020b8b4cf37e9296f20339f4597f624c41ea1a8c063",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7616b8bc8be9aec3efb7",
          "headline": "Alex Karp, Palantir 주식이 5000억 달러를 돌파함에 따라 계약 단축에 베팅",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797881162,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=24d2a8c9c2b38b722afb0fc72713bad61cb4ff5bc8a0ba1090e2a626dd101b08",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798039980,
      "signal": "중립·확인 대기",
      "netScore": 0.09,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.1,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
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
          "score": -5,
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
          "eventId": "59dc313fe805e2bd869d",
          "headline": "AMD는 차세대 Nvidia가 되지 못하더라도 큰 승리를 거둘 수 있습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798039980,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=88256ab681e241054f5ff54684b63038156b0ba2919ca63c203c3eb63bbb6ea9",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "437a1609aaae31064ca9",
          "headline": "엔비디아가 아닙니다. 팔란티르가 아닙니다. 2026년 가장 인기 있는 주식은 백신 제조사입니다 -- 최근 720% 상승!",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798039202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2698f5c2bbcbb493d511cfb2c64593e5120bc1446352c325b06cf35487235bb6",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d56011713ca7683792b2",
          "headline": "예측: 지금 진행 중인 Nvidia에 대한 10,000달러 투자는 2030년 말까지 이만큼 가치가 있을 것입니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798039202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=630156177ee1bdb51eec0a5adc9da153b51a2da43794a229f4f56ce716ae81a8",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1523c515344bd60e9cee",
          "headline": "Broadcom(AVGO), 하우스 AI 칩 금지 및 500억 달러 자금 노출 후",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798038558,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3aa72fcf25abdecb67c82d0128ebd76b8c6ea7b0046fb4a03b52ecc757e6a99b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "0e3db74ce35601735998",
          "headline": "Meta의 Muse는 \"말 그대로 서비스 비용에 따라 요금이 제한됩니다.\" 더 저렴한 칩은 Meta의 이익을 가속화할 것입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798032784,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7b42cf225ec67b835cd8311dfabd0c31e255788b6b149769401b45c8c3e5e86c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5f17634e7fc2ad6cbff0",
          "headline": "Google, Meta, Tesla가 다시 시장 선두주자가 되었으며 Dan Niles는 투자자들이 랠리를 따라야 할 수도 있다고 말했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798018200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3868e8a8e814fddb6636cd25517576ffd0df8117c5bd9544d206a841ab44f584",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "4ca8faca6799fbe56744",
          "headline": "도널드 트럼프의 투자 팀은 Jensen Huang을 CEO로 복직시키기 위한 대통령의 개입을 앞두고 올해 최소 29번 Nvidia 주식을 매입했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798017962,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f4244035e3d0c5f04b72e5c8e7def3ef9aed27cb91dc8096f76e20d7ae1ee2be",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a962d0bc0d39bf8fb89b",
          "headline": "S&P 500, Nasdaq 하락 온 칩 수출 불안, 선물이 PCE 데이터보다 앞서는 동안 — NVDA, SPCX, BAC, INFQ, COHR 초점",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797985820,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=783aed6a430e85add39ef5a1cdd055fe3d11e6deba103ee7a21f41b237e753a5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2f40ea0346f0f787c2be",
          "headline": "머스크: “AI 배포의 제한 요소는 근본적으로 전력입니다.” Tesla Energy에게는 좋은 소식입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797983416,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=07e6821a95876fa5e24a8c1515317bedae64985bf4b3bc460ec3d25a0a6b1917",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "1a589dd4f3725d2f6be2",
          "headline": "Intel은 Nvidia가 실패함에 따라 220억 달러 규모의 AI 칩 기회를 포착합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970752,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc5596c7372200318a5e6421e4cb1488ed65e4c147ea06210057cda6ea18b4b9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "b86de24c097b15cb1aa2",
          "headline": "인텔은 Nvidia가 중단됨에 따라 중국 AI 칩 약속에서 최대 220억 달러를 획득했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970629,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ae3a38592a83149f7d064fdbcdf34626d4ed1d61da27ca0b56b89c17ecdc146",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "faa9b89d15a3758e4dbb",
          "headline": "오라클의 2,630억 달러 규모의 데이터 센터 임대는 대차대조표에 포함되지 않습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970361,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf7d767a774c543c2d65ec060249b7e514ebaf5ef0f07afc5071576745163239",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 40,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798039980,
      "signal": "중립·확인 대기",
      "netScore": 0.55,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": 2.28,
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
          "eventId": "59dc313fe805e2bd869d",
          "headline": "AMD는 차세대 Nvidia가 되지 못하더라도 큰 승리를 거둘 수 있습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798039980,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=88256ab681e241054f5ff54684b63038156b0ba2919ca63c203c3eb63bbb6ea9",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1523c515344bd60e9cee",
          "headline": "Broadcom(AVGO), 하우스 AI 칩 금지 및 500억 달러 자금 노출 후",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798038558,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3aa72fcf25abdecb67c82d0128ebd76b8c6ea7b0046fb4a03b52ecc757e6a99b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "786c5a8a092d40998e04",
          "headline": "분석가는 OpenAI가 의회보다 칩 주식에 더 큰 타격을 입혔다고 말합니다. AMD가 이점을 누릴 수 있는 이유는 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798037578,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=54d6b47f8f27b9fe7f0cf1da889a28e209870bdcd79ee0b09e3552ac26feafff",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "88bf32121ff3bc44538a",
          "headline": "Panmnesia, CXL 기반 AI 데이터 센터 발전을 위해 AMD와 협력",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798034400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97a0ae128526ff6b5e1445f7a6451d65d19aa37dfb0905efcdec7485f2c505ee",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5f17634e7fc2ad6cbff0",
          "headline": "Google, Meta, Tesla가 다시 시장 선두주자가 되었으며 Dan Niles는 투자자들이 랠리를 따라야 할 수도 있다고 말했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798018200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3868e8a8e814fddb6636cd25517576ffd0df8117c5bd9544d206a841ab44f584",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "2f40ea0346f0f787c2be",
          "headline": "머스크: “AI 배포의 제한 요소는 근본적으로 전력입니다.” Tesla Energy에게는 좋은 소식입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797983416,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=07e6821a95876fa5e24a8c1515317bedae64985bf4b3bc460ec3d25a0a6b1917",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "1a589dd4f3725d2f6be2",
          "headline": "Intel은 Nvidia가 실패함에 따라 220억 달러 규모의 AI 칩 기회를 포착합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970752,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc5596c7372200318a5e6421e4cb1488ed65e4c147ea06210057cda6ea18b4b9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "b86de24c097b15cb1aa2",
          "headline": "인텔은 Nvidia가 중단됨에 따라 중국 AI 칩 약속에서 최대 220억 달러를 획득했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970629,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ae3a38592a83149f7d064fdbcdf34626d4ed1d61da27ca0b56b89c17ecdc146",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "faa9b89d15a3758e4dbb",
          "headline": "오라클의 2,630억 달러 규모의 데이터 센터 임대는 대차대조표에 포함되지 않습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970361,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf7d767a774c543c2d65ec060249b7e514ebaf5ef0f07afc5071576745163239",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "64c28444bc7e9baee3b2",
          "headline": "Google의 2000억 달러 규모의 AI 법안으로 인해 귀하가 판매되어야 합니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797966003,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b067fe64dcf6796e0ee2fa603eeee62970386f48d0de16cf50d1f7b67ed9ba73",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "06bf5d19e5dd1db8ed13",
          "headline": "관리형 AI-SOC 운영 서비스 시장 예측은 2026년 85억 2천만 달러에서 2032년까지 263억 8천만 달러로 성장할 것입니다. IBM, Microsoft, CrowdStrike 및 기타 16개 주요 업체 프로파일링",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797959760,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2b68887c84d8836b359ebd3fbed9da5f453278fa3ea7e1aafe3e08235293d623",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "04be859901dc2f0e83d7",
          "headline": "억만장자 Daniel Loeb의 세 번째 포인트는 워너 브라더스 디스커버리 주식 2천만주를 모두 매도하고 4억 7,500만 달러 규모의 메타 지분을 개설했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797956764,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df21e8109b0ef1f7825c1e0d33ffa5bc518b54f3d61a739a76f56f4d7a1c9c60",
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
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798038558,
      "signal": "주의 강화",
      "netScore": -4.06,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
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
          "score": -3.85,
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
          "eventId": "1523c515344bd60e9cee",
          "headline": "Broadcom(AVGO), 하우스 AI 칩 금지 및 500억 달러 자금 노출 후",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798038558,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3aa72fcf25abdecb67c82d0128ebd76b8c6ea7b0046fb4a03b52ecc757e6a99b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "51d15674e052cd742e48",
          "headline": "Broadcom 대 Intel: AI 하드웨어 거래는 몇 배로 바뀌나요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798034313,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8092a57389f3e13fcf3e990e884855b28c411ac7b9e5aa13f3d1940180cd88e9",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0e3db74ce35601735998",
          "headline": "Meta의 Muse는 \"말 그대로 서비스 비용에 따라 요금이 제한됩니다.\" 더 저렴한 칩은 Meta의 이익을 가속화할 것입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798032784,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7b42cf225ec67b835cd8311dfabd0c31e255788b6b149769401b45c8c3e5e86c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6c700735aabc84fe774c",
          "headline": "CoreWeave는 Oracle이 아닌 Broadcom의 OpenAI 백스톱의 진정한 승자입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797996320,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=02157cc54108a5b478e47f5163004f2e280463f654f593cf0967ffeee91d1d81",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "07ba8d809ede6e1a3ff1",
          "headline": "Apple vs. Broadcom: 2027년에는 어느 주식을 사는 것이 더 나을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797986161,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=292a1e4fc8b3c5dd5c94ed6f71c960d5c16138b1a98a8222ab4c6e1f9e8a5083",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6813db9a778952706e38",
          "headline": "Broadcom: 아직 맞춤형 칩 붐의 초기 단계",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797957768,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=463291e8127419087517ec94df8469b121179ed7dbeff1553bb057e513a24a57",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f829df5d91d121604b0e",
          "headline": "이 AI 주식은 2027년에 Nvidia를 이길 것입니다(힌트: Alphabet이나 Broadcom이 아닙니다)",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797957121,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1b487fbd32fecb613c5b009948556743b4e52e23acc1aeef521ec4ad75fdb1c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fa6b779c0ac50314c5cb",
          "headline": "Nvidia vs. Broadcom: 2027년에 더 나은 AI 칩 주식은 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797876779,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bad7a781cd4067ee3d0127b24ee865e6d7c092b8a9805d9f0bd70d9f0b3a3d26",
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
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797992402,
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
          "eventId": "f0c8a1812fd703be9adb",
          "headline": "인텔 vs. 퀄컴: 2027년에는 어떤 주식을 사는 것이 더 나을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797992402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=72d61921057e063fba20adf07756d581fa65a800a290391a8195978e71a50a17",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b1ed0fd239d3149e9033",
          "headline": "Qualcomm(QCOM)은 로봇공학과 자율성을 위한 핵심 AI 칩 공급업체로 거듭나고 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797941421,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6991e40fb7d9909280a576ef28ba3cc99e6a4217ee974d7f65b749d53d3f626",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "자동차 고객·설계 채택 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1798046153.9533987,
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
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798035026,
      "signal": "주의 강화",
      "netScore": -7.69,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "score": -3.05,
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
          "score": -3.62,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.4,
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
          "eventId": "d12f406fdf4719d8ff7e",
          "headline": "Rosenblatt는 중국 위험이 MRVL-LITE 거래에 매달리고 있다고 말합니다. COHR은 광학 공급 억제에 가장 많이 노출된 것으로 표시됩니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798035026,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb4f314d617a945a19528932313773feb85b11b99d90339ec205edee4ee3de86",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "42a3f69773e850b00a96",
          "headline": "Marvell 거래 내러티브가 저평가된 후 Lumentum Holdings (LITE)",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797970050,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2a97e72a636e9a6a6290d11e3e5f93e75d32cd32db850575f7418d89c66267d1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "40c3a731a3a0a0b135ce",
          "headline": "의회가 트럼프에게 칩 수출 억제 조치를 보내자 Lumentum은 Marvell과 함께 8% 하락했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797968463,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=53c7c958a6fcfd3f3f81c3d8f25de9890a037dd5f8783bdb81f64639e62dee87",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "972f7b057029221a8881",
          "headline": "Marvell의 Lumentum 거래가 더 좋아 보이기 시작했습니다 - Lumentum 주주들에게",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797910748,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5f18574e1ccde904ea6e865cc6aee935902a01194b1f62b205c7d9ca924144b4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5fb4ce6d8c94d75e2a47",
          "headline": "지난 분기에 5개의 대형 펀드가 Marvell을 인수했습니다. 이후 44% 하락했습니다. 구매할 시간인가요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797873552,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ce1f4c5803ef45b16f559d97958ea3659c398c1ed95d1e211828ccc5d5771bd",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2183cc6bb605aba05468",
          "headline": "MRVL SEC Form 424B3 공식 제출",
          "eventLabel": "증권등록·투자설명서 제출",
          "publishedAt": 1797865200.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000110465926140110/tm2630233-11_424b3.htm",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798034313,
      "signal": "주의 강화",
      "netScore": -10,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.05,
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
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -4.55,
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
          "eventId": "51d15674e052cd742e48",
          "headline": "Broadcom 대 Intel: AI 하드웨어 거래는 몇 배로 바뀌나요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798034313,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8092a57389f3e13fcf3e990e884855b28c411ac7b9e5aa13f3d1940180cd88e9",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "962325b0fe11ed127f1f",
          "headline": "220억 달러 규모의 인텔 AI 칩 거래 가능성이 있다는 보도로 텐센트와 알리바바가 이익을 얻었습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798009342,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4549c3d92116ffe126386b60a87512de8e2ef2992e43792defe09ff1dddcc41a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f0c8a1812fd703be9adb",
          "headline": "인텔 vs. 퀄컴: 2027년에는 어떤 주식을 사는 것이 더 나을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797992402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=72d61921057e063fba20adf07756d581fa65a800a290391a8195978e71a50a17",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3ec1fc58c918306a5882",
          "headline": "지금 인텔 주식에 5,000달러를 투자한다면 3년 후의 가치는 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797972242,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ade9cc46ce369985595ca559b8f3c48f6953015b0574a0836f48b9d5ce28d92a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1a589dd4f3725d2f6be2",
          "headline": "Intel은 Nvidia가 실패함에 따라 220억 달러 규모의 AI 칩 기회를 포착합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970752,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc5596c7372200318a5e6421e4cb1488ed65e4c147ea06210057cda6ea18b4b9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b86de24c097b15cb1aa2",
          "headline": "인텔은 Nvidia가 중단됨에 따라 중국 AI 칩 약속에서 최대 220억 달러를 획득했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970629,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ae3a38592a83149f7d064fdbcdf34626d4ed1d61da27ca0b56b89c17ecdc146",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "37e57c4cb6c077068c73",
          "headline": "인텔은 의회가 트럼프에게 중국 칩 규제를 전면적으로 보냄으로써 6% 하락하여 올해 주가를 54% 상승시킨 랠리를 냉각시켰습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797952014,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=df58dd040cc49411ae8f33c3f079152195742145dedee24d7a1df4516d0f449d",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2067cd0190f93957b0e5",
          "headline": "Nvidia의 중국 문제는 Intel에게 220억 달러의 기회를 줄 수 있습니다. 트럼프는 여전히 방해가 될 수 있다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797948906,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d0a3d5b201929a955acecf8b5dfccd2c04f0d7970e7b702884ef023cadca1785",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "93ac74fe3dec552e70ca",
          "headline": "X-energy CEO는 원자력이 Amazon-Vistra 거래 이후 전력 가격을 '보다 정상적인 수준'으로 되돌릴 수 있다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797945442,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cf734c5b76cce1817404bab6901b6a5401459697a2576ccf1c7732030e94bd0d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "465a1c14c4a5cafe94d8",
          "headline": "Beth Kindig가 차세대 AI 메모리가 DRAM 부족을 악화시킬 수 있다고 경고하면서 MU, NVDA, AMD가 주목을 받음",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797924812,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf69d3bf11935886961a99f988b5dba61c785dd41d7851bf761fe0c8ba83aee5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7c8a6d058bdd155c39b7",
          "headline": "NVDA, MU, SNDK, APLD 밤새 하락 - 중국은 GPU 임대를 목표로 하는 미국 칩 법안에 대한 반발을 고려하고 있는 것으로 알려짐",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797921907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e7d92eda4be193fc1fde6b8aa5c269136d81a9c4327c64394839ff3a731e66a6",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "cb6d8984bfa805e1b658",
          "headline": "칩 장비 재고는 새로운 중국 수출 규정으로 인해 하락하고 있지만 소매 거래자들은 AMAT, LRCX에 대해 강세를 보이고 있습니다. EU는 잠재적인 ASML 영향에 대해 반발하고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797907777,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7b4a1891106794bd51a165a11f24def75b3980288131ba37d97e56acbe21719b",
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
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797951600.0,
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
          "eventId": "d4496d75576083918109",
          "headline": "TSM SEC Form 6-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1797951600.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000884/tsm-monthend6kx20261223.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
        {
          "eventId": "3bb14ef7ab02005f6879",
          "headline": "트럼프, 대만 칩 '메이드 인 차이나' 주장 TSMC의 2,880억 달러 규모의 미국 빌드가 그 해답입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797936562,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b1a99f3a401879d8660c426dd82413f527b6352c91c4bff1c4ac5af9f7c5d5ab",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ab9538bcd3ecbc8b7046",
          "headline": "삼성과 TSMC는 이 최고 반도체 주식에 대한 좋은 소식을 공유했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797898802,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=392c919c960354e90e962db50ba888ac62790a9e393028985effc99563868cfc",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8796d62dde81f9630d29",
          "headline": "KLA는 상원이 중국 칩 수출 법안을 통과시키면서 6% 하락했습니다: Schumer는 이를 \"거대한 정지 신호\"라고 부릅니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1797871844,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6441da304992c2aa4a18138858e1cc088a1f9694ecc7f0e8810dbbf26b537f99",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798003202,
      "signal": "주의 강화",
      "netScore": -5.32,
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
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "a1ea97930b23dfe91849",
          "headline": "ASML은 MATCH 법안에 대해 중대한 경고를 발표했습니다. 이는 Micron 투자자들에게 좋은 소식이 될 수 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798003202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=934c3d78d632d463722ca6a3f6f75cfe6bbf88702419d90eee6d316827b327f5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ae01a86e84ddf3b170c2",
          "headline": "ASML 대 Marvell Technology: 2027년에는 어떤 주식을 구매하는 것이 더 나은가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797999602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4a46fafbf6562bd49e53981c5b4529201842d2595e3bb04db45828620d40f148",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "40c3a731a3a0a0b135ce",
          "headline": "의회가 트럼프에게 칩 수출 억제 조치를 보내자 Lumentum은 Marvell과 함께 8% 하락했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797968463,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=53c7c958a6fcfd3f3f81c3d8f25de9890a037dd5f8783bdb81f64639e62dee87",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "52f2d23fa38c2cb51575",
          "headline": "상원이 \"역사상 가장 포괄적인 수출 통제 법안\"을 통과시켰습니다. ASML의 중국 판매, 오늘 하원 투표에 직면",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797954331,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dba5cafe3e9e6c2f295d6a6ee6a372820d12ec05c72f86a2175cc561edd390a8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "55a77063b29a77d93224",
          "headline": "ASML은 MATCH법이 하원 투표 후 주가 하락으로 인해 칩 공급망을 혼란에 빠뜨릴 수 있다고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797937207,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2739a446529d9b2682021e7376caf86f35844c98178bfd2734b76f8649cb2709",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "8796d62dde81f9630d29",
          "headline": "KLA는 상원이 중국 칩 수출 법안을 통과시키면서 6% 하락했습니다: Schumer는 이를 \"거대한 정지 신호\"라고 부릅니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1797871844,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6441da304992c2aa4a18138858e1cc088a1f9694ecc7f0e8810dbbf26b537f99",
          "factorChanges": {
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
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797954331,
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
          "score": -0.52,
          "level": "중립"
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
          "eventId": "52f2d23fa38c2cb51575",
          "headline": "상원이 \"역사상 가장 포괄적인 수출 통제 법안\"을 통과시켰습니다. ASML의 중국 판매, 오늘 하원 투표에 직면",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797954331,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dba5cafe3e9e6c2f295d6a6ee6a372820d12ec05c72f86a2175cc561edd390a8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5cb5ef9026ea3bf9f81c",
          "headline": "Applied Materials vs. Advanced Micro Devices: AMD는 2027년에 폭발적인 AI 성장을 이룰 수 있습니다. 그러나 Applied Materials가 더 현명한 선택일까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797936602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8dd58115e063c7e5a038c633da07d7cb924c33de14058dd384724a912226391f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cb6d8984bfa805e1b658",
          "headline": "칩 장비 재고는 새로운 중국 수출 규정으로 인해 하락하고 있지만 소매 거래자들은 AMAT, LRCX에 대해 강세를 보이고 있습니다. EU는 잠재적인 ASML 영향에 대해 반발하고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797907777,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7b4a1891106794bd51a165a11f24def75b3980288131ba37d97e56acbe21719b",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8796d62dde81f9630d29",
          "headline": "KLA는 상원이 중국 칩 수출 법안을 통과시키면서 6% 하락했습니다: Schumer는 이를 \"거대한 정지 신호\"라고 부릅니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1797871844,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6441da304992c2aa4a18138858e1cc088a1f9694ecc7f0e8810dbbf26b537f99",
          "factorChanges": {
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
    "LRCX": {
      "ticker": "LRCX",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797963129,
      "signal": "우호적 변화",
      "netScore": 2.09,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.22,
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
          "eventId": "dece225fb690922e4ec0",
          "headline": "하원이 트럼프에게 중국 칩 수출 법안을 보내면서 Lam Research는 8% 하락: \"거대한 정지 신호\"",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797963129,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=363ec06407037b8bc0915448183028a5221a4163288bdd871f8a26c9182641be",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "52f2d23fa38c2cb51575",
          "headline": "상원이 \"역사상 가장 포괄적인 수출 통제 법안\"을 통과시켰습니다. ASML의 중국 판매, 오늘 하원 투표에 직면",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797954331,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dba5cafe3e9e6c2f295d6a6ee6a372820d12ec05c72f86a2175cc561edd390a8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "cb6d8984bfa805e1b658",
          "headline": "칩 장비 재고는 새로운 중국 수출 규정으로 인해 하락하고 있지만 소매 거래자들은 AMAT, LRCX에 대해 강세를 보이고 있습니다. EU는 잠재적인 ASML 영향에 대해 반발하고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797907777,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7b4a1891106794bd51a165a11f24def75b3980288131ba37d97e56acbe21719b",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8796d62dde81f9630d29",
          "headline": "KLA는 상원이 중국 칩 수출 법안을 통과시키면서 6% 하락했습니다: Schumer는 이를 \"거대한 정지 신호\"라고 부릅니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1797871844,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6441da304992c2aa4a18138858e1cc088a1f9694ecc7f0e8810dbbf26b537f99",
          "factorChanges": {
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
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797981303,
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
          "eventId": "b0dccbb0dc7431f67a90",
          "headline": "KLA(KLAC)는 의회가 2026년 법안을 통과시킨 후 새로운 중국 수출 제한에 직면해 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797981303,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2b4e107f4326a929dfb7105968a6ea460cb01cf083c33c66e9bc3dfe57c7200b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "cb6d8984bfa805e1b658",
          "headline": "칩 장비 재고는 새로운 중국 수출 규정으로 인해 하락하고 있지만 소매 거래자들은 AMAT, LRCX에 대해 강세를 보이고 있습니다. EU는 잠재적인 ASML 영향에 대해 반발하고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797907777,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7b4a1891106794bd51a165a11f24def75b3980288131ba37d97e56acbe21719b",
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
    "MU": {
      "ticker": "MU",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798038558,
      "signal": "우호적 변화",
      "netScore": 7.78,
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
          "eventId": "1523c515344bd60e9cee",
          "headline": "Broadcom(AVGO), 하우스 AI 칩 금지 및 500억 달러 자금 노출 후",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798038558,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3aa72fcf25abdecb67c82d0128ebd76b8c6ea7b0046fb4a03b52ecc757e6a99b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "8ab06367d858c5b12233",
          "headline": "Jim Cramer는 '나는 여전히 Micron을 소유하고 싶습니다'라고 말합니다. MU 주식은 올해 168% 급등했으며 AI 메모리는 이미 2027년에 매진되었습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798035173,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=68ab2766e628ed22ff8d77224cefb6159a3e26c3370df984f550e3872c90730d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5f17634e7fc2ad6cbff0",
          "headline": "Google, Meta, Tesla가 다시 시장 선두주자가 되었으며 Dan Niles는 투자자들이 랠리를 따라야 할 수도 있다고 말했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1798018200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3868e8a8e814fddb6636cd25517576ffd0df8117c5bd9544d206a841ab44f584",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "0fae37678e46fe064cee",
          "headline": "Micron은 Jim Lebenthal에 따르면 \"무료 현금 흐름의 100%를 분배\"할 것이라고 말했습니다. 그렇다면 왜 자사주 매입을 기회주의적이라고 부를까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1798015251,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5c24dbe20e8ab1882b75b3bdbefec6f5db1e94320374188d85a04835c77a5b44",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e175cbbf3f4c62309b72",
          "headline": "주가가 이미 정점에 도달했을 수 있다는 주요 경고가 되는 Micron의 수익에서 나온 3가지 수치",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798014662,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e6fddee0c1953bebf5c83e93bcc4d3d7c9380a2d83ed1c6240742d73126d2225",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cca72754f850044eec3b",
          "headline": "Baird는 NVDA, MU를 2027년 최고 추천에서 제외하고 GFS, STX를 유지한다고 보고합니다 — 이란 드론의 Nvidia 칩이 논쟁을 촉발합니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798011720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=45a146a38de1b555a0fe84a62c2a39cd8acd0819f5ef0ab574e146519b6cea87",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3ae2a76191e4b6ef5bd8",
          "headline": "Jim Cramer, 2027년 AI 거래에 무게를 두다: Micron이 SanDisk를 이기고 Neoclouds가 여전히 위험한 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798006645,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d2ad3710a859b4ab097d98d499412a95af35c4e07a4f3710cc1c014e52ff3efd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a1ea97930b23dfe91849",
          "headline": "ASML은 MATCH 법안에 대해 중대한 경고를 발표했습니다. 이는 Micron 투자자들에게 좋은 소식이 될 수 있습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1798003202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=934c3d78d632d463722ca6a3f6f75cfe6bbf88702419d90eee6d316827b327f5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ccfd29d496b8f2e31355",
          "headline": "Dan Niles에 따르면 \"2031년까지 AI 인프라 부족\"에서 현물 가격 하락으로 이야기가 진행되었습니다. Micron의 바닥재는 이제 중요합니다",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797989458,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6aba2129d5d22c80fd9f459579dd5b98b6a055a9cb9af0075c1f6cbbb6d81066",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2f40ea0346f0f787c2be",
          "headline": "머스크: “AI 배포의 제한 요소는 근본적으로 전력입니다.” Tesla Energy에게는 좋은 소식입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797983416,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=07e6821a95876fa5e24a8c1515317bedae64985bf4b3bc460ec3d25a0a6b1917",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "1a589dd4f3725d2f6be2",
          "headline": "Intel은 Nvidia가 실패함에 따라 220억 달러 규모의 AI 칩 기회를 포착합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970752,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc5596c7372200318a5e6421e4cb1488ed65e4c147ea06210057cda6ea18b4b9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "b86de24c097b15cb1aa2",
          "headline": "인텔은 Nvidia가 중단됨에 따라 중국 AI 칩 약속에서 최대 220억 달러를 획득했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797970629,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ae3a38592a83149f7d064fdbcdf34626d4ed1d61da27ca0b56b89c17ecdc146",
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
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798039638,
      "signal": "우호적 변화",
      "netScore": 4.75,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.97,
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
          "eventId": "8c034c8b611c952288d3",
          "headline": "Western Digital과 SanDisk: 추론 데이터가 급증하고 있는데 둘 다 여전히 페널티 박스에 갇혀 있는 이유는 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798039638,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f2137f38cd0e256787c8d82306412de0d36e30c8284906e169e2a4508461f74",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "347d45caf2f16850e9c4",
          "headline": "SNDK 주가가 70% 하락함에 따라 Sandisk의 계약은 시가총액과 거의 일치합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1798036650,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1396945d11749aaf4ac90ef3a88419961fb9901ae31b1180403afdefe0bf16bc",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3ae2a76191e4b6ef5bd8",
          "headline": "Jim Cramer, 2027년 AI 거래에 무게를 두다: Micron이 SanDisk를 이기고 Neoclouds가 여전히 위험한 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798006645,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d2ad3710a859b4ab097d98d499412a95af35c4e07a4f3710cc1c014e52ff3efd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d323a19f0c177a504ea0",
          "headline": "예측: Micron Technology의 놀라운 소식 이후 Sandisk 주가는 2027년에 급등할 것입니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797988802,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ad5ce5b4ea909999e8081f0f5891d9b0fc5da630a81e8fa5ef006bc85db60073",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7c8a6d058bdd155c39b7",
          "headline": "NVDA, MU, SNDK, APLD 밤새 하락 - 중국은 GPU 임대를 목표로 하는 미국 칩 법안에 대한 반발을 고려하고 있는 것으로 알려짐",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797921907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e7d92eda4be193fc1fde6b8aa5c269136d81a9c4327c64394839ff3a731e66a6",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d0d04108957e1d323e3c",
          "headline": "DRAM은 NAND보다 “훨씬 더 건강한 공급-수요 균형”을 가지고 있습니다. 샌디스크보다 마이크론 선호",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797864655,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4915b620ed64df365d0013340ca66e33ae4d580ac15889b6e855780995e0c006",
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
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798039638,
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
          "eventId": "8c034c8b611c952288d3",
          "headline": "Western Digital과 SanDisk: 추론 데이터가 급증하고 있는데 둘 다 여전히 페널티 박스에 갇혀 있는 이유는 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1798039638,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f2137f38cd0e256787c8d82306412de0d36e30c8284906e169e2a4508461f74",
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
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797954602,
      "signal": "우호적 변화",
      "netScore": 2.32,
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
          "eventId": "759c0c32c815a0557502",
          "headline": "Arista Networks 대 Axon Enterprise: 어느 회사가 더 나은 수익 추세를 누리고 있습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797954602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b996e18ef9f1e8de4c093d67c470215f138d98e7c38c97baa6fb6d4b42311727",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0112ba6257b945804105",
          "headline": "Arista, 양자 공격으로부터 데이터 센터를 보호하기 위한 경쟁에서 William Blair가 선정한 우승자 목록에서 1위를 차지",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797920696,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=91da354c2ff2b0fe76e2d1680a27be630ab68bf536e96a22364ac093371d1f23",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2f3da1058e854413e151",
          "headline": "의견: 2027년은 \"기술을 위한 쇼미 시장\"이 될 것입니다. Microsoft와 Meta는 대화가 아니라 전달해야 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797919015,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d6a19cb4e211b2565e59acedcfcbb2d22035bff9118f8d0e9480a06035cc7892",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c30a9bccd3498a77745b",
          "headline": "Arista Networks 대 Salesforce: 어느 기술 주식이 더 나은 수익 추세를 누리고 있습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797879301,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c4d10194cb8cfeba1d9a1f4bbf490247daa00d0b6abbea1b1a121a657578c15",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "COHR": {
      "ticker": "COHR",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798035026,
      "signal": "주의 강화",
      "netScore": -6.43,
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
          "score": -0.7,
          "level": "중립"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -3.85,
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
          "eventId": "d12f406fdf4719d8ff7e",
          "headline": "Rosenblatt는 중국 위험이 MRVL-LITE 거래에 매달리고 있다고 말합니다. COHR은 광학 공급 억제에 가장 많이 노출된 것으로 표시됩니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798035026,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb4f314d617a945a19528932313773feb85b11b99d90339ec205edee4ee3de86",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "24a1880a3895cb69cfd7",
          "headline": "트럼프는 새로운 칩 수출 법안이 미국 산업에 해를 끼칠 수 있다고 말했습니다 — 포토닉 주식 COHR, AAOI 최악의 타격",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1797992865,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=37c50e23b18c2ecb7d0ada1c1f2b783a5177b6172b681724e1c30a646fe33311",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "a962d0bc0d39bf8fb89b",
          "headline": "S&P 500, Nasdaq 하락 온 칩 수출 불안, 선물이 PCE 데이터보다 앞서는 동안 — NVDA, SPCX, BAC, INFQ, COHR 초점",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797985820,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=783aed6a430e85add39ef5a1cdd055fe3d11e6deba103ee7a21f41b237e753a5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a65d9f821eb90de31c29",
          "headline": "칩 수출이 AI 인프라 거래를 방해하면서 COHR 주식 급락 — LITE, AXTI, AAOI도 하락",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797959984,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f53c94cbdefeeb84c5695c750b2d97e70d21ccda8448e879dc833527333a9c32",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "93ac74fe3dec552e70ca",
          "headline": "X-energy CEO는 원자력이 Amazon-Vistra 거래 이후 전력 가격을 '보다 정상적인 수준'으로 되돌릴 수 있다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797945442,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cf734c5b76cce1817404bab6901b6a5401459697a2576ccf1c7732030e94bd0d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "428145ea7ec42649d373",
          "headline": "Jim Cramer는 올해 70% 이상의 상승세를 보인 CSCO, ANET 주식에서 더 많은 상승 가능성을 확인했습니다. — 이 전략가가 2027년에 Cisco를 인수하는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797924087,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f1acc27cd6dc6c6e3308ab205c39f69e31545c4db4ba0959f6ae380aa3b5d63",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7c8a6d058bdd155c39b7",
          "headline": "NVDA, MU, SNDK, APLD 밤새 하락 - 중국은 GPU 임대를 목표로 하는 미국 칩 법안에 대한 반발을 고려하고 있는 것으로 알려짐",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797921907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e7d92eda4be193fc1fde6b8aa5c269136d81a9c4327c64394839ff3a731e66a6",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3e7166f2b3632c7b842d",
          "headline": "Coherent는 지난 한 달 동안 33% 상승했지만 광학 랠리는 둔화되고 있습니다. COHR이 2027년까지 여전히 350달러를 기록할 수 있습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797883090,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3d871b47da9a0b136774f841cb387bcf6f7f628b888abeb3d1748e2ca9703ac8",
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
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798035026,
      "signal": "주의 강화",
      "netScore": -2.24,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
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
          "score": -2.8,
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
          "eventId": "d12f406fdf4719d8ff7e",
          "headline": "Rosenblatt는 중국 위험이 MRVL-LITE 거래에 매달리고 있다고 말합니다. COHR은 광학 공급 억제에 가장 많이 노출된 것으로 표시됩니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1798035026,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb4f314d617a945a19528932313773feb85b11b99d90339ec205edee4ee3de86",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "42a3f69773e850b00a96",
          "headline": "Marvell 거래 내러티브가 저평가된 후 Lumentum Holdings (LITE)",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797970050,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2a97e72a636e9a6a6290d11e3e5f93e75d32cd32db850575f7418d89c66267d1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "40c3a731a3a0a0b135ce",
          "headline": "의회가 트럼프에게 칩 수출 억제 조치를 보내자 Lumentum은 Marvell과 함께 8% 하락했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797968463,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=53c7c958a6fcfd3f3f81c3d8f25de9890a037dd5f8783bdb81f64639e62dee87",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a65d9f821eb90de31c29",
          "headline": "칩 수출이 AI 인프라 거래를 방해하면서 COHR 주식 급락 — LITE, AXTI, AAOI도 하락",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797959984,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f53c94cbdefeeb84c5695c750b2d97e70d21ccda8448e879dc833527333a9c32",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "972f7b057029221a8881",
          "headline": "Marvell의 Lumentum 거래가 더 좋아 보이기 시작했습니다 - Lumentum 주주들에게",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797910748,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5f18574e1ccde904ea6e865cc6aee935902a01194b1f62b205c7d9ca924144b4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1798046153.9533987,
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
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797877206,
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
          "eventId": "2f6fd5563c53910bd038",
          "headline": "별자리 에너지가 더 이상 알려주지 않는 것은 무엇입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797877206,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=940db9ec5133360fca40a026e6edfa577bbb093b19109cc97364fdab59a23c69",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d933125603c627d5d01e",
          "headline": "CEG SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1797865200.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000134/ceg-20261222.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "VST": {
      "ticker": "VST",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797969604,
      "signal": "우호적 변화",
      "netScore": 10,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 4.02,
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
          "score": 0.0,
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
          "eventId": "9ab7a591b35b2f5f8377",
          "headline": "향후 6개월 동안 Vistra 주식은 어떻게 결정됩니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797969604,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=da58de28de5398743749cc18ba99d9b58659ccc1173d8c227170ba09868cb09b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0d7f048e22f64200b710",
          "headline": "수입을 위해 Vistra를 소유하고 계십니까? 아마존 거래는 도움이 되지 않습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797967806,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2d267093e164382531312804134ebff1226788261aa6922e436838f5103ba466",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "93ac74fe3dec552e70ca",
          "headline": "X-energy CEO는 원자력이 Amazon-Vistra 거래 이후 전력 가격을 '보다 정상적인 수준'으로 되돌릴 수 있다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797945442,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cf734c5b76cce1817404bab6901b6a5401459697a2576ccf1c7732030e94bd0d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "edb02e0f5a77cfb9ed39",
          "headline": "X-energy CEO는 원자력이 Amazon-Vistra 거래 이후 전력 가격을 '보다 정상적인 수준'으로 되돌릴 수 있다고 말합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797945442,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cf734c5b76cce1817404bab6901b6a5401459697a2576ccf1c7732030e94bd0d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bebf8b2cec432e1df9e8",
          "headline": "Amazon의 원자력 거래로 Vistra 주가 6.5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797943207,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=18dcc790ef7616b08f785eaa947439c38488db6c7ab0cb38fdf084872f6f91cb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c51c70acd844721052de",
          "headline": "Amazon의 핵 거래로 Vistra 및 X-Energy 주식이 밝아졌습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797887784,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=01353c49ca74eab0ac78ccd481c4eac961b8aa11444e98fc1c7f6cc8c50841a8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "52bd9522390fbd73e180",
          "headline": "Amazon, 20년간 1,872MW 규모의 원자력 계약 체결, Vistra 재고 5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797881194,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0539d6c3ba90353c46eadb0d3d385605ba7496f81151e1780589bb7dab16b585",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9be882619a652be1eb4c",
          "headline": "Vistra는 20년 Amazon 핵 거래에서 거의 7% 상승했습니다. 주식은 유틸리티 ETF XLU의 약 3%를 구성합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797878612,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c946bb97fbb4284abaab71a06487d0cdb07658226e9b7290574149e35abf2b40",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fac523a9635f8ec0d7e4",
          "headline": "Vistra는 20년 Amazon 핵 거래에서 거의 7% 상승했습니다. 주식은 유틸리티 ETF XLU의 약 3%를 구성합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797878612,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c946bb97fbb4284abaab71a06487d0cdb07658226e9b7290574149e35abf2b40",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ad0e2f979e3a88de4a27",
          "headline": "Vistra는 원자력 프로젝트에서 Amazon 및 X-Energy와 협력했습니다. VST 주식은 2027년 매수인가요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797878585,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=715143e4124fb3985c94c4345fa804ae3cc08933b6f6672864de57eeca72c165",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "44d496d35e18eb434ba7",
          "headline": "Nvidia는 1% 상승했지만 Amazon의 20년 원자력 계약으로 Vistra 주가는 6% 상승했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797874200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=28552fb720ab79db8b3374d6731eb39b303b8a759c0083489a8ebbaadf76c165",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "73222859d8b007aca615",
          "headline": "VST SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1797865200.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1692819/000114036126049274/ef20088413_8k.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797959229,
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
          "eventId": "c0eeb8aae10c6ef683cb",
          "headline": "Vertiv는 매출이 61% 증가했지만 6개월 만에 42%의 손실을 입었습니다. 2월은 진짜 시험이다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797959229,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=949a3c5f6d37888c8f2a732641f95777b83e262868003b8ad511cfafd8fd0aca",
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
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1798046153.9533987,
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
      "updatedAt": 1798046153.9533987,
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
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797874022,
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
          "eventId": "a19b56b21e745b94d043",
          "headline": "Corning 대 Vertiv: 어느 인프라 혁신업체가 더 나은 수익 추세를 보고 있습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797874022,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e115983b335dd9f94898dc6dac114f3ab8d7bc149debc92ddb6a2e2f11e0400f",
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
    "MOD": {
      "ticker": "MOD",
      "updatedAt": 1798046153.9533987,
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
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1798011720,
      "signal": "우호적 변화",
      "netScore": 2.79,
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
          "eventId": "cca72754f850044eec3b",
          "headline": "Baird는 NVDA, MU를 2027년 최고 추천에서 제외하고 GFS, STX를 유지한다고 보고합니다 — 이란 드론의 Nvidia 칩이 논쟁을 촉발합니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1798011720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=45a146a38de1b555a0fe84a62c2a39cd8acd0819f5ef0ab574e146519b6cea87",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "517aa2f89c7bfe880953",
          "headline": "Seagate는 일주일 만에 15% 상승했고 Western Digital은 12% 상승했습니다. 이익을 얻겠습니까, 아니면 더 많이 사겠습니까?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797997264,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bd799f9597c83c0cde4cd2428d18a4e146276b9eb3beef4717fd3e71c42c97c5",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "392719300b34aa76f828",
          "headline": "Seagate(STX) 주식은 2027년 공급 잠금으로 인해 저평가될 수 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797963125,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35012f0b305b3f129e34b33b0cf462f53718b82ac70bc9abc15ee990470b0a2f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "b66ab5f5cf481aa38591",
          "headline": "Stanley Druckenmiller는 방금 Seagate에 7.1%의 스토리지 베팅을 했습니다. 그가 예상하는 것은 Amazon과 비교하여 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797953146,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e28f345678b90de52bbf40f9906200f617fb7ec51fee5696deaad35952c68559",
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
      "updatedAt": 1798046153.9533987,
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
      "updatedAt": 1798046153.9533987,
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
      "updatedAt": 1798046153.9533987,
      "dataAsOf": 1797886202,
      "signal": "우호적 변화",
      "netScore": 4.2,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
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
          "eventId": "1c7f5d74e2a53034a4eb",
          "headline": "Bloom Energy가 기대하고 있는 AI 프로젝트에 또 다른 파이프라인 지연이 발생했습니다. BE 주식이 위험에 처해 있나요?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797886202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=92447864e45f1abecd36c1559b4a8fcfbad2ef882985837d5a088377abade57f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b7df36619af90beb61ae",
          "headline": "블룸 에너지 주식 5,000달러: 올해 두 배 이상 오른 후 3년 후 가치는 다음과 같습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797868021,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1fd256ead2b77e0708214d4baa8f6e76d05660d2facdb2cb436aa0d49480cada",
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
    }
  }
};
