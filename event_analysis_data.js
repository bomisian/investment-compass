// 자동 생성 파일 - 중요 뉴스의 기업분석 반영
const EVENT_ANALYSIS_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1797413150.5884416,
  "records": {
    "MSFT": {
      "ticker": "MSFT",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797355620,
      "signal": "우호적 변화",
      "netScore": 4.75,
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
          "eventId": "cbb770d0ebf8a351e172",
          "headline": "태국 디지털 혁신 시장 전망은 2025년 100억 3천만 달러에서 2034년까지 216억 4천만 달러로 성장할 것입니다(Profiling Accenture, Microsoft, Amazon Web Services 및 기타 6개 주요 업체)",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca97ddf076851fee384db3f56c62c82d5bda7d25e86c38e2e3247c0ea6a55ea1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "61488339d64f9ec13256",
          "headline": "의료 분야 AI 시장 예측은 2025년 351억 달러에서 2034년까지 5,721억 2천만 달러로 성장할 것으로 Microsoft, Google, NVIDIA 및 기타 주요 업체를 프로파일링함",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1ddb3255aecf51ed5c6ffdefb145a5d6b2d76eb0c18493e9da76b34c6750e88",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7f71553b254f72e842eb",
          "headline": "Apple Inks 최초의 해상 풍력 거래, Microsoft, Alphabet 및 Amazon에 이어",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797273975,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=028ce14b48e9ed84d39db663e3d98e6028ad2a638ef831014fb0607a1cfd5ea2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "de2f0da4710c72e78d2f",
          "headline": "Arista Networks는 JPMorgan이 $270 목표로 애널리스트 포커스 목록에 추가함에 따라 4% 상승합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797262489,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4d3d55fa5cb6e48684f1d3358363aa066c838a681eba4c715b8037ea94f8a0cc",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 7,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797401007,
      "signal": "중립·확인 대기",
      "netScore": -1.48,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.92,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 2.1,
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
          "score": -0.88,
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
          "eventId": "7b52cfac432c9ca47fde",
          "headline": "MSFT, GOOGL, CAT, MDLZ, BAC, SCHW: 분석가는 월스트리트가 2027년에 할인된 6개의 우량 기업을 간과하고 있다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797401007,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=06652170421ef67aca89b2e6802424af83640f5dca7f0e3f07ddb9009d3a0b4d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "553bd66ae8a7df345f21",
          "headline": "새로운 AI 인프라 파트너십을 통해 알파벳(GOOGL) 신호 전달이란 무엇입니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797380192,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=267f2dbb41a625f3b2aad1c333ff4c4937b16b67228915b289fe7ee16d30fa95",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5b7a5213e0c83a6f8150",
          "headline": "Nvidia는 칩 수출 변화로 인해 미국의 주요 클라우드 구매자를 위한 결제 및 금융 조건을 완화한 것으로 알려졌습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797378490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4e50a3854525852f785e688267481debdd14758c34f2f428e50ac2e0b53159c5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "61307afa5412d671e2c1",
          "headline": "인텔 주식은 월스트리트의 인기 주식이 될 수 있는 두 번째 기회를 가질 수 있습니다",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797360396,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bde7d83cffe3b74a8b1d0e56085ea24daba7518107ed1883340180025fc43693",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "269ffecf9b832d04fa89",
          "headline": "알파벳에는 매수 등급 53개, 매도 등급 없음이 있습니다. 그렇다면 올해 주가가 15% 하락한 이유는 무엇입니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797356854,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=504380982c321c0c2f9d7196eb9a25a95dabca69b42528114dda69aff5a408b2",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "61488339d64f9ec13256",
          "headline": "의료 분야 AI 시장 예측은 2025년 351억 달러에서 2034년까지 5,721억 2천만 달러로 성장할 것으로 Microsoft, Google, NVIDIA 및 기타 주요 업체를 프로파일링함",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1ddb3255aecf51ed5c6ffdefb145a5d6b2d76eb0c18493e9da76b34c6750e88",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "dd846fa73525765f858c",
          "headline": "Google은 투자자 게시물에 따라 \"2035년까지\" 메모리 거래를 추진하고 있습니다. 마이크론의 2031년 계약은 최장 기간이 아닐 수도 있음",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797333538,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=57c00ba6d678eb469a73ca1ca03432c26b1f57c8e6209b409d12b0b39706d6a2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "2cb3b14d82ad81bb90b0",
          "headline": "Google은 투자자 게시물에 따라 \"2035년까지\" 메모리 거래를 추진하고 있습니다. 마이크론의 2031년 계약은 최장 기간이 아닐 수도 있음",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797333538,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=57c00ba6d678eb469a73ca1ca03432c26b1f57c8e6209b409d12b0b39706d6a2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "77f457647916d14ddeca",
          "headline": "귀하는 S&P 500 펀드와 Nasdaq 펀드를 소유하고 있습니다. 당신은 다양화하지 않았습니다. 당신은 더블 다운되었습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797333208,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4dfb207708ca574bee9c763c0239059b0d68ddc81ce032a1d4725c44d5e9f73e",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "52ce8e81be725d6a40ca",
          "headline": "Nscale은 자금 조달 부담으로 인해 IPO를 연기한 후 Google, Nvidia와의 계약을 검토하고 있는 것으로 알려졌습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797314301,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=39366ec16d6dd81255a99f591eae8eefb49241438852cebaf54db326d6b07857",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "7f71553b254f72e842eb",
          "headline": "Apple Inks 최초의 해상 풍력 거래, Microsoft, Alphabet 및 Amazon에 이어",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797273975,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=028ce14b48e9ed84d39db663e3d98e6028ad2a638ef831014fb0607a1cfd5ea2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 15,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AMZN": {
      "ticker": "AMZN",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797378490,
      "signal": "중립·확인 대기",
      "netScore": 1.75,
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
          "score": -3.32,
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
          "eventId": "5b7a5213e0c83a6f8150",
          "headline": "Nvidia는 칩 수출 변화로 인해 미국의 주요 클라우드 구매자를 위한 결제 및 금융 조건을 완화한 것으로 알려졌습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797378490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4e50a3854525852f785e688267481debdd14758c34f2f428e50ac2e0b53159c5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "62dc7003daa63baf936a",
          "headline": "Amazon의 30분 배송 서비스가 미국 300개 이상의 도시로 확산",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797376025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f58012afa50795561771776c59df5e309cfe5acb772ff82deea8b9d8ec94f9b7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "31ea85a62ef01e49982b",
          "headline": "Cipher Digital은 Nvidia와 Amazon의 364일 거래에서 진정한 승자입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797374353,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cfa400bca32ef9e7c197496c3bdf0dceb60a6ba2b6c3cc8b1e1c8ad60649ed2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "1e50341c931017c6640e",
          "headline": "Cipher Digital은 Nvidia와 Amazon의 364일 거래에서 진정한 승자입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797374353,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cfa400bca32ef9e7c197496c3bdf0dceb60a6ba2b6c3cc8b1e1c8ad60649ed2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cbb770d0ebf8a351e172",
          "headline": "태국 디지털 혁신 시장 전망은 2025년 100억 3천만 달러에서 2034년까지 216억 4천만 달러로 성장할 것입니다(Profiling Accenture, Microsoft, Amazon Web Services 및 기타 6개 주요 업체)",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca97ddf076851fee384db3f56c62c82d5bda7d25e86c38e2e3247c0ea6a55ea1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "68302704b7be25333fe0",
          "headline": "Nvidia, 놀라운 거래로 Amazon에 364일 내에 AI 칩 결제 가능",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797334483,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=969568a4d5091bdb36975a30b1396f035ffa59d62918bd1c75922d070daa9e2b",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "73f225fd85658abc0aa5",
          "headline": "ARK가 X-Energy, Amazon 거래를 통한 원자로 시동에서 보는 것",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797283736,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=428d36c6b06fece6e939ecf557a009580731a2d8f90cc3b50061fb63d15f54f6",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7f71553b254f72e842eb",
          "headline": "Apple Inks 최초의 해상 풍력 거래, Microsoft, Alphabet 및 Amazon에 이어",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797273975,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=028ce14b48e9ed84d39db663e3d98e6028ad2a638ef831014fb0607a1cfd5ea2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 10,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "META": {
      "ticker": "META",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797376025,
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
          "score": -2.27,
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
          "score": -5,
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
          "eventId": "62dc7003daa63baf936a",
          "headline": "Amazon의 30분 배송 서비스가 미국 300개 이상의 도시로 확산",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797376025,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f58012afa50795561771776c59df5e309cfe5acb772ff82deea8b9d8ec94f9b7",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "65caa10859ae5abdbfb6",
          "headline": "Amazon, Meta, Netflix는 Mark Mahaney의 \"대형주 3대 추천\"입니다. 구매할 시간인가요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797375056,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35071be4179edd23c40a8d6eeb9440f285aec613e0b0ffac33a6edfc579ae867",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e48df76e102c8e5e52a9",
          "headline": "Oracle의 예측 최고 수익은 AI 문제를 완화할 수 없음",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797313028,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2b32e917ad52ef92d8a3951044056cf645acc0d18f85506170c6c1896e6c5de1",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "27564aade322f59c689f",
          "headline": "업데이트: 메타 플랫폼은 영국 조사가 진행 중인 라이벌 AI 에이전트에게 WhatsApp을 공개해야 한다고 CMA는 말합니다.",
          "eventLabel": "경쟁사 공급 계약",
          "publishedAt": 1797287991,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ed51e5f756ba27e3e8187b5f5ae51f13908e5291ebf9e96037b296adf804e109",
          "factorChanges": {
            "growth": 2,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "de2f0da4710c72e78d2f",
          "headline": "Arista Networks는 JPMorgan이 $270 목표로 애널리스트 포커스 목록에 추가함에 따라 4% 상승합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797262489,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4d3d55fa5cb6e48684f1d3358363aa066c838a681eba4c715b8037ea94f8a0cc",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AAPL": {
      "ticker": "AAPL",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797349326,
      "signal": "주의 강화",
      "netScore": -2.59,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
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
          "score": -2.62,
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
          "eventId": "2e2d9b23ff77eaa73470",
          "headline": "Apple, 대법원에서 패소하고 Siri 기능 지연",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797349326,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=014afd359da431c6db5e7e54b8e899e1b4b7782b21413acbf1ed10ca47a680eb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "fad1c6cc54f7076be793",
          "headline": "Apple vs. Intel: AI 주식에 대한 조사가 확대되면서 2027년에 어느 거대 기술 기업이 더 나은 가치를 제공합니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797330002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4e60e43bbd12323379c0007bc1b940061570269e05a8fae198d827200752c1c3",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "7f71553b254f72e842eb",
          "headline": "Apple Inks 최초의 해상 풍력 거래, Microsoft, Alphabet 및 Amazon에 이어",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797273975,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=028ce14b48e9ed84d39db663e3d98e6028ad2a638ef831014fb0607a1cfd5ea2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "4bd05d887222b64e8977",
          "headline": "Apple, 독일 해상 풍력 발전 회사인 Windkraft와 계약 체결",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797273975,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=998ea9d39124978e4154d1673b0013089d1e14de7a7c6e28b6d5ba824976bdcf",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a6f67131b89fc94230df",
          "headline": "시장 잡담: 미국 대법원이 애플워치 수입 금지 소송을 기각했다고 로이터 통신이 보도했습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797269854,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=44b78c25cb60070554f89a0ddd31dc9107ea2b9627fac09755da9f2319757212",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 5,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSLA": {
      "ticker": "TSLA",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797374351,
      "signal": "주의 강화",
      "netScore": -9.18,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.7,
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
          "eventId": "547837ad99b65af87e4b",
          "headline": "머스크: 테슬라 유지보수 비용은 \"이미 훨씬 낮아졌다\" Cybercab의 마일당 비용 계산이 더 쉬워졌습니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797374351,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f6ed9b2ddc2a3f3cee005a64d948e1b8bfc1194da50ee54418f5cd7cb74eced2",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1835123780a04ebc7085",
          "headline": "Tesla는 운전 보조 출시에 대해 오랫동안 기다려온 EU 지원을 확보한 후 '소프트웨어를 사용할 준비가 되었습니다'라고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797337832,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e4ef2d3af828d1386ace9cc4da78ea7783b2861a130b222a54e2ce475419474c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "3ff2336a5d33b4ac37aa",
          "headline": "Elon Musk 프레임 Robotaxi는 Tesla가 Cybercabs를 판매하는 것처럼 차량 소유에 대한 저렴한 대안으로 사용됩니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797282282,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cecaf73c57a8eb044ae63a7cdf50ee3eac6e8fbc1bfcc9915c8afae6c8d415d3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "bbe524258834150079ec",
          "headline": "엘론 머스크는 '테슬라는 훌륭한 자동차를 만든다'고 말했다. 주가는 방금 4% 상승했지만 SpaceX 합병 협상이 결렬된 지 일주일 만에 여전히 11% 하락했습니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797278542,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=76296ee70e5f6b040deb144c14888f550beb6f1ef07aa5a2b2b0bf236eaa2650",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 8,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "ORCL": {
      "ticker": "ORCL",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797378490,
      "signal": "주의 강화",
      "netScore": -8.55,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.87,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": -1.92,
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
          "score": -5,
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
          "eventId": "5b7a5213e0c83a6f8150",
          "headline": "Nvidia는 칩 수출 변화로 인해 미국의 주요 클라우드 구매자를 위한 결제 및 금융 조건을 완화한 것으로 알려졌습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797378490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4e50a3854525852f785e688267481debdd14758c34f2f428e50ac2e0b53159c5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "ea433952833b1a535347",
          "headline": "오라클은 자사의 AI 클라우드가 호황을 누리고 있음을 입증했습니다. 여기에 월스트리트가 무시할 수 없는 문제가 있습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797377162,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=56c9d53bb5e5fb718c9a5f93deb67d923aacab61fd5fe20118d2115f9729de59",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "a60f6b08126ed5b70801",
          "headline": "Arm Holdings 주식이 오늘 상승한 이유",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797357042,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=814c7543358300e65bb031438754b51bf0aeba03e30dbfc42b382021ffac40c8",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1835123780a04ebc7085",
          "headline": "Tesla는 운전 보조 출시에 대해 오랫동안 기다려온 EU 지원을 확보한 후 '소프트웨어를 사용할 준비가 되었습니다'라고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797337832,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e4ef2d3af828d1386ace9cc4da78ea7783b2861a130b222a54e2ce475419474c",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "529309f191a351ec73cd",
          "headline": "MU, SNDK, SKHY 집중: 카운터포인트, 기록적인 칩 가격 속에서 재활용 메모리 탑재 스마트폰이 내년에 두 배로 늘어날 것이라고 말함",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797326966,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c984bb9c421266a1629efb7ce80b44787d4b90f73b5cfa2bef48824d26dfc034",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5320336dceb532497ac7",
          "headline": "NBIS, CRWV, SNDK, INTC는 4분기에 50% 이상 하락했습니다. 소매 거래자들은 AI 철수가 매수 기회라고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797315923,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3772afe840ba4ff5bdb1bf7d6f2f8d0a1cdf545d6025cb1cbf18c2dd6347034",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "075d9f5e4fe6d242e428",
          "headline": "Cathie Wood의 ARK Invest는 두 번째 주 동안 NVDA 주식을 삭감하고 이 유전자 편집 회사를 두 배로 늘렸습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797305104,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=67641a4962ef06691bd79023fffc29905d4525d3ed2715b4f100c8b02d4878bd",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a580a6d430d2d68156b6",
          "headline": "Dan Ives는 Palantir의 AI 플레이가 '고객에게 사용 사례 제공'에 관한 것이라고 말합니다. 'Karp는 어두운 터널에서 그런 종류의 손전등이었습니다'",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797300699,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=872a18f3fe3ebd74ce73b1f72efbe2d2afffa516b13c2cf06036a192ea2414ea",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0684eddaf021b5d94782",
          "headline": "Oracle Corp(ORCL)(2027년 2분기) 실적 발표 하이라이트: 클라우드 인프라 수익 급증 146% ...",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797290414,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bca66fea58286a6dc04a457a1ad1768f5ad451ba1f150db324f754c9d3169bfb",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "OCI 서비스 범위 확대 가능성, 매출화 시점 불확실"
        },
        {
          "eventId": "3ff2336a5d33b4ac37aa",
          "headline": "Elon Musk 프레임 Robotaxi는 Tesla가 Cybercabs를 판매하는 것처럼 차량 소유에 대한 저렴한 대안으로 사용됩니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797282282,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cecaf73c57a8eb044ae63a7cdf50ee3eac6e8fbc1bfcc9915c8afae6c8d415d3",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "2c94ef4497d4d8cf812b",
          "headline": "ORCL SEC Form 10-Q 공식 제출",
          "eventLabel": "정기 실적 공시",
          "publishedAt": 1797260400.0,
          "verificationStatus": "confirmed",
          "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/orcl-20261130.htm",
          "factorChanges": {},
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기"
        },
        {
          "eventId": "6e2a26c21ee75de834c5",
          "headline": "오늘의 주식 시장: 오프닝 벨에서 주목받는 Dow, S&P 500, Nasdaq",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797257746,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=89e75e0c99f84dee85bd1564edf7d6b7470b2547a09ec3c78b3e98ed5cd95099",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 2,
      "unverifiedEvidenceCount": 11,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CRM": {
      "ticker": "CRM",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797261649,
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
          "eventId": "7e505d06e4bdff54ac4a",
          "headline": "ServiceNow의 CRM 거래가 지난 분기에 \"40% 증가\"했다고 CFO가 밝혔습니다. 이는 Salesforce에 대한 경고입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797261649,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=930885c2f629b45963db24f284ef12c1c03b873bc83b59c742c52357f9a2bf56",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "PLTR": {
      "ticker": "PLTR",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797382270,
      "signal": "중립·확인 대기",
      "netScore": -0.71,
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
          "eventId": "bcf8406a805f1e586882",
          "headline": "믿거나 말거나, Palantir는 아마도 상당히 가치가 있을 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797382270,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a6329cf385f1a3ac3df0eae42d6f1be2af5f8c96d0e5934f430ad516ff68be00",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "f52d38be6164b511be86",
          "headline": "Zeta Global의 5억 2,500만 달러 규모의 Tealium 거래로 Palantir 주가 상승",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797354270,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=748b4b5b7cf3d52228e656c402cfc93425af6a30d605ea502a123b3bbf1df179",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        },
        {
          "eventId": "a580a6d430d2d68156b6",
          "headline": "Dan Ives는 Palantir의 AI 플레이가 '고객에게 사용 사례 제공'에 관한 것이라고 말합니다. 'Karp는 어두운 터널에서 그런 종류의 손전등이었습니다'",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797300699,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=872a18f3fe3ebd74ce73b1f72efbe2d2afffa516b13c2cf06036a192ea2414ea",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "4c049270cfc76e3b9d29",
          "headline": "Palantir: Thinking Machines Lab 거래를 통해 주요 촉매제가 열렸습니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797267092,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9089198de5382fdb12c6b6ad9fc3de37d4ae5ff88488a0363f3a9ab7a6c3e1b1",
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
    "NVDA": {
      "ticker": "NVDA",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797404400,
      "signal": "우호적 변화",
      "netScore": 5.37,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.75,
          "level": "우호적"
        },
        "growth": {
          "label": "성장성",
          "score": 5,
          "level": "우호적"
        },
        "valuationBurden": {
          "label": "밸류에이션 부담",
          "score": -2.97,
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
          "eventId": "d5d92b63523b3bea8a02",
          "headline": "Nvidia 주식은 두 배로 증가해야 하며 소매 투자자들은 오랜 기다림을 기대합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797404400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=27c0c07fcbfd729d34e985dfef996ed3195b1a4754eadd857b597d4c2d07d9e3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "7b52cfac432c9ca47fde",
          "headline": "MSFT, GOOGL, CAT, MDLZ, BAC, SCHW: 분석가는 월스트리트가 2027년에 할인된 6개의 우량 기업을 간과하고 있다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797401007,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=06652170421ef67aca89b2e6802424af83640f5dca7f0e3f07ddb9009d3a0b4d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "217dd2b98d71220d75e7",
          "headline": "MU, SKHY, SNDK는 Micron 수익을 앞두고 밤새 상승: Sam Altman은 AI가 '많은 저렴한 RAM'을 만들 수 있다고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797400607,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0759f3ba0c7770bf88c28ea70577dc321912be67e6e7e90b1597b0acf83cecb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "55471831d115034fbfe6",
          "headline": "Micron 결과: 메모리 붐이 내구성 테스트에 직면함에 따라 분석가들은 1분기 보고서를 앞두고 가격 목표를 인하했습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797399457,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f014b034f64c1d6ec8beb1d192c7642f9610b26382f9ee38e040fa9f48626d2d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5b7a5213e0c83a6f8150",
          "headline": "Nvidia는 칩 수출 변화로 인해 미국의 주요 클라우드 구매자를 위한 결제 및 금융 조건을 완화한 것으로 알려졌습니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797378490,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4e50a3854525852f785e688267481debdd14758c34f2f428e50ac2e0b53159c5",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "31ea85a62ef01e49982b",
          "headline": "Cipher Digital은 Nvidia와 Amazon의 364일 거래에서 진정한 승자입니다.",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797374353,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cfa400bca32ef9e7c197496c3bdf0dceb60a6ba2b6c3cc8b1e1c8ad60649ed2",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "1e50341c931017c6640e",
          "headline": "Cipher Digital은 Nvidia와 Amazon의 364일 거래에서 진정한 승자입니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797374353,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0cfa400bca32ef9e7c197496c3bdf0dceb60a6ba2b6c3cc8b1e1c8ad60649ed2",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b043119aa665afb42c8d",
          "headline": "오늘, 12월 15일 주식 시장: AMD와 Broadcom이 반도체 매각을 막으면서 Nvidia 주가가 오늘 폭락한 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797372695,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9cff2d369100dc1ae6e315d00af272e6cbada064175d38f9531e6870eb4e4168",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0610e380f3a5582b5838",
          "headline": "Chamath: 메타나 Google이 아닌 AI 빌더는 빌드아웃 자금 조달에 \"대량의 비용을 지불\"할 것입니다. 그렇다면 오라클은 어디로 떠날까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797365005,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=49cb2eb26717a74dd93a8b50379aa71c4db2c7a8a6ae10f0fb61613b5ac3c43a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "e93a05181d8f2b390309",
          "headline": "350달러 미만으로 Broadcom 구매: Anthropic 및 Alphabet 주문이 Nvidia에서 점유율을 끌어내리고 있습니다. 목표는 410달러입니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797356747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=45911b12dc63a7f688c106d5af934d569cfed9dbb754da9366391ab6f97c8823",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "cbb770d0ebf8a351e172",
          "headline": "태국 디지털 혁신 시장 전망은 2025년 100억 3천만 달러에서 2034년까지 216억 4천만 달러로 성장할 것입니다(Profiling Accenture, Microsoft, Amazon Web Services 및 기타 6개 주요 업체)",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca97ddf076851fee384db3f56c62c82d5bda7d25e86c38e2e3247c0ea6a55ea1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 컴퓨팅 수요 확대 가능성"
        },
        {
          "eventId": "61488339d64f9ec13256",
          "headline": "의료 분야 AI 시장 예측은 2025년 351억 달러에서 2034년까지 5,721억 2천만 달러로 성장할 것으로 Microsoft, Google, NVIDIA 및 기타 주요 업체를 프로파일링함",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1ddb3255aecf51ed5c6ffdefb145a5d6b2d76eb0c18493e9da76b34c6750e88",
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797407076,
      "signal": "우호적 변화",
      "netScore": 9.16,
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
          "eventId": "f054703ba5cd5c767d99",
          "headline": "NVDA, AVGO, MU, AMD Jump Overnight: 중국은 트럼프가 더 많은 칩 수출에 개방적이라고 밝혔습니다. Nvidia는 2027년 BofA의 상위 5위를 놓쳤습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797407076,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=773fb4ce35580fa7b64fd58553cd41999ae567dbb8c8ee9209d55f4a3c85f96d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d5d92b63523b3bea8a02",
          "headline": "Nvidia 주식은 두 배로 증가해야 하며 소매 투자자들은 오랜 기다림을 기대합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797404400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=27c0c07fcbfd729d34e985dfef996ed3195b1a4754eadd857b597d4c2d07d9e3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "b043119aa665afb42c8d",
          "headline": "오늘, 12월 15일 주식 시장: AMD와 Broadcom이 반도체 매각을 막으면서 Nvidia 주가가 오늘 폭락한 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797372695,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9cff2d369100dc1ae6e315d00af272e6cbada064175d38f9531e6870eb4e4168",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "0610e380f3a5582b5838",
          "headline": "Chamath: 메타나 Google이 아닌 AI 빌더는 빌드아웃 자금 조달에 \"대량의 비용을 지불\"할 것입니다. 그렇다면 오라클은 어디로 떠날까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797365005,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=49cb2eb26717a74dd93a8b50379aa71c4db2c7a8a6ae10f0fb61613b5ac3c43a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "cbb770d0ebf8a351e172",
          "headline": "태국 디지털 혁신 시장 전망은 2025년 100억 3천만 달러에서 2034년까지 216억 4천만 달러로 성장할 것입니다(Profiling Accenture, Microsoft, Amazon Web Services 및 기타 6개 주요 업체)",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca97ddf076851fee384db3f56c62c82d5bda7d25e86c38e2e3247c0ea6a55ea1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "61488339d64f9ec13256",
          "headline": "의료 분야 AI 시장 예측은 2025년 351억 달러에서 2034년까지 5,721억 2천만 달러로 성장할 것으로 Microsoft, Google, NVIDIA 및 기타 주요 업체를 프로파일링함",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1ddb3255aecf51ed5c6ffdefb145a5d6b2d76eb0c18493e9da76b34c6750e88",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "c0ba917354bbd7f232fb",
          "headline": "Arm은 Oracle이 이기고 AI 구축이 \"완전히 자금 지원\"되었다고 말하면서 6% 급등했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797353466,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=180c637d56d1ef2bea96c83891ba2c84ba1feee2f0229a791e493c9ec9161b2e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "602e27c2d3fa0cb1e1e9",
          "headline": "이 ETF는 2026년에 S&P 500을 거의 5배나 압도하고 있습니다. 배당 투자자들은 월스트리트의 AI에 대한 집착에 감사해야 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797353311,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8fd537234cb2a26ac079094b2bc7188cd7a5ef54eb3d6667400349b5f1d4260e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "391ece8a1d32400820e2",
          "headline": "Druckenmiller가 퇴사함에 따라 David Tepper는 Lam Research를 인수합니다. 한 억만장자는 칩 함정을 목격합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797349504,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b5a0a2c9066975bd72a32da9e0ade749c164368a0b38f04d22b11c4f72ab821c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "74fa4a25e5f048474c76",
          "headline": "Oracle이 자사의 AI 구축에 \"완전한 자금 지원\"이 이루어졌다고 말하면서 Marvell은 3% 상승했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797347555,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35017774c060b5c8070983d7b7dffac7dca372d1ea4a48bb3644643fa24f14be",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "63380beae53061d6f6a1",
          "headline": "AI 리더십의 변화로 AMD 주식 투자 사례가 바뀔 수 있음",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797347413,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=625ec44f615db03ff9186c0bbf12e129959d77965da3733ebe18dc48e9a800a9",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        },
        {
          "eventId": "57e70150f1764a89d553",
          "headline": "AI GPU 칩 시장 전망은 2026년 2,884억 달러에서 2031년까지 6,217억 달러로 성장할 것으로 예상되며, NVIDIA, AMD, Intel 및 기타 17개 주요 업체를 소개합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797346920,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c13a7231fd9f7dccf397fc52f9dcb5fcc2913ca59cdc045c572af9b73243c8a4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 21,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "AVGO": {
      "ticker": "AVGO",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797407076,
      "signal": "주의 강화",
      "netScore": -6.09,
      "summary": "경쟁·고객·재무 관련 위험 뉴스가 늘었습니다. 장기 경쟁력 훼손 여부는 다음 실적과 공시로 분리해 확인합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.0,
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
          "score": -2.1,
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
          "eventId": "f054703ba5cd5c767d99",
          "headline": "NVDA, AVGO, MU, AMD Jump Overnight: 중국은 트럼프가 더 많은 칩 수출에 개방적이라고 밝혔습니다. Nvidia는 2027년 BofA의 상위 5위를 놓쳤습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797407076,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=773fb4ce35580fa7b64fd58553cd41999ae567dbb8c8ee9209d55f4a3c85f96d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "b043119aa665afb42c8d",
          "headline": "오늘, 12월 15일 주식 시장: AMD와 Broadcom이 반도체 매각을 막으면서 Nvidia 주가가 오늘 폭락한 이유",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797372695,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9cff2d369100dc1ae6e315d00af272e6cbada064175d38f9531e6870eb4e4168",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e287ca0d3c072a0c6de9",
          "headline": "예측: 이는 2027년 말 Broadcom의 주가가 될 것입니다.",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797366302,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=7249ecd708da935539903bb76b23ab3fbe2ef675353ef358330649c2e4d3b01d",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e93a05181d8f2b390309",
          "headline": "350달러 미만으로 Broadcom 구매: Anthropic 및 Alphabet 주문이 Nvidia에서 점유율을 끌어내리고 있습니다. 목표는 410달러입니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797356747,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=45911b12dc63a7f688c106d5af934d569cfed9dbb754da9366391ab6f97c8823",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "79f10bf59432924d4506",
          "headline": "데이터 센터 가속기 시장 예측은 2026년 520억 8천만 달러에서 2032년까지 1,457억 9천만 달러로 성장할 것으로 예상되며, NVIDIA, AMD, Intel, Broadcom, Qualcomm 및 기타 22개 주요 업체를 프로파일링했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797257340,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=91b780e210ea50178edb520446fae29f399a49b496f445df198a3a1ea4ca4b9f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 6,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "QCOM": {
      "ticker": "QCOM",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797369012,
      "signal": "중립·확인 대기",
      "netScore": 0.49,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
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
          "eventId": "72eaa1c17853fd876f0f",
          "headline": "머스크는 스타링크가 \"주요 이동통신사\"가 되기를 원합니다. Qualcomm에게는 좋은 소식입니다.",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797369012,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=453cd6efc92f8753aa8ac1ea7f9b80263f15c3c0f4fafbddb63d27e53c0553cd",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "79f10bf59432924d4506",
          "headline": "데이터 센터 가속기 시장 예측은 2026년 520억 8천만 달러에서 2032년까지 1,457억 9천만 달러로 성장할 것으로 예상되며, NVIDIA, AMD, Intel, Broadcom, Qualcomm 및 기타 22개 주요 업체를 프로파일링했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797257340,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=91b780e210ea50178edb520446fae29f399a49b496f445df198a3a1ea4ca4b9f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "6b191b2e6d0d1f8be7db",
          "headline": "ASML 대 Qualcomm: AI 거품에 대한 두려움이 커지면서 2027년에는 어느 반도체 거대 기업이 더 현명한 구매일까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797244681,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa99d127d30fd84bf6986024800c01b49782087484cd8b46af9a023d3abd579c",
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
    "ARM": {
      "ticker": "ARM",
      "updatedAt": 1797413150.5884416,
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797407076,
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
          "eventId": "f054703ba5cd5c767d99",
          "headline": "NVDA, AVGO, MU, AMD Jump Overnight: 중국은 트럼프가 더 많은 칩 수출에 개방적이라고 밝혔습니다. Nvidia는 2027년 BofA의 상위 5위를 놓쳤습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797407076,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=773fb4ce35580fa7b64fd58553cd41999ae567dbb8c8ee9209d55f4a3c85f96d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fe91a4fb2068fdc8ec8b",
          "headline": "Marvell은 올해 79% 상승했으며, 오늘은 3% 상승했습니다. MRVL 주식이 2027년 말 전에 200달러에 도달할 수 있습니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797357445,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=53954059da96c8859467aab880f546256425cc76a8a991123d4ca73f763a4742",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "c01e5ffd868eea43e02c",
          "headline": "Marvell의 CEO는 Lumentum 합병으로 \"100억 달러의 영업 이익\"을 창출했다고 밝혔습니다. 이제 닫아야 해",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797263632,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=81cbcaac9ad74cf2c18659569ab7f66d7ac5068eddf274ee5d937901d04d26ae",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "INTC": {
      "ticker": "INTC",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797346920,
      "signal": "중립·확인 대기",
      "netScore": -0.49,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 0.52,
          "level": "중립"
        },
        "growth": {
          "label": "성장성",
          "score": 1.75,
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
          "eventId": "57e70150f1764a89d553",
          "headline": "AI GPU 칩 시장 전망은 2026년 2,884억 달러에서 2031년까지 6,217억 달러로 성장할 것으로 예상되며, NVIDIA, AMD, Intel 및 기타 17개 주요 업체를 소개합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797346920,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=c13a7231fd9f7dccf397fc52f9dcb5fcc2913ca59cdc045c572af9b73243c8a4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f9d3860d163b9dc678b0",
          "headline": "Generative AI GPU 시장 전망은 2026년 1,019억 7천만 달러에서 2031년까지 2,142억 2천만 달러로 성장할 것입니다. NVIDIA, AMD, Intel 및 기타 18개 주요 업체 프로파일링",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797346800,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=52ab365fb84d93bded5a4fc5a0bc8b38973cd998fe763494a69711e4e0b4b19f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "fad1c6cc54f7076be793",
          "headline": "Apple vs. Intel: AI 주식에 대한 조사가 확대되면서 2027년에 어느 거대 기술 기업이 더 나은 가치를 제공합니까?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797330002,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=4e60e43bbd12323379c0007bc1b940061570269e05a8fae198d827200752c1c3",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "5320336dceb532497ac7",
          "headline": "NBIS, CRWV, SNDK, INTC는 4분기에 50% 이상 하락했습니다. 소매 거래자들은 AI 철수가 매수 기회라고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797315923,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3772afe840ba4ff5bdb1bf7d6f2f8d0a1cdf545d6025cb1cbf18c2dd6347034",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "697ab29df644db47a4d1",
          "headline": "AI 추론 GPU 시장 전망은 2026년 148억 7천만 달러에서 2031년까지 572억 9천만 달러로 성장할 것입니다. NVIDIA, AMD, Intel 및 기타 12개 주요 업체 프로파일링",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797262920,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=bd22115c51180cc2293982a6b78ed77aca94888f58d7f0e8207c7206fad11bb4",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "26aa17a49301d420dbe2",
          "headline": "뉴로모픽 컴퓨팅 시장 예측의 인공 지능은 2026년 27억 6천만 달러에서 2030년까지 92억 8천만 달러로 성장할 것으로 예상됩니다. 삼성, IBM, Intel 및 기타 18개 주요 업체 프로파일링",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797259440,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b66ba673d7364cb3b7606e2790881474575c327058cb7ce4c22157ef2675b354",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "79f10bf59432924d4506",
          "headline": "데이터 센터 가속기 시장 예측은 2026년 520억 8천만 달러에서 2032년까지 1,457억 9천만 달러로 성장할 것으로 예상되며, NVIDIA, AMD, Intel, Broadcom, Qualcomm 및 기타 22개 주요 업체를 프로파일링했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797257340,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=91b780e210ea50178edb520446fae29f399a49b496f445df198a3a1ea4ca4b9f",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "e5f51da5edf4269a060d",
          "headline": "QuickLogic, Intel 18A-P에서 eFPGA를 지원하는 신호 처리 IP에 대한 새로운 계약 발표",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797249780,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=738f3e4a726f746ba93766fdb161577523fd5784335f48e15b8b92c3e424d2a8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "TSM": {
      "ticker": "TSM",
      "updatedAt": 1797413150.5884416,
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
    "ASML": {
      "ticker": "ASML",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797244681,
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
          "eventId": "6b191b2e6d0d1f8be7db",
          "headline": "ASML 대 Qualcomm: AI 거품에 대한 두려움이 커지면서 2027년에는 어느 반도체 거대 기업이 더 현명한 구매일까요?",
          "eventLabel": "워런트·신주·희석 가능성",
          "publishedAt": 1797244681,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=aa99d127d30fd84bf6986024800c01b49782087484cd8b46af9a023d3abd579c",
          "factorChanges": {
            "valuationBurden": -2,
            "businessRisk": -1,
            "shortTermMomentum": -2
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797334756,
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
          "eventId": "f59b862dc669d3ba075f",
          "headline": "어플라이드 머티어리얼즈 주식은 오늘 매수인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797334756,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b8cf02814a0f9ca3c8645de81f7080cd66dcc3c6413c85007790f7510366b6b1",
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797343200,
      "signal": "우호적 변화",
      "netScore": 3.49,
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
          "eventId": "cdddfccf56ab1ed343cb",
          "headline": "램리서치, AI 시대를 위한 미래 반도체 엔지니어 양성 위해 애리조나 주립대학교와 협력",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797343200,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f60cc12e51cb857137d5fe5ed797f73e17dfd03687485083ae6a49d30373e389",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1d93b844dd424dc42449",
          "headline": "Lam Research(LRCX), 반도체 파트너십에 2,500만 달러 투자",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797318565,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=73d978d8372a103bc2bd6b23a076b207eb67adf3ba882fdc374c939fa534c6a7",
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
    "KLAC": {
      "ticker": "KLAC",
      "updatedAt": 1797413150.5884416,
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797407076,
      "signal": "우호적 변화",
      "netScore": 6.74,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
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
          "score": -4.2,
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
          "eventId": "f054703ba5cd5c767d99",
          "headline": "NVDA, AVGO, MU, AMD Jump Overnight: 중국은 트럼프가 더 많은 칩 수출에 개방적이라고 밝혔습니다. Nvidia는 2027년 BofA의 상위 5위를 놓쳤습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797407076,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=773fb4ce35580fa7b64fd58553cd41999ae567dbb8c8ee9209d55f4a3c85f96d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "d5d92b63523b3bea8a02",
          "headline": "Nvidia 주식은 두 배로 증가해야 하며 소매 투자자들은 오랜 기다림을 기대합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797404400,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=27c0c07fcbfd729d34e985dfef996ed3195b1a4754eadd857b597d4c2d07d9e3",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "217dd2b98d71220d75e7",
          "headline": "MU, SKHY, SNDK는 Micron 수익을 앞두고 밤새 상승: Sam Altman은 AI가 '많은 저렴한 RAM'을 만들 수 있다고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797400607,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0759f3ba0c7770bf88c28ea70577dc321912be67e6e7e90b1597b0acf83cecb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "7f0fc317ace166b76f18",
          "headline": "목요일에 마이크론 보고서. 역사는 Sandisk 주식이 다음날 일반적으로 어떤 일을 하는지 말해줍니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797387602,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a16e3724598c1958b553f27f653cffd258ab2bda9f029ad16a6d32ebd8813f23",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "0610e380f3a5582b5838",
          "headline": "Chamath: 메타나 Google이 아닌 AI 빌더는 빌드아웃 자금 조달에 \"대량의 비용을 지불\"할 것입니다. 그렇다면 오라클은 어디로 떠날까요?",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797365005,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=49cb2eb26717a74dd93a8b50379aa71c4db2c7a8a6ae10f0fb61613b5ac3c43a",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "1de472ea2fcb2ef8e19b",
          "headline": "SemiAnalytics에 따르면 \"90% 총 이익\"을 뒷받침하는 메모리 가격은 지속 가능하지 않습니다. Micron 및 Sandisk 소유자는 더 적은 비용으로 계획을 세워야 합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797355622,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f056639dcab48beca5b25063a69094ba1a3b481b469db82eb52dd232e462224c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "cbb770d0ebf8a351e172",
          "headline": "태국 디지털 혁신 시장 전망은 2025년 100억 3천만 달러에서 2034년까지 216억 4천만 달러로 성장할 것입니다(Profiling Accenture, Microsoft, Amazon Web Services 및 기타 6개 주요 업체)",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355620,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ca97ddf076851fee384db3f56c62c82d5bda7d25e86c38e2e3247c0ea6a55ea1",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "61488339d64f9ec13256",
          "headline": "의료 분야 AI 시장 예측은 2025년 351억 달러에서 2034년까지 5,721억 2천만 달러로 성장할 것으로 Microsoft, Google, NVIDIA 및 기타 주요 업체를 프로파일링함",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797355080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d1ddb3255aecf51ed5c6ffdefb145a5d6b2d76eb0c18493e9da76b34c6750e88",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "c0ba917354bbd7f232fb",
          "headline": "Arm은 Oracle이 이기고 AI 구축이 \"완전히 자금 지원\"되었다고 말하면서 6% 급등했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797353466,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=180c637d56d1ef2bea96c83891ba2c84ba1feee2f0229a791e493c9ec9161b2e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "602e27c2d3fa0cb1e1e9",
          "headline": "이 ETF는 2026년에 S&P 500을 거의 5배나 압도하고 있습니다. 배당 투자자들은 월스트리트의 AI에 대한 집착에 감사해야 합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797353311,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=8fd537234cb2a26ac079094b2bc7188cd7a5ef54eb3d6667400349b5f1d4260e",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "391ece8a1d32400820e2",
          "headline": "Druckenmiller가 퇴사함에 따라 David Tepper는 Lam Research를 인수합니다. 한 억만장자는 칩 함정을 목격합니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797349504,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=b5a0a2c9066975bd72a32da9e0ade749c164368a0b38f04d22b11c4f72ab821c",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        },
        {
          "eventId": "74fa4a25e5f048474c76",
          "headline": "Oracle이 자사의 AI 구축에 \"완전한 자금 지원\"이 이루어졌다고 말하면서 Marvell은 3% 상승했습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797347555,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=35017774c060b5c8070983d7b7dffac7dca372d1ea4a48bb3644643fa24f14be",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "AI 서버 메모리 수요와 가격 강세"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 30,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "SNDK": {
      "ticker": "SNDK",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797400607,
      "signal": "중립·확인 대기",
      "netScore": 1.32,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.57,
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
          "score": -3.15,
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
          "eventId": "217dd2b98d71220d75e7",
          "headline": "MU, SKHY, SNDK는 Micron 수익을 앞두고 밤새 상승: Sam Altman은 AI가 '많은 저렴한 RAM'을 만들 수 있다고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797400607,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a0759f3ba0c7770bf88c28ea70577dc321912be67e6e7e90b1597b0acf83cecb",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "845940cdedeb1f7f72f1",
          "headline": "Sandisk vs. Western Digital: 2027년에는 어느 메모리 주식이 더 나은 매수인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797359042,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d77f910121a205d006ce956fda7a97fd907281ae3d41c3411f36c6ff9dd25a12",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "1de472ea2fcb2ef8e19b",
          "headline": "SemiAnalytics에 따르면 \"90% 총 이익\"을 뒷받침하는 메모리 가격은 지속 가능하지 않습니다. Micron 및 Sandisk 소유자는 더 적은 비용으로 계획을 세워야 합니다",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797355622,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f056639dcab48beca5b25063a69094ba1a3b481b469db82eb52dd232e462224c",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "5320336dceb532497ac7",
          "headline": "NBIS, CRWV, SNDK, INTC는 4분기에 50% 이상 하락했습니다. 소매 거래자들은 AI 철수가 매수 기회라고 말합니다.",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797315923,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d3772afe840ba4ff5bdb1bf7d6f2f8d0a1cdf545d6025cb1cbf18c2dd6347034",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "430a37c74296d3b1ea08",
          "headline": "Sandisk(SNDK)가 940억 달러 규모의 공급 계약을 체결하는 이유는 무엇입니까?",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797282678,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d5377063531377f182340c15c568a3c7bbf9b87747ec1a3bd263c6e997576d2e",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "e44b524cda007ce6ba24",
          "headline": "NAND는 “AI 스토리에서 실제로 큰 역할을 하지 않았습니다”라고 Lam Research의 CEO는 말합니다. Sandisk 가격에 대한 좋은 소식",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797274236,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=a58334eb8e8d9363079db296137d172e58c2157de18073957d81d10e07c48c4d",
          "factorChanges": {
            "growth": 1,
            "shortTermMomentum": 1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "64687d5f3faac987bba9",
          "headline": "하드 드라이브 가격 상승폭이 3~4분기 더 이어지며 Western Digital의 CEO는 \"그럼 정체기를 시작할 것\"이라고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797268519,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e5e305796cc555bcb04f0827db2bb3bf4e832995fe82d4ea64688bd56defdc4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 9,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "WDC": {
      "ticker": "WDC",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797359042,
      "signal": "우호적 변화",
      "netScore": 2.37,
      "summary": "중요 뉴스가 성장 또는 경쟁력에 우호적으로 연결됩니다. 실제 공시 숫자로 확인될 때 신뢰도가 더 높아집니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": 1.22,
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
          "eventId": "845940cdedeb1f7f72f1",
          "headline": "Sandisk vs. Western Digital: 2027년에는 어느 메모리 주식이 더 나은 매수인가요?",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797359042,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=d77f910121a205d006ce956fda7a97fd907281ae3d41c3411f36c6ff9dd25a12",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "8474c8649abf1207f087",
          "headline": "Western Digital 고객은 \"2031년까지\"의 거래를 원합니다. 마지막으로 일부 가시성",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797338809,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=db5bd410e677231e3690bc47ac29dd9b08d22fa7378b4ed23df0d48bf0ca7d03",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "38454eead8f6cbb3e7d3",
          "headline": "Western Digital 주식은 무엇이 바뀌었고 무엇이 바뀌지 않았나요?",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797335903,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=3309a55b7cc5ca3170bfdf5e0b579526e40b419fb9ec03bde9b3642cd6c238da",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "64687d5f3faac987bba9",
          "headline": "하드 드라이브 가격 상승폭이 3~4분기 더 이어지며 Western Digital의 CEO는 \"그럼 정체기를 시작할 것\"이라고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797268519,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e5e305796cc555bcb04f0827db2bb3bf4e832995fe82d4ea64688bd56defdc4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "회사 실적과의 연결고리 확인"
        },
        {
          "eventId": "50878c240711e3a0f074",
          "headline": "Western Digital, JPMorgan의 강세 메모리 콜로 스토리지 반등으로 6% 급등",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797265996,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0bc7d4b2e0e6e1455ba5987a0d4c1f15ba675f61eab67481715fcceccd3e24f8",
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
    "ANET": {
      "ticker": "ANET",
      "updatedAt": 1797413150.5884416,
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797407076,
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
          "eventId": "f054703ba5cd5c767d99",
          "headline": "NVDA, AVGO, MU, AMD Jump Overnight: 중국은 트럼프가 더 많은 칩 수출에 개방적이라고 밝혔습니다. Nvidia는 2027년 BofA의 상위 5위를 놓쳤습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797407076,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=773fb4ce35580fa7b64fd58553cd41999ae567dbb8c8ee9209d55f4a3c85f96d",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "f3ae39cbc302ecd5c5b4",
          "headline": "Bank of America의 200달러 목표는 Marvell의 매각이 너무 멀리 갔다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797330893,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ace61253d5630f7fb34349ab93edf6c149003e44324c5e3b341581b59427a4e7",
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
    "LITE": {
      "ticker": "LITE",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797330893,
      "signal": "중립·확인 대기",
      "netScore": 0.7,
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
          "eventId": "f3ae39cbc302ecd5c5b4",
          "headline": "Bank of America의 200달러 목표는 Marvell의 매각이 너무 멀리 갔다고 말합니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797330893,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=ace61253d5630f7fb34349ab93edf6c149003e44324c5e3b341581b59427a4e7",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "aafb25ab64a7ed8cd217",
          "headline": "Marvell 주식이 상승하는 이유",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797273301,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=0fc73c094dfd960a40f054ba40c54b7a84611ab092d98fd1f047ed106e016d58",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "c01e5ffd868eea43e02c",
          "headline": "Marvell의 CEO는 Lumentum 합병으로 \"100억 달러의 영업 이익\"을 창출했다고 밝혔습니다. 이제 닫아야 해",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797263632,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=81cbcaac9ad74cf2c18659569ab7f66d7ac5068eddf274ee5d937901d04d26ae",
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
    "GEV": {
      "ticker": "GEV",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797255339,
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
          "eventId": "a71401e0cc250ad7c1d4",
          "headline": "GE Vernova를 소유하고 계십니까? 당신은 90억 달러 규모의 거래를 소유하고 있습니다",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797255339,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=885d29af380a6fe2a8d75686f0f037fbddc49022e64968dcd1b2babafcb13ff8",
          "factorChanges": {
            "growth": 2,
            "longTermCompetitiveness": 1,
            "shortTermMomentum": 1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 1,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "CEG": {
      "ticker": "CEG",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797255292,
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
          "eventId": "600666a5cdc6d68c50dd",
          "headline": "Constellation Energy vs. NextEra Energy: 어떤 주식이 더 강력한 투자 사례를 갖고 있나요?",
          "eventLabel": "규제·소송·수출 제한",
          "publishedAt": 1797255292,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=e7bbc4516af965dac106a2eeb3f07bfb7736eaea6a6b44e9bbc6a3cd1effc019",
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797250311,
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
          "eventId": "0e8caa02c498032a1eca",
          "headline": "Vistra 주식이 가격보다 좋아 보이는 한 가지 이유",
          "eventLabel": "장기 공급계약",
          "publishedAt": 1797250311,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=875c2231bbd3f1ef9ba19246f4492f5989453a600b2cb7048a3e1d62f833a97f",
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
      "updatedAt": 1797413150.5884416,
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
      "updatedAt": 1797413150.5884416,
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
      "updatedAt": 1797413150.5884416,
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797366914,
      "signal": "중립·확인 대기",
      "netScore": -1.61,
      "summary": "뉴스 방향이 엇갈리거나 확인 강도가 낮아 기존 장기 판단을 바꿀 근거가 아직 부족합니다.",
      "factors": {
        "longTermCompetitiveness": {
          "label": "장기 사업 경쟁력",
          "score": -0.35,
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
          "score": 0.0,
          "level": "중립"
        }
      },
      "evidence": [
        {
          "eventId": "db72c2e435ca8ae9bace",
          "headline": "GE Vernova는 JPMorgan이 최고치를 기록하면서 3개월 만에 20% 손실을 입었습니다. 백로그가 여전히 증가하고 있습니다.",
          "eventLabel": "애널리스트 목표주가 변경",
          "publishedAt": 1797366914,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=cf97723269900270f3c5cfd73a47aab1d9109f8162208a555287466c0262d2e3",
          "factorChanges": {
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "a7927ccaa80e0c7af63c",
          "headline": "데이터 센터용 액체 냉각 시장 보고서 2027-2037: 직접 칩, 침수 및 열 재사용 평가, 프로파일링 Vertiv, Schneider Electric, CoolIT Systems, Submer 및 59개 기타 주요 업체",
          "eventLabel": "경쟁사 기술·시장 진입",
          "publishedAt": 1797256860,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=f6e8daa9253a4df741b639126689fab92b3d562f381220802410ce6f60bb93c9",
          "factorChanges": {
            "competitiveRisk": -2,
            "longTermCompetitiveness": -1,
            "shortTermMomentum": -1
          },
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인"
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 2,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "MOD": {
      "ticker": "MOD",
      "updatedAt": 1797413150.5884416,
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797268519,
      "signal": "중립·확인 대기",
      "netScore": -0.21,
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
          "eventId": "64687d5f3faac987bba9",
          "headline": "하드 드라이브 가격 상승폭이 3~4분기 더 이어지며 Western Digital의 CEO는 \"그럼 정체기를 시작할 것\"이라고 말합니다.",
          "eventLabel": "공급망 문제",
          "publishedAt": 1797268519,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=2e5e305796cc555bcb04f0827db2bb3bf4e832995fe82d4ea64688bd56defdc4",
          "factorChanges": {
            "businessRisk": -2,
            "growth": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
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
        }
      ],
      "confirmedEvidenceCount": 0,
      "unverifiedEvidenceCount": 3,
      "notice": "뉴스 오버레이는 검증된 장기 눌림목 점수와 별개입니다. 확인 필요 뉴스는 35% 가중치만 반영합니다."
    },
    "EME": {
      "ticker": "EME",
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797364080,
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
          "eventId": "367623f76e6045602db4",
          "headline": "미국 전기, 배관 및 HVAC 도급업체 산업 수익은 2033년까지 8,606억 달러에 이를 것으로 예측, EMCOR, Comfort Systems USA, APi Group 및 기타 9개 주요 업체 프로파일링",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797364080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9f4bf34a6b11cdccdeb334dd8d2b2bbe79711af59250bae1d1884bb1a12278c9",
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
      "updatedAt": 1797413150.5884416,
      "dataAsOf": 1797371630,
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
          "eventId": "39cc109db3719c1f9412",
          "headline": "Microsoft는 NASA 사이버 공격 이후 긴급 수정 사항을 발표했습니다. 그 주식은 여전히 ​​손실을 확대하고 있습니다.",
          "eventLabel": "AI·데이터센터 투자 변화",
          "publishedAt": 1797371630,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=851da5e7c5869b5212e881524661f40e5cd162790710c62770532ac9c0ae5879",
          "factorChanges": {
            "growth": -1,
            "valuationBurden": -1,
            "businessRisk": -1,
            "shortTermMomentum": -1
          },
          "reason": "사업·실적 연결 경로 확인 필요"
        },
        {
          "eventId": "367623f76e6045602db4",
          "headline": "미국 전기, 배관 및 HVAC 도급업체 산업 수익은 2033년까지 8,606억 달러에 이를 것으로 예측, EMCOR, Comfort Systems USA, APi Group 및 기타 9개 주요 업체 프로파일링",
          "eventLabel": "주요 고객 계약",
          "publishedAt": 1797364080,
          "verificationStatus": "needs_confirmation",
          "sourceUrl": "https://finnhub.io/api/news?id=9f4bf34a6b11cdccdeb334dd8d2b2bbe79711af59250bae1d1884bb1a12278c9",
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
    "BE": {
      "ticker": "BE",
      "updatedAt": 1797413150.5884416,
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
