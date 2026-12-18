// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1797592936.6541405,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797544878,
      "signal": "중립·확인 대기",
      "netScore": 0.48,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.22,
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
          "score": -2.1,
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
          "eventId": "7abe04e808bbb7cc5cfc",
          "headline": "Deepwater의 Munster는 Google이 라이벌 AI 에이전트를 단속함에 따라 알파벳에 대해 '신중함에서 조심스럽게 낙관적'으로 전환합니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1797544878,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=06fc95b115fcf793f4a88445aaadbf710b42a42010bdc54a683411684621b854",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d237ab750912e58b1fbf",
          "headline": "Oracle은 잊어라: Microsoft가 GPU를 계속 돌려주면 IREN은 더 많은 손실을 입게 됩니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797530020,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7864b4b6015860c50eaede7a02673512089d9f2761514b96f169f83e5370507a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7d7db6600b48fb136a90",
          "headline": "XLK, QQQ 및 VOO: 자금이 아닌 주식 계산",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797522110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=892fddf4a9ecdc3dabd6d232120114743c39ed4e37c785fa55a2fddfa8f49fac",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "29e760b220f8c933251c",
          "headline": "OpenAI의 IPO 날짜는 잊어버리세요: Microsoft 투자자들은 주목해야 할 더 큰 촉매제를 가지고 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797515700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4cdb5cff4a0cd46508b77c0e80f56f8f96c82e1293be799377fbe19a2a8b90a6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "62766b6cd15632b26841",
          "headline": "빌 게이츠 vs. 엘론 머스크: 2027년에 마이크로소프트나 테슬라가 소유하기에 더 나은 주식인가?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797506402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=21f1985d80c16ab79993e3037203daaca05c30503dd2344ac4ad9812e0030cbd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3f2ae0739c1bb7f65bc6",
          "headline": "Microsoft의 Satya Nadella가 월스트리트의 수조 달러 AI 지출에 구멍을 뚫었습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797451821,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d207edb5ec34c77c854735078f847287206d5497cdca69661a4358aaedd3af98",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2cf510e6b6c1189fdbdb",
          "headline": "Oracle은 Microsoft의 반환 GPU를 \"12% 프리미엄\"에 재판매했습니다. Oracle의 OpenAI 위험이 작아졌습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797436243,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4237de866d35f9f94890dbe5a4302b8701e271e5e1eb06fa4a2137aca415151f",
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
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797561159,
      "signal": "주의 강화",
      "netScore": -6.24,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 3.5,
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
          "score": -4.9,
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
          "eventId": "2eeba4b8ee16300cb886",
          "headline": "데이터 거래가 최종 120일 단계에 접어들면서 Reddit의 Google 위험 설명",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797561159,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=93a8cceebbdd01fb0b5758dff8344f6255365160fd83e9d6a2d71fb781bcbf16",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "365b1d1eba29d43b6bc0",
          "headline": "Google 거래가 마지막 120일 기간에 접어들면서 Reddit 주가 하락, 갱신 불확실",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797560941,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f904736a42dd744e5ea2ee32e2a473ae922582484de25ef5da56635996c560ab",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "bc85755587abbc4c37c7",
          "headline": "오라클의 AI 확장은 Credo에 큰 승리가 될 수 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797556906,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=05faa853c651b77b1c2f3b39c2e7959edd07cd32970577d6ef002f3ac9ba5951",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ea059256866e1a1964af",
          "headline": "클러치 보고서: B2B 구매자는 이제 거의 Google만큼 자주 AI에서 공급자 검색을 시작합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797535080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ccf72bdc9a99886380ad3b47260cf7802e311cec197d489a02dbfcb792fa3c44",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "af5c94538cb4e128abfc",
          "headline": "Wells Fargo가 Micron의 보고서를 앞두고 메모리 주식이 반등하면서 목표 가격을 163달러에서 100달러로 낮췄음에도 불구하고 SanDisk는 6% 상승",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797534416,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e3b8d730543a0fd4d114dc10a7e29bb538b0378e25327bee83bedf90e5dc41b5",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7d7db6600b48fb136a90",
          "headline": "XLK, QQQ 및 VOO: 자금이 아닌 주식 계산",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797522110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=892fddf4a9ecdc3dabd6d232120114743c39ed4e37c785fa55a2fddfa8f49fac",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8ea0f7a1d543d00ad6df",
          "headline": "CoreWeave는 6월에 $118에 QQQ에 합류했습니다. 펀드는 금요일에 약 47달러에 매도해야 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797520729,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3260b1f15326d785dcf1ec3ea24db33b1847304b050aa4e137a1bb93d430dff0",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a2cadcd1cc65e7e2b220",
          "headline": "Apple이 알파벳보다 앞서는 금액이 1조 7천억 달러라는 기록을 세웠습니다. 2027년에 가장 안전한 빅테크 주식인가?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797520650,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=756dd21d492918690b1889f3253e45e743d2d5776ce168e40a8dde166109cbd3",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b1f75da6432d066fefae",
          "headline": "이 유틸리티는 2027년에 배당금을 7% 인상할 예정이며, 이는 다른 유틸리티의 속도의 거의 두 배입니다. 그 이유는 오라클과 구글이다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797514502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bfc84f99b6c07051914cb5bf442bec567affbb486ed80279c3ff47b6216b07ce",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "568530d5e34f7f3a9e97",
          "headline": "Qualcomm 주식을 이끄는 것은 무엇입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797513540,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=974a4092f9e4f2aed2fa975dba2181e4d6614961442baee9174b4a1961b471d2",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bf493ef670d3b794e2d1",
          "headline": "어플라이드머티어리얼즈 주가가 오르는 이유는 무엇인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797513540,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5b453de6e0a6b1d7748d7b16ea7b4a539d1222bd0831f1a94fdaf74fcfd185a7",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ff4043895aebc994704a",
          "headline": "Lam Research 주식이 수요일에 움직인 이유는 무엇입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797513540,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=abe01979c912a3e1f52826dc7ee38b7960ecb03680836fdc68f04385a4aef2cb",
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
      "unverifiedEvidenceCount": 32,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797513475,
      "signal": "주의 강화",
      "netScore": -3.31,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.8,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.67,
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
          "score": -2.98,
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
          "eventId": "b2f1ad54951914e0749b",
          "headline": "Amazon CEO Andy Jassy는 Mamdani가 지원하는 배송비로 인해 NYC에서의 사업이 '허용되지 않는다'고 말했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797513475,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e3b74347abcf644c0ff0f13d721e43876217da01f0ba6d78ebe71a3c1b08fa24",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7fba9c9ce03a317bf7d6",
          "headline": "Amazon, AI 데이터센터용 레이저 칩 공급업체로 STMicro 선택",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797512625,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0c3814f3530f05cb048cc118b0feff3461c95e236cd2a34880907bb5d7dc1ed2",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ad21c6eb7089b770a21a",
          "headline": "MU, SNDK 및 SKHY Eye 12월 이익 — JPMorgan은 2027년으로 향하는 메모리 칩에 대한 황소 및 곰 사례를 계획합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797483333,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0f4423c824821195e6ed7047096f69a506fcb0e7206341cc4a39422cc48fa5a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3467aaef937165457e08",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ee6432dd0de102032dad",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "14615bbe3f753e01f75b",
          "headline": "Meta는 컴퓨팅 비용을 억제하기 위해 월별 AI 제한을 설정할 계획인 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797465780,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ebdabc86e96000b911a8867eced5bfbcb76a767845289562da80307a7fc6678",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3d0a5318af61c5764715",
          "headline": "SpaceX와 Broadcom은 빠르면 2028년에 Nvidia에 새로운 타격을 줄 수 있는 AI 칩을 구축하고 있는 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797463483,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1a7eaf0b3aeaa11c41b1a1ac707c28d9a9a7db90768f314f1899d3b79de6fa92",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bde03690da18c8d565c4",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 Marvell과 함께 8% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797462183,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be8389d4f878486957e859be304bc87c473382a94e816cceb2be2416497c2148",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ea2e81bba6e0144485d1",
          "headline": "STMicroelectronics, 수십억 달러 규모의 두 번째 Amazon 레이저 거래에서 10% 상승: \"세계 유일의 반도체 업체\"",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797454951,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b36e10142bce1fa9812031db09b2a3fa1b0ee3cfe399996e08f9c2f186233adb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "74128bfa64f7e084d862",
          "headline": "머스크: 투자 등급이 없거나 기타 소득이 없는 AI 빌더는 \"희망이 거의 없다\" Alphabet의 현금 흐름은 해자입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797450057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=342f45fff0f9d4528305dfd4c0e33cf465404c24a099b6ce57587190dfebb171",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "35381fe6cabd203ae343",
          "headline": "AWS가 STMicroelectronics 영장으로 AI 레이저 공급을 중단함에 따라 Amazon 주식은 1.31% 하락",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797449868,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=da795617f90dab53424b720e55257300ee0b221c7fce0015a69c013b17316979",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 18,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797543292,
      "signal": "주의 강화",
      "netScore": -8.04,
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
          "eventId": "3a50762612fedb47998a",
          "headline": "Meta Quest, NBCU 파트너십을 통해 3D 영화 제공 확대",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797543292,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8d3c5ddbcce4db0d5cf795516ed9b21c74c963add602b2681efd82fd2df0bd5c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "777644d411ca7cd99a13",
          "headline": "Cathie Wood의 ARK Invest가 이틀 동안 ABSI 주식을 매입하고 NVDA, AMZN, META, PLTR, SHOP을 오프로드했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797476907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cbc6cf1d7e37e709bcbb64e6b6b5babfdef4bb006f8b15c15ed9585c01447116",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9969ea3b4620d2d85807",
          "headline": "Google은 10억 달러 합의금으로 학교가 AI 기능을 끌 수 있도록 허용하는 데 동의했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797475790,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0487cf0498e906bf9084c6ef1d28e8145317d0260982dbb8d804385a493bcaff",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "894976186678cb4f51e5",
          "headline": "메타는 광고와 AI로 인해 더 많은 벌금과 소송에 직면",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797473757,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9f70b1ed00e9aa2c601b9a5b96806e5df7dba45bcde27e3d3188ed17019c8f26",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "3467aaef937165457e08",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e38126470be1bb053e53",
          "headline": "4개 주, Anthropic, Meta, 기타 AI 회사에 고급 모델 개발 중단 소송 제기",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797439464,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=dca0a17427f0e39b047839b3ac4a27a3298c7ac167a5c29132187bc17a672f48",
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
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797582973,
      "signal": "우호적 변화",
      "netScore": 5.2,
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
          "score": -0.35,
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
          "score": -4.9,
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
        },
        {
          "eventId": "dab1e4f0ea3b4fdb2955",
          "headline": "투자자들이 Apple(AAPL) 85억 달러 규모의 칩 파트너십에 어떻게 반응하고 있습니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797549565,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=057de3781f663a881238cab6e3de6d1f1d124a63d1414ad61c23b779562dfc7e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7f88bdbad907dd1f1e42",
          "headline": "오늘, 12월 17일 주식 시장: 기술주 반등으로 마이크론 거래 속에서 애플 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797548848,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=44a819584803473283a524a969c3854844dc7046f7ed3f8572a97a270ff8f7ec",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "7fbd586794a9ac58b92f",
          "headline": "Apple-Micron 거래로 메모리 공급 부족이 부각되면서 SK하이닉스 주가는 4.08% 상승",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797523060,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=01ce536cd30bf6c7b56aa466fc794d5383443877a607b0b4f4c9a50343ff5437",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7d7db6600b48fb136a90",
          "headline": "XLK, QQQ 및 VOO: 자금이 아닌 주식 계산",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797522110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=892fddf4a9ecdc3dabd6d232120114743c39ed4e37c785fa55a2fddfa8f49fac",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9c3e7f4f51c3dd6ffa3f",
          "headline": "애플과 마이크론은 미국산 메모리 칩에 대해 85억 달러 규모의 거래에 합의했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797511937,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f64696b7b784b8e66a436920c293e4a10a1ca0409a94313a578e517a935c7662",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3df58a4f936ebeb616d2",
          "headline": "애플은 버지니아에서 메모리 칩을 만들기 위해 마이크론을 선택했습니다. 이번 거래가 실제로 Micron 주식에 미치는 가치는 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797476582,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3d584507482f5b0b01d895cbbe9d41696d39e8f6cddd0d42155c403cef303ade",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2dd6863e9e444428b333",
          "headline": "팀 쿡은 애플의 관세 환급을 미국 제조업에 투입하겠다고 약속했다. 이제 Apple은 버지니아에서 제조된 메모리를 위해 Micron에 85억 달러를 약속합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474924,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=425a7718808bbc188131255bd3f2f6dd6543b29a5192738079c7e6028a1f132f",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1231be02e30b72da47f0",
          "headline": "마이크론 주식은 Apple 거래에서 8% 상승하지만 수익이 반등을 확장할 것인가, 아니면 하락할 것인가?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797473460,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9b726e10b2bf1c8f2a0d4c3f374a20151e2c85a1d993a1cfe7610db8db5bc42f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "14615bbe3f753e01f75b",
          "headline": "Meta는 컴퓨팅 비용을 억제하기 위해 월별 AI 제한을 설정할 계획인 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797465780,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0ebdabc86e96000b911a8867eced5bfbcb76a767845289562da80307a7fc6678",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8667b7ee8f6fee7862cd",
          "headline": "Sandisk는 85억 달러 규모의 Apple 메모리 거래에서 Micron의 반등과 함께 12% 급등했지만, 주가는 한 달 전보다 17% 낮았습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797454609,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5976e3ea20e98c776beb442f9c1680d31d98ea043fd20ae85f185c9d3ef4ec4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "cb102cddaf6e6dff7502",
          "headline": "Sandisk는 85억 달러 규모의 Apple 메모리 거래에서 Micron의 반등과 함께 12% 급등했지만, 주가는 한 달 전보다 17% 낮았습니다.",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1797454609,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5976e3ea20e98c776beb442f9c1680d31d98ea043fd20ae85f185c9d3ef4ec4",
          "factorChanges": {
            "competitiveRisk": -2,
            "customerConcentration": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 18,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797581102,
      "signal": "주의 강화",
      "netScore": -4.26,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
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
          "score": -2.97,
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
        },
        {
          "eventId": "62766b6cd15632b26841",
          "headline": "빌 게이츠 vs. 엘론 머스크: 2027년에 마이크로소프트나 테슬라가 소유하기에 더 나은 주식인가?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797506402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=21f1985d80c16ab79993e3037203daaca05c30503dd2344ac4ad9812e0030cbd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "074e08f162f58d4ff8c4",
          "headline": "Jim Cramer는 Tesla 거래가 종료된 SpaceX 보유자들에게 '기뻐'합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797472300,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5bcfe3c4e547d44443d010d00108cb0ec97c7ab60226f91aa3200121adb3ca3a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3d0a5318af61c5764715",
          "headline": "SpaceX와 Broadcom은 빠르면 2028년에 Nvidia에 새로운 타격을 줄 수 있는 AI 칩을 구축하고 있는 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797463483,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1a7eaf0b3aeaa11c41b1a1ac707c28d9a9a7db90768f314f1899d3b79de6fa92",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f000f31681d322491cde",
          "headline": "Tesla는 캘리포니아에 로봇택시 서비스를 도입하기 위한 규제 추진을 시작했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797460249,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e7fbbdb0399d9c88e95449560cecf3e165573734d3771787743cb78bf7bf5dbf",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "149faabd9102f26c3d14",
          "headline": "머스크는 \"자율주행차로 인해 교통 상황이 훨씬 더 악화될 것\"이라고 인정했습니다. Tesla의 Robotaxi는 추가 마일마다 수집합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797458313,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=00a3708de82200d091d91af0d70a9bf10a7c2196362a1bc359bc4c963853bc4f",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a6006d0110b2e5db6f26",
          "headline": "Tesla의 미국 판매는 2026년에 10% 감소할 예정이며 Toyota는 GM과의 격차를 좁힐 것이라고 Cox Automotive는 말합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797444594,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8db8cdbc861dc7f14bd0ac31e0a7a816f70eda37826a868bf7012d736331f48f",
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
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797549767,
      "signal": "우호적 변화",
      "netScore": 4.64,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 3.32,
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
          "score": -3.15,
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
          "eventId": "cd062d68942d6b3e2afb",
          "headline": "Kara Swisher에 따르면 OpenAI는 컴퓨팅 계약에서 \"약 7,500억 달러의 빚을 지고 있습니다\". 오라클 보유자는 첫 번째 라인입니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797549767,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=60f807d3881ba4bbc6fbc75dc9ff171929e6a95ccb9677450888fccbe335d636",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "be8224b25d2c8b240f70",
          "headline": "칩 수출 구제로 AI 거래가 활성화되고 Stargate 파이프라인이 승인되면서 Oracle은 7% 급등",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797538110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a1452a84477a7e6693908625518e0a44cdfbc6a5de44f5d9263324c2eeca0356",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "05c4149ba840a62a22e9",
          "headline": "오라클은 2029년까지 잉여현금흐름을 \"300억 달러 이상\"으로 늘릴 것을 약속합니다. 목표에 도달할 수 있을까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797531444,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2910f7eb81a9ac2cc249ba20ad4da5d46177c81d9410d50c5e407af31637895f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d237ab750912e58b1fbf",
          "headline": "Oracle은 잊어라: Microsoft가 GPU를 계속 돌려주면 IREN은 더 많은 손실을 입게 됩니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797530020,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7864b4b6015860c50eaede7a02673512089d9f2761514b96f169f83e5370507a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8dac212f02c871b13072",
          "headline": "Oracle, 클라우드 거래 취소 및 고객 환불로 133억 달러 직면",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797515400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c9aab116d86fb7f823d78704593ec7ebab3e0946d6d350811f237342ed095aef",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b1f75da6432d066fefae",
          "headline": "이 유틸리티는 2027년에 배당금을 7% 인상할 예정이며, 이는 다른 유틸리티의 속도의 거의 두 배입니다. 그 이유는 오라클과 구글이다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797514502,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bfc84f99b6c07051914cb5bf442bec567affbb486ed80279c3ff47b6216b07ce",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "daf2031f05c84b058ec6",
          "headline": "오라클 주식은 40% 상승할 수 있나요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797514178,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=06445f54cf814b9e926ee0a6c4483395a9c3a921957717bda3a728f38c29273f",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bb6f0932c4da2f7d6248",
          "headline": "오라클, AI 계약 취소 후 133억 달러 환불",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797507949,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e851ea83c9d3549e2d077677322b064cf6a7c7843220d2fe0436ce6d1fd35264",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "74128bfa64f7e084d862",
          "headline": "머스크: 투자 등급이 없거나 기타 소득이 없는 AI 빌더는 \"희망이 거의 없다\" Alphabet의 현금 흐름은 해자입니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797450057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=342f45fff0f9d4528305dfd4c0e33cf465404c24a099b6ce57587190dfebb171",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "37865b0c9fb908819cfc",
          "headline": "Arm Holdings 주가가 오늘 급등한 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797439202,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bd52e31a2f0b5892ac63b9a95a29eddce3207144d43f9ff8da94377765b77b20",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2cf510e6b6c1189fdbdb",
          "headline": "Oracle은 Microsoft의 반환 GPU를 \"12% 프리미엄\"에 재판매했습니다. Oracle의 OpenAI 위험이 작아졌습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797436243,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4237de866d35f9f94890dbe5a4302b8701e271e5e1eb06fa4a2137aca415151f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "841e0ee7a5c1f8723599",
          "headline": "오라클의 미스터리한 157억 달러 대출 기관은 Nvidia일 수 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797426465,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5d60f1f3aedda8a77082f8b8de934000e187508cd943485b46e0bc80bbb60dc3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1797592936.6541405,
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
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797577921,
      "signal": "중립·확인 대기",
      "netScore": -1.05,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.75,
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
        },
        {
          "eventId": "db88b15c4e2d76f17542",
          "headline": "Michael Burry는 Palantir를 '컬트 추종자가 있는 거품 주식'이라고 부르며 이에 반대하고 있습니다. 주가는 6개월 만에 44% 상승",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797518831,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f8d739c263736dbfcddd6879762e0cf08e6368d7bb9a98c2ab8921d6dbcd2d8e",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4d7f75a257a7c134953a",
          "headline": "Michael Burry는 PLTR을 '컬트 추종자가 있는 버블 주식'이라고 부릅니다. — Cathie Wood의 NVDA 판매의 '다른 측면'을 바라보고 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797478433,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=14d509b6c00ec5efcc60c92394c51421dcf29a91f2138830c77ae8362455e29b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "777644d411ca7cd99a13",
          "headline": "Cathie Wood의 ARK Invest가 이틀 동안 ABSI 주식을 매입하고 NVDA, AMZN, META, PLTR, SHOP을 오프로드했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797476907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cbc6cf1d7e37e709bcbb64e6b6b5babfdef4bb006f8b15c15ed9585c01447116",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "af65123db22172e1b0a0",
          "headline": "데이터 파트너십 확장은 Palantir(PLTR)에게 중요한 순간이 될 수 있습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797451804,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c37a891ca008e61595d0c8d505ea83cf22870923da12021e549f2661196130fb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "943a6f39cf91e2c6a816",
          "headline": "더 큰 Palantir 파트너십이 Zeta Global Stock에 미치는 영향",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797449646,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a185d1356637c241e3e85faae322b404188a5635a876d87bae31e4289a1b86b8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e87ce9daf3d9b13c4a0b",
          "headline": "억만장자 CEO인 알렉스 카프(Alex Karp)는 4,250억 달러 규모의 자신의 회사인 Palantir에서 다른 곳에서 종종 해고되는 '비정상적으로 들쭉날쭉한' 인재를 채용하는 것을 좋아한다고 말합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797436458,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ab57c31881b1be2d9a6feb0cef25a391de1276d4c627577d0e999156e1f84a6f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "890392332dadd67dcdc5",
          "headline": "예측: 2031년 Palantir 주식에 대한 5,000달러 투자의 가치는 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797426302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b88dc032e59d76c497fa649648dd57a5ebec68bcf13524f9cfa16b7a14b35cf2",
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
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797586894,
      "signal": "중립·확인 대기",
      "netScore": -0.72,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.67,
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
          "eventId": "b7bcd4dd09f5e83b185d",
          "headline": "Micron, Wolfspeed와 함께 250억 달러 규모의 AI 메모리 프로젝트 공개",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797586894,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=477de3d33a48a4fa13e6d86d1dd2c595a433e9eb587808b092dd46ea5fe659b3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "b184d2248a73c5434c49",
          "headline": "Oracle, Micron의 결과로 AI 감정이 향상되었습니다. 더 많은 CEO 업무가 밝혀지면서 Nvidia는 여전히 스캐너를 사용하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797584813,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b8897aff394d603124698468c5f206575225c9d74f47f14cea219226721f6a38",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        },
        {
          "eventId": "7ab8e341fa6d62d905da",
          "headline": "엔비디아는 65억 달러 규모의 인텔 주식을 매각하고 SpaceX 주식을 더 많이 매입했습니다. 내가 구매할 제품은 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797553561,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b46a318b1a4241eb5183651ac4cf3d53f1f301a214750d2efa3553e37e2b892e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1c4b4791b6bc491b95c4",
          "headline": "Alphabet의 TPU가 Nvidia GB300의 달러당 토큰을 \"최대 3.24배\" 제공함에 따라 AI 랠리에서 5% 급등",
          "eventLabel": "실적 발표",
          "publishedAt": 1797538163,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0c4e6b3fa4327eae4a2da4452eb9d8729ee541c0fcb152c76373df3f93dea9e6",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "929924c4b1c7d2d52dca",
          "headline": "Taiwan Semi, 226억 달러 규모 프로젝트를 위해 텍사스 카운티에 진출",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797536059,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9ce10c9c308e3e87d56b9e691106ea59ce5207aff4fdaad53c92e7853369478b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "354c46018d2f1273f1e6",
          "headline": "AI 랠리가 마이크론 수익보다 나스닥을 앞지르면서 Tesla는 4% 상승",
          "eventLabel": "실적 발표",
          "publishedAt": 1797532418,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ad03ea27c72fdf81bf5e8bac93a8f619ba30bd378ff4ee7edfdbacb5132b8855",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3d845dcc667bedc0f386",
          "headline": "Broadcom은 720억 달러의 AI 랙 보장으로 15억 달러의 노출에 직면해 있습니다: Baird",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797532080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6c5a1da340142697e1e10f8aaa5a4f401acd50e3cc5b347202998b2adb056c2",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "cc6b672863521ec68f29",
          "headline": "Anthropic이 Nvidia 칩에 170억 달러 대출을 요청함에 따라 GE Vernova는 5% 상승, Eaton은 5% 상승",
          "eventLabel": "실적 발표",
          "publishedAt": 1797530413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=77edc3864c6e411e99864c5358d81d64569c2766fbcb164551fd46e116484112",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7d7db6600b48fb136a90",
          "headline": "XLK, QQQ 및 VOO: 자금이 아닌 주식 계산",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797522110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=892fddf4a9ecdc3dabd6d232120114743c39ed4e37c785fa55a2fddfa8f49fac",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8c4271775aa1a40ee962",
          "headline": "Bloom Energy는 AI 인프라 랠리가 Micron 수익보다 앞서 확장되면서 9% 상승, Vertiv는 6% 상승",
          "eventLabel": "실적 발표",
          "publishedAt": 1797518258,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4f74dab07d7fff5319391ce00e12480f117292fca63cbfd91b384d457c2687d9",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "29e760b220f8c933251c",
          "headline": "OpenAI의 IPO 날짜는 잊어버리세요: Microsoft 투자자들은 주목해야 할 더 큰 촉매제를 가지고 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797515700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4cdb5cff4a0cd46508b77c0e80f56f8f96c82e1293be799377fbe19a2a8b90a6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 36,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797586894,
      "signal": "우호적 변화",
      "netScore": 10,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "eventId": "b7bcd4dd09f5e83b185d",
          "headline": "Micron, Wolfspeed와 함께 250억 달러 규모의 AI 메모리 프로젝트 공개",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797586894,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=477de3d33a48a4fa13e6d86d1dd2c595a433e9eb587808b092dd46ea5fe659b3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "ec6be4e951055f6bde10",
          "headline": "Wells Fargo는 Intel 목표를 80달러에서 50달러로 줄였습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797586858,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f6d3dbd6ff6701590ca8ae12f5ae5753ff01cd43d93cf21fcf06411172abecb2",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "929924c4b1c7d2d52dca",
          "headline": "Taiwan Semi, 226억 달러 규모 프로젝트를 위해 텍사스 카운티에 진출",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797536059,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9ce10c9c308e3e87d56b9e691106ea59ce5207aff4fdaad53c92e7853369478b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "3d845dcc667bedc0f386",
          "headline": "Broadcom은 720억 달러의 AI 랙 보장으로 15억 달러의 노출에 직면해 있습니다: Baird",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797532080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6c5a1da340142697e1e10f8aaa5a4f401acd50e3cc5b347202998b2adb056c2",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "920d83ca83c7dfd8f69a",
          "headline": "Darkbloom, 공개 베타 공개 및 글로벌 컴퓨팅 시장 확장을 위한 AMD 협력 발표",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797526800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c8f330a1a153f68256fd5b540f4406fed90b7cc24cb8fc465f920b6270dda291",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "29e760b220f8c933251c",
          "headline": "OpenAI의 IPO 날짜는 잊어버리세요: Microsoft 투자자들은 주목해야 할 더 큰 촉매제를 가지고 있습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797515700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4cdb5cff4a0cd46508b77c0e80f56f8f96c82e1293be799377fbe19a2a8b90a6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "f7c3f9fe59cb4186f0a7",
          "headline": "투자자들이 Lutnick 청문회, Micron 실적을 주목하면서 Nvidia 및 기타 칩 제조업체 주식 상승",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797514606,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97c76e9d0557a1c2c63b5e925f428777b5af24dcfa29a34020bfa2fd4cc80137",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "871ebb52e0b708915c89",
          "headline": "Meta의 500억 달러 규모 Hyperion 데이터 센터에 가스 플랜트 7개 추가 증설",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797514398,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9b1ec6c9f2df45b81a3439edc3cacf53e0a86a2f36aadc396b27f261a4eb3eb4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "8b3987ce912ef7be644c",
          "headline": "AMD 주식은 9% 하루가 지난 후에도 여전히 최고치에서 30% 할인되어 있습니다. 아직 쫓아가지 마세요",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797509630,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c2a464fec7ebe41a34931109310f56bc3d8302f128d4194694fcaaccc4707da3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "71051c2701a1c0d41760",
          "headline": "Nscale은 자금 조달을 모색하는 동안 450억 달러 규모의 인류 데이터 센터를 일시 중지했습니다. 이것이 Nvidia에 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797492002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b6c188c163d9114aa6dc4011279ff077a33374f58a4338703d08632897c416d6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "afac87bfc6d333255b9a",
          "headline": "Tesla 주주들은 Musk가 5억 달러의 Nvidia 칩을 X 및 xAI로 전환했다고 주장합니다. 이제 SpaceX는 3분기에 75억 6천만 달러를 벌어들인 AI 유닛을 보유하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797477858,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bf99ecc35a76547cd002a6d266a3e5e00645ffbc0e40deb014a74007e4ddaae0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "5f4b932be7b978c57754",
          "headline": "대만 반도체, 트럼프-시 칩 협상, 226억 달러 규모 텍사스 공장에서 5% 급등: CEO, \"엄청난 시장 수요\" 언급",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797459564,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=255980be12afc9d5dc2ba51a2fb4d8066cf4fe88e0c4b77f10d9c5b6da3a2f22",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 18,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797582001,
      "signal": "주의 강화",
      "netScore": -3.78,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "score": -1.22,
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
        },
        {
          "eventId": "65dffc299beb3141ff15",
          "headline": "주당 400달러 이하로 Broadcom(AVGO) 주식을 사면 백만장자가 될 수 있을까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797542402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e3fe9030ae4127deafb976fd6926b8e3cd6bca29f3a7295ff54961d4931596ec",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e5ef0f5dcdd817000c9f",
          "headline": "SpaceX는 자체 AI 칩을 원하며 Broadcom 주식이 승자가 될 수 있습니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797511930,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c8545fdda75c287f47dddb447da69c78e0a112ec8f7597ee585251d393e061a1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3467aaef937165457e08",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ee6432dd0de102032dad",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c32eb611dc82bbe93672",
          "headline": "트럼프가 중국에 더 많은 칩을 수출하겠다는 의지에 대한 보도로 칩 주식이 반등하면서 Marvell은 5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797434012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=177d065301c56bca0a1a8327cfed4f21d7ebf6011b15d1054cf5ecb3096158e5",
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
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797582973,
      "signal": "중립·확인 대기",
      "netScore": 1.6,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "score": -1.05,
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
        },
        {
          "eventId": "d9b2463e3f1ef7d0e393",
          "headline": "퀄컴, 특허현금과 스마트폰 부진 사이에 끼어 있다. 주식을 구매, 판매 또는 보유하시겠습니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797512649,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e92f064902e13547ef7a9684c60f78c4daddd4481bc85620f246f2d76f251a32",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f67de77fee729377cbcf",
          "headline": "QCOM의 aiMotive 거래가 자율주행 사업을 가속화할 수 있습니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797433080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f67e07b4b49d27c6a8820ccaeac62d60b8aaf6bfaa163098157c55287dbf2d2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "자동차 고객·설계 채택 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1797592936.6541405,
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
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797462183,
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
          "eventId": "bde03690da18c8d565c4",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 Marvell과 함께 8% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797462183,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be8389d4f878486957e859be304bc87c473382a94e816cceb2be2416497c2148",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c32eb611dc82bbe93672",
          "headline": "트럼프가 중국에 더 많은 칩을 수출하겠다는 의지에 대한 보도로 칩 주식이 반등하면서 Marvell은 5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797434012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=177d065301c56bca0a1a8327cfed4f21d7ebf6011b15d1054cf5ecb3096158e5",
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
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797564600,
      "signal": "중립·확인 대기",
      "netScore": -0.28,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.45,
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
        },
        {
          "eventId": "05828d0805487d23eed9",
          "headline": "반도체 주식은 계속 '반등'할 수 있지만 2028년 가시성은 제한적이라고 Wells Fargo는 말합니다 — NVDA, INTC, SNDK 목표 축소",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797510747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36033658e5ceacc9ca4543c475f6987d24f3f5babc77f3e95b0f0c13d48eb050",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ffc7ba3cd46ecf0396f1",
          "headline": "INTC, 칩 포장 기계 개발을 위한 Toray 파트너십 보고로 프리마켓 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797499722,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6836bce7cfcd9c7d02e017197ddf61d3767d8f7269f27f291b396bca68de0bad",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0c28e07c07d4147cf3af",
          "headline": "마이크론이 아닙니다. 샌디스크가 아닙니다. 이 인공 지능(AI) 주식은 심각한 부족으로 인해 2027년에 120% 급등할 것입니다",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797453302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cc7cd078e40ee5c100f1987311b305014a09c3d3d5b7b7133531fbf94396aff2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4b5b8e8f810b9c048aab",
          "headline": "중국, 트럼프가 \"칩 분야 협력\"에 동의했다고 인텔 주가 5% 급등",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797431617,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a1f8940f410cfe99a91cbd412d4a4b70820751898e60d9db318b956a48f9d64",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "b5270e44d776a71b92fa",
          "headline": "인텔의 현금 더미가 더 작은 조각에 가치가 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797426807,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6d9073b0054ebc59006cd438348c0235b5d00e8cba32e94e033a51999d258d75",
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
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797536059,
      "signal": "우호적 변화",
      "netScore": 3.5,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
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
          "eventId": "929924c4b1c7d2d52dca",
          "headline": "Taiwan Semi, 226억 달러 규모 프로젝트를 위해 텍사스 카운티에 진출",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797536059,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9ce10c9c308e3e87d56b9e691106ea59ce5207aff4fdaad53c92e7853369478b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6415863a8c83ead27251",
          "headline": "Nvidia 칩 거래 수혜자: TSMC, SK Hynix 및 메모리 공급업체",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797486718,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fac365b8b307cfecdf9387a030687fe1429b68ea5bc681ec442ff764a6231f21",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5f4b932be7b978c57754",
          "headline": "대만 반도체, 트럼프-시 칩 협상, 226억 달러 규모 텍사스 공장에서 5% 급등: CEO, \"엄청난 시장 수요\" 언급",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797459564,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=255980be12afc9d5dc2ba51a2fb4d8066cf4fe88e0c4b77f10d9c5b6da3a2f22",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "697f374d7b9fc035f5e3",
          "headline": "TSM SEC Form 6-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1797433200.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000878/a20261217.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797435403,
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
          "eventId": "f0289af8f771fbd8a621",
          "headline": "네덜란드는 칩 법안에 반대하여 트럼프에게 로비를 할 계획입니다. ASML은 2026년 매출의 약 20%를 중국에서 차지할 것으로 예상",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797435403,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=12c13c2640aac9d91af9728180daf7ef655bb9dba2209eaf774cb9a909bab2fe",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "edc65a36f5fd84ada055",
          "headline": "어플라이드 머티어리얼즈는 6월 이후 하락세: Bank of America가 여전히 28% 상승 여력을 보이는 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797430039,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f3b318f039efc300d7829c40ea8849836a43090ab8fe12c114c187f254d65e8c",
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
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1797592936.6541405,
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
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797535014,
      "signal": "중립·확인 대기",
      "netScore": -0.69,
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
          "eventId": "364ccc9e2b36da7eb6d8",
          "headline": "중국 무역 우려 완화로 칩 랠리가 확대되면서 어플라이드 머티어리얼즈 주가 6% 급등, 램리서치 7% 급등",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797535014,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fd9abf408cf451cc70c3c4317244b1a6ceecad47bbbdc28833c885eb985f4899",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7cede214dff24086f484",
          "headline": "트럼프의 중국에 더 많은 칩을 수출하겠다는 제안으로 칩 랠리가 확대되면서 Qualcomm은 6% 상승",
          "eventLabel": "실적 발표",
          "publishedAt": 1797529476,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=93ac4010571a16e7ad7f8ad87d107d04c1c23e5f508364cca1a654a9fab8d6a8",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "df3f69f7e17bfde47e68",
          "headline": "Lam Research Corporation(LRCX)은 AI CapEx 수익에 대한 투자자들의 질문 속도로 인해 3분기에 뒤처졌습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797432732,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=96dcc223ce7dc4910f7a583b4a577f1961b9d58735b60c7e9bcc7f5433dc0569",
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
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797519600.0,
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
          "eventId": "5d3a45633f17e369ed29",
          "headline": "KLAC SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1797519600.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000119312526501779/d192295d8k.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
        {
          "eventId": "edc65a36f5fd84ada055",
          "headline": "어플라이드 머티어리얼즈는 6월 이후 하락세: Bank of America가 여전히 28% 상승 여력을 보이는 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797430039,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f3b318f039efc300d7829c40ea8849836a43090ab8fe12c114c187f254d65e8c",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MU": {
      "ticker": "MU",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797586894,
      "signal": "중립·확인 대기",
      "netScore": 0.73,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "score": -5,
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
          "score": -0.43,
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
          "eventId": "b7bcd4dd09f5e83b185d",
          "headline": "Micron, Wolfspeed와 함께 250억 달러 규모의 AI 메모리 프로젝트 공개",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797586894,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=477de3d33a48a4fa13e6d86d1dd2c595a433e9eb587808b092dd46ea5fe659b3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "b184d2248a73c5434c49",
          "headline": "Oracle, Micron의 결과로 AI 감정이 향상되었습니다. 더 많은 CEO 업무가 밝혀지면서 Nvidia는 여전히 스캐너를 사용하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797584813,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b8897aff394d603124698468c5f206575225c9d74f47f14cea219226721f6a38",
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
          "reason": "메모리 ASP와 이익률 개선 가능성"
        },
        {
          "eventId": "0c976500b379d1e13c51",
          "headline": "Jim Cramer는 Amazon의 NYC 배송 모델이 큰 변화에 직면하더라도 AMZN 주식은 '탈출'할 준비가 되었다고 말합니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1797574465,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7d09c39d0775aba58562763ae8a314d5cf6194cdbe263f7bd0570e2ae8130297",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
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
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "52df95e0f3a9f6d7005d",
          "headline": "마이크론 테크놀로지 vs. 웨스턴 디지털: 어느 주식이 더 나은 매수인가?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797555696,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7ae9e7e24adb25ad3118b6ea0bd2acba9bb438c597c64ad8d236f1a48b481554",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "84a84d75a19430f03926",
          "headline": "Sandisk는 366%의 수익 급증에도 불구하고 Micron이 하락하면서 영업 시간 이후 7% 하락했습니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1797549448,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e33679cc4ba4f619829a2d69bb7b3d28dc19a24fe7e4c500facee709c7e6fb3f",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7f88bdbad907dd1f1e42",
          "headline": "오늘, 12월 17일 주식 시장: 기술주 반등으로 마이크론 거래 속에서 애플 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797548848,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=44a819584803473283a524a969c3854844dc7046f7ed3f8572a97a270ff8f7ec",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7abe04e808bbb7cc5cfc",
          "headline": "Deepwater의 Munster는 Google이 라이벌 AI 에이전트를 단속함에 따라 알파벳에 대해 '신중함에서 조심스럽게 낙관적'으로 전환합니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1797544878,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=06fc95b115fcf793f4a88445aaadbf710b42a42010bdc54a683411684621b854",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8b9bd8c3bc8525be43e6",
          "headline": "Meta는 2027년 상반기에 Muse AI의 Enterprise 버전을 출시할 계획이라고 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797541761,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3be6e304e3c5ecf5bb1448c7599aa90d690437e73c6b9019b45c5052339c0a89",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "929924c4b1c7d2d52dca",
          "headline": "Taiwan Semi, 226억 달러 규모 프로젝트를 위해 텍사스 카운티에 진출",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797536059,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9ce10c9c308e3e87d56b9e691106ea59ce5207aff4fdaad53c92e7853369478b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        }
      ],
      "confirmedEvidenceCount": 3,
      "unverifiedEvidenceCount": 50,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797561844,
      "signal": "주의 강화",
      "netScore": -2.53,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.1,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.57,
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
          "score": -4.02,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -1.58,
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
        },
        {
          "eventId": "8b9bd8c3bc8525be43e6",
          "headline": "Meta는 2027년 상반기에 Muse AI의 Enterprise 버전을 출시할 계획이라고 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797541761,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3be6e304e3c5ecf5bb1448c7599aa90d690437e73c6b9019b45c5052339c0a89",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "354c46018d2f1273f1e6",
          "headline": "AI 랠리가 마이크론 수익보다 나스닥을 앞지르면서 Tesla는 4% 상승",
          "eventLabel": "실적 발표",
          "publishedAt": 1797532418,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ad03ea27c72fdf81bf5e8bac93a8f619ba30bd378ff4ee7edfdbacb5132b8855",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "05828d0805487d23eed9",
          "headline": "반도체 주식은 계속 '반등'할 수 있지만 2028년 가시성은 제한적이라고 Wells Fargo는 말합니다 — NVDA, INTC, SNDK 목표 축소",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797510747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=36033658e5ceacc9ca4543c475f6987d24f3f5babc77f3e95b0f0c13d48eb050",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ad21c6eb7089b770a21a",
          "headline": "MU, SNDK 및 SKHY Eye 12월 이익 — JPMorgan은 2027년으로 향하는 메모리 칩에 대한 황소 및 곰 사례를 계획합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797483333,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f0f4423c824821195e6ed7047096f69a506fcb0e7206341cc4a39422cc48fa5a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "777644d411ca7cd99a13",
          "headline": "Cathie Wood의 ARK Invest가 이틀 동안 ABSI 주식을 매입하고 NVDA, AMZN, META, PLTR, SHOP을 오프로드했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797476907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cbc6cf1d7e37e709bcbb64e6b6b5babfdef4bb006f8b15c15ed9585c01447116",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5ca1c314858a3d7bd8d3",
          "headline": "Sandisk가 \"마이너스 PE 비율을 좋아하게 될 수 있습니까?\" 조쉬 브라운이 묻습니다. 계약상의 처벌은 곧 없을 것이라고 말합니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797455184,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eb6ec8f006400ec27c76fa68fe2afae5ba2ab39fa95cfdc6e3d7310aa7557ac6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8667b7ee8f6fee7862cd",
          "headline": "Sandisk는 85억 달러 규모의 Apple 메모리 거래에서 Micron의 반등과 함께 12% 급등했지만, 주가는 한 달 전보다 17% 낮았습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797454609,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f5976e3ea20e98c776beb442f9c1680d31d98ea043fd20ae85f185c9d3ef4ec4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0c28e07c07d4147cf3af",
          "headline": "마이크론이 아닙니다. 샌디스크가 아닙니다. 이 인공 지능(AI) 주식은 심각한 부족으로 인해 2027년에 120% 급등할 것입니다",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797453302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cc7cd078e40ee5c100f1987311b305014a09c3d3d5b7b7133531fbf94396aff2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "bc20c7e89685a8e6ae12",
          "headline": "Western Digital, Trump-Xi 칩 회담에서 7% 급등: 중국, 미국이 “협력”할 것이라고 말함",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797440402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=51ec2aecdc5e1ca73453e4044005c57e6487f131831ddca8ab3c7729b91ef3e7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797582973,
      "signal": "중립·확인 대기",
      "netScore": -1.96,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 0.7,
          "level": "중립"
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
          "score": -3.5,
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
        },
        {
          "eventId": "52df95e0f3a9f6d7005d",
          "headline": "마이크론 테크놀로지 vs. 웨스턴 디지털: 어느 주식이 더 나은 매수인가?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797555696,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7ae9e7e24adb25ad3118b6ea0bd2acba9bb438c597c64ad8d236f1a48b481554",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "938a38bbd97e7d1409d6",
          "headline": "Micron의 CEO는 \"2031년 이후\"까지 새로운 공급 거래가 진행될 것이라고 말했습니다. Western Digital은 2031년에도 귀를 기울이고 있습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797525757,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1c6a0bf6884210b3431fc5eab8a566493751e352f5fcd1e7d132a3217cdb570e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "4fb156aa4b045dcd3c4c",
          "headline": "Western Digital 주식을 구매할 때까지 기다려야 합니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797508834,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8ce418b8b7cce63215a0e1ccc417754b5be3d08dd73d1808c9c8ee86c3391463",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "777644d411ca7cd99a13",
          "headline": "Cathie Wood의 ARK Invest가 이틀 동안 ABSI 주식을 매입하고 NVDA, AMZN, META, PLTR, SHOP을 오프로드했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797476907,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cbc6cf1d7e37e709bcbb64e6b6b5babfdef4bb006f8b15c15ed9585c01447116",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e6570a62f6d581faccd5",
          "headline": "Amazon, Microsoft, Google, Meta에 합류하여 Trump의 AI 안전 조약: 거대 기술에 대한 의미",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797474123,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5908ea6923c0453f507fa1569385860bcddb23865ec667237e8994802a460f61",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3467aaef937165457e08",
          "headline": "칩 제조업체 주식 상승으로 S&P 500, Nasdaq 선물 상승 — META, ANT, NVDA, AVGO 집중",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797467659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=886ec86d247d19f372a45f5001a603efac6e90b850cfcfbc2d81abd56f3b779b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bc20c7e89685a8e6ae12",
          "headline": "Western Digital, Trump-Xi 칩 회담에서 7% 급등: 중국, 미국이 “협력”할 것이라고 말함",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797440402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=51ec2aecdc5e1ca73453e4044005c57e6487f131831ddca8ab3c7729b91ef3e7",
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
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1797592936.6541405,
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
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797573290,
      "signal": "우호적 변화",
      "netScore": 2.44,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.92,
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
          "score": -1.4,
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
        },
        {
          "eventId": "bde03690da18c8d565c4",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 Marvell과 함께 8% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797462183,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be8389d4f878486957e859be304bc87c473382a94e816cceb2be2416497c2148",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6c4649ce0420f0cb8059",
          "headline": "STMicro, Amazon Laser 거래로 Coherent 및 Lumentum 인수",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797441264,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c31905423e90da44495d98d98ea52591a5ccd7e2a370b64d8728df6bc83ee4ec",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c32eb611dc82bbe93672",
          "headline": "트럼프가 중국에 더 많은 칩을 수출하겠다는 의지에 대한 보도로 칩 주식이 반등하면서 Marvell은 5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797434012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=177d065301c56bca0a1a8327cfed4f21d7ebf6011b15d1054cf5ecb3096158e5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "757d148588ab00ccd072",
          "headline": "코히런트의 수익은 데이터 센터 지출에 달려 있습니다. 가장 큰 강점인가, 가장 큰 위험인가?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797429214,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=957020661760006d28ec4639fb0435b0068aae4eb894b897a83717f9300edc89",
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
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797529906,
      "signal": "우호적 변화",
      "netScore": 3.7,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.27,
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
          "eventId": "4e7e7d7181c68e3d184d",
          "headline": "AI 광학 공급업체 랠리로 Lumentum 주식 8.89% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797529906,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=626101b85185d4328ece2919a0a2269faa23f5eaf2c05e072981f1c23bc22b3e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bde03690da18c8d565c4",
          "headline": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 Marvell과 함께 8% 급등했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797462183,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=be8389d4f878486957e859be304bc87c473382a94e816cceb2be2416497c2148",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6c4649ce0420f0cb8059",
          "headline": "STMicro, Amazon Laser 거래로 Coherent 및 Lumentum 인수",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797441264,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c31905423e90da44495d98d98ea52591a5ccd7e2a370b64d8728df6bc83ee4ec",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c32eb611dc82bbe93672",
          "headline": "트럼프가 중국에 더 많은 칩을 수출하겠다는 의지에 대한 보도로 칩 주식이 반등하면서 Marvell은 5% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797434012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=177d065301c56bca0a1a8327cfed4f21d7ebf6011b15d1054cf5ecb3096158e5",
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
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797530413,
      "signal": "중립·확인 대기",
      "netScore": -1.04,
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
          "score": 0.0,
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
          "eventId": "cc6b672863521ec68f29",
          "headline": "Anthropic이 Nvidia 칩에 170억 달러 대출을 요청함에 따라 GE Vernova는 5% 상승, Eaton은 5% 상승",
          "eventLabel": "실적 발표",
          "publishedAt": 1797530413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=77edc3864c6e411e99864c5358d81d64569c2766fbcb164551fd46e116484112",
          "factorChanges": {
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
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797533401,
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
          "eventId": "37e083282860ce55878b",
          "headline": "Constellation Energy와 NextEra Energy: 어느 거대 원자력 발전 회사가 우수한 수익 추세를 보고 있습니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797533401,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a273167155827b7f857ea477a78c81d3a50174c0286b80479f4f9b851ea071f9",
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
      "updatedAt": 1797592936.6541405,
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
    "ETN": {
      "ticker": "ETN",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797445659,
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
          "eventId": "3c642a84993b39a92b36",
          "headline": "이번 하락 후 ETN 주가가 40% 상승할 수 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797445659,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eb5a8ec2db2f967d59a7a821c4f4349fe6eba684dca6a44afc6e377f8b4d3080",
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
    "PWR": {
      "ticker": "PWR",
      "updatedAt": 1797592936.6541405,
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
      "updatedAt": 1797592936.6541405,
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
      "updatedAt": 1797592936.6541405,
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
      "updatedAt": 1797592936.6541405,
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
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797535014,
      "signal": "중립·확인 대기",
      "netScore": -1.62,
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
          "eventId": "364ccc9e2b36da7eb6d8",
          "headline": "중국 무역 우려 완화로 칩 랠리가 확대되면서 어플라이드 머티어리얼즈 주가 6% 급등, 램리서치 7% 급등",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797535014,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fd9abf408cf451cc70c3c4317244b1a6ceecad47bbbdc28833c885eb985f4899",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7cede214dff24086f484",
          "headline": "트럼프의 중국에 더 많은 칩을 수출하겠다는 제안으로 칩 랠리가 확대되면서 Qualcomm은 6% 상승",
          "eventLabel": "실적 발표",
          "publishedAt": 1797529476,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=93ac4010571a16e7ad7f8ad87d107d04c1c23e5f508364cca1a654a9fab8d6a8",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3bf4f0a83bef1f17d455",
          "headline": "예측: Seagate는 AI 데이터 붐의 조용한 승자가 될 수 있습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797441468,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1d725154c67bdcafe670e8ca6b86cf01dcd35db965b251dbc92cb66a2d98f033",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bc20c7e89685a8e6ae12",
          "headline": "Western Digital, Trump-Xi 칩 회담에서 7% 급등: 중국, 미국이 “협력”할 것이라고 말함",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797440402,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=51ec2aecdc5e1ca73453e4044005c57e6487f131831ddca8ab3c7729b91ef3e7",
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
    "EME": {
      "ticker": "EME",
      "updatedAt": 1797592936.6541405,
      "dataAsOf": 1797513120,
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
          "eventId": "f6abddc7588ba2ce826a",
          "headline": "EMCOR 대 Everus: 어느 데이터 센터 계약업체 주식이 더 나은 구매입니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797513120,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f1f1d3d1e4b3b6dabac5416006509babcd807225b2404877f4ca91af3931dd79",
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
      "updatedAt": 1797592936.6541405,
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
      "updatedAt": 1797592936.6541405,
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
