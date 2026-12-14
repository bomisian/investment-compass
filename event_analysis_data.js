// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1797224454.6088862,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797200580,
      "signal": "주의 강화",
      "netScore": -6.38,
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
          "score": -5,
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
          "eventId": "4aab672b6e91d6f5753a",
          "headline": "스티브 발머(Steve Ballmer)는 1989년 27% 하락한 후 33세에 4,600만 달러의 Microsoft 주식을 매입했습니다. 해당 주식의 가치는 현재 약 600억 달러에 달할 것이며 Microsoft는 기록 대비 21% 하락했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797200580,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3b7af7645c8396f58280897d9579528664b12d5fa9fcebfb26793648c523af63",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9a37f188ada21161a872",
          "headline": "Nscale의 일시 중지는 \"저렴한 돈의 시대는 끝났습니다\"라고 Steve Eisman이 말했습니다. Microsoft의 Nscale 거래가 더 불안해 보입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797186989,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4afa9780e9f65cc96b06c996bda2fa3f9032d57e4b98cb8343cff975fee2c4f0",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "dcccbcd5240a83623eb0",
          "headline": "Microsoft 대 Amazon: 2027년에는 어느 클라우드 컴퓨팅 주식이 더 나은 성과를 낼 것인가?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797186002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e9d8994fd445a870773408faa23dac8d0155883d75c4f0626c63e73ce3d21270",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "95fbd2e2d1f0efca5465",
          "headline": "의견: Jason Calacanis에 따르면 Anthropic은 \"Windows Mac OS 경쟁자\"를 출시할 예정입니다. 마이크로소프트와 애플은 걱정해야 한다",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1797154556,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=76a33beee29efb6cd23f622d22ec52cfdef6352a8ac2eed20a963017d73ea277",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d9d016eee6eb519c777d",
          "headline": "중국 기업이 오라클 GPU를 사용하느냐는 질문에 래리 엘리슨은 “답을 모른다”고 답했다. 이는 Oracle의 문제입니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797108626,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6625b42ab444c960a7ea58a2dd6ad3f1dd2a0033233c157e0d8788e6505df689",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "417d020cdfb16adbca38",
          "headline": "마이크로소프트의 브래드 스미스(Brad Smith)는 AI에 대한 통제력 상실은 “더 이상 이론적인 위험이 아니다”라고 말합니다. Microsoft에도 규칙이 적용됩니다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797103243,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a898ec971aeea4a4e718612e4e205ea0d9b196fa0a237d3d740e1b3c0682774",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0740fc59dc45f8ee907d",
          "headline": "Microsoft는 잊어라: OpenAI가 \"AI의 WeWork\"라면 AMD는 잃을 것이 더 많습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797089214,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2855e3daeb39c2c644ff36e0a4c63f679ec7a9c768b66569133317a36f96accb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "524007d2c80950b594a2",
          "headline": "AI 지출에는 \"이자율 민감도가 없을 것으로 예상됩니다\". 연준의 인상은 마이크로소프트에게 그렇지 않다고 말할 수 있다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797088879,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9ba74ce686c0e57c3350dfeedacdc7c7f9a0a298881aca9c92425ad423ebdc04",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "07b945f31af81935305d",
          "headline": "알파벳이 아닙니다. 마이크로소프트가 아닙니다. 2027년 나의 최고 클라우드 주식은 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797088802,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2ee1b4311098e643e15ecf7772148b3a71943dfecd7d30c40a8af1a53ecbc016",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f717fd20b7f5e71bf9fa",
          "headline": "Dan Ives는 2027년 주식을 선택합니다: Tech Bull은 AMZN, MSFT, GOOGL 및 AAPL을 2027년 AI 승자로 선택 — Nvidia Fears가 AI 주식에 '완벽한 폭풍'을 만들고 있다고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797055077,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=54876dc7cd594323cb3d542e02391197a14942a6c04a20ccae3e28b14f050d41",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1ac05d8ed1f7aba6a328",
          "headline": "고객 서비스용 AI 시장 예측은 2025년 148억 달러에서 2032년 739억 달러로 성장할 것으로 예상되며, IBM, Microsoft, Oracle, NICE, Kore.ai 및 기타 주요 업체를 프로파일링하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797001500,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e5870bd8840a85d52c3e9e710597dad6cb85bdf2e75a06ff796f0dea3bcedc8e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4fd9a80c257a3b3ff84a",
          "headline": "Dan Ives는 Nvidia가 주도하는 AI 무역의 '카테고리 5 허리케인'에서 곰이 '지배할 것'이라고 말하고 MSFT, AMZN, META, GOOGL Stock을 승자로 표시합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796997255,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa7d686f0fe91ed4ac755501b7468c1dc4a63dadd5195378814d22a4e7093257",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797199859,
      "signal": "주의 강화",
      "netScore": -7.55,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": -0.52,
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
          "score": -4.55,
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
          "eventId": "fe97ba76b4626f13e49f",
          "headline": "Tesla의 반도체 야망이 삼성의 165억 달러 칩 거래를 약화시킬 수 있음",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797199859,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fef4068aaf54b8b91962ccc6956928da57b42d5639df231b85598c53e8fd6337",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "798329ea3368a290a722",
          "headline": "Broadcom 주식을 지금 매수할 수 있나요?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797180722,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9b4aa04d0988261d509cb62250847607df58994e0a395edd92ef767e04353fa6",
          "factorChanges": {
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8f21f2a4317b4a0be99e",
          "headline": "알파벳 대 메타 플랫폼: 2027년에는 어느 인공지능 주식이 더 나은 매수인가?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797179621,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a9d1370d962fe43797f41bb32d64d7888aa801ab406a8bef9c56ac0746d045eb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e4f4773affcf094c8afa",
          "headline": "예측: 올해까지 알파벳이 애플을 제치고 세계에서 가장 가치 있는 기업이 될 것",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797171962,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c3a492b789ea1fcdf797380fac9931c2c436d3223090e86dc9bef3a711c762b8",
          "factorChanges": {
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d95acf20e2934d97ce07",
          "headline": "Sebastian Mallaby에 따르면 Gemini는 다른 어떤 모델보다 \"더 많은 소매 소비자에게 다가갔습니다\". OpenAI는 알파벳의 도달 범위와 일치할 수 없습니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797095181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=75ca32b30111594ae85336d19bef3ef0e6b2c68d2bddac5dbe09c91041ff8d97",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "13b441fe2b4700122998",
          "headline": "메타 주식은 시장이 하락한 주에 10% 상승했습니다. 이익을 얻을 시간인가?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797082413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6d1e3fa484dc073947a9250f153e6394bb02aa1e2b0c67d91de3c74768e0fe9d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "24be9a893565de24f2e2",
          "headline": "의견: “AI 거래의 전성기는 이제 백미러에 있습니다.” Nvidia 보유자 여러분, 스스로를 보호하세요",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797064569,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ef4d4322ea4b5ef2a837fdd10e9e090361a3b76c81ec869be8eeb6689524f65c",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f717fd20b7f5e71bf9fa",
          "headline": "Dan Ives는 2027년 주식을 선택합니다: Tech Bull은 AMZN, MSFT, GOOGL 및 AAPL을 2027년 AI 승자로 선택 — Nvidia Fears가 AI 주식에 '완벽한 폭풍'을 만들고 있다고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797055077,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=54876dc7cd594323cb3d542e02391197a14942a6c04a20ccae3e28b14f050d41",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "47e97d937b88db2f5e75",
          "headline": "의견: 21배의 수익으로 알파벳 주가는 399달러로 회복될 것입니다. 5년 평균은 22배입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797033033,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=47085af33def78c3ec95a926ce3a0b136fbf6ac8cdb4340c52979a9322a0178a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "958993c2b654789a3693",
          "headline": "Goldman Sachs는 일반 S&P 500에 대해 SPY가 부과하는 금액에 대해 0.09%에 4가지 요소 주식 ETF를 판매합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797017600,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=84b5312c0ad2158fa9a89ce542c5adaae57cda899fe313b219adec4c86b722c0",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e84af65fc488dac8720d",
          "headline": "애플 시가총액 5조 달러 돌파, 수년간 1위 자리 유지할 수도",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797013372,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=488f2eeec9a7e905f603312e9a8fb6574e9fff6cde6254ba6849ecae05832dfb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e39e68e5d8ca7fce8c8c",
          "headline": "금요일에 알파벳 주식이 하락한 이유",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797011999,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5f60ab9dcd03b28f3ecfb2582240bd46165789680d2ee107c1aa57bedc928c84",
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
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797186002,
      "signal": "주의 강화",
      "netScore": -8.04,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.17,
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
          "score": -3.85,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -2.97,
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
          "eventId": "dcccbcd5240a83623eb0",
          "headline": "Microsoft 대 Amazon: 2027년에는 어느 클라우드 컴퓨팅 주식이 더 나은 성과를 낼 것인가?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797186002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e9d8994fd445a870773408faa23dac8d0155883d75c4f0626c63e73ce3d21270",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "73d2430796081c04571b",
          "headline": "AI에서 \"가장 중요한 숫자\"는 이제 상위 VC당 Anthropic의 수익입니다. 아마존에게는 좋은 소식이다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797176881,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a341024de38022e267bda4f19890c68f60c21adb2237296549bd53afef7a41bb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "24be9a893565de24f2e2",
          "headline": "의견: “AI 거래의 전성기는 이제 백미러에 있습니다.” Nvidia 보유자 여러분, 스스로를 보호하세요",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797064569,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ef4d4322ea4b5ef2a837fdd10e9e090361a3b76c81ec869be8eeb6689524f65c",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f717fd20b7f5e71bf9fa",
          "headline": "Dan Ives는 2027년 주식을 선택합니다: Tech Bull은 AMZN, MSFT, GOOGL 및 AAPL을 2027년 AI 승자로 선택 — Nvidia Fears가 AI 주식에 '완벽한 폭풍'을 만들고 있다고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797055077,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=54876dc7cd594323cb3d542e02391197a14942a6c04a20ccae3e28b14f050d41",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a4e8d241d61ac1f16e18",
          "headline": "Meta의 Muse가 EU 앱 차트 1위를 차지하면서 Shopify가 JPMorgan의 2027년 상위 항목에서 10% 상승",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797024939,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=512404960d5754802fa77a07c0daf50cbcadb2a722dde860a7904dcdcb4e694f",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8d329f0fc5c4e76e3413",
          "headline": "NFLX 주가 4% 상승: Netflix가 Fox, Amazon을 제치고 2년 동안 FIFA 월드컵 스트리밍 권한을 획득한 것으로 알려짐",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797020006,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ef95bd9c3b7ab19c202192a490d5344a762d546286a93f4a1648bf6e1823b128",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7cbc720683d3a19c965a",
          "headline": "AI 엣지 컴퓨팅, 2032년까지 1,377억 달러 규모의 글로벌 시장 기회 제시 - AWS, Cisco, Intel, IBM 및 Huawei가 점유율 경쟁",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797000840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=00ab794b71dbc64f16f950fa58702fe5615e1da0fb14876c369d95bbb2253955",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "db27e5fcf689f318393b",
          "headline": "Relativity Space, 5억 6,500만 달러 규모의 발사대 공개, Amazon 거래",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796997680,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=14c5e3b752c053eb73c40e0d013e98326b97e6aaa01df110e6989f4a28ef2c70",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4fd9a80c257a3b3ff84a",
          "headline": "Dan Ives는 Nvidia가 주도하는 AI 무역의 '카테고리 5 허리케인'에서 곰이 '지배할 것'이라고 말하고 MSFT, AMZN, META, GOOGL Stock을 승자로 표시합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796997255,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa7d686f0fe91ed4ac755501b7468c1dc4a63dadd5195378814d22a4e7093257",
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
    "META": {
      "ticker": "META",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797207679,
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
          "score": -2.97,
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
          "score": -5,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -4.02,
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
          "eventId": "0c32dc937e6e70b44e15",
          "headline": "개방형 모델 금지는 \"주식 시장에 분화구를 만들 것\"이라고 Chamath Palihapitiya는 말합니다. 엔비디아와 메타가 잃을 것이 가장 많다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797207679,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4b7ed566de173dffe7bd483a8f3827be257493c970c8feafb5a12089399e8e03",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8f21f2a4317b4a0be99e",
          "headline": "알파벳 대 메타 플랫폼: 2027년에는 어느 인공지능 주식이 더 나은 매수인가?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797179621,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a9d1370d962fe43797f41bb32d64d7888aa801ab406a8bef9c56ac0746d045eb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b2df8d5dfe5846a2d645",
          "headline": "의견: Dan Niles의 말에 따르면 “메타는 나에게 정말 좋은 것 같습니다.” Microsoft와 달리 OpenAI에 연결된 클라우드가 없습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797176988,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=789e00399faffc66230f9ae0b4d7cd69e878bea23e9bd86a4acac30b43c54e5f",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "33af6a5a9d3af7175937",
          "headline": "메타 플랫폼(META), Muse가 서비스 전반에 걸쳐 굴러감에 따라 영국 독점 금지 조사 실시",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797170834,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0f34b45b59304791373afab86aac9a453782c321cc372f72ba3ac4bda7949afd",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "24be9a893565de24f2e2",
          "headline": "의견: “AI 거래의 전성기는 이제 백미러에 있습니다.” Nvidia 보유자 여러분, 스스로를 보호하세요",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797064569,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ef4d4322ea4b5ef2a837fdd10e9e090361a3b76c81ec869be8eeb6689524f65c",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "63b34c2f2e0066cfc979",
          "headline": "구글의 페인메타의 이득인가?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797033002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6e22bab4153f0ae1b158ea77d41e9437ffaceae2ea6202e967f932d5c901fb26",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f4989e34b19f8dddbb94",
          "headline": "최종 거래: UL, TCEHY, SLV, CEG",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797012188,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97edffe10696e3106b55501ecec203160b539dd8af419771768c857830115731",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4fd9a80c257a3b3ff84a",
          "headline": "Dan Ives는 Nvidia가 주도하는 AI 무역의 '카테고리 5 허리케인'에서 곰이 '지배할 것'이라고 말하고 MSFT, AMZN, META, GOOGL Stock을 승자로 표시합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796997255,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa7d686f0fe91ed4ac755501b7468c1dc4a63dadd5195378814d22a4e7093257",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "363837efdcf6556ae4a0",
          "headline": "메모리 압박감: Qualcomm Exec, 내년에 '일부 수요 감소' 예상",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796971578,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=42c7ff64c844fbba5a2cadb19b524cfec6d88bd4ce8b6c1fd45d97ef321132dd",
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
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797154556,
      "signal": "주의 강화",
      "netScore": -2.23,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.18,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.53,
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
          "score": -1.05,
          "level": "주의"
        },
        "businessRisk": {
          "label": "사업 리스크",
          "score": -1.75,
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
          "eventId": "95fbd2e2d1f0efca5465",
          "headline": "의견: Jason Calacanis에 따르면 Anthropic은 \"Windows Mac OS 경쟁자\"를 출시할 예정입니다. 마이크로소프트와 애플은 걱정해야 한다",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1797154556,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=76a33beee29efb6cd23f622d22ec52cfdef6352a8ac2eed20a963017d73ea277",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a84ba85511a45734b899",
          "headline": "애플은 올해 현재까지 29% 상승했다. 2027년으로 향하는 매수인가?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797068102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=32eea7da6b765eed706c5cd762473d0206b070e6b1282f131b2c5b8317b17b96",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f717fd20b7f5e71bf9fa",
          "headline": "Dan Ives는 2027년 주식을 선택합니다: Tech Bull은 AMZN, MSFT, GOOGL 및 AAPL을 2027년 AI 승자로 선택 — Nvidia Fears가 AI 주식에 '완벽한 폭풍'을 만들고 있다고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797055077,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=54876dc7cd594323cb3d542e02391197a14942a6c04a20ccae3e28b14f050d41",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e84af65fc488dac8720d",
          "headline": "애플 시가총액 5조 달러 돌파, 수년간 1위 자리 유지할 수도",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797013372,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=488f2eeec9a7e905f603312e9a8fb6574e9fff6cde6254ba6849ecae05832dfb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6073caa1a957528772a6",
          "headline": "Bloomberg Intelligence에 따르면 Apple의 새 휴대폰은 \"Apple 역사상 가장 뛰어난 신제품 중 하나\"일 수 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796989100,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=24ee963183737f35acc9615e2d06b3e492c975921731d4cb06d0e192624a3104",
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
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797177002,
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
          "score": 0.18,
          "level": "중립"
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
          "eventId": "5763eb83897ef05f1a8c",
          "headline": "SpaceX와의 합병 실패 후 Tesla 주식을 구매해야 합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797177002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e8c5fd2d16181274d4343fbba350e0165de204a82b1ab8c3047da3ad6195b0c6",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "299e6f616613cf0ab74c",
          "headline": "Tesla/SpaceX 메가 합병이 임박합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797173102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=af5495726a00c20d53bd5d2187f943b11a8aad17daacc23e58db6a8d96891441",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "fec10a2f321475b4a473",
          "headline": "SpaceX가 더 이상 회사를 인수하지 않으므로 Tesla에 대한 12,000달러 투자의 가치는 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797163681,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8a12de28c94d8b82b29980e97218ea1497acff60194b63975c3da7d66b29e5dc",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cbb99fe9d737be5654cc",
          "headline": "SpaceX 거래는 잊어버리세요. Tesla의 진짜 대박은 로봇택시와 휴머노이드 로봇이 될 수 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797163200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d0a3764a4b708b7359cbb22c1a5f820c34423605adc4c1025eb0888727a9cb24",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8a6a8e0366aab4436318",
          "headline": "게리 블랙(Gary Black)은 \"2027년 말까지 100만 개의 Tesla Robotaxis가 터무니없다\"고 말합니다. 규제 기관이 필요한 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797160637,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8419b8df8b73bc9ac21a31a7a085f49f8debdb1c89a82693cad27161149a18eb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "0b1f50fb8f8a776e696e",
          "headline": "Tesla와 SpaceX는 이미 협력하고 있습니다. 실패한 합병이 정말로 중요한가?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797124802,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c23963ef4286bcf7cfcfbdffef40f01e835a18c40328b70a8b31b392d76f7ab3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d6add4027b666853ace0",
          "headline": "Tesla와의 합병이 불가능하므로 SpaceX 주식을 지금 매수해야 합니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797105002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eca3721f88cddabe9c6b0991e9a52ea5d64bb86d30a6a3619cd46460fcd032db",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e394e737c8d8b0f0de8f",
          "headline": "\"6주 동안 이 주식을 보유했던 입찰이 사라졌습니다\": SpaceX 회담이 끝나자 Tesla는 한 달 만에 11% 하락했습니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797095953,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1643e6feb62941d4231c0b4d489088fdd241a0055fb2eb650d671f059f1a3338",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a91621a33bf0bfa5c9be",
          "headline": "은행에 28번 돈을 지불하는 것은 \"도요타를 위해 테슬라 가격을 지불하는 것\"입니다. 누뱅크 불스(Nubank Bulls)에 답이 있습니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797088235,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=634301d70527ede3806553f5b9da45ff229765a3dd06b2ed6ace4cbbf0e67d77",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f4dd8c4fe04e36aa5117",
          "headline": "Zero to Sixty: Tesla와 SpaceX의 합병 취소, Rivian, 분실물 카메라와 50,000달러 미만의 명확한 세부 정보를 갖춘 Uber Robotaxi 공개",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797034198,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=49c57cdd3630c900259fb496a41881e449de113b8b0b4873ff237ad0d11f1394",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "01415c0b7ebe52ce13ec",
          "headline": "Tesla 주식은 상승 여력을 잃었습니다. Robotaxis가 격차를 메울 수 있습니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797024901,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e42228b7db9425ed42b3a6295f3b38e5b9b6b3972155d67a561551c54e05dbb7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f845936a3b8cd1300b8a",
          "headline": "Tesla 합병 거래는 SpaceX에 의미가 없습니다: Chanos",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797023438,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=50a05c565639e02761fa8ea76db4b74d60bd11e930118d3a432ba2e4f862cd6e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 14,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797121234,
      "signal": "주의 강화",
      "netScore": -3.99,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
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
          "eventId": "d280387a2e28f09bb7d0",
          "headline": "AI 스타트업 창업자의 말에 따르면 OpenAI와 Anthropic은 \"IBM이자 Oracle입니다.\" 그렇다면 누가 AI의 마이크로소프트가 될까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797121234,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a090b15251d205fe01dabb962b1ba809d63b884511f830786952c17707a7ad2b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d9d016eee6eb519c777d",
          "headline": "중국 기업이 오라클 GPU를 사용하느냐는 질문에 래리 엘리슨은 “답을 모른다”고 답했다. 이는 Oracle의 문제입니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797108626,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6625b42ab444c960a7ea58a2dd6ad3f1dd2a0033233c157e0d8788e6505df689",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0740fc59dc45f8ee907d",
          "headline": "Microsoft는 잊어라: OpenAI가 \"AI의 WeWork\"라면 AMD는 잃을 것이 더 많습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797089214,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2855e3daeb39c2c644ff36e0a4c63f679ec7a9c768b66569133317a36f96accb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aa84a59c7287d409c501",
          "headline": "270억 달러 규모의 VA 건강 기록 거래에 참여한 Larry Ellison은 '우리는 문제가 있다는 것을 알고 있었습니다.'라고 말했습니다. Oracle은 수익을 앞두고 2026년에 50% 하락했습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796998387,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ed4d44d2953e9fcfe04e2541df32cf26a935e15aecc7975b6bee11f6da16e9f",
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
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797167364,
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
          "eventId": "019000df0855b2ab0c52",
          "headline": "Salesforce는 \"인간의 안정적인 사용\"을 확인하지만 상담원은 6배입니다. 그것은 좌석 수익의 문제입니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797167364,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=16f2f4920e7c53a4fb4f16591502ee3460f676267b6cc75c7db415a989a4db95",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0f83f8954015aba17777",
          "headline": "Arista Networks vs. Salesforce: 2027년에는 어느 기술주가 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797015764,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cd62832f7376c4c8f2347e7d305ec4aa227f506ac18ecac54a71ec8923d7bb8d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3440c72cce6e8c3b2ba1",
          "headline": "Salesforce(CRM) AI 파트너십이 주주에게 의미하는 것",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796970030,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c1c89ddb88fba80a43aa83233aee9f207b000017c963e80256f3000c2562d608",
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
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797157922,
      "signal": "중립·확인 대기",
      "netScore": -1.75,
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
          "eventId": "a30ef890c2060d21550a",
          "headline": "Palantir 억만장자 Peter Thiel, 2027년(및 그 이후)에 S&P 500을 무너뜨릴 수 있는 AI 인덱스 펀드 구입",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797157922,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7c4433ad8a09f2352b7ca35074aed84872b69d4f97c442f5c5e09dc7d883d640",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b4f2f12512fd3af79beb",
          "headline": "Palantir의 Alex Karp는 \"Nvidia가 작동하는 것이 정말 중요합니다.\"라고 말했습니다. Nvidia의 개방형 모델이 큰 이유입니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797078045,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4e1f1ea7a6ee71364310fa541f8300a5fcc5047103e72f9ef13478c80c91a9c7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7b0ada26d34cb9953481",
          "headline": "Palantir Technologies, 컨퍼런스에서 새로운 AI 파트너십과 실제 사용 사례 선보여",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796958727,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=10f930bc1acb7947e9579e15e6b003e02b11d649f11ff3a8c44efcae1653f250",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "52c8fb40ff6107832ec8",
          "headline": "Palantir의 Alex Karp는 승자가 모든 것을 가져가는 AI 산업에 베팅하고 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796947670,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1276a6de369c5cefa4fbffe7aa5f20e91ddc77210a92e614acbc0726fc3eb8ff",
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
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797207679,
      "signal": "주의 강화",
      "netScore": -9.32,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.17,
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
          "eventId": "0c32dc937e6e70b44e15",
          "headline": "개방형 모델 금지는 \"주식 시장에 분화구를 만들 것\"이라고 Chamath Palihapitiya는 말합니다. 엔비디아와 메타가 잃을 것이 가장 많다",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797207679,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4b7ed566de173dffe7bd483a8f3827be257493c970c8feafb5a12089399e8e03",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f61bbe5b0f8879d155b1",
          "headline": "엔비디아가 아닙니다. 브로드컴이 아닙니다. 이 AI 칩 제조업체는 기록적인 매출을 기록하고 전망을 높였습니다.",
          "eventLabel": "실적 전망 변경",
          "publishedAt": 1797201002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b3cd0417852cd8e49567945da36b4fecbb3507ddaf883640b826ec298aac3ddc",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a47cd309e4109a8d1012",
          "headline": "FundaAI에 따르면 한국 메모리 제조업체는 \"NAND 장비 주문을 줄일 것\"입니다. 공급량이 적어 Sandisk에 도움이 됩니다. 이유는 그렇지 않습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797193286,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8aa1e4896ca2d96d66638fe678b78b6dc40a63d0f9e6d44d9548eaff70d91d91",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "728e369ce145472eecb6",
          "headline": "Rick Rieder에 따르면 \"수익 성장의 92%\"는 20개의 이름을 통해 이루어집니다. Nvidia가 지수를 보유합니다. 마이크로소프트가 지불한다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797182449,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=de9d9f3c1f6e628050f5050644f657340aba2081d6cf496ed02e63abcebc052a",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "17d9f3ffd6aaa4c95c4e",
          "headline": "Oracle(ORCL) Larry Ellison 회장, 270억 달러 규모의 VA 계약 문제에 대해 증언",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797177988,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb57d45b0f3cbcab95072ba7417ab9f93a3d5fe9e85e020356eadf2fdec0c1af",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "cd54a99b9ea467a9efdc",
          "headline": "Nvidia 칩 임차인은 \"Nvidia보다 높은 가치로 거래\"해서는 안 된다고 Jim Chanos는 말합니다. AMD와 Broadcom에 대한 경고",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797176963,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d98c6d5b15e6cfcf75389bae3919dcb990e0046fc80c1dece3f2affd20192edf",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e8f0c3bcd48d79564696",
          "headline": "Broadcom의 미스터리 AI 칩 고객: Susquehanna에 따르면 \"아마 다섯 번째는 xAI일 것입니다.\" 이는 Nvidia에 대한 경고입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797168936,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5e118b71ec1b0d1f04e6ac37a54335ac90ba7634f68a434bf27cc6bafe338987",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "eba41ca991876cc86d41",
          "headline": "Nvidia는 Closing Bell Guest에 따르면 재정적 지원을 통해 \"약간 덜 관대\"해 보입니다. CoreWeave가 먼저 느껴봅니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797161581,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=27a2d19e168850e66cac3e3a47f230d3aa691ab010addaa305442d2a7349076d",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "adca41d2f89006f660cf",
          "headline": "오늘이 \"처음입니다\" 펀드매니저가 AI Capex 추정치를 의심합니다. Nvidia 보유자는 들어야 합니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797160879,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22d589a8f803dacfddc67cd3efa73a83e9cb48b361cce4408d3c977a3b143800",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "a30ef890c2060d21550a",
          "headline": "Palantir 억만장자 Peter Thiel, 2027년(및 그 이후)에 S&P 500을 무너뜨릴 수 있는 AI 인덱스 펀드 구입",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797157922,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7c4433ad8a09f2352b7ca35074aed84872b69d4f97c442f5c5e09dc7d883d640",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "c592e3c684e35429d261",
          "headline": "KLA는 2027년에 칩 장비 지출이 2,000억 달러를 넘을 것으로 예상하지만 공급 제약이 예상됩니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797156728,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=68806a0f95ea1896a83904517dfdf5506e6c8347ffb42fade119f27fc910b0d1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "462d6a3888a11b4ab192",
          "headline": "Stephanie Link에 따르면 Nvidia에는 ​​\"현재 문제가 있습니다. Broadcom에는 문제가 없습니다.\" 이제 전환할 시간인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797155436,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c526ee1d8cd1792a6a2d73f63892c4a899de1a902a76edb8d01813adcc5b6a25",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 44,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797193286,
      "signal": "우호적 변화",
      "netScore": 8.18,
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
          "eventId": "a47cd309e4109a8d1012",
          "headline": "FundaAI에 따르면 한국 메모리 제조업체는 \"NAND 장비 주문을 줄일 것\"입니다. 공급량이 적어 Sandisk에 도움이 됩니다. 이유는 그렇지 않습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797193286,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8aa1e4896ca2d96d66638fe678b78b6dc40a63d0f9e6d44d9548eaff70d91d91",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "17d9f3ffd6aaa4c95c4e",
          "headline": "Oracle(ORCL) Larry Ellison 회장, 270억 달러 규모의 VA 계약 문제에 대해 증언",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797177988,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb57d45b0f3cbcab95072ba7417ab9f93a3d5fe9e85e020356eadf2fdec0c1af",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "adca41d2f89006f660cf",
          "headline": "오늘이 \"처음입니다\" 펀드매니저가 AI Capex 추정치를 의심합니다. Nvidia 보유자는 들어야 합니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797160879,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22d589a8f803dacfddc67cd3efa73a83e9cb48b361cce4408d3c977a3b143800",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "a30ef890c2060d21550a",
          "headline": "Palantir 억만장자 Peter Thiel, 2027년(및 그 이후)에 S&P 500을 무너뜨릴 수 있는 AI 인덱스 펀드 구입",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797157922,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7c4433ad8a09f2352b7ca35074aed84872b69d4f97c442f5c5e09dc7d883d640",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "c592e3c684e35429d261",
          "headline": "KLA는 2027년에 칩 장비 지출이 2,000억 달러를 넘을 것으로 예상하지만 공급 제약이 예상됩니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797156728,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=68806a0f95ea1896a83904517dfdf5506e6c8347ffb42fade119f27fc910b0d1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "f5c719b31753aeceb9eb",
          "headline": "미국이 3개의 중국 AI 칩 허점을 해결함에 따라 NVDA, AMD, AVGO 주식에 집중 — IO 펀드가 주요 위험 표시",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797150650,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f78da5c427be85fee5f3b9200b8a41420328b293e5bbe799b6773cc33a1b2831",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "7853c0b673ebf89e4adf",
          "headline": "Broadcom CEO, AI 고객이 금융 '목발'을 능가할 것으로 기대",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797129005,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cd0fd53c1aee4bf135063f139873bf06855cfe5f8d6142a4004f0852687d04b7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "c1313e239146573e65d2",
          "headline": "시장 분석가에 따르면 오라클은 자금 조달이 긴축될 경우 AI의 \"나머지 사람들을 위한 전염\"이 될 수 있습니다. CoreWeave가 다음입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797122130,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b2236ddcf23eec26afecdacc8e692535b6023112dc0bc1b278bffdea1d8a99da",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "7d08f96f822bf2559144",
          "headline": "억만장자 David Booth의 Dimensional Fund Advisors는 Nvidia, Apple 및 Microsoft가 주도하는 5,510억 달러 규모의 13F 포트폴리오를 보고했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797089861,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=03d3e171a9102834a0048b7a63eee2d28ebcaf5cc7239e0e4c8ed7ae5300216a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "0740fc59dc45f8ee907d",
          "headline": "Microsoft는 잊어라: OpenAI가 \"AI의 WeWork\"라면 AMD는 잃을 것이 더 많습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797089214,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2855e3daeb39c2c644ff36e0a4c63f679ec7a9c768b66569133317a36f96accb",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fe2510976fc18ebc1186",
          "headline": "Coherent: Western AI Photonics의 선도적인 독립 기업에 투자",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797048473,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a6ccc93b8cce92fa75fb0ffd4f58ac80fa627e7db312f64be5f193522d05c6a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "80d70a54ead01f6dad79",
          "headline": "AMD(Advanced Micro Devices), Fei Fei Li 스타트업과 82억 달러 규모의 AI 거래 성사",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797020419,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d252fc3610ddddaafc3c7de848fbfae247eebd85711dfbf4528e3659689fde25",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 20,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797176963,
      "signal": "주의 강화",
      "netScore": -6.65,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.17,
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
          "score": -3.85,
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
          "eventId": "cd54a99b9ea467a9efdc",
          "headline": "Nvidia 칩 임차인은 \"Nvidia보다 높은 가치로 거래\"해서는 안 된다고 Jim Chanos는 말합니다. AMD와 Broadcom에 대한 경고",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797176963,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d98c6d5b15e6cfcf75389bae3919dcb990e0046fc80c1dece3f2affd20192edf",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "462d6a3888a11b4ab192",
          "headline": "Stephanie Link에 따르면 Nvidia에는 ​​\"현재 문제가 있습니다. Broadcom에는 문제가 없습니다.\" 이제 전환할 시간인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797155436,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c526ee1d8cd1792a6a2d73f63892c4a899de1a902a76edb8d01813adcc5b6a25",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7853c0b673ebf89e4adf",
          "headline": "Broadcom CEO, AI 고객이 금융 '목발'을 능가할 것으로 기대",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797129005,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cd0fd53c1aee4bf135063f139873bf06855cfe5f8d6142a4004f0852687d04b7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d43f04940b6648f5afc4",
          "headline": "Broadcom(AVGO)은 새로운 AI 칩 파트너십을 통해 실제로 무엇을 구축하고 있습니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797124211,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3789ec11580d08ab80720be9ad002131b35d958bf9862efb997b97542eab579d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "04df2b5734bd59fd4f2a",
          "headline": "Micron이 주식을 분할할 다음 메모리 주식이 될까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797121682,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=056bda16f2435a3f2d9fb9d1b80ff829a8f407f920b03dfa12b47795148c12cc",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "66a92a0ac28d32d0a976",
          "headline": "Broadcom의 AI 매출은 245% 급증했지만 주가는 여전히 30% 이상 하락했습니다. 2027년에 구입하기 위해 지불할 정확한 가격은 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797096002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0950120e9a40affb7a7e1737d82247c63d7e778625e552a1d19c9f947964cb9",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a14b79106d2e2836e53c",
          "headline": "Google이 칩 주문을 삭감했다는 보도가 나온 지 몇 주 만에 Citi가 'Google 수요가 증가하고 있다'고 말하면서 Broadcom은 8% 상승했습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797012517,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c7c3fb12d47fa8fa4f2b71eaab8348bbf15b9f38584b46c0ea2767f0683e6ac2",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a5da1b53c78395093731",
          "headline": "Applied Materials vs. Broadcom: 2027년에는 어느 기술 하드웨어 주식이 더 나은 구매입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797005102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d6642417944d243d99b69d7af8349e0ea1e0a8a7605a358c108183629590d95d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bb31a90c24c57c6d3971",
          "headline": "Vertiv의 출시 이후 AI 구축이 중단되고 있습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797004059,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=801a87cc48c7da0a55d7c61a1c3bc778d0a2bfcbba25f9c4dec2db9caef41338",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "afce2c7575ca1440e8d9",
          "headline": "CRWV, NBIS, IREN 초점: Broadcom은 상위 5개 칩 고객이 수요에 뒤처지지 않는 한 독립형 Neocloud 거래를 추진하지 않을 것이라고 밝혔습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796963455,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=03310e49d01af511bfed3ff6193f5b00a206d1b346a006c9b81df73da67af26d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1796989100,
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
          "eventId": "6073caa1a957528772a6",
          "headline": "Bloomberg Intelligence에 따르면 Apple의 새 휴대폰은 \"Apple 역사상 가장 뛰어난 신제품 중 하나\"일 수 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796989100,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=24ee963183737f35acc9615e2d06b3e492c975921731d4cb06d0e192624a3104",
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
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797105985,
      "signal": "주의 강화",
      "netScore": -2.79,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "eventId": "e8474a98d201c64345e9",
          "headline": "Marvell의 상승 여력은 115%인가요? Barclays는 그렇게 생각하며 그 방법은 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797105985,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=41ec355e39c414ba0e2931c9120a4d0eb19f9d681f4e1d2dcd04b904396eabd7",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4eb42de405ffda662d69",
          "headline": "Lumentum: Marvell 거래를 통해 강력한 구매가 가능해졌습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797067840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1ec8e87c78ff9cfdac308d6723a8e952e516d6ae6e08eae0ffefc54c7397bb31",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "15aa1cbd74b680a8a6e2",
          "headline": "Broadcom CEO가 AI 칩 매출이 \"전년 대비 245% 증가\"했다고 말하면서 Coherent는 5% 급등했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797018701,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3fb1fad46ea807bcb452cb940d87e7fcd44d9a81ac169e5b5804c96bad6de734",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "339615207625eec2c157",
          "headline": "Intel vs. Marvell Technology: 2027년에는 어떤 기술 주식을 구매하는 것이 더 나을까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797008702,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9d26c62aa3f2cb5087d45e2977e08e1f6007953bd41747460c04fae7d6e70dd3",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "89e250b9b69868cd3255",
          "headline": "Marvell 거래는 Lumentum 보유자에게 \"50% 이익\"이라고 CEO가 말했습니다. 여기에 캐치가 있습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796992245,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f3eaf49fb885fb4ae6d09e328577dd80acb8e9d045baef6ec9ccf450ea8f2b83",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "99eb4da4cf75f68a032d",
          "headline": "Lumentum은 1년 만에 51% 상승했지만 최고치에서는 절반 수준으로 떨어졌습니다. 보유자들은 Marvell의 거래에 찬성 투표를 해야 합니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796965087,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=230f0d12ab22dea362467cdbfc9cffa93d7ed09bf0316a09f86fa33abbcb83a8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "563cce30f7ef2b581e3b",
          "headline": "Lumentum은 1년 만에 51% 상승했지만 최고치에서는 절반 수준으로 떨어졌습니다. 보유자들은 Marvell의 거래에 찬성 투표를 해야 합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796965087,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=230f0d12ab22dea362467cdbfc9cffa93d7ed09bf0316a09f86fa33abbcb83a8",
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
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797179621,
      "signal": "주의 강화",
      "netScore": -8.32,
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
          "score": -2.97,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.67,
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
          "eventId": "8f21f2a4317b4a0be99e",
          "headline": "알파벳 대 메타 플랫폼: 2027년에는 어느 인공지능 주식이 더 나은 매수인가?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797179621,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a9d1370d962fe43797f41bb32d64d7888aa801ab406a8bef9c56ac0746d045eb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9458bb4d888ce0d76f23",
          "headline": "예측: 이 인공 지능(AI) 주식은 2027년에 Nvidia와 AMD를 이길 것입니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797085561,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cecfbac86fb6e03f4802fac9dff5758cad19bdaa2fda352b4132a6198292a904",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2cdb7e764cfba97a6523",
          "headline": "12월에 매입할 최고의 인공지능(AI) 주식은 엄청나게 저렴한 인프라 제공업체입니다(힌트: Micron이나 Nvidia가 아닙니다).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797076562,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2f0e0734b090bbf666d849029dd3b5491356826fcbf52869060d0d3467e93061",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a352c9e34ecff7fe4d22",
          "headline": "역사가에 따르면 워싱턴은 미국 철강을 \"소유율 0%에도 불구하고\" 거부권을 행사할 수 있습니다. 인텔 보유자는 자신의 작은 글씨를 읽어야 합니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797057790,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=13789e7d0e9b3be5e75b1fb2e85b47efc0161c7df4f82a0ac23663b34800a8bc",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "339615207625eec2c157",
          "headline": "Intel vs. Marvell Technology: 2027년에는 어떤 기술 주식을 구매하는 것이 더 나을까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797008702,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9d26c62aa3f2cb5087d45e2977e08e1f6007953bd41747460c04fae7d6e70dd3",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7cbc720683d3a19c965a",
          "headline": "AI 엣지 컴퓨팅, 2032년까지 1,377억 달러 규모의 글로벌 시장 기회 제시 - AWS, Cisco, Intel, IBM 및 Huawei가 점유율 경쟁",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797000840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=00ab794b71dbc64f16f950fa58702fe5615e1da0fb14876c369d95bbb2253955",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "37771da6d92a14c9ff16",
          "headline": "10년 전 인텔의 1,000달러는 현재 1,579달러의 가치가 있습니다. S&P 500에 1,000달러? $3,324",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796991668,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aaec8b1b37ce132da8283a24c72bc83804feb5f886f16d8b3c401bf7b1b042d0",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6073caa1a957528772a6",
          "headline": "Bloomberg Intelligence에 따르면 Apple의 새 휴대폰은 \"Apple 역사상 가장 뛰어난 신제품 중 하나\"일 수 있습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796989100,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=24ee963183737f35acc9615e2d06b3e492c975921731d4cb06d0e192624a3104",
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
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797090337,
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
          "eventId": "78050bc32015dfb49cdb",
          "headline": "대만 위기는 하드포크 게스트 1인당 \"10조 달러의 GDP 손실\"을 의미합니다. TSMC 보유자는 위험을 감수합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797090337,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb8237b5acb0752e8fdbfe1c89fd3cf27fe94ec6750d43768a9253ff9dcc7460",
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
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797085561,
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
          "eventId": "9458bb4d888ce0d76f23",
          "headline": "예측: 이 인공 지능(AI) 주식은 2027년에 Nvidia와 AMD를 이길 것입니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797085561,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cecfbac86fb6e03f4802fac9dff5758cad19bdaa2fda352b4132a6198292a904",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a5da1b53c78395093731",
          "headline": "Applied Materials vs. Broadcom: 2027년에는 어느 기술 하드웨어 주식이 더 나은 구매입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797005102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d6642417944d243d99b69d7af8349e0ea1e0a8a7605a358c108183629590d95d",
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
    "LRCX": {
      "ticker": "LRCX",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1796948592,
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
          "eventId": "b592459855c5baab3000",
          "headline": "어플라이드 머티어리얼즈 상승여력 77%? Citi는 그렇게 생각하며 그 방법은 다음과 같습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796948592,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a012272ffcb4d6d3230d16e54f73b4f16f978a89edf966334e07d9d9c5049dcb",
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
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797193286,
      "signal": "우호적 변화",
      "netScore": 4.01,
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
          "eventId": "a47cd309e4109a8d1012",
          "headline": "FundaAI에 따르면 한국 메모리 제조업체는 \"NAND 장비 주문을 줄일 것\"입니다. 공급량이 적어 Sandisk에 도움이 됩니다. 이유는 그렇지 않습니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797193286,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8aa1e4896ca2d96d66638fe678b78b6dc40a63d0f9e6d44d9548eaff70d91d91",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "17d9f3ffd6aaa4c95c4e",
          "headline": "Oracle(ORCL) Larry Ellison 회장, 270억 달러 규모의 VA 계약 문제에 대해 증언",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797177988,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb57d45b0f3cbcab95072ba7417ab9f93a3d5fe9e85e020356eadf2fdec0c1af",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "0c8610c1af931c956cb2",
          "headline": "마이크론은 2027년 말까지 1,500억 달러 규모의 자사주를 매입할 수 있습니다. 매입되기 전에 주식을 매입해야 할까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797171962,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=66a286ed80f3629557a88d339633b8698acb13b2087f06efd512f6b1095dace6",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "adca41d2f89006f660cf",
          "headline": "오늘이 \"처음입니다\" 펀드매니저가 AI Capex 추정치를 의심합니다. Nvidia 보유자는 들어야 합니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797160879,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22d589a8f803dacfddc67cd3efa73a83e9cb48b361cce4408d3c977a3b143800",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "a30ef890c2060d21550a",
          "headline": "Palantir 억만장자 Peter Thiel, 2027년(및 그 이후)에 S&P 500을 무너뜨릴 수 있는 AI 인덱스 펀드 구입",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797157922,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7c4433ad8a09f2352b7ca35074aed84872b69d4f97c442f5c5e09dc7d883d640",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "c592e3c684e35429d261",
          "headline": "KLA는 2027년에 칩 장비 지출이 2,000억 달러를 넘을 것으로 예상하지만 공급 제약이 예상됩니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797156728,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=68806a0f95ea1896a83904517dfdf5506e6c8347ffb42fade119f27fc910b0d1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "3ed21bc5f77306516ae2",
          "headline": "이번 주 시장에서 기대할 사항: ORCL, MU, NKE, BB, ACN 수익, Fed 연설, PPI 등",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797154738,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=45c42916a499961a82b8c93c1996d116d336fa33db98368f138dca139236176f",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f5c719b31753aeceb9eb",
          "headline": "미국이 3개의 중국 AI 칩 허점을 해결함에 따라 NVDA, AMD, AVGO 주식에 집중 — IO 펀드가 주요 위험 표시",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797150650,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f78da5c427be85fee5f3b9200b8a41420328b293e5bbe799b6773cc33a1b2831",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "7853c0b673ebf89e4adf",
          "headline": "Broadcom CEO, AI 고객이 금융 '목발'을 능가할 것으로 기대",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797129005,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cd0fd53c1aee4bf135063f139873bf06855cfe5f8d6142a4004f0852687d04b7",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "c1313e239146573e65d2",
          "headline": "시장 분석가에 따르면 오라클은 자금 조달이 긴축될 경우 AI의 \"나머지 사람들을 위한 전염\"이 될 수 있습니다. CoreWeave가 다음입니다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797122130,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b2236ddcf23eec26afecdacc8e692535b6023112dc0bc1b278bffdea1d8a99da",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "a46902683be205002793",
          "headline": "엔비디아가 아닙니다. 마이크론이 아닙니다. 2027년으로 향하는 하락장에서 내가 사고 있는 AI 칩 주식.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797101942,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8269d82e721cc197efd8848519c0dcf38e4ed0ed33831242e07b4a1575951fc4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7d08f96f822bf2559144",
          "headline": "억만장자 David Booth의 Dimensional Fund Advisors는 Nvidia, Apple 및 Microsoft가 주도하는 5,510억 달러 규모의 13F 포트폴리오를 보고했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797089861,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=03d3e171a9102834a0048b7a63eee2d28ebcaf5cc7239e0e4c8ed7ae5300216a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 31,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797192722,
      "signal": "우호적 변화",
      "netScore": 4.12,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.62,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.67,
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
          "score": -2.8,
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
          "eventId": "a3a804a5249001ef0b5b",
          "headline": "Sandisk 주식은 2026년에 하루에 43번 이상 10% 이상 움직였습니다. 제가 생각하는 포지션의 규모가 얼마나 합리적인지는 다음과 같습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797192722,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=979e1892de57be22f3a7d7f2738fcebc8c82b759748eed50e5ef425d817fd64d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "064ca69ffacfc7821532",
          "headline": "\"재정 보증이 있습니다\": Sandisk의 CFO는 계약을 종료한 고객은 벌금을 지불한다고 말합니다. 바닥에는 이빨이 있다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797178002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e9506d7c15d6b068a95484baba888a0f07520c5d99b49c9db13e6576ef3495f6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "64a30f68c5b7b434f96a",
          "headline": "SLC NAND는 \"수십 엑사바이트에 달하는 수요를 창출할 수 있을 것\"이라고 Sandisk의 CEO는 말합니다. 플래시 공급이 더욱 부족해질 수 있음",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797163598,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0695230783bff36e002400954526d894f45af5fab3368b7c822804e2215b94d6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "04df2b5734bd59fd4f2a",
          "headline": "Micron이 주식을 분할할 다음 메모리 주식이 될까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797121682,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=056bda16f2435a3f2d9fb9d1b80ff829a8f407f920b03dfa12b47795148c12cc",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "007bd462ffa4c8a2f1d2",
          "headline": "2030년 말까지 Sandisk에 투자한 1,000달러의 가치는 다음과 같습니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797090601,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=516c1d4ce24693b134804a7ac58f027a148af58fee61b9380377fa6f29def157",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5e00027df86c2a8c498c",
          "headline": "구매자는 토지와 전력에 대해 \"10년, 15년 약속\"을 한다고 Sandisk의 CEO는 말합니다. 그의 기억 계약도 유지되어야 한다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797089310,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5e6feb108ef8c164801a1c9d6c823583af03d92635bb84448f2b4d745fb25139",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "496e39ed9c5032e138f1",
          "headline": "Spot NAND에 문제가 발생했지만 Sandisk의 CFO는 여전히 가격 하한선이 \"총이익률 약 80%를 제공합니다\"라고 말합니다. 마지막으로 가시성",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797053260,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa35f38fee87208bdc59177ddd7e1bf9654f4ea39dbef8960cf52dce771c0166",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "36f2f8d400f916fe47a6",
          "headline": "가혹함: Western Digital의 CFO는 메모리 제조업체가 부족함을 이용했다고 말합니다. 그렇다면 Micron과 Sandisk는 어디로 갈까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797015037,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f230bb377cf7e35c659a8769a504ee53a94b6c29ab7a7ad9db6619828fe397c3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "58a9fa4784feff42ec7c",
          "headline": "NAND 가격은 Seagate의 데이터 센터 가격과 \"상관이 없다\"고 CFO가 밝혔습니다. 샌디스크의 부진은 확산되지 않을 것이다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797004331,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b4ca30f926637cd98b485a2f84fec0a057b1e50616bad45cc8a33b65f2c81416",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ee39527f5c6b7f3b0f56",
          "headline": "최대 구매자에 대한 Sandisk의 CEO: \"그들은 우리에게 마진에 대해 묻지 않습니다.\" 가격 결정력, 철자",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796999765,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5acb38387a3cf242c705dd227eb87daae3766ddcc107fa43ae9a819206c7f2b1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9b205bb465d6babccd37",
          "headline": "ORCL 주가는 3년 만에 최저 수준",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796958820,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c53e53a1d7ee2fc9139e7a9a1f4ae8e0024ee480bd1086ffb48ffa75c223476a",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1aa856c395aab46a9f20",
          "headline": "SNDK 주가 밤새 하락세 연장: SanDisk의 소비자 수요 전망이 조심스러워지고 CEO는 성장이 '전환'되었다고 말했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796953830,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b06a3f6b8bc965a78e6856cabcf9dcadb1ef16a912a607ddbfeb769b4bb6bb71",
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
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797015037,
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
          "eventId": "36f2f8d400f916fe47a6",
          "headline": "가혹함: Western Digital의 CFO는 메모리 제조업체가 부족함을 이용했다고 말합니다. 그렇다면 Micron과 Sandisk는 어디로 갈까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797015037,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f230bb377cf7e35c659a8769a504ee53a94b6c29ab7a7ad9db6619828fe397c3",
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
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797015764,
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
          "eventId": "0f83f8954015aba17777",
          "headline": "Arista Networks vs. Salesforce: 2027년에는 어느 기술주가 더 나은 매수인가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797015764,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cd62832f7376c4c8f2347e7d305ec4aa227f506ac18ecac54a71ec8923d7bb8d",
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
    "COHR": {
      "ticker": "COHR",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797141104,
      "signal": "중립·확인 대기",
      "netScore": -1.52,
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
          "eventId": "a19b41fdaba4f0660f9a",
          "headline": "TSLA 주가는 올해 22% 이상 하락했습니다. Gary Black은 주가가 더 하락할 것으로 보고 있습니다. 그 이유는 다음과 같습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797141104,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6e2a1c4510866032410b6c8b8d65e11e0c49a6567bbe2708d3888fe6d170c3ab",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fe2510976fc18ebc1186",
          "headline": "Coherent: Western AI Photonics의 선도적인 독립 기업에 투자",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797048473,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9a6ccc93b8cce92fa75fb0ffd4f58ac80fa627e7db312f64be5f193522d05c6a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "15aa1cbd74b680a8a6e2",
          "headline": "Broadcom CEO가 AI 칩 매출이 \"전년 대비 245% 증가\"했다고 말하면서 Coherent는 5% 급등했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797018701,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3fb1fad46ea807bcb452cb940d87e7fcd44d9a81ac169e5b5804c96bad6de734",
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
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797067840,
      "signal": "우호적 변화",
      "netScore": 2.88,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "score": -1.57,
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
          "eventId": "4eb42de405ffda662d69",
          "headline": "Lumentum: Marvell 거래를 통해 강력한 구매가 가능해졌습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797067840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1ec8e87c78ff9cfdac308d6723a8e952e516d6ae6e08eae0ffefc54c7397bb31",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "15aa1cbd74b680a8a6e2",
          "headline": "Broadcom CEO가 AI 칩 매출이 \"전년 대비 245% 증가\"했다고 말하면서 Coherent는 5% 급등했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797018701,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3fb1fad46ea807bcb452cb940d87e7fcd44d9a81ac169e5b5804c96bad6de734",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f03e5d028ae353611793",
          "headline": "Marvell 거래는 Lumentum 보유자에게 \"50% 이익\"이라고 CEO가 말했습니다. 여기에 캐치가 있습니다",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1796992245,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f3eaf49fb885fb4ae6d09e328577dd80acb8e9d045baef6ec9ccf450ea8f2b83",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "89e250b9b69868cd3255",
          "headline": "Marvell 거래는 Lumentum 보유자에게 \"50% 이익\"이라고 CEO가 말했습니다. 여기에 캐치가 있습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796992245,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f3eaf49fb885fb4ae6d09e328577dd80acb8e9d045baef6ec9ccf450ea8f2b83",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "99eb4da4cf75f68a032d",
          "headline": "Lumentum은 1년 만에 51% 상승했지만 최고치에서는 절반 수준으로 떨어졌습니다. 보유자들은 Marvell의 거래에 찬성 투표를 해야 합니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796965087,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=230f0d12ab22dea362467cdbfc9cffa93d7ed09bf0316a09f86fa33abbcb83a8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "563cce30f7ef2b581e3b",
          "headline": "Lumentum은 1년 만에 51% 상승했지만 최고치에서는 절반 수준으로 떨어졌습니다. 보유자들은 Marvell의 거래에 찬성 투표를 해야 합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796965087,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=230f0d12ab22dea362467cdbfc9cffa93d7ed09bf0316a09f86fa33abbcb83a8",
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
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797012188,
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
          "eventId": "f4989e34b19f8dddbb94",
          "headline": "최종 거래: UL, TCEHY, SLV, CEG",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797012188,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=97edffe10696e3106b55501ecec203160b539dd8af419771768c857830115731",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "01bc308afc0034a7f35f",
          "headline": "Constellation Energy 대 GE Vernova: 어떤 에너지 주식이 앞으로 나올까요?",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796950472,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3f5b1a7c1d42f86614ef1deddbca45b0acc9fe2d6b37a899a605445461976925",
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
    "VST": {
      "ticker": "VST",
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
      "dataAsOf": 1797201400,
      "signal": "중립·확인 대기",
      "netScore": -1.26,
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
          "eventId": "a93853b6aedb90fd4a8e",
          "headline": "Western Digital의 CEO는 하드 드라이브 마진에 \"우리에겐 한계가 없습니다\"라고 말했습니다. Seagate가 같은 공간을 확보함",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797201400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c4118ceae073dca027ec233a48cd7d849ac3be8ece78075f05d428c15ac7b9ca",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "afed130c00c9b9c73712",
          "headline": "Seagate Technology Holdings(STX)가 2027년 공급품을 매진하여 보내는 신호는 무엇입니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797177926,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6d2f4a4181792d7477e3655d83a2c8250cfc58af744fafc48dead47ef658b56c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "fe38783f4762bba3e0c2",
          "headline": "Seagate의 CFO는 3월 분기부터 \"더 많은\" 자사주 매입을 약속합니다. 마침내 현금이 돌아옵니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796993629,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4cc202eb16c4dbc95d7cc3a87e562f4f48249b91588bff243fee2a3dbd64653a",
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
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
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
      "updatedAt": 1797224454.6088862,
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
