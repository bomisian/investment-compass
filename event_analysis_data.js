// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1796922759.5207603,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796844188,
      "signal": "우호적 변화",
      "netScore": 3.01,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.93,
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
          "eventId": "88e3135bb040ff012328",
          "headline": "Microsoft, Alphabet 또는 Amazon: 2027년까지 내가 소유할 유일한 클라우드 주식",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796844188,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c10dc01f32bf375520493e77af405f47195236cdc683a3e755635d520bf8e196",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a58c03fb77f3674cdd48",
          "headline": "캐나다 디지털 혁신 시장 보고서 2026-2035: 주권 AI 및 클라우드 투자 드라이브 수요, 프로파일링 CGI, OpenText, TELUS, Microsoft, Bell Canada 및 기타 주요 업체",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796831040,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e391f376d254bfa0dd7e228b1e1e5abad77e70b5133c7ba31de6a25efa2938fa",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3f4c123ca6510d69afcf",
          "headline": "AI 프로세서 시장 예측은 2025년 135억 달러에서 2032년까지 350억 달러로 성장할 것으로 예상되며, AMD, Google, Amazon Web Services, Intel, Microsoft 및 기타 주요 업체를 프로파일링하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796826960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a644d7e384a0eadd0de70382697ce17206517c8d9e0bc234bfa9c1d30240eb8b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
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
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3a832d3652ff31a74e4d",
          "headline": "MSFT SEC Form 8-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1796742000.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/789019/000119312526492053/d189247d8k.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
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
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796910602,
      "signal": "중립·확인 대기",
      "netScore": 0.07,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.1,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.72,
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
          "score": -2.97,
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
          "eventId": "9e50e2ffb0cede22893b",
          "headline": "올해 알파벳은 적자로 끝날 수도 있다. 2027년이 달라질 수 있는 이유는 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796910602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7d296140e7162caf524e176c3901d8fa93831715017cb2b67919e439006afa86",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9218cf9a84a73e2515f9",
          "headline": "Fervo Energy(FRVO)는 Google Power 거래로 인해 55% 저평가될 수 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796890376,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=879fd49a75702aea4492a689427c2f5473807270a10c32abbbfbb3f226f21c49",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "f2d8b640f3106b6d3f3f",
          "headline": "Alphabet Inc.(GOOGL)는 2027년에 구매해야 할 최고의 AI 투자 중 하나입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796856532,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c85072cffc6c6d6075419bcb4f79a20d060fa082c4024eafaa71849f1716372",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "06fab8a81f97c6fa00b8",
          "headline": "Alphabet(GOOGL), 최초로 현장 양자 거래에 착수하고 드론 배송 확대",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796854107,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=46ee05aa0df480524198f7e73f1b8cde912d7e142cedaa03755f441d072f9b43",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "88e3135bb040ff012328",
          "headline": "Microsoft, Alphabet 또는 Amazon: 2027년까지 내가 소유할 유일한 클라우드 주식",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796844188,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c10dc01f32bf375520493e77af405f47195236cdc683a3e755635d520bf8e196",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a5defae889fb6d65784d",
          "headline": "예측: 이 주식은 차세대 Broadcom이 될 수 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796837592,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=076b693cf8d4f0bbb4e800f3bb3cc0a6bcaac739227a612fd42245391f131172",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ca04812cea76f41f2aa5",
          "headline": "Google 양자 컴퓨팅 추진은 MIT 거래로 발전합니다. IBM 온덱.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796836198,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=32d5921a118237b7158d1d6f8ac54a3db5c02f735065ff46c252b2b41e0eb8e8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f5c67269e03b8a5be984",
          "headline": "Palantir 주식은 또 다른 50% 랠리 잠재력을 가지고 있습니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796835790,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5c6a93d75192f7a402f81d0ad88370d4a2889460dad1a7796008656573fdbec3",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2a5c9835dde2fe93f657",
          "headline": "Oracle, Palantir 및 Dell은 AI 성장의 차세대 물결을 탈 수 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796830634,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a3b516e102be6556c95918206c3ef907e150c33a337cae5c7daea94b32fc451a",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3f4c123ca6510d69afcf",
          "headline": "AI 프로세서 시장 예측은 2025년 135억 달러에서 2032년까지 350억 달러로 성장할 것으로 예상되며, AMD, Google, Amazon Web Services, Intel, Microsoft 및 기타 주요 업체를 프로파일링하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796826960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a644d7e384a0eadd0de70382697ce17206517c8d9e0bc234bfa9c1d30240eb8b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 17,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796905061,
      "signal": "중립·확인 대기",
      "netScore": 0.91,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.2,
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
          "score": -1.92,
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
          "eventId": "9c444f321c4612b82b46",
          "headline": "Fund Favorite Aramark가 Fortune AIQ 75에서 Nvidia, Amazon에 합류",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796905061,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=78b0a46f700265994ce78ded68077e53ac14aa6590bb90471b2bfc0945135059",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "380f9199acf8f35ea185",
          "headline": "AWS re:Invent 이후 Amazon Stock은 매수 대상이 됩니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796864522,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7deaea633d268be5af0e1895af7e3fd06046b38856480fc6514eae7062301f8b",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "88e3135bb040ff012328",
          "headline": "Microsoft, Alphabet 또는 Amazon: 2027년까지 내가 소유할 유일한 클라우드 주식",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796844188,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c10dc01f32bf375520493e77af405f47195236cdc683a3e755635d520bf8e196",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "52a6a306d33c368280c4",
          "headline": "아마존의 상승여력은 25%? Stifel은 그렇게 생각하며 그 방법은 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796835042,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4a2f888099f0474f6130db1d65a7d6a2c018e9f66c7af2d3683ef419d90213a2",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a710dd1f7432e31a9f99",
          "headline": "AI 엔지니어링 시장 예측은 2025년 189억 달러에서 2032년까지 1,401억 달러로 성장할 것입니다. Amazon Web Services, IBM, NVIDIA, Intel, Accenture 및 기타 5개 주요 업체를 프로파일링하면 됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796828400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a00b79d1195a5bd03945792092833edd5c1831744ea9b8f92f7109b9fadd1db9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3f4c123ca6510d69afcf",
          "headline": "AI 프로세서 시장 예측은 2025년 135억 달러에서 2032년까지 350억 달러로 성장할 것으로 예상되며, AMD, Google, Amazon Web Services, Intel, Microsoft 및 기타 주요 업체를 프로파일링하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796826960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a644d7e384a0eadd0de70382697ce17206517c8d9e0bc234bfa9c1d30240eb8b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796899894,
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
          "score": -1.57,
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
          "eventId": "b4bbd8e5fe0b1a168e69",
          "headline": "EU 법원, 두 건의 독점 금지 조사에서 정보 요청에 대한 Meta의 이의 제기를 기각",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796899894,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3cbaa2db71096d0b85728d1004818101b0fb545018eb4210fdb8ad49ef139163",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "ba2c9cb88a76457acca8",
          "headline": "연준의 결정 이후 주식 선물 하락 — AAPL, ADBE, AVGO 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796899527,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=60595da7884d587cf4aeaed88bae16288e4121ed751c3eb65072667f74070cd2",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9101564c828b9ac571d4",
          "headline": "Meta용 데이터센터를 구축하는데 얼마나 걸리나요? 한 개발자는 14억 9천만 달러의 부채를 발행하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796889600,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=28a9e68a17c629e7c72c71100460d1e597978a082702ef7a7a11cfa0d827c659",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3cb99a614e8dfdfd5e01",
          "headline": "Meta, WhatsApp의 라이벌 AI 보조자에 대한 제한 혐의로 영국 독점 금지 조사에 직면",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796866442,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=74026f927cbaf8080751578388a5e6d8bde661e21ce277b0dd702720c9a8379d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "5a7eefa3998c6027f19c",
          "headline": "Meta는 유럽 법원으로부터 달갑지 않은 법적 판결을 받았습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796836923,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=06614e2c5a4af5368068b5583ca76e7ea8162aa8b12f678723502c5cf7cd076c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a9dd4f244abc24e25c7e",
          "headline": "Meta가 새로운 주식을 판매하면 Meta Stock은 어떻게 되나요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796835888,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=968920a40d69e6a8ea3d6c5902e738deed77e466cbf0681fe087b1dffc91e65a",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c7fdc8e120a5fea4a196",
          "headline": "Meta는 WhatsApp에서 경쟁 AI 도구를 억제한 후 영국 독점 금지 조사를 실시합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796835043,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0a204e891ccdaf6f67c44fccb2fcff1aedb3fd69ec704dc3d70e569e90d8b7e4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796901047,
      "signal": "중립·확인 대기",
      "netScore": -1.54,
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
          "eventId": "99944246b424adde36c1",
          "headline": "Nvidia와 Apple 공급업체가 AI 붐을 타면서 TSMC 매출이 거의 64% 증가했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796901047,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4f086890dfd480d1497ba733e5737e92ac2511e54ab1ca35f45be60cd76a9dbd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3d8114a8ceaf150344aa",
          "headline": "Apple Inc.(AAPL)가 비싼 평가에도 불구하고 억만장자 투자자를 유치하는 이유는 무엇입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796856598,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ba1e7e76a92a3ade32dc323e8b419b8e8cb6edaf988bb2ab3dec1a9a28425d1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "476d736a3c3763dd9210",
          "headline": "EU 법원이 20억 달러의 벌금 항소를 심리함에 따라 Apple 주가가 하락했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796840256,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=430e9938a94ad95ee76b5a0c84d0837c80b494db7282323e3bb9844715dcf1e0",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "e5730495c515689d1314",
          "headline": "Apple, 20억 달러 규모의 규제 타격에 반발",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796827797,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fd5e356d7c31d1cffd0fd9c0785ce06e6073db74fb580406c767414c6907e897",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796910002,
      "signal": "주의 강화",
      "netScore": -6.86,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 1.57,
          "level": "우호적"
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
          "score": -4.55,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.32,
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
          "eventId": "7e91a567e5e3e4347f74",
          "headline": "SpaceX는 이 AI 주식을 엄청난 승자로 만들 수도 있습니다. (힌트: Tesla가 아닙니다)",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796910002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5ac31ed8991906c790b30c3ac9b425515a9ecbb023cb81918a0ca64499ef73e8",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a0746393da50eb70facc",
          "headline": "의견: Colin Rusch에 따르면 Tesla는 \"낮은 300대를 재검토한 다음 거래를 성사시킬 수 있습니다\". 정말?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796895472,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca10aaf626777351521d884a0b23802016829148d5727e33ccfc0491e2ec2a3a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "aeb1a46180e3fd2dc479",
          "headline": "Deutsche Bank는 죽은 Tesla 거래에서 SpaceX 주식이 승리하는 것을 봅니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796878980,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fa9ef4883a61c49ea17744b0357bdb088208e44b579bb0a0cb5aed6b0e8535ef",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "d76845c187bfc4a5499f",
          "headline": "BTC, COIN, MSTR, ASST, HOOD Jump: Google 연구에 따르면 비트코인 ​​양자 위협에는 아직 개발되지 않은 13개의 기계가 필요하다고 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796866012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f1a007cfb588f4dd094ab246a6e8f3905fbf01963656d1529ae5ad6264ead37d",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7fb30b6657791c8b25bb",
          "headline": "독일, 2027년 1분기 이전 머스크의 일정보다 앞서 '며칠' 내에 Tesla 지원 운전에 대한 EU 승인의 '좋은 기회' 확인",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796837858,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4f71550d498c6f9158a0d8522d86af11904ad83ed037c38a670500a09d617e0a",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "be1b9aeef2ca09725e75",
          "headline": "합병 없음, 문제 없음: SpaceX는 '팔길이'에서도 Tesla와 협력할 것이라고 CFO는 말합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796830908,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d29dd546755feea169ed67f163b414e7e489dd92e7de8d7c1ea264228998adf3",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796830634,
      "signal": "중립·확인 대기",
      "netScore": 0.56,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "eventId": "2a5c9835dde2fe93f657",
          "headline": "Oracle, Palantir 및 Dell은 AI 성장의 차세대 물결을 탈 수 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796830634,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a3b516e102be6556c95918206c3ef907e150c33a337cae5c7daea94b32fc451a",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796899201,
      "signal": "우호적 변화",
      "netScore": 2.8,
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
          "eventId": "f11a6053d6eb04f18989",
          "headline": "Salesforce의 매각은 Agentic AI 붐에 앞서 구매 기회입니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796899201,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3294231808a4561c8778e20841e3a75ac6b3b91f2ff551de573da3b83922010e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796795935,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796909312,
      "signal": "우호적 변화",
      "netScore": 6.57,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 3.15,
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
          "eventId": "9dc4f4a3d384521f8442",
          "headline": "현재의 나스닥 종합: 인플레이션과 AI 자금조달 불안으로 인해 기술에 대한 두려움이 커지고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796909312,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f2d44af4030e8dca21ec34dc98ce271aad8e0f62bb96e55fc7940115d9bd7cdc",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "cb1883b45898c51d4811",
          "headline": "마이크로소프트의 지출 경고로 월스트리트가 다시 우려를 표했다. 투자자들은 이전에도 이 피벗을 본 적이 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796908770,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb72c0d9bf8eee12130d2c5c83d1a4715ac6a49fbd29d62c58bf634eee19161c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "3335b2af92649a1fc453",
          "headline": "Taiwan Semiconductor Manufacturing Company Limited, 2026년 11월 순수익 NT$5,619.1억 보고",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796907512,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=126e89637357b307d146aca669937520a27edcbf9c00a66c2bf83a63a2bfa553",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "9c444f321c4612b82b46",
          "headline": "Fund Favorite Aramark가 Fortune AIQ 75에서 Nvidia, Amazon에 합류",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796905061,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=78b0a46f700265994ce78ded68077e53ac14aa6590bb90471b2bfc0945135059",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "99944246b424adde36c1",
          "headline": "Nvidia와 Apple 공급업체가 AI 붐을 타면서 TSMC 매출이 거의 64% 증가했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796901047,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4f086890dfd480d1497ba733e5737e92ac2511e54ab1ca35f45be60cd76a9dbd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9101564c828b9ac571d4",
          "headline": "Meta용 데이터센터를 구축하는데 얼마나 걸리나요? 한 개발자는 14억 9천만 달러의 부채를 발행하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796889600,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=28a9e68a17c629e7c72c71100460d1e597978a082702ef7a7a11cfa0d827c659",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "81f75c5b5e5874280a23",
          "headline": "GE Vernova는 2027년 말까지 체결 대기 ​​중인 주문량이 2,500억 달러에 달할 것으로 예상합니다. 이것이 주식에 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796889001,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1c8c0ccc3ebe7a5575db6c506a5055d92bc4156dab134cef664ab3cc806004b5",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "bcf144957958e00f27aa",
          "headline": "Broadcom CEO Hock Tan이 AI 투자자들에게 좋은 소식을 전했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796885462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cca3206f1ca7352292f48effbc9c4a1bd45889a89da818ffc4da423d2d468e2d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "db9ab8d8936a8f70eb1d",
          "headline": "Cathie Wood의 ARK 투자로 XE, BEAM, CRSP, KTOS 주식 두 배 증가 — AMD, NVDA, PLTR, SHOP 오프로드",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796885435,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=24dc7a740d2399b8abdef18d8a4b1d6b95bde21264cc6dee1cb2629b94624e96",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "945ebe888e8f5736798e",
          "headline": "'또 다른 엔비디아 사기' 폭로: Uber 공동 창립자 Travis Kalanick이 Mellanox 중국 거래 주장을 반박하고 미국 칩 수출 통제가 2022년에 시작되었다고 말합니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796862607,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=86ed415d3b6e533bd1870ddb1506db63b7891799b9b242cc861197519440f42f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "3d8114a8ceaf150344aa",
          "headline": "Apple Inc.(AAPL)가 비싼 평가에도 불구하고 억만장자 투자자를 유치하는 이유는 무엇입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796856598,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ba1e7e76a92a3ade32dc323e8b419b8e8cb6edaf988bb2ab3dec1a9a28425d1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "f2d8b640f3106b6d3f3f",
          "headline": "Alphabet Inc.(GOOGL)는 2027년에 구매해야 할 최고의 AI 투자 중 하나입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796856532,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c85072cffc6c6d6075419bcb4f79a20d060fa082c4024eafaa71849f1716372",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 2,
      "unverifiedEvidenceCount": 48,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMD": {
      "ticker": "AMD",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796909312,
      "signal": "우호적 변화",
      "netScore": 4.89,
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
          "score": -3.32,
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
          "eventId": "9dc4f4a3d384521f8442",
          "headline": "현재의 나스닥 종합: 인플레이션과 AI 자금조달 불안으로 인해 기술에 대한 두려움이 커지고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796909312,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f2d44af4030e8dca21ec34dc98ce271aad8e0f62bb96e55fc7940115d9bd7cdc",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "cb1883b45898c51d4811",
          "headline": "마이크로소프트의 지출 경고로 월스트리트가 다시 우려를 표했다. 투자자들은 이전에도 이 피벗을 본 적이 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796908770,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb72c0d9bf8eee12130d2c5c83d1a4715ac6a49fbd29d62c58bf634eee19161c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "9d1ea210d7432eea8d39",
          "headline": "AMD는 AI 칩 수요가 공급에 따라 결정되며 2027년에도 여전히 80% 이상의 성장을 예상한다고 밝혔습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796908730,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=461708fc3f16a3daf00111587d2db77e303d21d4e0895f4ae272e17202198e70",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3335b2af92649a1fc453",
          "headline": "Taiwan Semiconductor Manufacturing Company Limited, 2026년 11월 순수익 NT$5,619.1억 보고",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796907512,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=126e89637357b307d146aca669937520a27edcbf9c00a66c2bf83a63a2bfa553",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "9c444f321c4612b82b46",
          "headline": "Fund Favorite Aramark가 Fortune AIQ 75에서 Nvidia, Amazon에 합류",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796905061,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=78b0a46f700265994ce78ded68077e53ac14aa6590bb90471b2bfc0945135059",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "9101564c828b9ac571d4",
          "headline": "Meta용 데이터센터를 구축하는데 얼마나 걸리나요? 한 개발자는 14억 9천만 달러의 부채를 발행하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796889600,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=28a9e68a17c629e7c72c71100460d1e597978a082702ef7a7a11cfa0d827c659",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "81f75c5b5e5874280a23",
          "headline": "GE Vernova는 2027년 말까지 체결 대기 ​​중인 주문량이 2,500억 달러에 달할 것으로 예상합니다. 이것이 주식에 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796889001,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1c8c0ccc3ebe7a5575db6c506a5055d92bc4156dab134cef664ab3cc806004b5",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "bcf144957958e00f27aa",
          "headline": "Broadcom CEO Hock Tan이 AI 투자자들에게 좋은 소식을 전했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796885462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cca3206f1ca7352292f48effbc9c4a1bd45889a89da818ffc4da423d2d468e2d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "db9ab8d8936a8f70eb1d",
          "headline": "Cathie Wood의 ARK 투자로 XE, BEAM, CRSP, KTOS 주식 두 배 증가 — AMD, NVDA, PLTR, SHOP 오프로드",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796885435,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=24dc7a740d2399b8abdef18d8a4b1d6b95bde21264cc6dee1cb2629b94624e96",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3d8114a8ceaf150344aa",
          "headline": "Apple Inc.(AAPL)가 비싼 평가에도 불구하고 억만장자 투자자를 유치하는 이유는 무엇입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796856598,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ba1e7e76a92a3ade32dc323e8b419b8e8cb6edaf988bb2ab3dec1a9a28425d1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "f2d8b640f3106b6d3f3f",
          "headline": "Alphabet Inc.(GOOGL)는 2027년에 구매해야 할 최고의 AI 투자 중 하나입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796856532,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c85072cffc6c6d6075419bcb4f79a20d060fa082c4024eafaa71849f1716372",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "57f1d1a9e7458e1c32a1",
          "headline": "AMD, Broadcom 또는 Nvidia: 2027년에 가장 좋은 AI 칩 주식은 무엇입니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796849401,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7626345780be9d4580e8a0ccee2eb1ece1510849148c2b19d311a5c97e07078a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 37,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796904989,
      "signal": "주의 강화",
      "netScore": -7.9,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.35,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -0.87,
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
          "score": -3.32,
          "level": "주의"
        },
        "shortTermMomentum": {
          "label": "단기 뉴스 모멘텀",
          "score": -3.32,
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
          "eventId": "bf2143fb5c403294ee01",
          "headline": "Broadcom은 Google의 '더 많은 것을 요구'함으로써 이익을 얻을 수 있다고 Citi는 말하며 AVGO 주식을 2027년 최고의 칩 선택으로 지정했습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796904989,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=427085622d35e327a06168c7f50bd1524d342ff9377fba9c9b691a19e1dcce04",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ba2c9cb88a76457acca8",
          "headline": "연준의 결정 이후 주식 선물 하락 — AAPL, ADBE, AVGO 집중",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796899527,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=60595da7884d587cf4aeaed88bae16288e4121ed751c3eb65072667f74070cd2",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "823b18a8faea1622de78",
          "headline": "Michael Burry는 Nvidia의 Pay-Later 미스터리에서 자신의 용의자를 지목합니다. Gene Munster는 10-Q A를 '물질적 긍정'이라고 부릅니다.",
          "eventLabel": "실적 발표",
          "publishedAt": 1796886471,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d26cf69ccc6124aaf1e26035f37b1c863337028097b155c4e3bbd962facaf350",
          "factorChanges": {
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "db9ab8d8936a8f70eb1d",
          "headline": "Cathie Wood의 ARK 투자로 XE, BEAM, CRSP, KTOS 주식 두 배 증가 — AMD, NVDA, PLTR, SHOP 오프로드",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796885435,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=24dc7a740d2399b8abdef18d8a4b1d6b95bde21264cc6dee1cb2629b94624e96",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d76845c187bfc4a5499f",
          "headline": "BTC, COIN, MSTR, ASST, HOOD Jump: Google 연구에 따르면 비트코인 ​​양자 위협에는 아직 개발되지 않은 13개의 기계가 필요하다고 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796866012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f1a007cfb588f4dd094ab246a6e8f3905fbf01963656d1529ae5ad6264ead37d",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "57f1d1a9e7458e1c32a1",
          "headline": "AMD, Broadcom 또는 Nvidia: 2027년에 가장 좋은 AI 칩 주식은 무엇입니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796849401,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7626345780be9d4580e8a0ccee2eb1ece1510849148c2b19d311a5c97e07078a",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a5defae889fb6d65784d",
          "headline": "예측: 이 주식은 차세대 Broadcom이 될 수 있습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796837592,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=076b693cf8d4f0bbb4e800f3bb3cc0a6bcaac739227a612fd42245391f131172",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "49154b94d51827e96714",
          "headline": "Apple은 Synopsys의 이름 없는 AI 고객이 될 수 있다고 Citi는 말합니다: 'SNPS를 압박하는 IP 문제는 우리 뒤에 있습니다'",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796829335,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=073ab2aa646e4e318efc6fa4e9810a89ad45839b7bc3851bff02058b7153c420",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2266a84fc1919254ed3f",
          "headline": "AI 오디오 및 비디오 SoC 시장 전망은 2025년 114억 달러에서 2032년까지 1,600억 달러로 성장할 것입니다. Qualcomm, MediaTek, Ambarella, Broadcom 및 기타 16개 주요 업체 프로파일링",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796827080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f10f614f60cf19354cf9c46a3cd4d2d62e679bee9f125b59b2385760bf1be935",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
          "eventId": "424fd4763169533f8239",
          "headline": "AVGO SEC Form 8-K 공식 제출",
          "eventLabel": "매출",
          "publishedAt": 1796742000.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000089/avgo-20261209.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 12,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796845739,
      "signal": "중립·확인 대기",
      "netScore": 0.22,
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
          "eventId": "7c110ef3fb0cef446e19",
          "headline": "어플라이드 머티어리얼즈 vs. 퀄컴: 2027년에는 어느 주식을 사는 것이 더 나을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796845739,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=406cbd8c0a69094d5f51e2c2a8f70a43da43cd1e964070c11833ff222af7263d",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2266a84fc1919254ed3f",
          "headline": "AI 오디오 및 비디오 SoC 시장 전망은 2025년 114억 달러에서 2032년까지 1,600억 달러로 성장할 것입니다. Qualcomm, MediaTek, Ambarella, Broadcom 및 기타 16개 주요 업체 프로파일링",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796827080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f10f614f60cf19354cf9c46a3cd4d2d62e679bee9f125b59b2385760bf1be935",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796856181,
      "signal": "중립·확인 대기",
      "netScore": -1.12,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "score": -1.4,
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
          "eventId": "e3fc1440764eed9b1a02",
          "headline": "Arm 대 Western Digital: 2027년에 어느 주식을 매수하는 것이 더 나은가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796856181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=28d1799706c5cdf2166252a075c5bfbf8ac0479f7721f8fffb3d17adf6e9bf41",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "be1b9aeef2ca09725e75",
          "headline": "합병 없음, 문제 없음: SpaceX는 '팔길이'에서도 Tesla와 협력할 것이라고 CFO는 말합니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796830908,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d29dd546755feea169ed67f163b414e7e489dd92e7de8d7c1ea264228998adf3",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MRVL": {
      "ticker": "MRVL",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796888290,
      "signal": "우호적 변화",
      "netScore": 5.81,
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
          "eventId": "83432061f6e3cb4fa382",
          "headline": "Morningstar는 AVGO, MRVL, AMAT 주식의 가치를 확인합니다: '통신 서비스 및 기술이 가장 저평가되어 있습니다'",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796888290,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e4becf451035eb89147df1783482a964ab023cc4793531f4f69cb5e28354fb40",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7d2dee21e45386b7ecf6",
          "headline": "Marvell의 CEO: Lumentum 거래에서 2030년의 “110억 개가 시너지 효과의 숫자입니다.” 크레이머는 회의적이었다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796853736,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a92ec25a6c59c86fe53929129f9f3149c3b611e0e98f1fcf614a4428d85fb8e7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "e746a5c612b3cb47b636",
          "headline": "Marvell CEO, 1,150억 달러 Lumentum 메가 딜로 EPS 40달러 급여일에 베팅",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796848910,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5a9fd0638173a719ce3c9114d131e1ff11cbd7eb8072b496af31887d5d1cdffb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4f1714e8678f8446f0d1",
          "headline": "Marvell Technology, 2028년까지 AI 성장 확인하고 110억 달러 규모의 Lumentum 거래 시너지 효과 방어",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796843547,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=47e3c41d9eb34da8739c55e14973200d2cadf06cf608a505aae5ef9514d29ea0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "42deaa7f0e2f2972fce3",
          "headline": "92달러에 Marvell 주식 1,000주를 구입한 60세의 CEO Matt Murphy가 Jim Cramer에게 Lumentum 거래를 옹호한 후 주가가 3% 상승하는 것을 보았습니다. 그의 이익이 얼마나 증가했는지는 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796831816,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f36cc3dd1de0130276fff05e303c037ad7431d7a7d248dd431a450d8b41e49a1",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9af49a938c2bfd8a40f2",
          "headline": "92달러에 Marvell 주식 1,000주를 구입한 60세의 CEO Matt Murphy가 Jim Cramer에게 Lumentum 거래를 옹호한 후 주가가 3% 상승하는 것을 보았습니다. 그의 이익이 얼마나 증가했는지는 다음과 같습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796831816,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f36cc3dd1de0130276fff05e303c037ad7431d7a7d248dd431a450d8b41e49a1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3c0f47a835e0355fe1b1",
          "headline": "CEO가 Mad Money에 대한 Lumentum 거래를 옹호하면서 Marvell은 3% 상승했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796829511,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=64f17abf0bbf731f0b27c514bf0bcbb89da9b41baa253f59352f1bdabf6cce46",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796854355,
      "signal": "우호적 변화",
      "netScore": 2.24,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.97,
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
          "score": -2.27,
          "level": "주의"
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
          "eventId": "2b01fb95981639cee42a",
          "headline": "인텔은 AI CPU 수요 급증을 보고 있지만 공급 제약으로 인해 2027년 성장이 위협받고 있습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796854355,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=eba15118ef1a9b7d7a04d95e77e06a09dd86d17318f48d6b2c1f9bcfd61fa729",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a710dd1f7432e31a9f99",
          "headline": "AI 엔지니어링 시장 예측은 2025년 189억 달러에서 2032년까지 1,401억 달러로 성장할 것입니다. Amazon Web Services, IBM, NVIDIA, Intel, Accenture 및 기타 5개 주요 업체를 프로파일링하면 됩니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796828400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a00b79d1195a5bd03945792092833edd5c1831744ea9b8f92f7109b9fadd1db9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "3f4c123ca6510d69afcf",
          "headline": "AI 프로세서 시장 예측은 2025년 135억 달러에서 2032년까지 350억 달러로 성장할 것으로 예상되며, AMD, Google, Amazon Web Services, Intel, Microsoft 및 기타 주요 업체를 프로파일링하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796826960,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a644d7e384a0eadd0de70382697ce17206517c8d9e0bc234bfa9c1d30240eb8b",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796907512,
      "signal": "우호적 변화",
      "netScore": 4.19,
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
          "eventId": "3335b2af92649a1fc453",
          "headline": "Taiwan Semiconductor Manufacturing Company Limited, 2026년 11월 순수익 NT$5,619.1억 보고",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796907512,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=126e89637357b307d146aca669937520a27edcbf9c00a66c2bf83a63a2bfa553",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "99944246b424adde36c1",
          "headline": "Nvidia와 Apple 공급업체가 AI 붐을 타면서 TSMC 매출이 거의 64% 증가했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796901047,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4f086890dfd480d1497ba733e5737e92ac2511e54ab1ca35f45be60cd76a9dbd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "45451089d6d8f0ba92ab",
          "headline": "TSMC, AI 칩 수요 지속 속에 11월 매출 전년 동기 대비 63.5% 증가 보고",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796900173,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7805987964c52994b31f5a6316799173c129c4ea4a2b6161996fe25b0dd0d2ec",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1ce2a91093a9fa8e9296",
          "headline": "TSM SEC Form 6-K 공식 제출",
          "eventLabel": "중요사항 공시",
          "publishedAt": 1796828400.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000870/tsm-revenue20261210.htm",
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
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796766057,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMAT": {
      "ticker": "AMAT",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796888290,
      "signal": "주의 강화",
      "netScore": -5.03,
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
          "score": -2.27,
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
          "eventId": "83432061f6e3cb4fa382",
          "headline": "Morningstar는 AVGO, MRVL, AMAT 주식의 가치를 확인합니다: '통신 서비스 및 기술이 가장 저평가되어 있습니다'",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796888290,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e4becf451035eb89147df1783482a964ab023cc4793531f4f69cb5e28354fb40",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "07385e5dc15a09a740f9",
          "headline": "어플라이드 머티리얼즈 vs. SK하이닉스: 2027년에는 어느 기술주를 매수하는 것이 더 나을까요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796853002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4882803fae56faf0170b3e993766c01f5fa39e448ae0855f9f489ebb252bf5de",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7c110ef3fb0cef446e19",
          "headline": "어플라이드 머티어리얼즈 vs. 퀄컴: 2027년에는 어느 주식을 사는 것이 더 나을까요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796845739,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=406cbd8c0a69094d5f51e2c2a8f70a43da43cd1e964070c11833ff222af7263d",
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
    "LRCX": {
      "ticker": "LRCX",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796825151,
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
          "eventId": "f91aa741b92372576d78",
          "headline": "TD Cowen의 500달러 목표는 Applied Materials의 매각이 너무 심했다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796825151,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5e110d74034777029cf3c4f31c720233051b72233f192a7700cba93ae9dfae66",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796825151,
      "signal": "중립·확인 대기",
      "netScore": -0.7,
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
          "eventId": "f91aa741b92372576d78",
          "headline": "TD Cowen의 500달러 목표는 Applied Materials의 매각이 너무 심했다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796825151,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5e110d74034777029cf3c4f31c720233051b72233f192a7700cba93ae9dfae66",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MU": {
      "ticker": "MU",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796909312,
      "signal": "우호적 변화",
      "netScore": 10,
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
          "eventId": "9dc4f4a3d384521f8442",
          "headline": "현재의 나스닥 종합: 인플레이션과 AI 자금조달 불안으로 인해 기술에 대한 두려움이 커지고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796909312,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f2d44af4030e8dca21ec34dc98ce271aad8e0f62bb96e55fc7940115d9bd7cdc",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "cb1883b45898c51d4811",
          "headline": "마이크로소프트의 지출 경고로 월스트리트가 다시 우려를 표했다. 투자자들은 이전에도 이 피벗을 본 적이 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796908770,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=fb72c0d9bf8eee12130d2c5c83d1a4715ac6a49fbd29d62c58bf634eee19161c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "3335b2af92649a1fc453",
          "headline": "Taiwan Semiconductor Manufacturing Company Limited, 2026년 11월 순수익 NT$5,619.1억 보고",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796907512,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=126e89637357b307d146aca669937520a27edcbf9c00a66c2bf83a63a2bfa553",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "79002ec98cf18713f204",
          "headline": "Micron 주식을 할인된 가격으로 소유하고 싶으십니까?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1796906855,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5c7d0d5884cf464011e1da95a2b60bc72e66f53fec6f0d3682347fc91bfdf3e9",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "9c444f321c4612b82b46",
          "headline": "Fund Favorite Aramark가 Fortune AIQ 75에서 Nvidia, Amazon에 합류",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796905061,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=78b0a46f700265994ce78ded68077e53ac14aa6590bb90471b2bfc0945135059",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "9101564c828b9ac571d4",
          "headline": "Meta용 데이터센터를 구축하는데 얼마나 걸리나요? 한 개발자는 14억 9천만 달러의 부채를 발행하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796889600,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=28a9e68a17c629e7c72c71100460d1e597978a082702ef7a7a11cfa0d827c659",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "81f75c5b5e5874280a23",
          "headline": "GE Vernova는 2027년 말까지 체결 대기 ​​중인 주문량이 2,500억 달러에 달할 것으로 예상합니다. 이것이 주식에 의미하는 바는 다음과 같습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796889001,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=1c8c0ccc3ebe7a5575db6c506a5055d92bc4156dab134cef664ab3cc806004b5",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "bcf144957958e00f27aa",
          "headline": "Broadcom CEO Hock Tan이 AI 투자자들에게 좋은 소식을 전했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796885462,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cca3206f1ca7352292f48effbc9c4a1bd45889a89da818ffc4da423d2d468e2d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "e1c368efa6842babee14",
          "headline": "마이크론: 이 가격이면 2년 동안의 호황과 계약 바닥권을 구매하는 것입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796860948,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=71e85cf4bbd7cdb9495b2d5a744db1beb01c11ae5a320b3940ed28c5d05c71a4",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "3d8114a8ceaf150344aa",
          "headline": "Apple Inc.(AAPL)가 비싼 평가에도 불구하고 억만장자 투자자를 유치하는 이유는 무엇입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796856598,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6ba1e7e76a92a3ade32dc323e8b419b8e8cb6edaf988bb2ab3dec1a9a28425d1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "f2d8b640f3106b6d3f3f",
          "headline": "Alphabet Inc.(GOOGL)는 2027년에 구매해야 할 최고의 AI 투자 중 하나입니까?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796856532,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2c85072cffc6c6d6075419bcb4f79a20d060fa082c4024eafaa71849f1716372",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "4f1714e8678f8446f0d1",
          "headline": "Marvell Technology, 2028년까지 AI 성장 확인하고 110억 달러 규모의 Lumentum 거래 시너지 효과 방어",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796843547,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=47e3c41d9eb34da8739c55e14973200d2cadf06cf608a505aae5ef9514d29ea0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 35,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796834451,
      "signal": "우호적 변화",
      "netScore": 9.8,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 2.45,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 4.9,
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
          "score": 2.45,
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
          "eventId": "83dac321a41f316fde9b",
          "headline": "RBC가 메모리 공급 과잉 위험이 \"제한적\"이라고 말함에 따라 Sandisk 3% 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796834451,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2b5d2cc3b594460754641e06b65d8cb4a85cde1819f3a53e81be0897decb808f",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "fd5a6ad452cfffc0911e",
          "headline": "Sandisk의 CFO: 계약 플로어는 \"매년 최소 80%의 총 이익\"을 제공합니다. 시장은 그것을 사지 않는다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796826993,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bce143c8226e2bd5e9b4b050919efce9408d7a206bb2564d2092b09ee5f36f41",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bed7b056aea54157d7df",
          "headline": "Sandisk CEO: “작년에 NAND 프로젝트를 발표한 사람을 본 적이 없습니다.” 공급이 부족함",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796823384,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=07b2fdab7c279a081caf15fa8113ef795f7d79ae086ae6d91faaea9b9a19fc43",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796856181,
      "signal": "우호적 변화",
      "netScore": 2.23,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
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
          "score": -0.7,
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
          "eventId": "e3fc1440764eed9b1a02",
          "headline": "Arm 대 Western Digital: 2027년에 어느 주식을 매수하는 것이 더 나은가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796856181,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=28d1799706c5cdf2166252a075c5bfbf8ac0479f7721f8fffb3d17adf6e9bf41",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fd5a6ad452cfffc0911e",
          "headline": "Sandisk의 CFO: 계약 플로어는 \"매년 최소 80%의 총 이익\"을 제공합니다. 시장은 그것을 사지 않는다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796826993,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bce143c8226e2bd5e9b4b050919efce9408d7a206bb2564d2092b09ee5f36f41",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796760567,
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "COHR": {
      "ticker": "COHR",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796858298,
      "signal": "주의 강화",
      "netScore": -3.57,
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
          "eventId": "30b22576bc47f5c0efff",
          "headline": "Coherent Corp.(COHR)이 반도체 공급망의 필수 구성요소가 되는 이유는 무엇입니까?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1796858298,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=630503771b7f179b4595d1b0f98e23ee24a4f1e4d398f05a9b48d41bc6d876b5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796853736,
      "signal": "우호적 변화",
      "netScore": 9.68,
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
          "score": 2.62,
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
          "eventId": "7d2dee21e45386b7ecf6",
          "headline": "Marvell의 CEO: Lumentum 거래에서 2030년의 “110억 개가 시너지 효과의 숫자입니다.” 크레이머는 회의적이었다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796853736,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a92ec25a6c59c86fe53929129f9f3149c3b611e0e98f1fcf614a4428d85fb8e7",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e746a5c612b3cb47b636",
          "headline": "Marvell CEO, 1,150억 달러 Lumentum 메가 딜로 EPS 40달러 급여일에 베팅",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796848910,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5a9fd0638173a719ce3c9114d131e1ff11cbd7eb8072b496af31887d5d1cdffb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4f1714e8678f8446f0d1",
          "headline": "Marvell Technology, 2028년까지 AI 성장 확인하고 110억 달러 규모의 Lumentum 거래 시너지 효과 방어",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796843547,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=47e3c41d9eb34da8739c55e14973200d2cadf06cf608a505aae5ef9514d29ea0",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "42deaa7f0e2f2972fce3",
          "headline": "92달러에 Marvell 주식 1,000주를 구입한 60세의 CEO Matt Murphy가 Jim Cramer에게 Lumentum 거래를 옹호한 후 주가가 3% 상승하는 것을 보았습니다. 그의 이익이 얼마나 증가했는지는 다음과 같습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1796831816,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f36cc3dd1de0130276fff05e303c037ad7431d7a7d248dd431a450d8b41e49a1",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9af49a938c2bfd8a40f2",
          "headline": "92달러에 Marvell 주식 1,000주를 구입한 60세의 CEO Matt Murphy가 Jim Cramer에게 Lumentum 거래를 옹호한 후 주가가 3% 상승하는 것을 보았습니다. 그의 이익이 얼마나 증가했는지는 다음과 같습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796831816,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f36cc3dd1de0130276fff05e303c037ad7431d7a7d248dd431a450d8b41e49a1",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "3c0f47a835e0355fe1b1",
          "headline": "CEO가 Mad Money에 대한 Lumentum 거래를 옹호하면서 Marvell은 3% 상승했습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796829511,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=64f17abf0bbf731f0b27c514bf0bcbb89da9b41baa253f59352f1bdabf6cce46",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "9a6d636e4ebeb71989e2",
          "headline": "Lumentum (LITE) 주식은 모든 주식 거래가 가까워짐에 따라 할인이 될 수 있습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796825547,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=6f79b0d2e149d848ac5b1cfc11b27bdb0d2a3400b0571fd48479ca11a022cb95",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796822881,
      "signal": "중립·확인 대기",
      "netScore": 1.12,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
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
          "eventId": "aaadc91fbf78e5fa7201",
          "headline": "Bloom Energy 대 GE Vernova: 여기서 어느 AI 전력주가 더 나은 방향을 가지고 있습니까?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1796822881,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2abb996466fcce9d0052ab48f61ec2b657237b351e8046dd7acc177bdf95ed58",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "6d53461ea0f48c3798f8",
          "headline": "GE Vernova, 일본과 캐나다에서 가스 터빈 계약 체결, 글로벌 전력 입지 확대",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796818496,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bc5f870adefc54f9ed134f3a72cbe3d84676d85780358e720debd5a8d6b8ae50",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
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
          "eventId": "ad89ae0b90cfe20731e7",
          "headline": "GE Vernova, 일본 Kyushu Electric Power의 Shin Oita 화력발전소에 3개의 7F.04 가스 터빈 공급",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1796796840,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a3008589404593b47bd526227cd297dbcd66c680790e07e88f8d2c373e04a976",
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796742000.0,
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
        }
      ],
      "confirmedEvidenceCount": 1,
      "unverifiedEvidenceCount": 0,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "VST": {
      "ticker": "VST",
      "updatedAt": 1796922759.5207603,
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
      "updatedAt": 1796922759.5207603,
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
      "updatedAt": 1796922759.5207603,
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
      "updatedAt": 1796922759.5207603,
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
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796841360,
      "signal": "중립·확인 대기",
      "netScore": -0.21,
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
          "eventId": "95c26da0b878695b8c7b",
          "headline": "데이터 센터 냉각 시장 예측은 2026년 197억 8천만 달러에서 2032년까지 388억 3천만 달러로 성장할 것입니다. Schneider Electric, Vertiv, Johnson Controls, STULZ, Rittal 및 기타 38개 주요 업체 프로파일링",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1796841360,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=929ac04278e1d681a9b2474c900136be45c930fe5fe1b3e5365d8f6965afdc4d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 4,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MOD": {
      "ticker": "MOD",
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796794774,
      "signal": "우호적 변화",
      "netScore": 6.3,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.4,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 3.15,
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
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
      "updatedAt": 1796922759.5207603,
      "dataAsOf": 1796833294,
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
          "eventId": "8264557c32a046da97a2",
          "headline": "Morgan Stanley의 620달러 목표는 Western Digital의 매각이 너무 멀리 갔다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1796833294,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=5e43cf40921e2d6f205f73b77d0178255b8788494a9f07b7e1594178d9204d24",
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
      "updatedAt": 1796922759.5207603,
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
      "updatedAt": 1796922759.5207603,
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
      "updatedAt": 1796922759.5207603,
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
