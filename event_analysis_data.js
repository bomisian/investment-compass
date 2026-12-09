// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1796836730.8222735,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796769326,
      "signal": "주의 강화",
      "netScore": -3.57,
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
          "score": -4.55,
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
          "eventId": "b1b7e5c8ceb0d5c949e8",
          "headline": "Satya Nadella는 \"AI 안전은 기다릴 수 없습니다\"라고 말합니다. Microsoft는 OpenAI와 Anthropic을 느리게 하는 규칙을 감당할 수 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796769326,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c4b800c6c734228ad77f09b8f4be253de6b87a8d13820895460ae8a36efdc64d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6259fd643ca62859c2aa",
          "headline": "AI 음성 상호 작용 서비스 시장 전망은 2026년 97억 7천만 달러에서 2030년까지 134억 7천만 달러로 성장할 것입니다. Amazon, Apple, Google, Microsoft 및 기타 19개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f05d3a9161ecce1b63dc6dd8c2a6824d208f4edd2ad595ab31038f8f8e017b3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "07094d2c658549402a70",
          "headline": "Visual-Inertial Odometry AI 시장 전망은 2026년 19억 3천만 달러에서 2030년까지 41억 2천만 달러로 성장할 것으로 예상되며, Apple, Google, Microsoft, NVIDIA, Qualcomm 및 기타 19개 주요 업체를 프로파일링했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22dff015dd76cd4bc8c7b27e7b76670991b3da20f1935c430a36ff1c871fc503",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b3d06f4450864dcbbd3d",
          "headline": "Agentic AI 도구 시장 예측은 2026년 152억 7천만 달러에서 2030년까지 659억 2천만 달러로 성장할 것입니다. Amazon Web Services, Microsoft, Salesforce, NVIDIA 및 기타 22개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739420,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d05c4898e7623ea0e9e18f4419b495600d2d3913620c642d3d8f6b22ebc2716f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1573f25dc1a8f78fd3a0",
          "headline": "OpenAI의 \"Shot Clock\"은 연간 수익이 500억 달러에 머물면서 감소하고 있습니다. 이는 Microsoft에게 큰 문제입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796729614,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=478b6057b60a23afa2a2d28db54ae7c46e174e25fdd559f5e08933b52e08f795",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c5e3d5afc8f757c6d1b8",
          "headline": "Microsoft는 한 달 만에 18% 하락했지만 한 분석가는 고객이 아무데도 가지 않는다고 말합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796728663,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0a4a754f54106f2ab115f1e7e6d0bb8d1ea0c1fff11589c0459e94ca50bef303",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "69f2a46f2e9dc60ba927",
          "headline": "비트코인은 7번의 주요 충돌 이후 '복귀의 왕'입니다 - AAPL, AMZN도 목록에 포함되었다고 Eric Balchunas는 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796697199,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=89359386b82686cf74bfa92449495dcc6932d4e3fca6c0e9dd34eedbfe86393b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "54bbd88b86ca398603cf",
          "headline": "OpenAI 성장 우려가 Microsoft(MSFT) 투자자에게 미치는 영향",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796692307,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bcf3f3798439a12affbd1cdd1d218bda050ab9c4694946dc33605e96fcadb07f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0a9c44af95d80b4f9d4f",
          "headline": "S&P 500, Nasdaq 종료, Nvidia, Tesla의 약점으로 인해 하락 — NVDA, TSLA, SPCX, MSFT In Focus",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796689034,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9cb7233fa143ed34432cbbe60d8e6d90678aed288042d9d264fcf80ba982fa0a",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ffba080348fbcd3d02d5",
          "headline": "Accenture vs. Microsoft: 2027년에는 어느 주식을 사는 것이 더 나을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796683292,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f6a55f41a9986545a203431d14484be8d243755201ae0149c895d528ab5f1358",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796812441,
      "signal": "주의 강화",
      "netScore": -9.19,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "eventId": "e775546b8e7bb0e97220",
          "headline": "예측: 이는 2027년 말 알파벳의 주가가 될 것입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796812441,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c59da59444f93c23bbe9e48bc094f2f094458b7e8a69736f98a4f1de1d6840a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f9c946d30485e8b6952a",
          "headline": "VGT의 $300,000는 Apple, Microsoft 및 Nvidia의 $140,505를 보유합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796778193,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c88babe05fb2c8559442dd254594c5f2462b15e6dd061c91ccb0f9379b798670",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b1b7e5c8ceb0d5c949e8",
          "headline": "Satya Nadella는 \"AI 안전은 기다릴 수 없습니다\"라고 말합니다. Microsoft는 OpenAI와 Anthropic을 느리게 하는 규칙을 감당할 수 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796769326,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c4b800c6c734228ad77f09b8f4be253de6b87a8d13820895460ae8a36efdc64d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "935f334fa63c21f01693",
          "headline": "Meta는 AMD의 10%를 원합니다. 그것만으로도 주식을 매수해야 할 강력한 이유가 됩니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796751936,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f43b5f85617a7453f2d7c48a5f27b6eeece6e03a922fa9dd7073a8c29d1ae320",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "967de46d3053adf774f3",
          "headline": "예측: AMD 주식은 월스트리트가 예상한 것보다 더 많은 상승 여력을 가질 수 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796742294,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3589b63655e83fa52e19a36eb003b654d95348ed06e78316a59ab9d3bdda2b9e",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6259fd643ca62859c2aa",
          "headline": "AI 음성 상호 작용 서비스 시장 전망은 2026년 97억 7천만 달러에서 2030년까지 134억 7천만 달러로 성장할 것입니다. Amazon, Apple, Google, Microsoft 및 기타 19개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f05d3a9161ecce1b63dc6dd8c2a6824d208f4edd2ad595ab31038f8f8e017b3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "07094d2c658549402a70",
          "headline": "Visual-Inertial Odometry AI 시장 전망은 2026년 19억 3천만 달러에서 2030년까지 41억 2천만 달러로 성장할 것으로 예상되며, Apple, Google, Microsoft, NVIDIA, Qualcomm 및 기타 19개 주요 업체를 프로파일링했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22dff015dd76cd4bc8c7b27e7b76670991b3da20f1935c430a36ff1c871fc503",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3872f58040b32f7183ed",
          "headline": "투자자들이 AI 거래를 재고함에 따라 메타 주식이 Apple, Amazon 및 Google을 능가하는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796732768,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=39466853781cdf942d0fef3e52da6aebada4726fdad7931122c278d0412bdd59",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d5ea1625da309710acea",
          "headline": "Brave, 독점 금지 위반 혐의로 Google 고소",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796674747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ccc3e7e883780199c9235d73a97a32678933a9b3f98fd84004a594b43b74c1cc",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4f3fa97598a2c7951281",
          "headline": "DoorDash와 Alphabet의 Wing과의 확장된 계약으로 Uber Eats in the Skyes에 도전하다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796665920,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cd065727011c39cae357bcd5f27bc20b3d0d390faf20c3630fe516a82256449",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 18,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796775395,
      "signal": "중립·확인 대기",
      "netScore": -1.05,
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
          "eventId": "a23615b907588f804c30",
          "headline": "부채 기반 AI 구축으로 ORCL(Oracle Stock)의 강세 사례가 바뀌나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796775395,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=733637aa60ac3ae2a8b98bb02697ae56439c10294568b3502af38157fdc6c618",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "31c992e401d97ca9796d",
          "headline": "해고와 AI가 창출하는 역할에 대한 Oracle CEO",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796760900,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f17d40d9c74c79b96a937126d9a67a9275bcd891f1791c487294c9ae9d12c398",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요"
        },
        {
          "eventId": "266e94ecf75e865cb8d7",
          "headline": "아마존은 5년 평균 배수보다 48% 낮게 거래됩니다. 25배의 미래 수익이 충분히 저렴한가요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796748432,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8e17e5395e7ec0074316a420b6c14110304e340d9052b37c8945fb6307850a7a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "14f9a1c7e65764e69bf9",
          "headline": "AI는 QQQ의 거품인가? 현금을 따르십시오",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796740709,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f9298ca0d23c44047e95b5afb3608bd628394e78e2e24046ed0b5925c587566b",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6259fd643ca62859c2aa",
          "headline": "AI 음성 상호 작용 서비스 시장 전망은 2026년 97억 7천만 달러에서 2030년까지 134억 7천만 달러로 성장할 것입니다. Amazon, Apple, Google, Microsoft 및 기타 19개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f05d3a9161ecce1b63dc6dd8c2a6824d208f4edd2ad595ab31038f8f8e017b3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b3d06f4450864dcbbd3d",
          "headline": "Agentic AI 도구 시장 예측은 2026년 152억 7천만 달러에서 2030년까지 659억 2천만 달러로 성장할 것입니다. Amazon Web Services, Microsoft, Salesforce, NVIDIA 및 기타 22개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739420,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d05c4898e7623ea0e9e18f4419b495600d2d3913620c642d3d8f6b22ebc2716f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3872f58040b32f7183ed",
          "headline": "투자자들이 AI 거래를 재고함에 따라 메타 주식이 Apple, Amazon 및 Google을 능가하는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796732768,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=39466853781cdf942d0fef3e52da6aebada4726fdad7931122c278d0412bdd59",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "69f2a46f2e9dc60ba927",
          "headline": "비트코인은 7번의 주요 충돌 이후 '복귀의 왕'입니다 - AAPL, AMZN도 목록에 포함되었다고 Eric Balchunas는 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796697199,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=89359386b82686cf74bfa92449495dcc6932d4e3fca6c0e9dd34eedbfe86393b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796816088,
      "signal": "주의 강화",
      "netScore": -5.25,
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
          "eventId": "62dcea43a50101447edb",
          "headline": "메타 6% 상승, 칩메이커 4% 하락. AI 지출 둔화?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796816088,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e6dd35dadd6a359dae961366a125595a84bf4054104320a9bb265c62cf65b3ca",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b89e7f8f44bede0edd17",
          "headline": "업데이트: 메타 플랫폼, 행동 광고 금지에 대한 EU 법원의 소송에서 패소",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796812212,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0538bdf783b51dd142ba14ec3f8a4e0c761cdf0c72e9ea0653d792e53e33f5a7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7572b688b1d773af6ae6",
          "headline": "머스크는 AI가 \"관심 경제에서 매우 성공할 것\"이라고 말했습니다. 그렇다면 넷플릭스와 메타는 어디로 갈까요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796763280,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2f65a03ca23384eb5a4274f4677e13a6b52004f8234b10a8d719ff1d155609e6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "935f334fa63c21f01693",
          "headline": "Meta는 AMD의 10%를 원합니다. 그것만으로도 주식을 매수해야 할 강력한 이유가 됩니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796751936,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f43b5f85617a7453f2d7c48a5f27b6eeece6e03a922fa9dd7073a8c29d1ae320",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "846bd16b686bcb75f4cd",
          "headline": "Meta의 캘리포니아 청소년 소송으로 인해 값비싼 규칙 하나가 남았습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796750214,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=418d3e337ae395d5385c1681782ba033e82477e014c77f9ffdb558a18efa948b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3872f58040b32f7183ed",
          "headline": "투자자들이 AI 거래를 재고함에 따라 메타 주식이 Apple, Amazon 및 Google을 능가하는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796732768,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=39466853781cdf942d0fef3e52da6aebada4726fdad7931122c278d0412bdd59",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a15a5502fb00ccfc0d39",
          "headline": "투자자 Eye Fed 회의로 주식 선물 반등 — NVDA, AVGO, MU, TSLA 초점",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796730050,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2a85096f10708f8321332fd098fc06f1ace0ca235cb708d95a38ee1940289d22",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "21c52d8a0c10f1dc5eb5",
          "headline": "Meta는 펌프 앤 덤프 사기 광고에 대한 소송을 되살리기 위해 입찰에 나섰습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796681571,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4d9ae119957103f3c812202dbb66baaa536aa10cf896fc6f61a0bf213c9d840a",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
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
          "eventId": "7ca8bda8f04ada82e642",
          "headline": "META SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1796655600.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026077948/meta-20261203.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796778193,
      "signal": "중립·확인 대기",
      "netScore": 0.34,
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
          "score": -2.8,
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
          "eventId": "f9c946d30485e8b6952a",
          "headline": "VGT의 $300,000는 Apple, Microsoft 및 Nvidia의 $140,505를 보유합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796778193,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c88babe05fb2c8559442dd254594c5f2462b15e6dd061c91ccb0f9379b798670",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6259fd643ca62859c2aa",
          "headline": "AI 음성 상호 작용 서비스 시장 전망은 2026년 97억 7천만 달러에서 2030년까지 134억 7천만 달러로 성장할 것입니다. Amazon, Apple, Google, Microsoft 및 기타 19개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f05d3a9161ecce1b63dc6dd8c2a6824d208f4edd2ad595ab31038f8f8e017b3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "07094d2c658549402a70",
          "headline": "Visual-Inertial Odometry AI 시장 전망은 2026년 19억 3천만 달러에서 2030년까지 41억 2천만 달러로 성장할 것으로 예상되며, Apple, Google, Microsoft, NVIDIA, Qualcomm 및 기타 19개 주요 업체를 프로파일링했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22dff015dd76cd4bc8c7b27e7b76670991b3da20f1935c430a36ff1c871fc503",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ec818821f029345194ea",
          "headline": "Apple은 TSMC Arizona의 \"최초이자 최대 고객\"이라고 Tim Cook은 말합니다. 이는 Apple의 칩 공급을 잠급니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796737834,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6789fecf1a01ef4e6b43f518966ec53e0e856601d88413c75a1c625b25277a01",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "3872f58040b32f7183ed",
          "headline": "투자자들이 AI 거래를 재고함에 따라 메타 주식이 Apple, Amazon 및 Google을 능가하는 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796732768,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=39466853781cdf942d0fef3e52da6aebada4726fdad7931122c278d0412bdd59",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0b5b15357095b9b411d2",
          "headline": "'빅쇼트' 투자자 스티브 아이즈먼은 '매우 비싼' 애플 주식을 팔지 않을 것이다 - 머스크의 '텔레포칼립스'와 메타의 치솟는 비용에 무게를 둔다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796700878,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d2af85fb164e42a1d7e7035726e84052ba58afebfa609b3ddc8e5f5b015f3a0e",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "69f2a46f2e9dc60ba927",
          "headline": "비트코인은 7번의 주요 충돌 이후 '복귀의 왕'입니다 - AAPL, AMZN도 목록에 포함되었다고 Eric Balchunas는 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796697199,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=89359386b82686cf74bfa92449495dcc6932d4e3fca6c0e9dd34eedbfe86393b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796814822,
      "signal": "주의 강화",
      "netScore": -10,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": -1.4,
          "level": "주의"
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
          "eventId": "8bacf4af39fa264173bf",
          "headline": "Tesla 주식의 위험을 과소평가하고 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796814822,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3d52c59d65df3db7b0a394c8f5b0e1b26fb04a30ee37718dfecf28ae75ad510",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f14a352a309c15adf836",
          "headline": "SpaceX, 10기가와트 AI 확장 목표, Tesla 거래 중단으로 인한 가치 격차 언급",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796800332,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a79ef084023410e73c8b385e48aceda4c75a820772c7e118bcda33a70de70c6e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "8afb9002d4caf1d4799d",
          "headline": "S&P 500, Nasdaq, Dow Stage는 투자자들이 연준의 결정을 기다리면서 완만하게 회복합니다 — NVDA, ANT, TSLA, LULU In Focus",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796780110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d90b1bfaec0bc08a704da51661fad7c317c4f1fe6e12afb29cae007d1a788ae2",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b049f195234eba6942c6",
          "headline": "오늘 SpaceX의 주가가 상승한 이유(힌트: Tesla 관련입니다)",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796770305,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c5d0a9b97aae4dbceb2b294796edfc3ed5a265362a471444b45af868a3fc887",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f32b7427d68da2b849f0",
          "headline": "William Blair에 따르면 Tesla의 중국 사업은 SpaceX 거래 붕괴의 \"진원지\"였습니다. 게리 블랙은 이에 동의하지 않습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796769328,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0089979d19f39235ae1558d75d044c0821a4ba1cbad76faebde04aab9bebd82c",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a15a5502fb00ccfc0d39",
          "headline": "투자자 Eye Fed 회의로 주식 선물 반등 — NVDA, AVGO, MU, TSLA 초점",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796730050,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2a85096f10708f8321332fd098fc06f1ace0ca235cb708d95a38ee1940289d22",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0a9c44af95d80b4f9d4f",
          "headline": "S&P 500, Nasdaq 종료, Nvidia, Tesla의 약점으로 인해 하락 — NVDA, TSLA, SPCX, MSFT In Focus",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796689034,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9cb7233fa143ed34432cbbe60d8e6d90678aed288042d9d264fcf80ba982fa0a",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5d0b11db6f9c4fcb0a22",
          "headline": "SpaceX는 Tesla 거래를 피했습니다. 그것이 주식을 매수하게 만드는가?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796684755,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=927407cfb5e2cf7e0f41af3ee76bb32e925b4df2d82ddb2f272e76792c893a2b",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "974cc7d17b19d8ccf2a4",
          "headline": "Nvidia, OpenAI, Microsoft는 AI 에이전트의 작동을 개선하기 위해 새로운 컨소시엄을 구성한 것으로 알려졌습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796668609,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a46a0cd19eff743454a7533973ad95fb278835d2a7a4f803f6eecf1e46c174c3",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 17,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796815224,
      "signal": "주의 강화",
      "netScore": -6.51,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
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
          "eventId": "0f2a931639f2246fcd88",
          "headline": "Axios 공동 창립자: “현재 국가의 97%가 AI에 한 푼도 지불하지 않습니다.” 그게 마이크로소프트의 진짜 문제다",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796815224,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e15e04e31766cf08ec1c22d8a67247e68ae61545366b1cb2dd3e106b9d60fc22",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f1f6fd77d9c71b31318c",
          "headline": "최고의 VC: AI에 대한 올바른 생각을 갖고 있으면서도 여전히 잘못된 대가를 지불할 수 있습니다. 오라클 보유자는 그것을 알고 있습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796811623,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4d46235c7c0acf2b3a93a29c49270c4c5d1018115d1ad1b77dc401d7ac115238",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a23615b907588f804c30",
          "headline": "부채 기반 AI 구축으로 ORCL(Oracle Stock)의 강세 사례가 바뀌나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796775395,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=733637aa60ac3ae2a8b98bb02697ae56439c10294568b3502af38157fdc6c618",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "31c992e401d97ca9796d",
          "headline": "해고와 AI가 창출하는 역할에 대한 Oracle CEO",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796760900,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f17d40d9c74c79b96a937126d9a67a9275bcd891f1791c487294c9ae9d12c398",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재"
        },
        {
          "eventId": "9ca2b3ace5e0e26b0308",
          "headline": "Oracle Commodity Holding Corp.와 Cleantech Vanadium Mining Corp., 켄터키 및 일리노이 Fluorspa에 대한 수정 및 재진술 순 제련소 반환 로열티 계약에 대한 TSX 벤처 거래소 승인 발표",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796746320,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a110ffcd6df2eba6f3526c9491c3d403fbc694f0c65b76acb4ba2d2370f1a40e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7c8d24d148b54795e7ef",
          "headline": "Cleantech Vanadium Mining Corp.과 Oracle Commodity Holding Corp., 켄터키와 일리노이 Fluorspa에 대한 수정 및 재진술 순 제련소 반환 로열티 계약에 대한 TSX 벤처 거래소 승인 발표",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796745660,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=928be99f8e6cf174c03c6054e8c2b9d9c368b931ac833a962c2bc423cede7df5",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cafafc2eb7e7e991258c",
          "headline": "오라클, 회계연도 2분기 결과 앞두고 데이터센터 운영 및 규제 위험 직면",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796745138,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aed3f0a832df4193a6e44727c200111418f6ea6fc27ee520d68b3d6744d04abe",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "d9288471a45859195940",
          "headline": "오라클 주식은 얼마나 더 하락할 수 있나요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796727856,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=95504e547373c1bbd507ee8aae9bfe48dc5bfb5eed15ec2feb8a56aa6a68c0d0",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7152fe2ff1af068cb537",
          "headline": "Larry Ellison은 Oracle 주가가 9.4% 급락하면서 약 100억 달러의 손실을 입었습니다. 같은 날 그에 대한 20억 달러 규모의 투자자 소송이 공개되었습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796682600,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=54fc13de0e30152fb9ac2945fb49c4e3af154a704110dcec69957aa595928511",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "클라우드 수요와 자본 부담 동시 확대"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796741040,
      "signal": "우호적 변화",
      "netScore": 2.1,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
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
          "eventId": "a560ec690eec42690907",
          "headline": "Salesforce, NICE, Genesys, Zendesk 및 기타 12개 주요 업체 프로파일링에 따르면 고객 서비스 시장의 AI는 2026년 142억 달러에서 2036년까지 795억 2천만 달러로 성장할 것으로 예측됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796741040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d628e099b86b06e2a79f046803b4d7bddeb58b37f71f6fada61f69eb8a139380",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b3d06f4450864dcbbd3d",
          "headline": "Agentic AI 도구 시장 예측은 2026년 152억 7천만 달러에서 2030년까지 659억 2천만 달러로 성장할 것입니다. Amazon Web Services, Microsoft, Salesforce, NVIDIA 및 기타 22개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739420,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d05c4898e7623ea0e9e18f4419b495600d2d3913620c642d3d8f6b22ebc2716f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "bdebd3bd460183265477",
          "headline": "Salesforce, 상위 10대 거래로 AI 에이전트 매출 16억 달러 돌파",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796685132,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d31780ec385b2e90e9b850be011e392be23f24dc4bc8f07e089fe5f90ad043a8",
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
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796795935,
      "signal": "중립·확인 대기",
      "netScore": 0.14,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.35,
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
          "eventId": "b6b7cceee09b764a1bfe",
          "headline": "Cathie Wood의 ARK Invest는 NVDA, META, CRWD, NET, PLTR을 오프로드하는 동안에도 이 원자력 주식에 투자합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796795935,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7990ff86739c2fff2e6bac5b96f227d3638b69fd7a253a5b3a146464f0661408",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c5ccb6eb61a2f2505e60",
          "headline": "Palantir Technologies(PLTR), 10억 달러 규모의 우크라이나 국방 자금 조달을 주도할 것으로 예상",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796710148,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b54c306f235bf4c43c3c8bc3c86857a80742489f3992e02c6d168e1df3ba72c6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "598e3eee375f7eed03db",
          "headline": "우크라이나의 MDP는 Palantir를 잠재적 주요 투자자로 삼아 10억 달러 자금 조달 라운드를 모색하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796682982,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bb69360848daa23a865529481d17a992617432db31bb49f6fb5a8afcb94a6ad5",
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
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796811474,
      "signal": "우호적 변화",
      "netScore": 2.07,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.8,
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
          "score": 2.27,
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
          "eventId": "bc7fa075db316e024607",
          "headline": "Nvidia 제출 마감일, Broadcom 수익 및 연방 준비 은행 결정을 앞두고 미국 주식 선물 하락: Dow Jones, S&P, Nasdaq, Wall Street",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796811474,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=504f354d6cc2eadf525a88fb998800443f5f4eb05766284dc106f444c358bcae",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aacddc5ca5bd14a40780",
          "headline": "TSLA 주식이 밤새 하락했습니다. 이번 달 Tesla 지분에 대한 잠금이 종료됨에 따라 소매점은 SpaceX 매도에 대해 토론합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796806861,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0bce9584f005bc827f899aff16a72c4fb16043bc016c006450a563164706ecb4",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ed1dde265e4329a8811b",
          "headline": "Gene Munster는 NVDA 주식이 Apple의 플레이북을 따를 수 있다고 말합니다. 심지어 85%의 매출 성장도 2028년의 두려움을 완화하지 못할 수도 있다고 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796801209,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=949e12f37105a35e0a91f9d4bd00e9c320e39f796b9e1dff4d421698b209b069",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "15fcba00eab25a06a81b",
          "headline": "Marvell CEO Matt Murphy는 Lumentum 거래에 대한 주장을 펼치며, 통합 사업에서 주당 5달러 이상의 수익을 얻습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796800909,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1f0eb1fb3a67427bd362ca17e8603363de0bebb3d53664eb2e42e58ad52904ad",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b6b7cceee09b764a1bfe",
          "headline": "Cathie Wood의 ARK Invest는 NVDA, META, CRWD, NET, PLTR을 오프로드하는 동안에도 이 원자력 주식에 투자합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796795935,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7990ff86739c2fff2e6bac5b96f227d3638b69fd7a253a5b3a146464f0661408",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "61594981529c8dd0e88d",
          "headline": "밤새 INTC 주식 슬라이드: 인텔은 Nvidia가 AI 서버 CPU 점유율을 차지할 것으로 보고 있지만 AI 에이전트가 기회를 두 배로 늘릴 수 있다고 확신합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796790068,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=43de6704c5f5168dd53436c43f24e6549e88239836e4f88ed52559b5dc8941f1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3ad6795db84b206b18b6",
          "headline": "SpaceX CFO는 '결혼' 없이도 Tesla와 함께 미래를 봅니다. 한 투자자는 30% 프리미엄이 여전히 가능하다고 말합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796782413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=154b31f767554bf769d8fa314ea754501f91d0b9467b4fd948b312e59ee311a1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8afb9002d4caf1d4799d",
          "headline": "S&P 500, Nasdaq, Dow Stage는 투자자들이 연준의 결정을 기다리면서 완만하게 회복합니다 — NVDA, ANT, TSLA, LULU In Focus",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796780110,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d90b1bfaec0bc08a704da51661fad7c317c4f1fe6e12afb29cae007d1a788ae2",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f9c946d30485e8b6952a",
          "headline": "VGT의 $300,000는 Apple, Microsoft 및 Nvidia의 $140,505를 보유합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796778193,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c88babe05fb2c8559442dd254594c5f2462b15e6dd061c91ccb0f9379b798670",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a23615b907588f804c30",
          "headline": "부채 기반 AI 구축으로 ORCL(Oracle Stock)의 강세 사례가 바뀌나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796775395,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=733637aa60ac3ae2a8b98bb02697ae56439c10294568b3502af38157fdc6c618",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "데이터센터 투자 지속 시 AI 컴퓨팅 수요 유지 가능성"
        },
        {
          "eventId": "bc0888d6f5f09a779443",
          "headline": "Anthony Pompliano는 비트코인의 가치를 전혀 보지 못하는 Nvidia 및 Microsoft 투자자들에게 도전장을 내밀었습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796774858,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5b3e0d7d4e559eae4962717633fbd16ad9325aae8c57ddea7030cf596aba8e3f",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "31c992e401d97ca9796d",
          "headline": "해고와 AI가 창출하는 역할에 대한 Oracle CEO",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796760900,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f17d40d9c74c79b96a937126d9a67a9275bcd891f1791c487294c9ae9d12c398",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "데이터센터 투자 지속 시 AI 컴퓨팅 수요 유지 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 58,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796762222,
      "signal": "우호적 변화",
      "netScore": 3.42,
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
          "score": -4.38,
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
          "eventId": "251ee12c6de585100f3f",
          "headline": "Advanced Micro Devices vs. Arm: 2027년에는 어떤 주식을 구매하는 것이 더 나을까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796762222,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1be1516062191f3de63f84571a1155c249e36c2dc706f8339260154014c91729",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e0f6b079f7ad29bfb2a9",
          "headline": "COHR(Coherent) AI 광학 성장 전망에 대한 투자자의 반응",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796760592,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b9d780bdb1bda4295d42b367ad2414e3d7f370c65d597f5f7d6de509f1c73be0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "0c444fc7d5c7ffa3fb3c",
          "headline": "Arista Networks 주가는 2027년 AI 매출 70억 달러 달성 후 2.47% 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796760567,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d2e31e6c3c940e44cedcf80f63966d0cbf6ef5e5dc3b0af212462698c1818a3e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "ad19491d437f42f432a4",
          "headline": "GPU 전력 인프라 시장 예측은 2025년 129억 4천만 달러에서 2031년까지 379억 2천만 달러로 성장할 것으로 예상되며, NVIDIA, Vertiv, Schneider Electric, Dell Technologies 및 기타 14개 주요 업체를 소개합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796753640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=064f63ac23bc7ab78aad46717d92e3d0a075ea0e5b103ddba998bb7801899b7f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "935f334fa63c21f01693",
          "headline": "Meta는 AMD의 10%를 원합니다. 그것만으로도 주식을 매수해야 할 강력한 이유가 됩니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796751936,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f43b5f85617a7453f2d7c48a5f27b6eeece6e03a922fa9dd7073a8c29d1ae320",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "150b90fa6a83b8b66fc3",
          "headline": "억만장자 Richard Chilton의 Chilton Investment는 Microsoft, Costco 및 Republic Services가 주도하는 단 5개 주식으로 39억 달러 규모 포트폴리오의 32%를 보유하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796750812,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5a589fb734cd0d5a25ce904210fb3d0071067c0a1c8917dc9079291d5d6b292b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "3c2d80b57ca515c1ee62",
          "headline": "Bloom Energy는 일부 Oracle 대출 기관이 180억 달러 규모의 데이터 센터 대출을 매각하려고 함에 따라 7% 하락했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796747538,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7650d8a6ab59a130778d7e792b451bfe327240f993e10d000366ed4c586252bb",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "1ecf5e81f039317196d9",
          "headline": "의견: 26배의 수익으로 인해 AMD 주가는 649달러로 되돌아갈 것입니다. 5년 평균은 34배입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796746892,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1f63dd3aee1ce01f45820a60b6b129e0e7c64a4ec1289ca6bd0ef3f65ac47c60",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4d17b50d53373e22f226",
          "headline": "터미널 AI 칩 시장 전망은 25억 달러(2027년)에서 2035년까지 139억 달러로 성장할 것으로 예상됩니다(Intel, Qualcomm, Advanced Micro Devices, Huawei 및 기타 3개 주요 업체 소개).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796741100,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=899f878768847dab26e9519288b6efff9de714494a189ef127dd5db9e8abc473",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "a560ec690eec42690907",
          "headline": "Salesforce, NICE, Genesys, Zendesk 및 기타 12개 주요 업체 프로파일링에 따르면 고객 서비스 시장의 AI는 2026년 142억 달러에서 2036년까지 795억 2천만 달러로 성장할 것으로 예측됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796741040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d628e099b86b06e2a79f046803b4d7bddeb58b37f71f6fada61f69eb8a139380",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "9784aa8b6207401ed640",
          "headline": "AI 기반 네트워크 운영 시장 전망은 2026년 193억 7천만 달러에서 2030년까지 420억 8천만 달러로 성장할 것입니다(Cisco, Broadcom, IBM, Huawei 및 기타 16개 주요 업체 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=caaa0175f7d87efe93a0029ce7eab8e7793953c6831c3e69ebe53e5149c1e93d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "6259fd643ca62859c2aa",
          "headline": "AI 음성 상호 작용 서비스 시장 전망은 2026년 97억 7천만 달러에서 2030년까지 134억 7천만 달러로 성장할 것입니다. Amazon, Apple, Google, Microsoft 및 기타 19개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f05d3a9161ecce1b63dc6dd8c2a6824d208f4edd2ad595ab31038f8f8e017b3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 35,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796811474,
      "signal": "주의 강화",
      "netScore": -9.18,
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
          "eventId": "bc7fa075db316e024607",
          "headline": "Nvidia 제출 마감일, Broadcom 수익 및 연방 준비 은행 결정을 앞두고 미국 주식 선물 하락: Dow Jones, S&P, Nasdaq, Wall Street",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796811474,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=504f354d6cc2eadf525a88fb998800443f5f4eb05766284dc106f444c358bcae",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4899d11c9cab07ef53fd",
          "headline": "Broadcom vs. Marvell Technology: 2027년에는 어떤 주식을 구매하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796758861,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9e014514b7afe2f229d3c47844d41547d998359f70907d449845ac2aeb1f9b5a",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9784aa8b6207401ed640",
          "headline": "AI 기반 네트워크 운영 시장 전망은 2026년 193억 7천만 달러에서 2030년까지 420억 8천만 달러로 성장할 것입니다(Cisco, Broadcom, IBM, Huawei 및 기타 16개 주요 업체 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=caaa0175f7d87efe93a0029ce7eab8e7793953c6831c3e69ebe53e5149c1e93d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a15a5502fb00ccfc0d39",
          "headline": "투자자 Eye Fed 회의로 주식 선물 반등 — NVDA, AVGO, MU, TSLA 초점",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796730050,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2a85096f10708f8321332fd098fc06f1ace0ca235cb708d95a38ee1940289d22",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e3cbc0c12957281ca2aa",
          "headline": "엔비디아가 아닙니다. 브로드컴이 아닙니다. 월스트리트가 2027년에 과소평가하고 있는 인공지능(AI) 칩 주식이다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796682002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecd7c5fb8b4ae0218041cd0c0f64ccf6e9eed991df82f83cf1653d8fbd671fa8",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796741100,
      "signal": "주의 강화",
      "netScore": -3.07,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 0.35,
          "level": "중립"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -1.22,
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
          "eventId": "4d17b50d53373e22f226",
          "headline": "터미널 AI 칩 시장 전망은 25억 달러(2027년)에서 2035년까지 139억 달러로 성장할 것으로 예상됩니다(Intel, Qualcomm, Advanced Micro Devices, Huawei 및 기타 3개 주요 업체 소개).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796741100,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=899f878768847dab26e9519288b6efff9de714494a189ef127dd5db9e8abc473",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "07094d2c658549402a70",
          "headline": "Visual-Inertial Odometry AI 시장 전망은 2026년 19억 3천만 달러에서 2030년까지 41억 2천만 달러로 성장할 것으로 예상되며, Apple, Google, Microsoft, NVIDIA, Qualcomm 및 기타 19개 주요 업체를 프로파일링했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22dff015dd76cd4bc8c7b27e7b76670991b3da20f1935c430a36ff1c871fc503",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "06acd38d58069b0ace35",
          "headline": "Qualcomm(QCOM)은 자동차 칩에 대한 압력이 높아지고 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796681200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f9b3c8dfd84b916e415eb62077f9122d24e90f978452543121bbe7c64cedcf19",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "자동차 고객·설계 채택 확대 가능성"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796762222,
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
          "eventId": "251ee12c6de585100f3f",
          "headline": "Advanced Micro Devices vs. Arm: 2027년에는 어떤 주식을 구매하는 것이 더 나을까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796762222,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1be1516062191f3de63f84571a1155c249e36c2dc706f8339260154014c91729",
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
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796800909,
      "signal": "중립·확인 대기",
      "netScore": 0.76,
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
          "score": -1.4,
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
          "eventId": "15fcba00eab25a06a81b",
          "headline": "Marvell CEO Matt Murphy는 Lumentum 거래에 대한 주장을 펼치며, 통합 사업에서 주당 5달러 이상의 수익을 얻습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796800909,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1f0eb1fb3a67427bd362ca17e8603363de0bebb3d53664eb2e42e58ad52904ad",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4899d11c9cab07ef53fd",
          "headline": "Broadcom vs. Marvell Technology: 2027년에는 어떤 주식을 구매하는 것이 더 나은가요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796758861,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9e014514b7afe2f229d3c47844d41547d998359f70907d449845ac2aeb1f9b5a",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c3a3d860509fa0b42d86",
          "headline": "Lumentum은 1년 만에 61% 상승했지만 최고치에서는 절반 수준으로 떨어졌습니다. Marvell을 구입하여 소유할 가치가 있나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796741444,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b455b4013ed30b9777c38c554c605587871d62b1b863420e76e1a41f5b048eba",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796790068,
      "signal": "중립·확인 대기",
      "netScore": -1.46,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.28,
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
          "eventId": "61594981529c8dd0e88d",
          "headline": "밤새 INTC 주식 슬라이드: 인텔은 Nvidia가 AI 서버 CPU 점유율을 차지할 것으로 보고 있지만 AI 에이전트가 기회를 두 배로 늘릴 수 있다고 확신합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796790068,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=43de6704c5f5168dd53436c43f24e6549e88239836e4f88ed52559b5dc8941f1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "21f372d73f6575f51f63",
          "headline": "GE Vernova, 새로운 캐나다 발전소에 항공기 파생 장치 공급 예정",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796768102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f47479029e2168e09d850f6d603ebef2c3cde0bf2551ea25a1d0984afb9a1e9b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "51b1dc151de14932dc95",
          "headline": "인텔은 서버 수요가 공급을 초과함에 따라 2027년까지 PC의 약점을 보고 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796764336,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8219a12bec127beb1fd192621592495e07ed323411a3e335de2f1389c80a2f1d",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "75832f4986eb535c11bb",
          "headline": "인텔(INTC)은 규제된 클라우드 사용을 위해 Sovereign AI에 무엇을 제공합니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796764293,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ad99e76ba51687bacbcaf8ee9977dba1f41ffc7e650ec6f28598ad243de4ae0d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "b543473f861c0516e028",
          "headline": "Nvidia의 Trump 관리자 지분은 Intel보다 훨씬 더 많은 비용이 듭니다. 하지만 더 저렴한 경로가 있습니다",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796747025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c8d4109dbc6c16fece08d492f813ae621dbb54540f921253d104adc34d4c5011",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1471aa43889330259f92",
          "headline": "Duality는 Intel 및 Red Hat과 협력하여 하이브리드 환경 전반에 걸쳐 고객이 제어하는 ​​주권 AI를 구현합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796742000,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4fea02beea0e191fe2fd4a08af71f0843f29edf42f7d5c2d016bb6a5fe35560c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4d17b50d53373e22f226",
          "headline": "터미널 AI 칩 시장 전망은 25억 달러(2027년)에서 2035년까지 139억 달러로 성장할 것으로 예상됩니다(Intel, Qualcomm, Advanced Micro Devices, Huawei 및 기타 3개 주요 업체 소개).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796741100,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=899f878768847dab26e9519288b6efff9de714494a189ef127dd5db9e8abc473",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e3cbc0c12957281ca2aa",
          "headline": "엔비디아가 아닙니다. 브로드컴이 아닙니다. 월스트리트가 2027년에 과소평가하고 있는 인공지능(AI) 칩 주식이다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796682002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecd7c5fb8b4ae0218041cd0c0f64ccf6e9eed991df82f83cf1653d8fbd671fa8",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796737834,
      "signal": "주의 강화",
      "netScore": -4.13,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.4,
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
          "score": -1.57,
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
          "eventId": "ec818821f029345194ea",
          "headline": "Apple은 TSMC Arizona의 \"최초이자 최대 고객\"이라고 Tim Cook은 말합니다. 이는 Apple의 칩 공급을 잠급니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796737834,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6789fecf1a01ef4e6b43f518966ec53e0e856601d88413c75a1c625b25277a01",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "054bcbbfec5a0139c324",
          "headline": "Lutnick은 \"우리 수요의 50%\"가 미국에서 생산될 것이라고 말합니다. TSMC는 여전히 3,650억 달러가 아니라 2,650억 달러라고 말합니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796706538,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=edcc13e22e5934f13d9baca5b506263f48228ab3da7fdef058854a19a1cc29ca",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e3cbc0c12957281ca2aa",
          "headline": "엔비디아가 아닙니다. 브로드컴이 아닙니다. 월스트리트가 2027년에 과소평가하고 있는 인공지능(AI) 칩 주식이다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796682002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecd7c5fb8b4ae0218041cd0c0f64ccf6e9eed991df82f83cf1653d8fbd671fa8",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "755cc58fa45357de3820",
          "headline": "TSMC(TSM)가 증가하는 투자 비용에 앞서 AI 성장을 유지할 수 있습니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796675065,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=62bb408bcf39b93e91b49c711dc986cf05b93df2f0d1dc48dfbaeff0dd4c50ce",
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
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796766057,
      "signal": "중립·확인 대기",
      "netScore": 1.74,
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
          "score": 0.0,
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
          "eventId": "dd8f7955e64a3f8d5756",
          "headline": "어플라이드머티어리얼즈 상승여력 46%? New Street는 그렇게 생각하며 그 방법은 다음과 같습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796766057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=604956a1aed30779c782b86e49ce60a6f34fa6ea3e4c8fac4347cf99b8a4872f",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "25b7540708f325880ccd",
          "headline": "ASML(ASML)은 칩 제조 수요가 공급을 초과함에 따라 용량 테스트에 직면",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796674995,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1d145230c279dc903d749afa7096a7a0b1940ebfce48fcb7bc4aff4115b4002d",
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
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796720219,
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
          "eventId": "4aa26f2f4fcc479d0258",
          "headline": "칩 장비 주식 LRCX, AMAT, KLAC가 밤새 상승하는 이유는 무엇입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796720219,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b02f8d9f2fe7ea9cfb07f4b52f50219c5cbc895ebc58dde81124024647f14fa6",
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
    "LRCX": {
      "ticker": "LRCX",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796766057,
      "signal": "중립·확인 대기",
      "netScore": 1.25,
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
          "eventId": "dd8f7955e64a3f8d5756",
          "headline": "어플라이드머티어리얼즈 상승여력 46%? New Street는 그렇게 생각하며 그 방법은 다음과 같습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796766057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=604956a1aed30779c782b86e49ce60a6f34fa6ea3e4c8fac4347cf99b8a4872f",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ad0b7b64d23e55e466a8",
          "headline": "Lam Research 주가는 메모리 다운그레이드로 인해 장비 공급업체가 타격을 입으면서 3.09% 하락했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796754063,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b8b45198d45e8f74f7aa072a1d715ab230a0d4855a40a5900e5807295ae5da57",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "eccaf12b740dfba5f2c8",
          "headline": "마이크론은 6월 이후 40% 하락한 후에도 10년 만에 1,000달러를 39,047달러로 바꿨습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796746690,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3f672d0175e4bf2111346228c67ee1626ba6a45d016206d1a244ae7db0dc4f74",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4aa26f2f4fcc479d0258",
          "headline": "칩 장비 주식 LRCX, AMAT, KLAC가 밤새 상승하는 이유는 무엇입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796720219,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b02f8d9f2fe7ea9cfb07f4b52f50219c5cbc895ebc58dde81124024647f14fa6",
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
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796766057,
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
          "eventId": "dd8f7955e64a3f8d5756",
          "headline": "어플라이드머티어리얼즈 상승여력 46%? New Street는 그렇게 생각하며 그 방법은 다음과 같습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796766057,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=604956a1aed30779c782b86e49ce60a6f34fa6ea3e4c8fac4347cf99b8a4872f",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4aa26f2f4fcc479d0258",
          "headline": "칩 장비 주식 LRCX, AMAT, KLAC가 밤새 상승하는 이유는 무엇입니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796720219,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b02f8d9f2fe7ea9cfb07f4b52f50219c5cbc895ebc58dde81124024647f14fa6",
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
    "MU": {
      "ticker": "MU",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796760592,
      "signal": "우호적 변화",
      "netScore": 6.56,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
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
          "eventId": "e0f6b079f7ad29bfb2a9",
          "headline": "COHR(Coherent) AI 광학 성장 전망에 대한 투자자의 반응",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796760592,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b9d780bdb1bda4295d42b367ad2414e3d7f370c65d597f5f7d6de509f1c73be0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "0c444fc7d5c7ffa3fb3c",
          "headline": "Arista Networks 주가는 2027년 AI 매출 70억 달러 달성 후 2.47% 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796760567,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d2e31e6c3c940e44cedcf80f63966d0cbf6ef5e5dc3b0af212462698c1818a3e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "ad19491d437f42f432a4",
          "headline": "GPU 전력 인프라 시장 예측은 2025년 129억 4천만 달러에서 2031년까지 379억 2천만 달러로 성장할 것으로 예상되며, NVIDIA, Vertiv, Schneider Electric, Dell Technologies 및 기타 14개 주요 업체를 소개합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796753640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=064f63ac23bc7ab78aad46717d92e3d0a075ea0e5b103ddba998bb7801899b7f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "150b90fa6a83b8b66fc3",
          "headline": "억만장자 Richard Chilton의 Chilton Investment는 Microsoft, Costco 및 Republic Services가 주도하는 단 5개 주식으로 39억 달러 규모 포트폴리오의 32%를 보유하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796750812,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5a589fb734cd0d5a25ce904210fb3d0071067c0a1c8917dc9079291d5d6b292b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "3c2d80b57ca515c1ee62",
          "headline": "Bloom Energy는 일부 Oracle 대출 기관이 180억 달러 규모의 데이터 센터 대출을 매각하려고 함에 따라 7% 하락했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796747538,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7650d8a6ab59a130778d7e792b451bfe327240f993e10d000366ed4c586252bb",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "eccaf12b740dfba5f2c8",
          "headline": "마이크론은 6월 이후 40% 하락한 후에도 10년 만에 1,000달러를 39,047달러로 바꿨습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796746690,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3f672d0175e4bf2111346228c67ee1626ba6a45d016206d1a244ae7db0dc4f74",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4d17b50d53373e22f226",
          "headline": "터미널 AI 칩 시장 전망은 25억 달러(2027년)에서 2035년까지 139억 달러로 성장할 것으로 예상됩니다(Intel, Qualcomm, Advanced Micro Devices, Huawei 및 기타 3개 주요 업체 소개).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796741100,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=899f878768847dab26e9519288b6efff9de714494a189ef127dd5db9e8abc473",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "a560ec690eec42690907",
          "headline": "Salesforce, NICE, Genesys, Zendesk 및 기타 12개 주요 업체 프로파일링에 따르면 고객 서비스 시장의 AI는 2026년 142억 달러에서 2036년까지 795억 2천만 달러로 성장할 것으로 예측됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796741040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d628e099b86b06e2a79f046803b4d7bddeb58b37f71f6fada61f69eb8a139380",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "9784aa8b6207401ed640",
          "headline": "AI 기반 네트워크 운영 시장 전망은 2026년 193억 7천만 달러에서 2030년까지 420억 8천만 달러로 성장할 것입니다(Cisco, Broadcom, IBM, Huawei 및 기타 16개 주요 업체 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=caaa0175f7d87efe93a0029ce7eab8e7793953c6831c3e69ebe53e5149c1e93d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "6259fd643ca62859c2aa",
          "headline": "AI 음성 상호 작용 서비스 시장 전망은 2026년 97억 7천만 달러에서 2030년까지 134억 7천만 달러로 성장할 것입니다. Amazon, Apple, Google, Microsoft 및 기타 19개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7f05d3a9161ecce1b63dc6dd8c2a6824d208f4edd2ad595ab31038f8f8e017b3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "07094d2c658549402a70",
          "headline": "Visual-Inertial Odometry AI 시장 전망은 2026년 19억 3천만 달러에서 2030년까지 41억 2천만 달러로 성장할 것으로 예상되며, Apple, Google, Microsoft, NVIDIA, Qualcomm 및 기타 19개 주요 업체를 프로파일링했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739720,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=22dff015dd76cd4bc8c7b27e7b76670991b3da20f1935c430a36ff1c871fc503",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "b3d06f4450864dcbbd3d",
          "headline": "Agentic AI 도구 시장 예측은 2026년 152억 7천만 달러에서 2030년까지 659억 2천만 달러로 성장할 것입니다. Amazon Web Services, Microsoft, Salesforce, NVIDIA 및 기타 22개 주요 업체를 프로파일링한 결과입니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796739420,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d05c4898e7623ea0e9e18f4419b495600d2d3913620c642d3d8f6b22ebc2716f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 39,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796746690,
      "signal": "우호적 변화",
      "netScore": 4.89,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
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
          "score": 0.0,
          "level": "중립"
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
          "eventId": "eccaf12b740dfba5f2c8",
          "headline": "마이크론은 6월 이후 40% 하락한 후에도 10년 만에 1,000달러를 39,047달러로 바꿨습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796746690,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3f672d0175e4bf2111346228c67ee1626ba6a45d016206d1a244ae7db0dc4f74",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "dc4e29ef533b95b1c278",
          "headline": "현금을 좋아하시나요? Sandisk 주식을 고려해보세요",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796744545,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e0cec0e2ae0023337642baae81ac8d66172d3202f178122f1196e9e313ba5d90",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3adc9488f16ced45caed",
          "headline": "Sandisk 주식은 12월 7일 급락 이후 매수 대상인가요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796708582,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2a6fbaa1e2438651783d36cb80e64046d024a1d5a352370b4bc1b153fa9e1338",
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
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796814734,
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
          "eventId": "34a132807f26c4a8c782",
          "headline": "Western Digital, 고객이 2031년까지 거래를 모색함에 따라 수요 둔화는 없을 것으로 예상",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796814734,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2be3b5d13cd8bca04eb7ce6c8dc7980aaea3ac872534a2f4b1e0942bdfb06784",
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
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796760567,
      "signal": "중립·확인 대기",
      "netScore": 1.05,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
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
          "eventId": "0c444fc7d5c7ffa3fb3c",
          "headline": "Arista Networks 주가는 2027년 AI 매출 70억 달러 달성 후 2.47% 하락",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796760567,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d2e31e6c3c940e44cedcf80f63966d0cbf6ef5e5dc3b0af212462698c1818a3e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b0b5abf0f6e1e813c294",
          "headline": "AMAT, ANET, EQIX 주식으로 TD Cowen의 2027년 AI 인프라 투자 최고의 아이디어 목록 선정",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796745705,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b4dd0bb8ba822abba7371d95ddd1f37bf96e814c6b59372c6ea30eecd7230205",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d28bc9c953d2922fc0d1",
          "headline": "Arista Networks, 2027년에 AI 수익이 70억 달러로 두 배 증가할 것으로 예상",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796695928,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=474cbde89208183919192a8da2ddfa456f31b89cb8203b7635f6324d8034d72f",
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
    "COHR": {
      "ticker": "COHR",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796760592,
      "signal": "주의 강화",
      "netScore": -2.87,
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
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "e0f6b079f7ad29bfb2a9",
          "headline": "COHR(Coherent) AI 광학 성장 전망에 대한 투자자의 반응",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796760592,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b9d780bdb1bda4295d42b367ad2414e3d7f370c65d597f5f7d6de509f1c73be0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3022ff8ea16f834a193d",
          "headline": "Coherent는 한 달 만에 24%의 이익을 얻었습니다. 이익을 얻겠습니까, 아니면 더 많이 사겠습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796740543,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4c504e06cd63d76f591dd571c52510625d5f78b6872ba7bfd700f3a6684692c2",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "be8d6b9bc3825c001684",
          "headline": "Digitimes에 따르면 레이저 부족은 2027년 광학 배송의 \"주요 제약\"이 될 것입니다. 이것이 바로 코히런트의 가격 결정력입니다",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796733062,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3bdc2425f7d542fa1bc5c0bfa9858ddac0baf89f66d60deeaa81acf4819040d",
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
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796800909,
      "signal": "우호적 변화",
      "netScore": 2.31,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "eventId": "15fcba00eab25a06a81b",
          "headline": "Marvell CEO Matt Murphy는 Lumentum 거래에 대한 주장을 펼치며, 통합 사업에서 주당 5달러 이상의 수익을 얻습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796800909,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1f0eb1fb3a67427bd362ca17e8603363de0bebb3d53664eb2e42e58ad52904ad",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c3a3d860509fa0b42d86",
          "headline": "Lumentum은 1년 만에 61% 상승했지만 최고치에서는 절반 수준으로 떨어졌습니다. Marvell을 구입하여 소유할 가치가 있나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796741444,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b455b4013ed30b9777c38c554c605587871d62b1b863420e76e1a41f5b048eba",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796814484,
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
          "eventId": "2125179dbffda9d15cbf",
          "headline": "GE Vernova(GEV), 베트남과 캐나다에서 가스 터빈 계약 체결",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796814484,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ce9ca718a6acfc7a29bb413e808cc876d65180e2adb13ee190a4697b2b6ad7ce",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "21f372d73f6575f51f63",
          "headline": "GE Vernova, 새로운 캐나다 발전소에 항공기 파생 장치 공급 예정",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796768102,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f47479029e2168e09d850f6d603ebef2c3cde0bf2551ea25a1d0984afb9a1e9b",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796742000.0,
      "signal": "우호적 변화",
      "netScore": 2.3,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "eventId": "329d8ce8a4ed986b66b1",
          "headline": "CEG SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1796742000.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000125/ceg-20261209.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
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
          "eventId": "b4f086dbc5f87378e6ff",
          "headline": "미국 하이퍼스케일러 원자력 오프테이크 시장은 Constellation Energy와 PSEG가 나머지 판매 가능한 공급량을 모두 보유함에 따라 2026년 79억 달러에서 2036년까지 198억 달러로 성장할 것으로 예측됩니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796657700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=80efbc1677c52e78b2f15526d36643e0ad3e1e4e3e0adbbc005d4cc685cb86dd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "VST": {
      "ticker": "VST",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796814432,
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
          "eventId": "bdca7879738aadf3ca75",
          "headline": "지금 비스트라 주식을 상승시킬 수 있는 것은 무엇입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796814432,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cd84bbac912005055fdea3571f114d17f0800562d076e5ae054998180dff1ddd",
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
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796738700,
      "signal": "중립·확인 대기",
      "netScore": 1.4,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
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
          "eventId": "c7c1e96c694254c3855a",
          "headline": "데이터 센터 인프라 관리(DCIM) 시장 예측은 2026년 36억 2천만 달러에서 2032년까지 51억 2천만 달러로 성장할 것으로 예상됩니다(ABB, Eaton, Schneider Electric, Vertiv 및 기타 25개 주요 업체 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796738700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecf8ed3473211badfde3737e420b4867a06199a60bcead748f09f869e40090e4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "59d65dc1ef70cdacc6fb",
          "headline": "데이터 센터 전력 시장 예측은 220억 8천만 달러(2026년)에서 2032년까지 389억 2천만 달러로 성장할 것입니다(ABB, Eaton, Schneider Electric, Vertiv 및 기타 20개 주요 업체 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796738460,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4118c1cb12c79703f1cb1099afe751aa99ae0b9cdbbe2996387b5d972ff41cb6",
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
      "updatedAt": 1796836730.8222735,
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
      "updatedAt": 1796836730.8222735,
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
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796788807,
      "signal": "중립·확인 대기",
      "netScore": -1.03,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "score": -1.22,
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
          "eventId": "d4802b7f129ec519f535",
          "headline": "GE Vernova에 대한 경고: Julian Mitchell에 따르면 전력 주문은 \"2027년부터 감소하기 시작할 수 있습니다\"",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796788807,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a01557a84100f09242e656712a9138732593b7c1d7704ec729e96885d610ecf0",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ad19491d437f42f432a4",
          "headline": "GPU 전력 인프라 시장 예측은 2025년 129억 4천만 달러에서 2031년까지 379억 2천만 달러로 성장할 것으로 예상되며, NVIDIA, Vertiv, Schneider Electric, Dell Technologies 및 기타 14개 주요 업체를 소개합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796753640,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=064f63ac23bc7ab78aad46717d92e3d0a075ea0e5b103ddba998bb7801899b7f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8a3d965f8652a0ba332f",
          "headline": "Vertiv, 두 번째 UAE 제조 시설 개장, 지역 PowerBar 용량 120% 증가 예상",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796742616,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ce2820daa69200aa2b5b76f3103b591219b53fbd5792b69a3b48dd1332544c55",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c7c1e96c694254c3855a",
          "headline": "데이터 센터 인프라 관리(DCIM) 시장 예측은 2026년 36억 2천만 달러에서 2032년까지 51억 2천만 달러로 성장할 것으로 예상됩니다(ABB, Eaton, Schneider Electric, Vertiv 및 기타 25개 주요 업체 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796738700,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ecf8ed3473211badfde3737e420b4867a06199a60bcead748f09f869e40090e4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "59d65dc1ef70cdacc6fb",
          "headline": "데이터 센터 전력 시장 예측은 220억 8천만 달러(2026년)에서 2032년까지 389억 2천만 달러로 성장할 것입니다(ABB, Eaton, Schneider Electric, Vertiv 및 기타 20개 주요 업체 프로파일링).",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796738460,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4118c1cb12c79703f1cb1099afe751aa99ae0b9cdbbe2996387b5d972ff41cb6",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MOD": {
      "ticker": "MOD",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796794774,
      "signal": "우호적 변화",
      "netScore": 4.9,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.05,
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
          "eventId": "763b13f0f4b807c4a025",
          "headline": "Modexus Solutions(MOD), 142억 달러 규모의 인수 계약 체결",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796794774,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fc8d704167e88aca5083f361384f304c00227baecb00150f490c2a50e59742bc",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "8d59d603390a50956268",
          "headline": "Modexus Solutions(MOD)는 수십억 달러 규모의 거래 가능성으로 9% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796794716,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=257fd2c12c75fba12f3147835262a3d2c286e7c363c3febc0f39782fbadc7f1a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "61594981529c8dd0e88d",
          "headline": "밤새 INTC 주식 슬라이드: 인텔은 Nvidia가 AI 서버 CPU 점유율을 차지할 것으로 보고 있지만 AI 에이전트가 기회를 두 배로 늘릴 수 있다고 확신합니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796790068,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=43de6704c5f5168dd53436c43f24e6549e88239836e4f88ed52559b5dc8941f1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3ad6795db84b206b18b6",
          "headline": "SpaceX CFO는 '결혼' 없이도 Tesla와 함께 미래를 봅니다. 한 투자자는 30% 프리미엄이 여전히 가능하다고 말합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796782413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=154b31f767554bf769d8fa314ea754501f91d0b9467b4fd948b312e59ee311a1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7e5f12649f67de902a7c",
          "headline": "MOD SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1796742000.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/67347/000110465926135799/tm2631533d1_8k.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "STX": {
      "ticker": "STX",
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796725598,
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
          "eventId": "e5407db22f4c38da699b",
          "headline": "Western Digital, Seagate는 한 달 동안 13%, 11% 상승했습니다. Bernstein은 \"4분기 또는 5분기 중 구매 주문\"을 보고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796725598,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=76dc72bedf32f25784791f85928b8421e002634221d79fa167efdf57a7665104",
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
      "updatedAt": 1796836730.8222735,
      "dataAsOf": 1796751000,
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
          "eventId": "6d51d112a520a292246a",
          "headline": "EMCOR의 기계 데이터 센터 판매 급증 130%: AI가 더 많은 연료를 공급할 수 있습니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796751000,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d2370673707884cf595a5e2aadb8cd054842292e83ed5bfc687ca109eaf5af2e",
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
      "updatedAt": 1796836730.8222735,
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
      "updatedAt": 1796836730.8222735,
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
