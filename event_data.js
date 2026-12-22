// 자동 생성 파일 - 중요 뉴스 이벤트 분류(민감정보 없음)
const EVENT_DATA = {
  "schemaVersion": 1,
  "generatedAt": 1797959002.4142518,
  "events": [
    {
      "id": "49f9ff0c71c74ec466e7",
      "schemaVersion": 1,
      "eventType": "guidance_change",
      "eventLabel": "실적 전망 변경",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Tesla’s EU Registrations Soar 141% In November, But Piper Sandler Cuts Q4 Delivery Forecast On China Weakness",
      "headlineKo": "Tesla의 EU 등록은 11월에 141% 증가했지만 Piper Sandler는 중국 약점에 대한 4분기 납품 예측을 삭감했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=40877133aabac20a3e65423bc15abb9353debaca94c1d9c1d515a70234b3e7a2",
        "publishedAt": 1797952900,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Tesla’s EU Registrations Soar 141% In November, But Piper Sandler Cuts Q4 Delivery Forecast On China Weakness",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "37e57c4cb6c077068c73",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "INTC",
      "relatedTickers": [
        "GOOGL",
        "INTC",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Intel",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Intel Slides 6% as Congress Sends Sweeping China Chip Curbs to Trump, Cooling a Rally That Has Lifted the Stock 54% This Year",
      "headlineKo": "인텔은 의회가 트럼프에게 중국 칩 규제를 전면적으로 보냄으로써 6% 하락하여 올해 주가를 54% 상승시킨 랠리를 냉각시켰습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=df58dd040cc49411ae8f33c3f079152195742145dedee24d7a1df4516d0f449d",
        "publishedAt": 1797952014,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "의회가 트럼프에게 중국 칩 규제를 전면적으로 보내면서 인텔은 6% 하락해 올해 주가를 54% 상승시킨 랠리를 냉각시켰습니다. - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,297.40 −0.80% Dow Jones 49,692.00 −0.34% Nasdaq 100 27,381.40 −1.88% Russell 2000 2,674.56 −0.93% S&P 500 7,297.40 −0.80% 다우존스 49,692.00 −0.34% 나스닥 100 27,381.40 −1.88% 러셀 20",
        "𝕏 f ⧉ Google 검색에서 우리를 선호 소스로 추가 눈에 띄는 Intel 로고는 현대적인 사무실 건물 앞에 서 있으며 이는 업계 변화 속에서 회사의 현재 전략적 위치를 반영합니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6%, 54%, $55.60 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "INTC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "INTC에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6%, 54%, $55.60 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "INTC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "INTC",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "2067cd0190f93957b0e5",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "INTC",
      "relatedTickers": [
        "INTC",
        "NVDA"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Intel",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia's China Troubles Could Hand Intel A $22 Billion Opportunity. Trump Could Still Stand In Its Way.",
      "headlineKo": "Nvidia의 중국 문제는 Intel에게 220억 달러의 기회를 줄 수 있습니다. 트럼프는 여전히 방해가 될 수 있다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=d0a3d5b201929a955acecf8b5dfccd2c04f0d7970e7b702884ef023cadca1785",
        "publishedAt": 1797948906,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Nvidia의 중국 문제는 Intel에게 220억 달러의 기회를 줄 수 있습니다.",
        "트럼프는 여전히 방해가 될 수 있다.",
        "| IBTimes Technology Computers 경쟁사인 Nvidia가 미국의 반도체 수출 제한으로 인해 거세지는 압력에 직면함에 따라 Intel은 중국 AI 칩 시장에서의 입지 확대를 모색하고 있습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $22 Billion, $22 billion, $35 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "INTC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "INTC에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $22 Billion, $22 billion, $35 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "INTC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "INTC",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "e2358929ea5cd7b34360",
      "schemaVersion": 1,
      "eventType": "insider_sale",
      "eventLabel": "내부자 매도",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "GOOGL",
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Palantir Is Playing a Bigger Game as Wall Street Watches Closely",
      "headlineKo": "Palantir는 월스트리트가 면밀히 관찰하면서 더 큰 게임을 하고 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=95375c81c66c9fa7a4f2550ff01cc4c2f7f9c03898b6543a4a3b2be251266142",
        "publishedAt": 1797946413,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Palantir는 월스트리트가 면밀히 감시하면서 더 큰 게임을 하고 있습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,322.90 −0.46% Dow Jones 49,874.20 +0.02% Nasdaq 100 27,533.80 −1.34% Russell 2000 2,685.71 −0.51% S&P 500 7,322.90 −0.46% 다우존스 49,874.20 +0.02% 나스닥 100 27,533.80 −1.34% 러셀 20",
        "𝕏 f ⧉ Google 검색에서 당사를 기본 소스로 추가하세요. 이 게시물에는 당사 스폰서 및 계열사의 링크가 포함될 수 있으며 Flywheel Publishing은 이를 통해 취한 조치에 대해 보상을 받을 수 있습니다."
      ],
      "marketInterpretation": [
        "내부자 매도만으로 전망 악화를 단정할 수 없으며 옵션 행사·10b5-1 계획·보유비중을 함께 봐야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $206.57, $224.45,, 9.88% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 내부자 매도 · 맥락 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "임원이 주식을 팔았다는 사실만으로 회사가 나빠졌다고 볼 수는 없습니다. 반복 여부와 보유 주식 중 얼마나 팔았는지가 중요합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "내부자 매도만으로 전망 악화를 단정할 수 없으며 옵션 행사·10b5-1 계획·보유비중을 함께 봐야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $206.57, $224.45,, 9.88% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "Form 4 거래 코드",
        "전체 보유주식 대비 비율",
        "여러 임원의 반복 매도"
      ]
    },
    {
      "id": "8ce0de49d46443084aaf",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Opera and Google Renew Search Distribution Agreement",
      "headlineKo": "Opera와 Google이 검색 배포 계약을 갱신했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=966e3d9c58960498de5e7d37c230c11f0f33aa7977e9bedb5d38d4011ad11cc1",
        "publishedAt": 1797946200,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Opera and Google Renew Search Distribution Agreement",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "93ac74fe3dec552e70ca",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "COHR",
        "INTC",
        "QQQ",
        "SPY",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "X-energy CEO Says Nuclear Can Bring Power Prices Back To ‘More Normal Levels’ After Amazon-Vistra Deal",
      "headlineKo": "X-energy CEO는 원자력이 Amazon-Vistra 거래 이후 전력 가격을 '보다 정상적인 수준'으로 되돌릴 수 있다고 말합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=cf734c5b76cce1817404bab6901b6a5401459697a2576ccf1c7732030e94bd0d",
        "publishedAt": 1797945442,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "X-energy CEO는 원자력이 Amazon-Vistra 거래 후 전력 가격을 '보다 정상적인 수준'으로 되돌릴 수 있다고 말합니다. AI 에이전트 Trending News Earnings All DIA 0.01% SPY 0.47% QQQ 1.50% Trending MP 13.54% COHR 13.51% DIA 0.01% INTC 5.78% GILD 2.92% FLO 13.9",
        "X-energy CEO는 원자력이 Amazon-Vistra 거래 이후 전력 가격을 '보다 정상적인 수준'으로 되돌릴 수 있다고 말합니다. X-energy CEO J.",
        "Clay Sell은 인터뷰에서 CNBC와의 인터뷰에서 원자력 발전이 시간이 지남에 따라 천연가스에 비해 더욱 경쟁력을 갖게 될 수 있다고 말했습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.01%, 0.47%, 1.50% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.01%, 0.47%, 1.50% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "edb02e0f5a77cfb9ed39",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "VST",
      "relatedTickers": [
        "AMZN",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "X-energy CEO Says Nuclear Can Bring Power Prices Back To ‘More Normal Levels’ After Amazon-Vistra Deal",
      "headlineKo": "X-energy CEO는 원자력이 Amazon-Vistra 거래 이후 전력 가격을 '보다 정상적인 수준'으로 되돌릴 수 있다고 말합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=cf734c5b76cce1817404bab6901b6a5401459697a2576ccf1c7732030e94bd0d",
        "publishedAt": 1797945442,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "X-energy CEO Says Nuclear Can Bring Power Prices Back To ‘More Normal Levels’ After Amazon-Vistra Deal",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "VST에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "3905fe940822fabe53bd",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMD",
        "AMZN",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "AWS",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Customer Paradigm Shares Insights on AWS' $1B AI Investment in DesignRush Feature",
      "headlineKo": "Customer Paradigm은 DesignRush 기능에 대한 AWS의 10억 달러 AI 투자에 대한 통찰력을 공유합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=e9b78fecaef81cfaf12d07f3a1903f4afb924f0c979dd4f2de6f5d58f5fc6efb",
        "publishedAt": 1797945300,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 AMZN의 사업과 관련된 'Customer Paradigm Shares Insights on AWS' $1B AI Investment in DesignRush Feature' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "b959015c8b6b2a7a6d46",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "AAPL",
        "MSFT",
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Why Apple Stock Beat Nvidia And Microsoft, And What Comes Next",
      "headlineKo": "Apple 주식이 Nvidia와 Microsoft를 능가하는 이유와 그 다음 단계",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=4329c929138c7383cd8026e0513bfc0b173de091ead9b6fee271e41657358436",
        "publishedAt": 1797945046,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Apple 주식이 Nvidia와 Microsoft를 능가하는 이유와 그 다음 단계 | Trefis Trefis 스토리라인 Apple 주식이 Nvidia와 Microsoft를 앞지른 이유와 향후 계획 2026년 12월 22일 · Trefis Team AAPL YTD +26.2% SPY YTD +8.5% QQQ YTD +10.7% 분석",
        "12월 14일 기준 애플은 22.8%의 수익률을 기록했고, 엔비디아(NVDA)는 33.5%, 마이크로소프트(MSFT)는 10.7%, 알파벳(GOOG)은 14.6% 하락했다.",
        "12월 18일까지 애플의 이익은 대략 20%로 줄어들었습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 26.2%, 8.5%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 26.2%, 8.5%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "d594968d57f56e34cc99",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Micron’s Revenue Jumped 366% in Q1. But Is the Memory Boom Peaking?",
      "headlineKo": "마이크론의 1분기 매출은 366% 증가했습니다. 하지만 메모리 붐이 정점에 달하고 있는 걸까요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=fa8305b10bef361c407ec7b21f69a16eb1e37836e2a989a2bd26bf3f6a331e94",
        "publishedAt": 1797944701,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "마이크론의 1분기 매출은 366% 증가했습니다.",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,314.59 -0.5% -34.57 DJI 49,848.63 +0.1% +48.80 NASDAQ 24,774.40 -1.0% -242.89 비트코인 $45,339.00 +0.5% +$206.91 ANT $143.14 -3.6%",
        "그러나 회사의 2027년 2분기 매출 지침은 추정치를 근소하게 웃돌았고, 순차적 매출 성장도 둔화되고 있습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 366%, 3.74%, 737% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 366%, 3.74%, 737% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "7dcba58ec418e718428b",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "LG ELECTRONICS EXPANDS AUTOMOTIVE SOFTWARE COLLABORATION WITH GOOGLE",
      "headlineKo": "LG전자, 구글과 자동차 소프트웨어 협력 확대",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=63c7259b181109a90ab7b84544aa21391943333343c029f0780e2158e7437d7c",
        "publishedAt": 1797944400,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "LG전자, 구글과 자동차 소프트웨어 협력 확대"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "0d764666d7585ba4d43d",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Here's the One Thing Stopping Me From Investing in Palantir for 2027",
      "headlineKo": "2027년에 Palantir에 투자하는 것을 막는 한 가지 이유는 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=41b29972d2098c57b3e41c5c51abfa7c2084c1385ad4567194c4e4891dd31835",
        "publishedAt": 1797944101,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "2027년에 Palantir에 투자하는 것을 방해하는 한 가지 이유는 다음과 같습니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,312.27 -0.5% -36.89 DJI 49,844.10 +0.1% +44.27 NASDAQ 24,752.",
        "Palantir에 대한 투자를 보장하기에는 더 저렴한 가치로 거래되는 AI 주식이 너무 많습니다.",
        "Palantir Technologies보다 우리가 더 좋아하는 10가지 주식 > Palantir Technologies( PLTR -0.85% )는 주력 투자 중 하나이며 2023년 인공 지능 붐이 시작된 이후 꽤 좋은 성과를 거두었습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.85%, 100%, $205.28 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.85%, 100%, $205.28 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "01f83eaa2adf95d62d11",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "How Far Could Oracle Stock Fall If Cash Arrives Late?",
      "headlineKo": "현금이 늦게 도착할 경우 Oracle 주식은 얼마나 하락할 수 있습니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=37178b791de34196da98f87fd746a13b853b89c23f64631fc91a63ba54aa70e3",
        "publishedAt": 1797943832,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "현금이 늦게 도착할 경우 Oracle 주식은 얼마나 하락할 수 있습니까?",
        "| Trefis Trefis 스토리라인 현금이 늦게 도착할 경우 Oracle 주식은 얼마나 하락할 수 있습니까?",
        "2026년 12월 22일 · Trefis Team ORCL YTD -37.1% SPY YTD +8.5% QQQ YTD +10.7% ORCL 분석 → Oracle은 비즈니스에서 현금을 가져오는 것보다 훨씬 빠르게 AI 데이터 센터에 지출하고 있으며, 이러한 변화가 예상되는 시기를 투자자에게 알렸습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 37.1%, 8.5%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 37.1%, 8.5%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "9014d320f43c012ba566",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "It’s “Going to Be Impossible” for Apple to Catch Up in AI, per Mark Gurman. Can Its Premium Survive That?",
      "headlineKo": "Mark Gurman에 따르면 Apple이 AI를 따라잡는 것은 \"불가능할 것\"입니다. 프리미엄이 살아남을 수 있을까요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=66a990bfeb573091b56058aace02c3dfc1564f0f9fe8cd901117f039f73d5b96",
        "publishedAt": 1797943830,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Mark Gurman에 따르면 Apple이 AI를 따라잡는 것은 \"불가능할 것\"입니다.",
        "| TIKR.com 평가 Mark Gurman에 따르면 Apple이 AI를 따라잡는 것은 \"불가능할 것\"입니다.",
        "Wiltone Asuncion • 6분 읽기 검토자: Michael Douglass 마지막 업데이트 2026년 12월 22일 Pexels의 琦 刘 및 Canva를 통한 Getty Images의 pinglabel 주요 내용 Bloomberg의 Mark Gurman은 Apple이 따라잡는 것이 \"불가능할 것\"이라고 말했습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 5%, 48%, $479 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AAPL에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 5%, 48%, $479 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AAPL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "2bdab51083a559fbf4b3",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "META",
      "relatedTickers": [
        "META",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Meta Is Up 18% in a Month and Has 55 Buy Ratings With Just One Sell. Here’s What Wall Street Expects",
      "headlineKo": "Meta는 한 달 만에 18% 상승했으며 단 한 번의 매도만으로 55개의 매수 등급을 받았습니다. 월스트리트가 기대하는 바는 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1973da51e67d8b95e51f57fbe1224a3ba9baa09dde9dc8ee27bbfe2d3e796855",
        "publishedAt": 1797943562,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Meta는 한 달 만에 18% 상승했으며 단 한 번의 매도만으로 55개의 매수 등급을 받았습니다.",
        "월 스트리트가 기대하는 바는 다음과 같습니다. - 연중무휴 월 스트리트",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,322.90 −0.46% Dow Jones 49,874.20 +0.02% Nasdaq 100 27,533.80 −1.34% Russell 2000 2,685.71 −0.51% S&P 500 7,322.90 −0.46% 다우존스 49,874.20 +0.02% 나스닥 100 27,533.80 −1.34% 러셀 20"
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 18%, $856.05., 18.4% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "META에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 18%, $856.05., 18.4% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "META",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "bebf8b2cec432e1df9e8",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Vistra Stock Rose 6.5% On Amazon's Nuclear Power Deal",
      "headlineKo": "Amazon의 원자력 거래로 Vistra 주가 6.5% 상승",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=18dcc790ef7616b08f785eaa947439c38488db6c7ab0cb38fdf084872f6f91cb",
        "publishedAt": 1797943207,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Amazon의 원자력 거래로 Vistra 주가 6.5% 상승"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "b7d3da73d30fb0a6b9a0",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "VST",
      "relatedTickers": [
        "AMZN",
        "SPY",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Vistra Stock Rose 6.5% On Amazon's Nuclear Power Deal",
      "headlineKo": "Amazon의 원자력 거래로 Vistra 주가 6.5% 상승",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=18dcc790ef7616b08f785eaa947439c38488db6c7ab0cb38fdf084872f6f91cb",
        "publishedAt": 1797943207,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Amazon의 원자력 거래로 Vistra 주가 6.5% 상승 | Trefis Trefis Storylines Vistra 주식은 Amazon의 원자력 거래에서 6.5% 상승 2026년 12월 22일 · Trefis Team VST YTD -7.4% SPY YTD +8.5% XLU YTD +3.3% VST 분석 → Vistra 주식",
        "우리가 측정한 초기 대형 기술 원자력 발전 거래 5개 중 4개에서 판매자의 주가는 3개월 후 더 올랐으며 Talen은 첫 번째 Amazon 거래 이후 52% 상승했습니다.",
        "투자자들은 신규 원자로가 아닌 기존 발전소에 대한 20년 계약 고객에 대한 비용을 지불하고 있습니다. 소형 원자로 제조업체인 Oklo는 올해 69% 하락했습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6.5%, 7.4%, 8.5% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "VST에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6.5%, 7.4%, 8.5% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "9e3b5063a890430d3baf",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AVGO",
      "relatedTickers": [
        "AMD",
        "AVGO",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Broadcom",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Sundar Pichai and Mark Zuckerberg Are Spending $125 Billion. Broadcom Is Collecting a Big Share of It",
      "headlineKo": "순다르 피차이(Sundar Pichai)와 마크 저커버그(Mark Zuckerberg)가 1,250억 달러를 지출하고 있습니다. Broadcom은 그것의 큰 몫을 모으고 있습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1fefcf7f2b0dfc8b31a1ebc387522016dfc6e141e2a43ca3bb64422a99dfdeba",
        "publishedAt": 1797943148,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "기사에서 언급된 규모: $125 Billion, $399.79., $125 billion, $132 billion, $51.36 billion, $135 billion, $145 billion, 31.57%.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 AVGO의 사업과 관련된 'Sundar Pichai and Mark Zuckerberg Are Spending $125 Billion. Broadcom Is Collecting a Big Share of It' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 매출·EPS·영업이익률 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "02bff97eb68d8f70bab4",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "AMZN",
        "GOOGL",
        "MSFT"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "AWS",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Google Cloud’s Backlog Is Above $500 Billion on Over 100% Growth. So Where Does That Leave AWS and Azure?",
      "headlineKo": "Google Cloud의 백로그는 100% 이상의 성장으로 5,000억 달러를 넘었습니다. 그렇다면 AWS와 Azure는 어떻게 될까요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1311e823cd3ecfe28db09b2493459ec2ea89140d17004c794d65d81e5ce378a1",
        "publishedAt": 1797943091,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Google Cloud의 백로그는 100% 이상의 성장으로 5,000억 달러를 넘었습니다.",
        "그렇다면 AWS와 Azure는 어떻게 될까요?",
        "| TIKR.com 기본 분석 Google Cloud의 백로그는 100% 이상의 성장으로 5,000억 달러를 넘었습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $500 Billion, 100%, 103% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $500 Billion, 100%, 103% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "24b40430b7d9702cd997",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "GOOGL",
        "ORCL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "SpaceX vs. Oracle: David Tepper Just Loaded Up on Both—Only One Has the 2027 Cash-Flow Math",
      "headlineKo": "SpaceX 대 Oracle: David Tepper가 두 가지 모두에 성공했습니다. 단 하나만이 2027년 현금 흐름 수학을 가지고 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=4d4b5e697f7b8b7bbe3268e6ec552c15386f882a2b80a1ee079be5a87d3127cd",
        "publishedAt": 1797943011,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Oracle: David Tepper가 두 가지 모두를 준비했습니다. 단 하나만이 2027년 현금 흐름 수학을 가지고 있습니다. - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,297.40 −0.80% Dow Jones 49,692.00 −0.34% Nasdaq 100 27,381.40 −1.88% Russell 2000 2,674.56 −0.93% S&P 500 7,297.40 −0.80% 다우존스 49,692.00 −0.34% 나스닥 100 27,381.40 −1.88% 러셀 20",
        "Oracle: David Tepper가 두 가지 모두에 로드했습니다. 단 한 명만이 2027년 현금 흐름 수학을 가지고 있습니다. 작성자: Alex Sirois 2026년 12월 22일 오전 7시 36분(ET) 게시 · 3분 읽기 𝕏 f ⧉ Google 검색에서 우리를 기본 소스로 추가 © Scott Cunningham / Getty Images Sport"
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $7.60 billion, 830%, 69% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $7.60 billion, 830%, 69% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "96621d52c5a4da82eb26",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "NVDA",
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Michael Burry Dumped His Nvidia Calls in Under a Week and Is Shorting Palantir Again",
      "headlineKo": "Michael Burry는 일주일 안에 Nvidia 통화를 중단하고 Palantir를 다시 단락시키고 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=ccd0ba96664862f1e0d1d6e7b770473892f75a0c56e9eda96bf8e6e59a0e312b",
        "publishedAt": 1797942749,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Michael Burry는 일주일도 안 되어 Nvidia 통화를 중단하고 Palantir를 다시 단락시키고 있습니다. - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,322.90 −0.46% Dow Jones 49,874.20 +0.02% Nasdaq 100 27,533.80 −1.34% Russell 2000 2,685.71 −0.51% S&P 500 7,322.90 −0.46% 다우존스 49,874.20 +0.02% 나스닥 100 27,533.80 −1.34% 러셀 20",
        "© favoritesphoto / Shutterstock.com Michael Burry는 5일 동안 최신 Nvidia(NASDAQ:NVDA | NVDA Price Prediction) 콜 옵션을 보유했습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $208., $207.04,, 1.36% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $208., $207.04,, 1.36% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "b1ed0fd239d3149e9033",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "QCOM",
      "relatedTickers": [
        "QCOM"
      ],
      "relatedEntities": [
        {
          "name": "Qualcomm",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "BMW",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 자동차 수주·매출 반영",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Qualcomm (QCOM) Is Becoming A Key AI Chip Vendor For Robotics And Autonomy",
      "headlineKo": "Qualcomm(QCOM)은 로봇공학과 자율성을 위한 핵심 AI 칩 공급업체로 거듭나고 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=a6991e40fb7d9909280a576ef28ba3cc99e6a4217ee974d7f65b749d53d3f626",
        "publishedAt": 1797941421,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "BMW 관련 자동차 칩 사업 확대를 다룬 뉴스입니다.",
        "고객 계약·설계 채택은 긍정적 출발이지만 계약이 곧바로 매출로 잡히는 것은 아닙니다.",
        "실제 차량 출시와 Qualcomm 칩 탑재 이후 매출·이익 반영 여부를 확인해야 합니다."
      ],
      "marketInterpretation": [
        "QCOM이 스마트폰 의존도를 낮추고 자동차·IoT로 포트폴리오를 넓히는 흐름입니다.",
        "자동차 사업은 수주부터 양산까지 시간이 걸리므로 단기 실적보다 수주잔고와 양산 일정이 중요합니다."
      ],
      "aiInference": [
        "이 기사는 QCOM의 사업과 관련된 'Qualcomm (QCOM) Is Becoming A Key AI Chip Vendor For Robotics And Autonomy' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "BMW와 협력한다는 소식은 좋은 출발이지만, 계약만으로 바로 이익이 늘었다는 뜻은 아닙니다.",
        "실제 자동차에 칩이 들어가고 판매가 시작되어야 매출로 확인됩니다.",
        "장기 성장에는 긍정적이지만 오늘 바로 매수하라는 신호는 아닙니다."
      ],
      "whyItMatters": [
        "QCOM이 스마트폰 의존도를 낮추고 자동차·IoT로 포트폴리오를 넓히는 흐름입니다.",
        "자동차 사업은 수주부터 양산까지 시간이 걸리므로 단기 실적보다 수주잔고와 양산 일정이 중요합니다."
      ],
      "impacts": [
        {
          "ticker": "QCOM",
          "direction": "긍정",
          "reason": "자동차 고객·설계 채택 확대 가능성",
          "basis": "analysis"
        }
      ],
      "watch": [
        "자동차 부문 매출과 신규 설계 채택 수",
        "BMW 양산 시점·계약 규모",
        "QCT 영업이익률과 현금흐름"
      ]
    },
    {
      "id": "87c4a34e40696fae5bc6",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "MSFT",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Microsoft Investors Lost 10% in a Month. One Analyst Predicts a 57% Surge From Here",
      "headlineKo": "마이크로소프트 투자자들은 한 달 만에 10% 손실을 입었습니다. 한 분석가는 여기서부터 57%의 급증을 예측합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c5651168d35dc8527c96965ba2c3f01b5ef1ccadc061bbd463a589a33625954b",
        "publishedAt": 1797941223,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "마이크로소프트 투자자들은 한 달 만에 10% 손실을 입었습니다.",
        "한 분석가는 여기에서 57%의 급증을 예측합니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,322.90 −0.46% Dow Jones 49,874.20 +0.02% Nasdaq 100 27,533.80 −1.34% Russell 2000 2,685.71 −0.51% S&P 500 7,322.90 −0.46% 다우존스 49,874.20 +0.02% 나스닥 100 27,533.80 −1.34% 러셀 20"
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 10%, 57%, $458.76, — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 10%, 57%, $458.76, — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "953dbdd930572fd05223",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "LITE",
      "relatedTickers": [
        "LITE",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Lumentum Stock At $691. JDSU In 2000 Again?",
      "headlineKo": "Lumentum 주식은 $691입니다. JDSU가 2000년에 또?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=540c9748726585e76b7352c02ae9958bd2200575de444cfc35d91edc58c7181b",
        "publishedAt": 1797940237,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "| Trefis Trefis Storylines Lumentum 주식은 $691입니다.",
        "2026년 12월 21일 · Trefis Team LITE YTD +86.9% SPY YTD +8.5% QQQ YTD +10.7% LITE 분석 → Lumentum의 판매 가격 대비 배수는 5월 11일 29.5에서 12월 18일 13.1로 떨어졌지만 대부분 매출이 따라잡았기 때문입니다.",
        "2000년에도 JDSU와 Ciena는 1년 더 매출을 126%, 87% 증가시켰지만 주가는 그해 90%, 85% 하락해 상위 대비 약 99% 하락했습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $691., 86.9%, 8.5% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "LITE의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "LITE에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $691., 86.9%, 8.5% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "LITE의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "LITE",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "8c9359a58c4cc0436193",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "META",
      "relatedTickers": [
        "META",
        "MSFT"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Opinion: The AI Trade “Simultaneously Demands Higher Rates” by Driving Inflation, per Luke Gromen. Meta and Microsoft’s Build Gets Pricier",
      "headlineKo": "의견: Luke Gromen에 따르면 AI 거래는 인플레이션을 촉진하여 \"동시에 더 높은 금리를 요구합니다\". Meta와 Microsoft의 빌드가 더 비싸집니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=ac1e5f50cdf700016c6349ae13ea74e2d8e9524370405ae0d033f23f5e1d544b",
        "publishedAt": 1797939390,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "의견: Luke Gromen에 따르면 AI 거래는 인플레이션을 촉진하여 \"동시에 더 높은 금리를 요구합니다\".",
        "Meta와 Microsoft의 빌드 가격이 더 비싸집니다 | TIKR.com 일반 투자 의견: Luke Gromen에 따르면 AI 거래는 인플레이션을 촉진하여 \"동시에 더 높은 금리를 요구합니다\".",
        "Meta와 Microsoft의 빌드가 더 비싸짐 Wiltone Asuncion • 6분 읽기 검토자: Michael Douglass 최종 업데이트: 2026년 12월 22일 Canva의 Proxima Studio 주요 내용 매크로 전략가 Luke Gromen은 AI 빌드를 유지하려면 더 낮은 속도가 필요하다고 말합니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $25 billion, $7.7 billion, $135 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "META에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $25 billion, $7.7 billion, $135 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "META",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "c2063293c7df213f739f",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "NVDA",
        "PLTR"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Michael Burry Exits Nvidia, Renews Bet Against $500 Billion Palantir",
      "headlineKo": "Michael Burry는 Nvidia를 떠나 5천억 달러 규모의 Palantir에 대한 투자를 재개했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=237829877e72a2e94102e05c49ab8ad739ddc138ce0103d9f98115696a00c0dd",
        "publishedAt": 1797938719,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Michael Burry는 Nvidia를 떠나 5천억 달러 규모의 Palantir에 대한 투자를 재개했습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "c8ef1dbf56b9b08878c2",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "“Nobody Really Is Buying” Vision Pro, per Mark Gurman. Apple’s Wearables Line Needs Its Next Hit From Glasses",
      "headlineKo": "Mark Gurman의 “아무도 실제로 구매하지 않습니다” Vision Pro. Apple의 웨어러블 라인은 안경에서 다음 히트작이 필요합니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=3cfabb85cd201247a55fb4458e83a1e9de2db1dacc2aed572daabf226b3ca3e6",
        "publishedAt": 1797937581,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Mark Gurman의 “아무도 실제로 구매하지 않습니다” Vision Pro.",
        "Apple의 웨어러블 제품군은 안경에서 다음 히트작이 필요합니다 | TIKR.com 주식 리뷰 Mark Gurman의 \"아무도 실제로 구매하지 않는\" Vision Pro.",
        "Apple의 웨어러블 라인에 안경 Wiltone Asuncion의 다음 히트작 필요"
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $479 billion, $607 billion, 4% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AAPL에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $479 billion, $607 billion, 4% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AAPL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "55a77063b29a77d93224",
      "schemaVersion": 1,
      "eventType": "supply_chain",
      "eventLabel": "공급망 문제",
      "primaryTicker": "ASML",
      "relatedTickers": [
        "ASML"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "단기·중기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "ASML Says MATCH Act Could Disrupt Chip Supply Chains As Shares Fall After House Vote",
      "headlineKo": "ASML은 MATCH법이 하원 투표 후 주가 하락으로 인해 칩 공급망을 혼란에 빠뜨릴 수 있다고 말합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=2739a446529d9b2682021e7376caf86f35844c98178bfd2734b76f8649cb2709",
        "publishedAt": 1797937207,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "ASML은 MATCH법이 하원 투표 후 주가 하락으로 인해 칩 공급망을 혼란에 빠뜨릴 수 있다고 말합니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "ASML",
          "direction": "risk",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "5cb5ef9026ea3bf9f81c",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "AMAT",
      "relatedTickers": [
        "AMAT",
        "AMD",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Applied Materials vs. Advanced Micro Devices: AMD Could Deliver Explosive AI Growth in 2027. But Is Applied Materials the Smarter Buy?",
      "headlineKo": "Applied Materials vs. Advanced Micro Devices: AMD는 2027년에 폭발적인 AI 성장을 이룰 수 있습니다. 그러나 Applied Materials가 더 현명한 선택일까요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=8dd58115e063c7e5a038c633da07d7cb924c33de14058dd384724a912226391f",
        "publishedAt": 1797936602,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "고급 마이크로 장치: AMD는 2027년에 폭발적인 AI 성장을 이룰 수 있습니다.",
        "하지만 어플라이드 머티어리얼즈가 더 현명한 선택일까요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,314.59 -0.5% -34.57 DJI 49,848.63 +0.1% +48.80 NASDAQ 24,774.40 -1.0% -242.89 비트코인 $45,339.00 +0.5% +$206.91 ANT $143.14 -3.6%"
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6.59%, 6.84%, $470.42 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMAT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMAT에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6.59%, 6.84%, $470.42 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMAT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMAT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "3bb14ef7ab02005f6879",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "TSM",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA",
        "ORCL",
        "TSM"
      ],
      "relatedEntities": [
        {
          "name": "TSMC",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Trump Calls Taiwan’s Chips “Made in China.” TSMC’s $288 Billion US Build Is Its Answer",
      "headlineKo": "트럼프, 대만 칩 '메이드 인 차이나' 주장 TSMC의 2,880억 달러 규모의 미국 빌드가 그 해답입니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b1a99f3a401879d8660c426dd82413f527b6352c91c4bff1c4ac5af9f7c5d5ab",
        "publishedAt": 1797936562,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "기사에서 언급된 규모: $288 Billion, $288 billion, 66.4%, 0.8%, $358.04, 50%, 25%, 2.5 times.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 TSM의 사업과 관련된 'Trump Calls Taiwan’s Chips “Made in China.” TSMC’s $288 Billion US Build Is Its Answer' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 매출·EPS·영업이익률 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "693002f1174bf22a79b2",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "META",
      "relatedTickers": [
        "META"
      ],
      "relatedEntities": [
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "low",
        "score": 42,
        "kind": "reported",
        "reason": "속보·의견 성격이 강해 원문 재확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기",
      "impactProbability": "낮음·확인 필요",
      "verificationStatus": "needs_confirmation",
      "headline": "Keybanc Maintains Overweight on Meta Platforms, Lowers Price Target to $880",
      "headlineKo": "Keybanc은 메타 플랫폼에 대한 비중확대를 유지하고 목표 가격을 880달러로 낮췄습니다.",
      "source": {
        "name": "Benzinga",
        "url": "https://finnhub.io/api/news?id=537e2ed8ec6160bfea2ba04b6cd896256bd66235c28bca17ed7301f27fb7bf91",
        "publishedAt": 1797931165,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Keybanc은 메타 플랫폼에 대한 비중확대를 유지하고 목표 가격을 880달러로 낮췄습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "META",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "32f1f781e9ce7416b4f7",
      "schemaVersion": 1,
      "eventType": "supply_chain",
      "eventLabel": "공급망 문제",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "MU, NVDA, AMD In Spotlight As Beth Kindig Warns Next-Gen AI Memory Could Worsen DRAM Shortage",
      "headlineKo": "Beth Kindig가 차세대 AI 메모리가 DRAM 부족을 악화시킬 수 있다고 경고하면서 MU, NVDA, AMD가 주목을 받음",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=bf69d3bf11935886961a99f988b5dba61c785dd41d7851bf761fe0c8ba83aee5",
        "publishedAt": 1797924812,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "MU, NVDA, AMD In Spotlight As Beth Kindig Warns Next-Gen AI Memory Could Worsen DRAM Shortage",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "부품 부족과 생산 지연은 출하량·재고·마진에 순차적으로 반영될 수 있습니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 공급망 · 생산 차질 확인 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "주문은 있어도 부품이나 생산 문제로 제때 팔지 못할 수 있다는 뉴스입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "부품 부족과 생산 지연은 출하량·재고·마진에 순차적으로 반영될 수 있습니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "출하 지연 기간",
        "재고와 리드타임",
        "매출총이익률·대체 공급처"
      ]
    },
    {
      "id": "465a1c14c4a5cafe94d8",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "AMD",
      "relatedTickers": [
        "AMD",
        "INTC",
        "MU",
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "MU, NVDA, AMD In Spotlight As Beth Kindig Warns Next-Gen AI Memory Could Worsen DRAM Shortage",
      "headlineKo": "Beth Kindig가 차세대 AI 메모리가 DRAM 부족을 악화시킬 수 있다고 경고하면서 MU, NVDA, AMD가 주목을 받음",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=bf69d3bf11935886961a99f988b5dba61c785dd41d7851bf761fe0c8ba83aee5",
        "publishedAt": 1797924812,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Beth Kindig가 차세대 AI 메모리가 DRAM 부족을 악화시킬 수 있다고 경고하면서 MU, NVDA, AMD가 주목받음 AI 에이전트 Trending News Earnings All DIA 0.19% SPY 0.27% QQQ 1.04% Trending INTC 3.14% AMD 4.59% NVDA 4.26% IREN 4.00% SHOP 0.36% VNDA 2.32% 스카이 4",
        "Beth Kindig가 차세대 AI 메모리가 DRAM 부족을 악화시킬 수 있다고 경고하면서 MU, NVDA, AMD가 주목을 받고 있습니다. Kindig는 HBM4와 HBM4E가 HBM3보다 비트당 33% 더 많은 제조 용량을 필요로 할 수 있다고 말했습니다.",
        "이 사진 일러스트에서는 배경에 Nvidia 로고가 있는 스마트폰에 AMD 로고가 표시되어 있습니다. (사진 일러스트: Avishek Das/SOPA Images/LightRocket via Getty Images) Deepti Sri · Stocktwits 게시일: 2026년 12월 22일 | 2:3"
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.19%, 0.27%, 1.04% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMD의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMD에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.19%, 0.27%, 1.04% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMD의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMD",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "306bf5f462736618f6e9",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "PLTR"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "low",
        "score": 42,
        "kind": "reported",
        "reason": "속보·의견 성격이 강해 원문 재확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "낮음·확인 필요",
      "verificationStatus": "needs_confirmation",
      "headline": "Surf Air Mobility Signs Up To $27 Million SurfOS Enterprise Software Agreement With Flexjet Parent, Powered By Palantir",
      "headlineKo": "Surf Air Mobility는 Palantir가 제공하는 Flexjet 모기업과 최대 2,700만 달러 규모의 SurfOS 엔터프라이즈 소프트웨어 계약을 체결했습니다.",
      "source": {
        "name": "Benzinga",
        "url": "https://finnhub.io/api/news?id=f919fd5c459e7dd8f788a5fc169aa1820d4c1c939e67a37dd333f8eadac85102",
        "publishedAt": 1797924729,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Surf Air Mobility는 Palantir가 제공하는 Flexjet 모기업과 최대 2,700만 달러 규모의 SurfOS 엔터프라이즈 소프트웨어 계약을 체결했습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "428145ea7ec42649d373",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "ANET",
      "relatedTickers": [
        "ANET",
        "COHR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Jim Cramer Sees More Upside In CSCO, ANET Stocks After More Than 70% Rally This Year — Why This Strategist Is Buying Cisco For 2027",
      "headlineKo": "Jim Cramer는 올해 70% 이상의 상승세를 보인 CSCO, ANET 주식에서 더 많은 상승 가능성을 확인했습니다. — 이 전략가가 2027년에 Cisco를 인수하는 이유",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=0f1acc27cd6dc6c6e3308ab205c39f69e31545c4db4ba0959f6ae380aa3b5d63",
        "publishedAt": 1797924087,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Jim Cramer는 올해 70% 이상의 상승 이후 CSCO, ANET 주식에서 더 많은 상승세를 확인했습니다. 이 전략가가 2027 AI 에이전트를 위해 Cisco를 구매하는 이유 Trending News Earnings All DIA 0.02% SPY 0.52% QQQ 1.56% Trending MP 12.36% COHR 13.51% DIA 0.02% I",
        "Jim Cramer는 올해 70% 이상의 상승세를 보인 CSCO, ANET 주식에서 더 많은 상승세를 확인했습니다. 이 전략가가 2027년에 Cisco를 구매하는 이유 CNBC의 Jim Cramer는 Cisco와 Arista가 AI 비즈니스와 함께 강력한 사이버 보안 기회를 갖고 있다고 믿습니다.",
        "이 사진 일러스트에서 사람은 Cisco Systems Inc.의 로고가 표시된 스마트폰을 들고 있습니다.(사진 일러스트: Cheng Xin/Getty Images) Aashika Suresh · Stocktwits 게시일 2026년 12월 22일 | 오전 2:21 EST 공유 · Cramer에 우리를 추가해 주세요"
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 70%, 0.02%, 0.52% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ANET의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ANET에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 70%, 0.02%, 0.52% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ANET의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ANET",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "48500ee3aa126481b502",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "VST",
      "relatedTickers": [
        "VST"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "low",
        "score": 42,
        "kind": "reported",
        "reason": "속보·의견 성격이 강해 원문 재확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "낮음·확인 필요",
      "verificationStatus": "needs_confirmation",
      "headline": "B of A Securities Maintains Buy on Vistra, Raises Price Target to $215",
      "headlineKo": "B of A Securities, Vistra에 대한 매수 유지, 목표 가격을 215달러로 인상",
      "source": {
        "name": "Benzinga",
        "url": "https://finnhub.io/api/news?id=da5dce59784c23c76172a7b7f2fc99e46b35dea2249644cf810c091b25c50d9b",
        "publishedAt": 1797924019,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "B of A Securities Maintains Buy on Vistra, Raises Price Target to $215",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "VST에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "8b68dfac935e0d75afd6",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Cognizant introduces agentic AI offering for Oracle enterprise finance",
      "headlineKo": "Cognizant, Oracle Enterprise Finance용 에이전트 AI 제품 출시",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=9b18791736484b3391aeb19a0b8b5565723433a4c75ca656747073cc6b1a047a",
        "publishedAt": 1797923701,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 ORCL의 사업과 관련된 'Cognizant introduces agentic AI offering for Oracle enterprise finance' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "7c8a6d058bdd155c39b7",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "SNDK",
      "relatedTickers": [
        "COHR",
        "INTC",
        "MU",
        "NVDA",
        "QQQ",
        "SNDK",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "NVDA, MU, SNDK, APLD Slide Overnight — China Reportedly Weighs Pushback Against US Chip Bill Targeting GPU Rentals",
      "headlineKo": "NVDA, MU, SNDK, APLD 밤새 하락 - 중국은 GPU 임대를 목표로 하는 미국 칩 법안에 대한 반발을 고려하고 있는 것으로 알려짐",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=e7d92eda4be193fc1fde6b8aa5c269136d81a9c4327c64394839ff3a731e66a6",
        "publishedAt": 1797921907,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "밤새 NVDA, MU, SNDK, APLD 슬라이드 — 중국은 GPU 임대를 목표로 하는 미국 칩 법안에 대한 반발을 우려하는 것으로 알려졌습니다. AI 에이전트 동향 뉴스 수익 전체 DIA 0.05% SPY 0.53% QQQ 1.56% 추세 MP 13.06% COHR 13.34% DIA 0.05% INTC 5.82% MCD 1.0",
        "NVDA, MU, SNDK, APLD 슬라이드 밤새 — 중국은 GPU 임대를 목표로 하는 미국 칩 법안에 대한 반발을 우려하고 있는 것으로 알려짐",
        "이 사진에서는 2025년 4월 10일 터키 앙카라에서 미국 국기가 보이는 동안 도널드 트럼프 미국 대통령과 시진핑 중국 국가주석의 초상화가 컴퓨터 화면에 표시됩니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.05%, 0.53%, 1.56% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SNDK에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.05%, 0.53%, 1.56% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SNDK",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "0112ba6257b945804105",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "ANET",
      "relatedTickers": [
        "ANET"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Arista Tops William Blair’s List of Winners in the Race to Protect Data Centers From Quantum Attacks",
      "headlineKo": "Arista, 양자 공격으로부터 데이터 센터를 보호하기 위한 경쟁에서 William Blair가 선정한 우승자 목록에서 1위를 차지",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=91da354c2ff2b0fe76e2d1680a27be630ab68bf536e96a22364ac093371d1f23",
        "publishedAt": 1797920696,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Arista, 양자 공격으로부터 데이터 센터를 보호하기 위한 경쟁에서 William Blair가 선정한 우승자 목록에서 1위를 차지 | TIKR.com 주식 리뷰 Arista, 양자 공격으로부터 데이터 센터를 보호하기 위한 경쟁에서 William Blair의 승자 목록에서 1위를 차지 Wiltone Asunc",
        "Arista의 더 강력한 사례는 AI 성장이며, 양자 업그레이드 주기는 보너스가 될 것입니다.",
        "William Blair는 대부분의 변화가 소프트웨어 업데이트를 통해 이루어지며 주문이 더 빨리 접수되더라도 매출이 점진적으로 증가할 것으로 예상합니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 7.2%, $230.67, 58.5% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ANET의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ANET에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 7.2%, $230.67, 58.5% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ANET의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ANET",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "7f7fa4b7eb29e2ab2557",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AVGO",
      "relatedTickers": [
        "AVGO",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Broadcom",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Is Broadcom a Millionaire-Maker Stock?",
      "headlineKo": "Broadcom은 백만장자 주식인가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1591504f8af0fbb9c6392b2778b95e522a60baf82f8e73508807ae9781f4d4cb",
        "publishedAt": 1797920402,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Broadcom은 백만장자 주식인가요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,349.16 +0.7% +47.83 DJI 49,799.83 +0.5% +225.20 NASDAQ 25,017.28 +0.5% +129.10 비트코인 $45,575.00 +0.6% +$266.12 ANT $148.50 -4.2%",
        "해당 주식은 이미 시가총액 2조 달러에 거래되고 있습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $2 trillion, $10 billion, 2.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AVGO에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $2 trillion, $10 billion, 2.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AVGO",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "48c90717a3ed3d3be4e3",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL",
        "AMD",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Michael Burry Vs. Steve Eisman — The ‘Big Short’ Investors Saw Trouble In AI Stocks But Had Very Different NVDA, MU And AAPL Bets In 2026",
      "headlineKo": "마이클 버리 대. Steve Eisman — '빅쇼트' 투자자들은 AI 주식에서 어려움을 겪었지만 2026년에는 매우 다른 NVDA, MU 및 AAPL 베팅을 했습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=bb5625bc99120e43cbee3f0bb4aca6d8cffb415391190623d884a68820131906",
        "publishedAt": 1797920106,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 AAPL의 사업과 관련된 'Michael Burry Vs. Steve Eisman — The ‘Big Short’ Investors Saw Trouble In AI Stocks But Had Very Different NVDA, MU And AAPL Bets In 2026' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "2f3da1058e854413e151",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "ANET",
        "META",
        "MSFT"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Opinion: 2027 Will Be “a Show Me Market for Tech.” Microsoft and Meta Have to Deliver, Not Talk",
      "headlineKo": "의견: 2027년은 \"기술을 위한 쇼미 시장\"이 될 것입니다. Microsoft와 Meta는 대화가 아니라 전달해야 합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=d6a19cb4e211b2565e59acedcfcbb2d22035bff9118f8d0e9480a06035cc7892",
        "publishedAt": 1797919015,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "의견: 2027년은 \"기술을 위한 쇼미 시장\"이 될 것입니다. Microsoft와 Meta는 대화가 아니라 전달해야 합니다 | TIKR.com 기본 분석 의견: 2027년은 \"기술을 위한 쇼미 시장\"이 될 것입니다. Microsoft와 Meta는 대화가 아닌 전달해야 함 Nikko Henson • 6",
        "메타 플랫폼(META)은 자본 지출 증가에도 불구하고 2027년에 21%의 수익 성장을 예상하는 분석가와 함께 더 많은 것을 입증했습니다.",
        "Arista Networks(ANET)와 Nebius Group(NBIS)도 지속적인 AI 인프라 투자에 의존하고 있습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 18%, 16%, 21% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 18%, 16%, 21% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "57817b4f15c8a216787a",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "low",
        "score": 42,
        "kind": "reported",
        "reason": "속보·의견 성격이 강해 원문 재확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기·장기",
      "impactProbability": "낮음·확인 필요",
      "verificationStatus": "needs_confirmation",
      "headline": "Morgan Stanley’s Mike Wilson Sees ‘Robust Rally’ Ahead for S&P 500, Sees 20% Upside — Urges Investors to ‘Aggressively Add’ AI and Semiconductor Exposure",
      "headlineKo": "Morgan Stanley의 Mike Wilson은 S&P 500의 '강력한 랠리'를 예상하고 20% 상승 여력을 확인 - 투자자들에게 AI 및 반도체 노출을 '공격적으로 추가'할 것을 촉구",
      "source": {
        "name": "Benzinga",
        "url": "https://finnhub.io/api/news?id=72e21492e9e2a1106ea78cff2a2980c94971a8b2f7b30e358c4246bc44a6a16f",
        "publishedAt": 1797911140,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Morgan Stanley의 Mike Wilson은 S&P 500의 '강력한 랠리'를 예상하고 20% 상승 여력을 확인 - 투자자들에게 AI 및 반도체 노출을 '공격적으로 추가'할 것을 촉구"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "972f7b057029221a8881",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "MRVL",
      "relatedTickers": [
        "LITE",
        "MRVL"
      ],
      "relatedEntities": [
        {
          "name": "Marvell",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Marvell's Lumentum Deal Is Beginning To Look Better - For Lumentum Shareholders",
      "headlineKo": "Marvell의 Lumentum 거래가 더 좋아 보이기 시작했습니다 - Lumentum 주주들에게",
      "source": {
        "name": "SeekingAlpha",
        "url": "https://finnhub.io/api/news?id=5f18574e1ccde904ea6e865cc6aee935902a01194b1f62b205c7d9ca924144b4",
        "publishedAt": 1797910748,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Marvell's Lumentum Deal Is Beginning To Look Better - For Lumentum Shareholders",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "MRVL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MRVL에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "MRVL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MRVL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "cb6d8984bfa805e1b658",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "ASML",
      "relatedTickers": [
        "AMAT",
        "AMD",
        "ASML",
        "INTC",
        "KLAC",
        "LRCX",
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Chip Equipment Stocks Are Falling On New China Export Rules But Retail Traders Are Turning Bullish On AMAT, LRCX – EU Pushes Back Over Potential ASML Impact",
      "headlineKo": "칩 장비 재고는 새로운 중국 수출 규정으로 인해 하락하고 있지만 소매 거래자들은 AMAT, LRCX에 대해 강세를 보이고 있습니다. EU는 잠재적인 ASML 영향에 대해 반발하고 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=7b4a1891106794bd51a165a11f24def75b3980288131ba37d97e56acbe21719b",
        "publishedAt": 1797907777,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AMAT, LRCX, KLAC 주식은 의회가 중국 칩 제한을 강화함에 따라 밤새 하락했지만 소매점은 기회를 봅니다 AI 에이전트 동향 뉴스 수익 전체 DIA 0.18% SPY 0.27% QQQ 1.00% 추세 INTC 2.94% NVDA 4.14% IREN 3.85% AMD 4.54% VOYG",
        "칩 장비 재고는 새로운 중국 수출 규정으로 인해 하락하고 있지만 소매 거래자들은 AMAT, LRCX에 대해 강세를 보이고 있습니다. EU는 ASML에 대한 잠재적인 영향을 뒤로 미루고 있습니다. 의회에서 통과된 새 법안의 일부인 일치법(Match Act)은 반도체 칩의 판매를 제한합니다.",
        "네덜란드 반도체 장비 제조사는 수요일 칩 산업의 일부 회복이 2025년으로 지연될 수 있다고 경고했습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.18%, 0.27%, 1.00% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ASML의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ASML에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.18%, 0.27%, 1.00% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ASML의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ASML",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "67a76dc585a4c57ec527",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "AMD",
        "MSFT",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "How Investors Are Reacting To Microsoft (MSFT) AI Cyber Threat Warning",
      "headlineKo": "투자자들이 마이크로소프트(MSFT) AI 사이버 위협 경고에 어떻게 반응하고 있나요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=4e25894157b0a548cd210b87df8a0c4185bd9cfca607ab0beb184b6757f0a02f",
        "publishedAt": 1797905350,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 MSFT의 사업과 관련된 'How Investors Are Reacting To Microsoft (MSFT) AI Cyber Threat Warning' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "a961c9271809c962f922",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "MSFT",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "‘We Should Not Have Transition of Value From One Generation to the Next,’ Says Microsoft AI CEO Mustafa Suleyman, Who Just Called for a Massive Inheritance Tax Increase. A 68-Year-Old Widow With $2 Mi",
      "headlineKo": "마이크로소프트 AI CEO 무스타파 술레이만(Mustafa Suleyman)은 대규모 상속세 인상을 요구했다. “우리는 한 세대에서 다음 세대로 가치가 이전되어서는 안 된다.” 2마일을 가진 68세 과부",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=bfa7ff0a82192099b830b1ad2171d73a82855239006e281f70c4c458e9977034",
        "publishedAt": 1797902220,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "대규모 상속세 인상을 요구한 마이크로소프트 AI CEO 무스타파 술레이만(Mustafa Suleyman)은 '우리는 한 세대에서 다음 세대로 가치가 이전되어서는 안 된다'고 말했습니다.",
        "200만 달러 빚진 68세 미망인, 현재 연방 상속세 없음 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,335.70 −0.28% Dow Jones 49,913.40 +0.10% Nasdaq 100 27,642.80 −0.95% Russell 2000 2,692.57 −0.26% S&P 500 7,335.70 −0.28% 다우존스 49,913.40 +0.10% 나스닥 100 27,642.80 −0.95% 러셀 20"
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $2 Million, $2 million, $264,000 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $2 Million, $2 million, $264,000 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "b0211e14861ab9a1c540",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Chips’ Best Two Days Since 2002 Look Like a Dot-Com Bear Market Rally, per BTIG. Micron’s Bounce May Not Hold",
      "headlineKo": "BTIG에 따르면 Chips의 2002년 이후 최고의 이틀은 닷컴 약세장 랠리처럼 보입니다. 마이크론의 바운스는 유지되지 않을 수 있습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=9c43de232658deb4a4981e2a91b397f7c0d66ba364d57c0a54285fc718f8f500",
        "publishedAt": 1797899787,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "BTIG에 따르면 Chips의 2002년 이후 최고의 이틀은 닷컴 약세장 랠리처럼 보입니다.",
        "마이크론의 반등이 유지되지 않을 수 있음 | TIKR.com 주식 리뷰 칩의 2002년 이후 최고의 이틀은 BTIG에 따라 닷컴 베어마켓 랠리처럼 보입니다.",
        "Micron의 바운스는 Wiltone Asuncion을 유지하지 못할 수 있습니다. • 6분 읽기 검토자: Michael Douglass 최종 업데이트 2026년 12월 22일 @sasirin pamai의 이미지(Canva를 통해), @sasirin pamai의 이미지(Canva를 통해) 주요 내용 The Philadelphia Semiconductor Index ga"
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 15%, 6.2%, 24% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 15%, 6.2%, 24% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "ab9538bcd3ecbc8b7046",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "TSM",
      "relatedTickers": [
        "QQQ",
        "SPY",
        "TSM"
      ],
      "relatedEntities": [
        {
          "name": "TSMC",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Samsung",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Samsung and TSMC Just Shared Great News for This Top Semiconductor Stock",
      "headlineKo": "삼성과 TSMC는 이 최고 반도체 주식에 대한 좋은 소식을 공유했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=392c919c960354e90e962db50ba888ac62790a9e393028985effc99563868cfc",
        "publishedAt": 1797898802,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "삼성과 TSMC가 최고의 반도체 주식에 대한 좋은 소식을 공유했습니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.67 -0.6% -47.49 DJI 49,745.75 -0.1% -54.08 NASDAQ 24,",
        "2030년에 새로운 생산이 시작되면서 이는 이 핵심 장비 공급업체의 장기적인 성장에 좋은 징조입니다.",
        "고급 장비 판매는 장기적으로 더 높은 서비스 수익 성장으로 이어집니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 4.26%, 0.00%, $120 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSM에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 4.26%, 0.00%, $120 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSM",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "fc9159527f6afc49ea80",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "AMZN",
        "NVDA",
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "S&P 500 Jumps For Fourth Session Amid A Resurgence In AI Rally — NVDA, ANT, DKNG, AMZN, UBER In Focus",
      "headlineKo": "AI 랠리가 부활하는 가운데 S&P 500이 네 번째 세션으로 뛰어올랐습니다 — NVDA, ANT, DKNG, AMZN, UBER 집중",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=4aea3c0fa7c251b26dd1899d4fc5f768eb195608ec46d2db102f2472e7a5331f",
        "publishedAt": 1797898666,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 랠리의 부활 속에서 S&P 500이 네 번째 세션으로 점프 — NVDA, ANT, DKNG, AMZN, UBER In Focus AI 에이전트 동향 뉴스 수익 전체 DIA 0.58% SPY 0.65% QQQ 0.12% 추세 SPCX 0.08% PLTR 0.70% ONDO 19.29% PNUT 13.82% KODK NFLX 3.06% B",
        "AI 랠리가 부활하는 가운데 S&P 500이 네 번째 세션으로 뛰어올랐습니다 — NVDA, ANT, DKNG, AMZN, UBER In Focus",
        "상원의원들은 월요일 인공지능 수출 제한에 관한 초당적 패키지를 승인하고 도널드 트럼프 대통령에게 보냈습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 4.2%, 1%, $94 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 4.2%, 1%, $94 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "2f9e288cefcdd21d6284",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle Commodity Announces Amendment to Outstanding Warrants",
      "headlineKo": "Oracle Commodity, 미지급 보증 수정안 발표",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b1ae997f4da17e7bcfc8cf159ada1c9a63e16104c0ab5ebf33eba58359659f94",
        "publishedAt": 1797898620,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Oracle Commodity Announces Amendment to Outstanding Warrants",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "6fe78a91e0cfd38c649c",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "MSFT",
        "QQQ",
        "SPY",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "The SpaceX/Tesla Merger Is Off (For Now) and Microsoft Wants More AI Safety",
      "headlineKo": "SpaceX/Tesla 합병은 현재 중단되었으며 Microsoft는 더 많은 AI 안전성을 원합니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=7aabf10c38cf0318b57a20220103250bd4516f3c0ffe4d96ebb63c289b5fb139",
        "publishedAt": 1797897901,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "SpaceX/Tesla 합병은 현재 중단되었으며 Microsoft는 더 많은 AI 안전을 원합니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,349.16 +0.7% +47.83 DJI 49,799.83 +0.5% +225.20 NASDAQ",
        "Elon Musk의 회사는 어떻게 될까요?",
        "마이크로소프트의 AI 산업 규제 계획."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 20% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 20% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "931b53b0d2126818a6c3",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "단기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Congress Clears Sweeping AI Chip Curbs For China After Nvidia Scandal",
      "headlineKo": "의회, 엔비디아 스캔들 이후 중국의 AI 칩 전면적 규제 해제",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=40cfe920c169462d161fe8b5e943adcac50e7ef65f3b883db5036f7d3faf5f97",
        "publishedAt": 1797896448,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "의회, 엔비디아 스캔들 이후 중국의 AI 칩 전면적 규제 해제"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "risk",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "82a03b346a69ed117939",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "AMD",
        "INTC",
        "NVDA",
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Michael Burry Exits Nvidia Completely In Less Than A Week, Re-Shorts Palantir Over ‘Laughable’ Valuation",
      "headlineKo": "Michael Burry는 일주일도 채 안되어 Nvidia를 완전히 종료하고 '웃기는' 가치 평가로 Palantir를 다시 단축했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=2b608f92ef6c64b51f7c1d12393964499530103c3bdfbe3306accdc9af1484d7",
        "publishedAt": 1797895609,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Michael Burry는 일주일도 채 안 되어 Nvidia를 완전히 종료하고 '웃기는' 평가로 Palantir를 다시 단축했습니다. AI 에이전트 Trending News Earnings All DIA 0.19% SPY 0.27% QQQ 1.04% Trending INTC 3.14% AMD 4.59% NVDA 4.26% IREN 4.00% SHOP 0.36% VNDA 2",
        "Michael Burry는 일주일도 채 안 되어 Nvidia를 완전히 퇴출하고 Palantir의 '웃기는' 가치 평가를 다시 공매도했습니다. 투자자는 또한 사이버 보안 회사인 CrowdStrike 및 Palo Alto Networks에 대한 공매도를 추가했다고 밝혔습니다.",
        "(사진 제공: James Devaney/WireImage) Anan Ashraf · Stocktwits 게시일: 2026년 12월 21일 | 오후 6:26 EST 공유 · Burry에 우리를 추가하여 Waste Connections, Morgan Stanley, Apollo Global Management 및 Corebridge Financial의 공매도를 더욱 늘렸습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.19%, 0.27%, 1.04% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.19%, 0.27%, 1.04% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "171e4a3095f9cfadf7c6",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "SNDK",
      "relatedTickers": [
        "SNDK"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Sandisk (SNDK) Stock Could Be Undervalued On Current Earnings",
      "headlineKo": "Sandisk(SNDK) 주식은 현재 수익에 비해 저평가될 수 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=7161967fffb2c58f28a69e0e4683701372201af501743dc8be83ac9eab1c78da",
        "publishedAt": 1797895074,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Sandisk (SNDK) Stock Could Be Undervalued On Current Earnings",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SNDK에 대한 실적 발표 · 본업과 특이항목 분리 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "순이익이 크게 변해도 세금이나 투자평가손익 때문일 수 있습니다. 매출과 영업이익이 함께 좋아졌는지 보세요.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SNDK",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "매출·영업이익 성장",
        "정상화이익과 특이항목",
        "가이던스·OCF·FCF"
      ]
    },
    {
      "id": "01ee213511c26bfaa6eb",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "From $1,000 to More Than $12,000 in a Decade: Apple’s Run Continues, With Shares Up More Than 20% in 2026",
      "headlineKo": "10년 만에 1,000달러에서 12,000달러 이상으로: Apple의 성장은 계속되며 2026년에는 주가가 20% 이상 상승합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=23ec94544d84559ecd52bbfd0fedd81df1c27a3555bc7455d3425fb47f99e629",
        "publishedAt": 1797889908,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "10년 만에 1,000달러에서 12,000달러 이상으로: Apple의 계속되는 성장, 2026년에는 주가가 20% 이상 상승 - 연중무휴 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,335.70 −0.28% Dow Jones 49,913.40 +0.10% Nasdaq 100 27,642.80 −0.95% Russell 2000 2,692.57 −0.26% S&P 500 7,335.70 −0.28% 다우존스 49,913.40 +0.10% 나스닥 100 27,642.80 −0.95% 러셀 20",
        "<p>PRD는 Huawei, Tencent, Apple과 같은 회사에 중요한 수익원을 제공합니다.</p> © Vytautas Kielaitis/Shutterstock.com 10년 전에 만들어진 Apple 지분 1,000달러(NASDAQ:AAPL | AAPL Price Prediction)의 가치는 ab의 가치가 될 것입니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $1,000, $12,000, 20% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AAPL에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $1,000, $12,000, 20% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AAPL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "0c3e2c52bf4dc9e78643",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Cathie Wood Is Selling Palantir. Is the AI Stock Still a Buy for 2027?",
      "headlineKo": "Cathie Wood가 Palantir를 판매하고 있습니다. AI 주식은 2027년에도 여전히 매수세인가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=aba7726d2d553adf8c2ea5212cd60f74a43cf3a1e586dd17e18eab3117ea00dc",
        "publishedAt": 1797889801,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 주식은 2027년에도 여전히 매수세인가요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,349.16 +0.7% +47.83 DJI 49,799.83 +0.5% +225.20 NASDAQ 25,017.28 +0.5% +129.10 비트코인 $45,427.00 -0.6% -$255.86 ANT $148.50 -4.2%",
        "Palantir는 AI 소프트웨어 제품군에 대한 수요에 힘입어 강력한 매출과 수익 성장을 이어왔습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.36%, 1,040%, $207.04 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.36%, 1,040%, $207.04 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "6846e17fdcc7e78ed1d8",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "SNDK",
      "relatedTickers": [
        "QQQ",
        "SNDK",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Why Sandisk Stock Is Still Going Down",
      "headlineKo": "Sandisk 주식이 여전히 하락하는 이유",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=2d03185232413ce9886b0500736a2246dbee07ec1d10e1f8819cae399d36ed87",
        "publishedAt": 1797889463,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Sandisk 주식이 계속 하락하는 이유 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,349.16 +0.7% +47.83 DJI 49,799.83 +0.5% +225.20 NASDAQ 25,017.28 +0.5% +129.10 비트코인 ​​$45,5",
        "하지만 수익이 6.2배인 Sandisk는 프리미엄이 아니라 할인된 가격으로 판매됩니다.",
        "Sandisk는 분석가의 성장 목표를 달성할 수도 있고 달성하지 못할 수도 있습니다. 그러나 비용이 많이 든다고 생각하려면 큰 차이를 벗어나야 합니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.51%, 0.5%, 5% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SNDK에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.51%, 0.5%, 5% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SNDK",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "41bba3f6253cfd348df8",
      "schemaVersion": 1,
      "eventType": "supply_chain",
      "eventLabel": "공급망 문제",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Anthropic vs. Palantir: Which Valuation Is Harder to Justify?",
      "headlineKo": "Anthropic vs. Palantir: 어떤 가치 평가가 더 정당화하기 어려운가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=d1a71ae5337469e91021af4c97bedda658f3398f91fb0b724bf28e190231c926",
        "publishedAt": 1797888301,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Palantir: 어떤 가치 평가가 정당화하기 더 어려운가요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,349.16 +0.7% +47.83 DJI 49,799.83 +0.5% +225.20 NASDAQ 25,017.28 +0.5% +129.10 비트코인 $45,427.00 -0.6% -$255.86 ANT $148.50 -4.2%",
        "Palantir의 주식은 더 비싸지만 사업은 더 지속 가능해 보입니다."
      ],
      "marketInterpretation": [
        "부품 부족과 생산 지연은 출하량·재고·마진에 순차적으로 반영될 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.24%, 1.36%, $83 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 공급망 · 생산 차질 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "주문은 있어도 부품이나 생산 문제로 제때 팔지 못할 수 있다는 뉴스입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "부품 부족과 생산 지연은 출하량·재고·마진에 순차적으로 반영될 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.24%, 1.36%, $83 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "출하 지연 기간",
        "재고와 리드타임",
        "매출총이익률·대체 공급처"
      ]
    },
    {
      "id": "c51c70acd844721052de",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Amazon's nuclear deal lights up Vistra and X-Energy stocks",
      "headlineKo": "Amazon의 핵 거래로 Vistra 및 X-Energy 주식이 밝아졌습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=01353c49ca74eab0ac78ccd481c4eac961b8aa11444e98fc1c7f6cc8c50841a8",
        "publishedAt": 1797887784,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Amazon's nuclear deal lights up Vistra and X-Energy stocks",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "f5f72536473b31c68b96",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "UBER Stock Faces Concerns Over ‘Terminal Value’ As Waymo, Tesla Roll Out Robotaxis Faster; Analyst Slashes Price Target",
      "headlineKo": "UBER 주식은 Waymo와 Tesla가 Robotaxis를 더 빠르게 출시함에 따라 '최종 가치'에 대한 우려에 직면해 있습니다. 분석가는 가격 목표를 인하",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=caf80e0d0114d5fd75757788d9ac79c8c0f0a13b5b191983a226952fad744049",
        "publishedAt": 1797887037,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "UBER Stock Faces Concerns Over ‘Terminal Value’ As Waymo, Tesla Roll Out Robotaxis Faster; Analyst Slashes Price Target",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "524ec59b86a2e36f44a0",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "The S&P 500 Rose 1% Three Days Straight",
      "headlineKo": "S&P 500 로즈 1% 3일 연속 상승",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b9231f0d673492df13919884433518bac8bdd96f7c370bd462580dc02ba8644e",
        "publishedAt": 1797886204,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "S&P 500 상승 1% 3일 연속 상승 | Trefis Trefis 스토리라인 S&P 500 3일 연속 1% 상승 2026년 12월 21일 · 작성자: Trefis Team SPY YTD +8.5% SPY YTD +8.5% QQQ YTD +10.7% SPY 분석 → S&P 500이 3일 동안 1% 이상 상승했습니다.",
        "39개 중 35개 실행의 대부분은 52주 최고가보다 5% 이상 낮은 가격에서 시작되었습니다. 이것은 11.8% 아래에서 시작되었습니다.",
        "39번의 이전 실행 이후 1년 동안 지수는 33배, 즉 85% 상승했으며 평균 상승률은 17.9%로 전체 기간 동안 75%, 10.6% 증가했습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1%, 8.5%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1%, 8.5%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "cf45d5fbbdd72f2fd2b9",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL",
        "MU"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Apple CEO John Ternus Just Made an $8.5 Billion Deal With Micron. Is Apple Stock a Buy in December?",
      "headlineKo": "애플 CEO 존 터너스가 마이크론과 85억 달러 규모의 거래를 성사시켰습니다. Apple 주식은 12월에 매수인가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=e23d161a78829f95d6cf56b05ff60e1dec38294fd9f247951767030d1ecda9df",
        "publishedAt": 1797886202,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "애플 CEO 존 터너스가 마이크론과 85억 달러 규모의 거래를 성사시켰습니다. Apple 주식은 12월에 매수인가요?"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "AAPL",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "1c7f5d74e2a53034a4eb",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "BE",
      "relatedTickers": [
        "BE",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Another Pipeline Delay Just Hit the AI Project Bloom Energy Is Counting On. Is BE Stock at Risk?",
      "headlineKo": "Bloom Energy가 기대하고 있는 AI 프로젝트에 또 다른 파이프라인 지연이 발생했습니다. BE 주식이 위험에 처해 있나요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=92447864e45f1abecd36c1559b4a8fcfbad2ef882985837d5a088377abade57f",
        "publishedAt": 1797886202,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Bloom Energy가 기대하고 있는 AI 프로젝트에 또 다른 파이프라인 지연이 발생했습니다.",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,314.59 -0.5% -34.57 DJI 49,848.63 +0.1% +48.80 NASDAQ 24,774.40 -1.0% -242.89 비트코인 $45,339.00 +0.5% +$206.91 ANT $143.14 -3.6%",
        "Bloom Energy의 연료전지는 캠퍼스의 모든 전력을 공급할 예정이므로 시기가 판매에 중요할 수 있습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.81%, 2.11%, 3.86% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "BE의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "BE에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.81%, 2.11%, 3.86% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "BE의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "BE",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "2c9c4e79729012762f5e",
      "schemaVersion": 1,
      "eventType": "customer_loss",
      "eventLabel": "고객 이탈",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle's Off-Book Promises Equal 6.9 Years Of Cash",
      "headlineKo": "오라클의 부외 약속은 6.9년의 현금과 같습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=38d380b572f222089a6127786369d8df7af10cbab9db8ff75fdbaebcf4c45dd7",
        "publishedAt": 1797885616,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "오라클의 부외 약속은 6.9년의 현금과 동일합니다 | Trefis Trefis Storylines 오라클의 부외 약속은 6.9년의 현금과 같습니다. 2026년 12월 21일 · by Trefis Team ORCL YTD -37.4% SPY YTD +7.9% QQQ YTD +10.7% ORCL 분석 → Oracle이 서명했습니다.",
        "메타는 6.1년, 구글은 5.9년, 마이크로소프트는 3.0, 아마존은 2.5년으로 뒤이어 2023년에는 0.4~1.4년이 걸린다.",
        "오라클의 2,880억 달러 규모의 임대료는 2029년 5월부터 시작하여 15~19년 동안 지속됩니다."
      ],
      "marketInterpretation": [
        "고객 이탈은 매출·마진·가동률에 직접 연결될 수 있어 대체 고객 확보 여부까지 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 37.4%, 7.9%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 고객 이탈 · 매출 공백 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "중요 고객이 다른 공급사를 선택할 수 있다는 뉴스입니다. 잃는 매출 규모와 다른 고객이 그 공백을 채우는지가 중요합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "고객 이탈은 매출·마진·가동률에 직접 연결될 수 있어 대체 고객 확보 여부까지 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 37.4%, 7.9%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "해당 고객 매출 비중",
        "계약 종료 시점",
        "대체 고객·제품 매출"
      ]
    },
    {
      "id": "94889ab0276c51fe94c6",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "META",
      "relatedTickers": [
        "GOOGL",
        "META",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Alphabet",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "OpenAI's Skydive and Meta's Muse Charm Prove AI's Business Model Is Still a Work in Progress",
      "headlineKo": "OpenAI의 Skydive와 Meta의 Muse Charm은 AI의 비즈니스 모델이 여전히 진행 중인 작업임을 입증합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=df06a339626c186536c08a3ba6799270b4d79de1b073cd1e435c3fb2b4337f70",
        "publishedAt": 1797884402,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "OpenAI의 Skydive와 Meta의 Muse Charm은 AI의 비즈니스 모델이 여전히 진행 중인 작업임을 입증 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ 주식 고문 + ---% Motley Fool S&P 500에 참여 7,349.16 +0.7% +47.83 DJI 49,799.83 +0.",
        "Alphabet의 클라우드 컴퓨팅과 같이 검증된 비즈니스는 화려하지는 않지만 상당한 수익을 창출하고 있습니다.",
        "Alphabet은 앞으로 몇 년 동안 AI 컴퓨팅 용량의 이점을 누릴 수 있습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.41%, 2.71%, 2.61% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "META에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.41%, 2.71%, 2.61% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "META",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "9c01ac7cb625652d7524",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "VOO vs. SPY: One Pulled In About $200 Billion in 2026. The Other Got Just $422 Million",
      "headlineKo": "VOO 대 SPY: 하나는 2026년에 약 2,000억 달러를 벌어들였습니다. 다른 하나는 4억 2,200만 달러에 그쳤습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=4c9249c3737164f46752646a4744eb7dca7b4a1d9e281d312f239e63116e74cf",
        "publishedAt": 1797883334,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "스파이: 2026년에 약 2000억 달러를 끌어들였습니다.",
        "다른 하나는 4억 2,200만 달러를 얻었습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,351.70 +0.57% Dow Jones 49,826.40 +0.42% Nasdaq 100 27,872.40 +0.08% Russell 2000 2,695.50 +0.22% S&P 500 7,351.70 +0.57% 다우존스 49,826.40 +0.42% 나스닥 100 27,872.40 +0.08% 러셀 20"
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $200 Billion, $422 Million, 0.57% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $200 Billion, $422 Million, 0.57% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "3e7166f2b3632c7b842d",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "COHR",
      "relatedTickers": [
        "COHR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Coherent Is Up 33% Over the Past Month, but the Optics Rally Is Slowing Down. Can COHR Still Hit $350 by 2027?",
      "headlineKo": "Coherent는 지난 한 달 동안 33% 상승했지만 광학 랠리는 둔화되고 있습니다. COHR이 2027년까지 여전히 350달러를 기록할 수 있습니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=3d871b47da9a0b136774f841cb387bcf6f7f628b888abeb3d1748e2ca9703ac8",
        "publishedAt": 1797883090,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Coherent는 지난 한 달 동안 33% 상승했지만 광학 랠리는 둔화되고 있습니다.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,316.40 −0.55% Dow Jones 49,812.60 −0.10% Nasdaq 100 27,481.40 −1.53% Russell 2000 2,685.91 −0.51% S&P 500 7,316.40 −0.55% 다우존스 49,812.60 −0.10% 나스닥 100 27,481.40 −1.53% 러셀 20",
        "작성자: David Moadel 2026년 12월 21일 오후 2시 58분(ET) 게시 · 4분 읽기 Market Movers 데스크."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 33%, $350, $284.12, — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "COHR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "COHR에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 33%, $350, $284.12, — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "COHR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "COHR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "97a717fe7da2770cf99a",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Last chance for millions of iPhone buyers to claim cash from Apple’s $250M Siri settlement",
      "headlineKo": "수백만 명의 iPhone 구매자가 Apple의 2억 5천만 달러 Siri 합의금에서 현금을 청구할 수 있는 마지막 기회",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=caed6c99a7a1f8306cadba996ac9156bce241ee2404455b167ab4c6bbc0dce18",
        "publishedAt": 1797882739,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "수백만 명의 아이폰 구매자가 애플의 2억 5천만 달러 시리 합의금에서 현금을 청구할 수 있는 마지막 기회 수백만 명의 아이폰 구매자는 월요일까지 애플이 과실했다는 주장에 대한 2억 5천만 달러 합의의 일환으로 개당 최대 95달러의 지불금을 청구해야 합니다.",
        "집단 소송 합의에는 2024년 6월 10일부터 2025년 3월 29일 사이에 미국에서 구입한 약 3,700만 대의 iPhone이 포함됩니다.",
        "해당 기간 동안 iPhone 15 Pro, iPhone 15 Pro Max 또는 iPhone 16 5개 모델 중 하나를 구입한 고객은 지급액의 일부를 받을 수 있습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $250, $95, $250 million — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AAPL에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $250, $95, $250 million — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AAPL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "23da9ab86ec599c9154d",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA",
        "ORCL",
        "PLTR"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Palantir vs. Snowflake: The Rare Phenomenon That Revenue Trends Reveal to Investors About These AI Data Companies",
      "headlineKo": "Palantir 대 Snowflake: AI 데이터 회사에 대한 수익 추세가 투자자에게 알려주는 드문 현상",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=9130204c4928ec6323753020b8b4cf37e9296f20339f4597f624c41ea1a8c063",
        "publishedAt": 1797882030,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "기사에서 언급된 규모: 2.14%, 1.17%, $827.5 million, $986.8 million, $883.9 million, $1.0 billion, $1.1 billion, $1.2 billion.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 PLTR의 사업과 관련된 'Palantir vs. Snowflake: The Rare Phenomenon That Revenue Trends Reveal to Investors About These AI Data Companies' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 매출·EPS·영업이익률 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "03d4d44d7e23ff4c0932",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia's $422,000 Tax Bill On A $2.4 Million Sale",
      "headlineKo": "240만 달러 판매에 대한 Nvidia의 422,000달러 세금 계산서",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b69b6b60b70334267b585ac493a70d76ef70e3578a375ea1589e7c0d8a61b9a2",
        "publishedAt": 1797882004,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "240만 달러 판매에 대한 Nvidia의 422,000달러 세금 계산서 | Trefis Trefis Storylines 240만 달러 판매에 대한 Nvidia의 422,000달러 세금 청구서 2026년 12월 21일 · Trefis Team NVDA YTD -24.0% SPY YTD +7.9% QQQ YTD +10.7% NVDA 분석 → 두 커플",
        "2026년에 모두 판매하면 약 $422,000의 연방세가 추가됩니다. 12월 31일 이전에 절반을 팔고 1월 초에 절반을 팔면 $382,800로 줄어들지만 메디케어 할증료 2년차에는 절약된 $39,100 중 약 $14,400가 회수됩니다.",
        "5년 전, 현재는 은퇴한 부부가 Nvidia에 약 470,000달러를 투자했습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $422,000, $2.4 Million, 24.0% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $422,000, $2.4 Million, 24.0% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "be6c232668ecfabed1c5",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "No “Supply Agreements With Customers in China,” Says Micron’s CEO. China’s Order Cuts Can’t Touch Its Backlog",
      "headlineKo": "Micron의 CEO는 \"중국 고객과의 공급 계약\"이 없다고 말합니다. 중국의 주문 삭감은 잔고를 건드릴 수 없다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=548b36b6f81a2b48275167c4d719910c7c88931a98fb68c2bd8166041f0a1d48",
        "publishedAt": 1797881905,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Micron의 CEO는 \"중국 고객과의 공급 계약\"이 없다고 말합니다.",
        "중국의 주문 삭감은 잔고를 건드릴 수 없다 | TIKR.com 수익 업데이트 Micron의 CEO는 \"중국 고객과의 공급 계약\"이 없다고 말했습니다.",
        "중국의 주문 삭감은 백로그를 건드릴 수 없습니다 Rexielyn Diaz • 5분 읽기 검토자: David Hanson 마지막 업데이트 2026년 12월 21일 Canva를 통한 Getty Images의 show999 및 y6uca 주요 내용 Micron CEO Sanjay Mehrotra는 CNBC에 Micron이 주문을 취소할 수 없다고 말했습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $75.52, $206.04, 23.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $75.52, $206.04, 23.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "497e7b7fbf3e2c65e068",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "28 of 30 Chip Stocks Are Now Beating Nvidia",
      "headlineKo": "칩 주식 30개 중 28개가 이제 Nvidia를 이겼습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=703f49351a93b998dfaee7437eb64b2906a29073b3f2d1f6bc3461beecd47759",
        "publishedAt": 1797881521,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "30개의 칩 주식 중 28개가 이제 Nvidia를 이겼습니다. - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,351.70 +0.57% Dow Jones 49,826.40 +0.42% Nasdaq 100 27,872.40 +0.08% Russell 2000 2,695.50 +0.22% S&P 500 7,351.70 +0.57% 다우존스 49,826.40 +0.42% 나스닥 100 27,872.40 +0.08% 러셀 20",
        "© Wikimedia Commons 2026년에 8개의 거래 세션이 남아 있는 상황에서 NVIDIA(NASDAQ:NVDA | NVDA Price Prediction)는 PHLX Semiconductor Index의 현재 30개 회원 중 마지막에서 두 번째 순위를 차지했습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $141.22,, 24.3%, 43.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $141.22,, 24.3%, 43.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "e36e63fc8d2a3b3a3bd0",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AMAT",
      "relatedTickers": [
        "AMAT",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Applied Materials Stock's $9 Billion China Risk",
      "headlineKo": "Applied Materials Stock의 90억 달러 중국 위험",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=9f42aa644a507860e30ba10d1989a0408933cfce27859f3a1753f30b6b1e673b",
        "publishedAt": 1797881411,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Applied Materials Stock의 90억 달러 중국 위험 | Trefis Trefis Storylines Applied Materials Stock의 90억 달러 중국 리스크 2026년 12월 21일 · Trefis Team AMAT YTD +28.4% SPY YTD +7.9% QQQ YTD +10.7% AMAT 분석 → 중국 지급 Applied M",
        "중국 매출의 절반이 손실되면 비용 절감 전 영업이익이 약 23억 달러, 즉 21% 감소하게 됩니다.",
        "2022년 10월 이후 수출 규정에 따르면 주식은 21거래일 이후 3배 상승했는데, 이는 작은 샘플입니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $9 Billion, 28.4%, 7.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMAT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMAT에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $9 Billion, 28.4%, 7.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMAT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMAT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "cc484a183933849535fc",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "SNDK",
      "relatedTickers": [
        "SNDK"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기·중기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Wells Fargo's $100 Target Keeps Weighing on Sandisk Stock as NAND Prices Slide",
      "headlineKo": "Wells Fargo의 100달러 목표는 NAND 가격 하락으로 Sandisk 주식에 계속 부담을 주고 있습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=7780c360df6f6706e10966a141fbb5e87fb9a298a7aeb91c1b61a535abb32e76",
        "publishedAt": 1797881209,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Wells Fargo의 100달러 목표는 NAND 가격 하락으로 Sandisk 주식에 계속 부담을 주고 있습니다"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "SNDK",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "52bd9522390fbd73e180",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Amazon Signs a 20-Year, 1,872 MW Nuclear Deal, Sending Vistra Stock Up 5%",
      "headlineKo": "Amazon, 20년간 1,872MW 규모의 원자력 계약 체결, Vistra 재고 5% 상승",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=0539d6c3ba90353c46eadb0d3d385605ba7496f81151e1780589bb7dab16b585",
        "publishedAt": 1797881194,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Amazon Signs a 20-Year, 1,872 MW Nuclear Deal, Sending Vistra Stock Up 5%",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "7616b8bc8be9aec3efb7",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "PLTR"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Alex Karp Bets on Shorter Contracts as Palantir Stock Tops $500 Billion",
      "headlineKo": "Alex Karp, Palantir 주식이 5000억 달러를 돌파함에 따라 계약 단축에 베팅",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=24d2a8c9c2b38b722afb0fc72713bad61cb4ff5bc8a0ba1090e2a626dd101b08",
        "publishedAt": 1797881162,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Alex Karp Bets on Shorter Contracts as Palantir Stock Tops $500 Billion",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "f1fee3a0d9843a467709",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Amazon Ends Ban On Outside AI Agents With Partnership With Startup Instinct",
      "headlineKo": "Amazon, Startup Instinct와의 파트너십을 통해 외부 AI 에이전트 금지 종료",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1dab303bf2022d847932a8ddea98aa6b3f668f714f9b492a36b028ac8a9ef773",
        "publishedAt": 1797880942,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Amazon Ends Ban On Outside AI Agents With Partnership With Startup Instinct",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "d12eee61d229914ec496",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Equal Weight Beat The S&P 500. Switch Now?",
      "headlineKo": "Equal Weight가 S&P 500을 이겼습니다. 지금 전환하시겠습니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=d65321da60993144928a8a492b76073bfa2702adba1d9966844c53966580bb10",
        "publishedAt": 1797879609,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "| Trefis Trefis 스토리라인은 S&P 500을 이겼습니다.",
        "2026년 12월 21일 · 작성자: Trefis Team RSP YTD +13.6% SPY YTD +7.9% QQQ YTD +10.7% RSP 분석 → 평균 S&P 500 주식은 2026년 지금까지 지수를 5.8포인트 앞섰으며, 배당금을 포함하면 2010년 이후 상승 연도 중 가장 큰 격차를 보였습니다.",
        "보유 종목을 재구성한 이 지수는 상위 10개 회사로부터 단지 0.3포인트의 이익을 얻었으며, 새해 전날에는 약 41%, 나머지 492개 회사에서는 8.3포인트를 얻었습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 13.6%, 7.9%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 비용·CAPEX·영업현금흐름·FCF·부채에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 13.6%, 7.9%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "c30a9bccd3498a77745b",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "CRM",
      "relatedTickers": [
        "ANET",
        "CRM",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Arista Networks vs. Salesforce: Which Tech Stock Is Enjoying the Better Revenue Trend?",
      "headlineKo": "Arista Networks 대 Salesforce: 어느 기술 주식이 더 나은 수익 추세를 누리고 있습니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=2c4d10194cb8cfeba1d9a1f4bbf490247daa00d0b6abbea1b1a121a657578c15",
        "publishedAt": 1797879301,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Salesforce: 어느 기술주가 더 나은 수익 추세를 보이고 있습니까?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,312.27 -0.5% -36.89 DJI 49,844.10 +0.1% +44.27 NASDAQ 24,752.40 -1.1% -264.88 비트코인 $45,339.00 +0.5% +$206.91 ANT $143.18 -3.6%",
        "Arista Networks의 수익은 분기마다 증가했습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 3.35%, $222.93, $7.74 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "CRM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "CRM에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 3.35%, $222.93, $7.74 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "CRM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "CRM",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "9be882619a652be1eb4c",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Vistra Jumped Nearly 7% on a 20-Year Amazon Nuclear Deal. The Stock Makes Up About 3% of the Utilities ETF XLU",
      "headlineKo": "Vistra는 20년 Amazon 핵 거래에서 거의 7% 상승했습니다. 주식은 유틸리티 ETF XLU의 약 3%를 구성합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c946bb97fbb4284abaab71a06487d0cdb07658226e9b7290574149e35abf2b40",
        "publishedAt": 1797878612,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Vistra는 20년 Amazon 핵 거래에서 거의 7% 상승했습니다. 주식은 유틸리티 ETF XLU의 약 3%를 구성합니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "fac523a9635f8ec0d7e4",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "VST",
      "relatedTickers": [
        "AMZN",
        "QQQ",
        "SPY",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Vistra Jumped Nearly 7% on a 20-Year Amazon Nuclear Deal. The Stock Makes Up About 3% of the Utilities ETF XLU",
      "headlineKo": "Vistra는 20년 Amazon 핵 거래에서 거의 7% 상승했습니다. 주식은 유틸리티 ETF XLU의 약 3%를 구성합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c946bb97fbb4284abaab71a06487d0cdb07658226e9b7290574149e35abf2b40",
        "publishedAt": 1797878612,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Vistra는 20년 Amazon 핵 거래에서 거의 7% 상승했습니다.",
        "해당 주식은 Utilities ETF XLU - 24/7 Wall St.의 약 3%를 차지합니다.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,361.60 +0.07% Dow Jones 49,925.10 +0.13% Nasdaq 100 27,894.40 −0.05% Russell 2000 2,701.06 +0.05% S&P 500 7,361.60 +0.07% 다우존스 49,925.10 +0.13% 나스닥 100 27,894.40 −0.05% 러셀 20"
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 7%, 3%, 6.81% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "VST에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 7%, 3%, 6.81% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "ad0e2f979e3a88de4a27",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Vistra Just Teamed Up With Amazon and X-Energy on a Nuclear Project. Is VST Stock a Buy for 2027?",
      "headlineKo": "Vistra는 원자력 프로젝트에서 Amazon 및 X-Energy와 협력했습니다. VST 주식은 2027년 매수인가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=715143e4124fb3985c94c4345fa804ae3cc08933b6f6672864de57eeca72c165",
        "publishedAt": 1797878585,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Vistra는 원자력 프로젝트에서 Amazon 및 X-Energy와 협력했습니다. VST 주식은 2027년 매수인가요?"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "9b2470565a8edb8ba0a1",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "VST",
      "relatedTickers": [
        "AMZN",
        "QQQ",
        "SPY",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Vistra Just Teamed Up With Amazon and X-Energy on a Nuclear Project. Is VST Stock a Buy for 2027?",
      "headlineKo": "Vistra는 원자력 프로젝트에서 Amazon 및 X-Energy와 협력했습니다. VST 주식은 2027년 매수인가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=715143e4124fb3985c94c4345fa804ae3cc08933b6f6672864de57eeca72c165",
        "publishedAt": 1797878585,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Vistra는 원자력 프로젝트에서 Amazon 및 X-Energy와 협력했습니다.",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,342.24 +0.6% +40.91 DJI 49,790.50 +0.4% +215.87 NASDAQ 24,975.12 +0.3% +86.94 비트코인 $44,609.00 -4.7% -$2,188.26 ANT $146.07 -5.8",
        "PJM의 전력 위기는 Vistra에게 엄청난 기회입니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 70%, 6.51%, 1.87% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "VST에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 70%, 6.51%, 1.87% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "84b691154950ab86b20d",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Was There Any Sign Palantir Stock Would Run?",
      "headlineKo": "Palantir 주식이 상승할 조짐이 있었나요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=2009f147153243873c0a57c678051d03114406bc53651aefdbbeb4ed48f06ecf",
        "publishedAt": 1797878404,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Palantir 주식이 상승할 조짐이 있었나요?",
        "| Trefis Trefis 스토리라인 Palantir 주식이 상승할 조짐이 있었습니까?",
        "2026년 12월 21일 · Trefis Team PLTR YTD +14.9% SPY YTD +7.9% QQQ YTD +10.7% PLTR 분석 → Palantir Technologies 주식은 2026년 6월 18일부터 12월 18일 사이에 약 59% 상승한 반면 S&P 500은 2.3% 하락했습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 64%, 39%, 85% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 64%, 39%, 85% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "573a9d4cf714d7b854ee",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "MSFT"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Microsoft CEO Satya Nadella warns costs of defending against AI hackers could impose ‘permanent tax on the world’",
      "headlineKo": "마이크로소프트 CEO 사티아 나델라(Satya Nadella)는 AI 해커로부터 방어하는 데 드는 비용이 '세계에 영구적인 세금'을 부과할 수 있다고 경고했다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=61476b6557492a42b040acc6e5a604194804ad2d6c53631e7a986fddbe2bd89d",
        "publishedAt": 1797878321,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "마이크로소프트 CEO 사티아 나델라(Satya Nadella)는 AI 해커를 방어하는 비용이 '세계에 영구적인 세금'을 부과할 수 있다고 경고했다. 마이크로소프트 CEO 사티아 나델라(Satya Nadella)는 인공지능(AI)이 기업이 '세계에 영구적인 세금'을 부과할 수 있다고 경고했다.",
        "AI 혁명을 주도하는 회사 중 하나인 Nadella는 이 기술이 득보다 해를 더 많이 끼치고 있는지 공개적으로 의문을 제기했습니다.",
        "“AI가 발전하면서 우리가 만드는 것보다 파괴하는 것이 더 많아지고 있나요?” Nadella는 일요일에 X에서도 공유한 긴 LinkedIn 게시물에 글을 썼습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 56%, $6 million, $1 million — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 56%, $6 million, $1 million — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "a6389e2b74ab51e70ff1",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MRVL",
      "relatedTickers": [
        "MRVL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Marvell",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Is Marvell Stock Priced Right Against Its Chip Peers?",
      "headlineKo": "Marvell 주식은 칩 피어에 비해 가격이 적절합니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=7d13f62ef9b7dcbd1ca9fcef6d686334626c6295b2571011ee3355e8e29d97bd",
        "publishedAt": 1797877580,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Marvell 주식은 칩 피어에 비해 가격이 적절합니까?",
        "| Trefis Trefis 스토리라인 Marvell 주식은 칩 피어에 비해 가격이 적절합니까?",
        "2026년 12월 21일 · Trefis Team MRVL YTD +106.2% SPY YTD +8.5% QQQ YTD +10.7% MRVL 분석 → Marvell Technology 주식 비용은 지난 4분기 동안 수익의 약 110배에 달하며, 이는 5개 칩 그룹 중 두 번째로 높은 가격입니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 106.2%, 8.5%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MRVL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MRVL에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 106.2%, 8.5%, 10.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MRVL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MRVL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "2f6fd5563c53910bd038",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "CEG",
      "relatedTickers": [
        "CEG",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "What Is Constellation Energy No Longer Telling You?",
      "headlineKo": "별자리 에너지가 더 이상 알려주지 않는 것은 무엇입니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=940db9ec5133360fca40a026e6edfa577bbb093b19109cc97364fdab59a23c69",
        "publishedAt": 1797877206,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "별자리 에너지가 더 이상 알려주지 않는 것은 무엇입니까?",
        "| Trefis Trefis 스토리라인 별자리 에너지가 더 이상 알려주지 않는 것은 무엇입니까?",
        "2026년 12월 21일 · Trefis Team CEG YTD -20.1% SPY YTD +8.5% XLU YTD +3.3% CEG 분석 → Constellation Energy 주식은 지난 1년 동안 회사 매출의 약 2.8배에 거래되며, 이는 S&P 500의 3.1배보다 약간 낮은 수준입니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 45%, 50%, 100% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "CEG의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "CEG에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 45%, 50%, 100% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "CEG의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "CEG",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "fa6b779c0ac50314c5cb",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "AVGO",
      "relatedTickers": [
        "AVGO",
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Broadcom",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia vs. Broadcom: Which Is the Better AI Chip Stock for 2027?",
      "headlineKo": "Nvidia vs. Broadcom: 2027년에 더 나은 AI 칩 주식은 무엇입니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=bad7a781cd4067ee3d0127b24ee865e6d7c092b8a9805d9f0bd70d9f0b3a3d26",
        "publishedAt": 1797876779,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Broadcom: 2027년에 더 나은 AI 칩 주식은 무엇입니까?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,349.16 +0.7% +47.83 DJI 49,799.83 +0.5% +225.20 NASDAQ 25,017.28 +0.5% +129.10 비트코인 $45,427.00 -0.6% -$255.86 ANT $148.50 -4.2%",
        "Nvidia는 Jensen Huang과 함께 너무 많은 CEO 드라마와 중국에 대한 칩 판매에 대한 질문에 빠져 있으므로 지금 당장 Nvidia를 피하는 것이 좋습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $780 billion, 0.16%, 2.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AVGO에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $780 billion, 0.16%, 2.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AVGO",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "ae6933eb8de55b60dad4",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "INTC",
      "relatedTickers": [
        "INTC"
      ],
      "relatedEntities": [
        {
          "name": "Intel",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "What Does Intel (INTC) Need To Prove After Its Lawsuit And Fab 28 Disruption?",
      "headlineKo": "Intel(INTC)은 소송과 Fab 28 중단 이후 무엇을 증명해야 합니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=36c3f843ddfd7d1bbe7727e413319a457698f1b695544747bb8e4a3c103cde33",
        "publishedAt": 1797876657,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "What Does Intel (INTC) Need To Prove After Its Lawsuit And Fab 28 Disruption?",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "INTC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "INTC에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "INTC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "INTC",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "c8489b7c4de0ffb2165d",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "AMD",
      "relatedTickers": [
        "AMD",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Cathie Wood’s ARK Boosted Its AMD Stake by 14% in Two Weeks. The Chip Stock Just Fell 3% Today After an 18% Weekly Surge",
      "headlineKo": "Cathie Wood의 ARK는 2주 만에 AMD 지분을 14% 늘렸습니다. 칩 주식은 주간 18% 급등 이후 오늘 3% 하락했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=5788f9c9312be8ceb629b187b08d26d5f7b97e4bfacc98ef892b36ed321d47ba",
        "publishedAt": 1797875908,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Cathie Wood의 ARK는 2주 만에 AMD 지분을 14% 늘렸습니다.",
        "칩 주식은 주간 18% 급등 이후 오늘 3% 하락했습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,335.70 −0.28% Dow Jones 49,913.40 +0.10% Nasdaq 100 27,642.80 −0.95% Russell 2000 2,692.57 −0.26% S&P 500 7,335.70 −0.28% 다우존스 49,913.40 +0.10% 나스닥 100 27,642.80 −0.95% 러셀 20"
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 14%, 3%, 18% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMD의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMD에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 14%, 3%, 18% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMD의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMD",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "b5b491105e66ee47f36d",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "CEG",
      "relatedTickers": [
        "CEG"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "36% Upside for Constellation Energy? BofA Thinks So, and Here’s How",
      "headlineKo": "Constellation Energy의 상승여력은 36%? BofA는 그렇게 생각하며, 그 방법은 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=09b98dcac30f7e8b4fd3d1887e0af0f829b0a552babd5e2dcbc7e50e7040e03e",
        "publishedAt": 1797875491,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Constellation Energy의 상승여력은 36%?",
        "BofA는 그렇게 생각하며 그 방법은 다음과 같습니다 | TIKR.com 평가 별자리 에너지의 36% 상승 여력?",
        "BofA는 그렇게 생각하며 Wiltone Asuncion의 방법은 다음과 같습니다. • 5분 읽기 검토자: Michael Douglass 마지막 업데이트: 2026년 12월 21일 Getty Images의 DanielPrudek, Getty Images의 mayo5 서명 핵심 사항 Bank of America가 별자리를 높였습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 36%, $371, $346 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "CEG의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "CEG에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 36%, $371, $346 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "CEG의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "CEG",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "e35fa321888c5a6c5060",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기·중기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Micron Trades Below 5x Despite a 735% Earnings Jump. Investors Doubt 80%+ Margins Can Last.",
      "headlineKo": "마이크론은 735%의 수익 점프에도 불구하고 5배 이하로 거래됩니다. 투자자들은 80% 이상의 마진이 지속될 수 있을지 의심합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1a20851a77fa09e75c4a7c62a5dbb15c197e2d3ce42305b5a1fe38c6e7ebc3ce",
        "publishedAt": 1797875430,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "마이크론은 735%의 수익 점프에도 불구하고 5배 이하로 거래됩니다. 투자자들은 80% 이상의 마진이 지속될 수 있을지 의심합니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "c9ce5d803a4d173d6969",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "QQQ",
        "SPY",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Tesla Is Back Near $400 After a 14% Run. Is the Rally Real?",
      "headlineKo": "Tesla는 14% 상승 후 $400 근처로 돌아왔습니다. 랠리는 진짜인가?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=fc306ce4f1a234ef82a212b36d4b0d6872483e8cdec205ab4fe2b7480e43778a",
        "publishedAt": 1797875239,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Tesla는 14% 상승 후 $400 근처로 돌아왔습니다.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,358.30 +0.66% Dow Jones 49,869.40 +0.51% Nasdaq 100 27,901.60 +0.19% Russell 2000 2,697.15 +0.28% S&P 500 7,358.30 +0.66% 다우존스 49,869.40 +0.51% 나스닥 100 27,901.60 +0.19% 러셀 20",
        "작성자 Vandita Jadeja 2026년 12월 21일 오후 12시 47분(ET) 게시 · 3분 읽기 가격 목표 데스크."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $400, 14%, 14.3% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $400, 14%, 14.3% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "b7faa6f702c9c6cb82af",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "MSFT"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Microsoft Stock Investors Get Blunt Warning on AI Boom's Cost",
      "headlineKo": "Microsoft 주식 투자자들은 AI 붐의 비용에 대해 직설적인 경고를 받습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=2034bf86a8a64d5cb0f9947e3573dfdfabe71070bcf894bb93e27c1bb29a3680",
        "publishedAt": 1797874738,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Microsoft 주식 투자자들은 AI 붐의 비용에 대해 직설적인 경고를 받습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "44d496d35e18eb434ba7",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "VST",
      "relatedTickers": [
        "AMZN",
        "NVDA",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia Rose 1%, but Amazon’s 20-Year Nuclear Power Deal Sent Vistra Stock Up 6%",
      "headlineKo": "Nvidia는 1% 상승했지만 Amazon의 20년 원자력 계약으로 Vistra 주가는 6% 상승했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=28552fb720ab79db8b3374d6731eb39b303b8a759c0083489a8ebbaadf76c165",
        "publishedAt": 1797874200,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Nvidia는 1% 상승했지만 Amazon의 20년 원자력 계약으로 Vistra 주가는 6% 상승했습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "255aec42b77fcdf069aa",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "MU",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "단기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Tesla’s FSD For China-Made EVs Reportedly Under Regulatory Review In South Korea Days After Crucial EU Win",
      "headlineKo": "중국산 EV에 대한 Tesla의 FSD는 EU의 결정적인 승리 이후 한국에서 규제 검토를 받고 있는 것으로 알려졌습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=50a5a0b3c4fbb79df13e721e81b242b497304635b7ecd85643761b272c613b93",
        "publishedAt": 1797874056,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "중국산 EV에 대한 Tesla의 FSD는 EU의 결정적인 승리 이후 한국에서 규제 검토를 받고 있는 것으로 알려졌습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "risk",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "a19b56b21e745b94d043",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "VRT",
      "relatedTickers": [
        "QQQ",
        "SPY",
        "VRT"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Corning vs. Vertiv: Which Infrastructure Innovator Is Seeing the Better Revenue Trend?",
      "headlineKo": "Corning 대 Vertiv: 어느 인프라 혁신업체가 더 나은 수익 추세를 보고 있습니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=e115983b335dd9f94898dc6dac114f3ab8d7bc149debc92ddb6a2e2f11e0400f",
        "publishedAt": 1797874022,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Vertiv: 어떤 인프라 혁신업체가 더 나은 수익 추세를 보고 있습니까?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,314.59 -0.5% -34.57 DJI 49,848.63 +0.1% +48.80 NASDAQ 24,774.40 -1.0% -242.89 비트코인 $45,339.00 +0.5% +$206.91 ANT $143.14 -3.6%",
        "Corning의 매출은 Vertiv와 마찬가지로 7개 분기 중 5개 분기에 걸쳐 순차적으로 증가했습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 4.47%, 1.46%, $3 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VRT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "VRT에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 4.47%, 1.46%, $3 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VRT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "VRT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "5df02d29b1972e5c2f60",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AMD",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "AMD Gained $63 Billion on a Headline, But Its Plan For 2027 Is the Real Reason to Buy.",
      "headlineKo": "AMD는 헤드라인에서 630억 달러의 이익을 얻었지만 2027년 계획이 구매를 결정하는 진짜 이유입니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=77cca2b7ffc8c75b595ff80a3b8b89a4a73f49d4b195c6ed87b07a8ddd434efc",
        "publishedAt": 1797873963,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 AMD의 사업과 관련된 'AMD Gained $63 Billion on a Headline, But Its Plan For 2027 Is the Real Reason to Buy.' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "5fb4ce6d8c94d75e2a47",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "MRVL",
      "relatedTickers": [
        "MRVL"
      ],
      "relatedEntities": [
        {
          "name": "Marvell",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "5 Big Funds Bought Marvell Last Quarter. It’s Down 44% Since. Time to Buy?",
      "headlineKo": "지난 분기에 5개의 대형 펀드가 Marvell을 인수했습니다. 이후 44% 하락했습니다. 구매할 시간인가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=6ce1f4c5803ef45b16f559d97958ea3659c398c1ed95d1e211828ccc5d5771bd",
        "publishedAt": 1797873552,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "지난 분기에 5개의 대형 펀드가 Marvell을 인수했습니다.",
        "| TIKR.com General Investing 5개의 대형 펀드가 지난 분기에 Marvell을 인수했습니다.",
        "Roxanna Maglangit • 6분 읽기 검토자: Michael Douglass 마지막 업데이트 2026년 12월 21일 Canva를 통한 Getty Images의 @wooyaa, Canva를 통한 Getty Images의 @AndreyPopov 주요 내용 2분기에 Marvell에 5개의 대형 펀드가 매입되거나 추가되었습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 44%, 46%, 73% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MRVL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MRVL에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 44%, 46%, 73% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MRVL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MRVL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "8796d62dde81f9630d29",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "KLAC",
      "relatedTickers": [
        "AMAT",
        "ASML",
        "KLAC",
        "LRCX",
        "TSM"
      ],
      "relatedEntities": [
        {
          "name": "TSMC",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "KLA Sinks 6% as Senate Passes China Chip Export Bill: Schumer Calls It “A Giant Stop Sign”",
      "headlineKo": "KLA는 상원이 중국 칩 수출 법안을 통과시키면서 6% 하락했습니다: Schumer는 이를 \"거대한 정지 신호\"라고 부릅니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=6441da304992c2aa4a18138858e1cc088a1f9694ecc7f0e8810dbbf26b537f99",
        "publishedAt": 1797871844,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "상원이 중국 칩 수출 법안을 통과시키면서 KLA 주가가 6% 하락: Schumer는 이를 \"거대한 정지 신호\"라고 부릅니다 | TIKR.com 주식 리뷰 상원이 중국 칩 수출 법안을 통과시키면서 KLA가 6% 하락: Schumer는 이를 \"거대한 정지 신호\"라고 부릅니다. David Hanson • 4분 읽기 Revi",
        "Lam Research, Applied Materials, Nova 및 ASML도 법안에 칩 제조 장비도 포함되어 하락했습니다.",
        "분석가들은 TSMC와 삼성의 새로운 미국 팹의 도움으로 KLA의 정규 EPS가 2027회계연도에 53% 증가할 것으로 예상합니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6%, 53%, 29.1% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "KLAC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "KLAC에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6%, 53%, 29.1% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "KLAC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "KLAC",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "26eeeb2191cf53d6e7b2",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "QQQ",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "QQQ Just Added Kimberly-Clark, a Diaper Stock With a 5% Yield",
      "headlineKo": "QQQ는 수익률 5%의 기저귀 주식인 Kimberly-Clark를 방금 추가했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=9251985ed468925a2c7a5142ae16419338c5caaf79dc3c59a9af709fa6ed36d8",
        "publishedAt": 1797871320,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "QQQ는 수익률 5%의 기저귀 주식인 Kimberly-Clark를 방금 추가했습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,322.90 −0.46% Dow Jones 49,874.20 +0.02% Nasdaq 100 27,533.80 −1.34% Russell 2000 2,685.71 −0.51% S&P 500 7,322.90 −0.46% 다우존스 49,874.20 +0.02% 나스닥 100 27,533.80 −1.34% 러셀 20",
        "12월 월요일 개강 전."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 5%, 0.46%, 0.02% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "QQQ의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "QQQ에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 5%, 0.46%, 0.02% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "QQQ의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "QQQ",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "8b0786c79e6c36603859",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Bloom Energy Is Up 116% in 2026 and Oracle Is Fully Funded: Take Profits, or Buy More?",
      "headlineKo": "Bloom Energy는 2026년에 116% 상승하고 Oracle은 전액 자금 지원을 받습니다. 이익을 얻거나 더 많이 구매합니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c8217e80c5629bd78aa0fb1b05accc1c15196203203a7a15ea5419030752bc59",
        "publishedAt": 1797870992,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Bloom Energy는 2026년에 116% 상승하고 Oracle은 전액 자금 지원을 받습니다. 이익을 얻거나 더 많이 구매합니까?",
        "| TIKR.com 일반 투자 Bloom Energy는 2026년에 116% 상승하고 Oracle은 전액 자금 지원을 받습니다: 이익을 얻거나 더 많이 구매합니까?",
        "Rexielyn Diaz • 5분 읽기 검토자: David Hanson 최종 업데이트 2026년 12월 21일 주요 내용 Bloom Energy의 주가는 2026년에 115.7% 상승한 반면, 주요 고객인 Oracle은 AI 구축이 Fi를 통해 전액 자금 지원을 받았다고 밝혔음에도 불구하고 38.4% 하락했습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 116%, 115.7%, 38.4% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 116%, 115.7%, 38.4% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "d94cc648d6826f23b631",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Everyone Knows SPY. The Second ETF Ever Launched Has Returned More Than 1,100% Over the Past 27 Years, Yet Few Investors Talk About It",
      "headlineKo": "모두가 SPY를 알고 있습니다. 두 번째로 출시된 ETF는 지난 27년 동안 1,100% 이상의 수익률을 기록했지만 이에 대해 이야기하는 투자자는 거의 없습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=82a3ab1e48b27246d85c44b127666ff38844fe65e23d32cf3329928208fff98b",
        "publishedAt": 1797869032,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "두 번째로 출시된 ETF는 지난 27년 동안 1,100% 이상의 수익률을 기록했지만 이에 대해 이야기하는 투자자는 거의 없습니다. - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,351.70 +0.57% Dow Jones 49,826.40 +0.42% Nasdaq 100 27,872.40 +0.08% Russell 2000 2,695.50 +0.22% S&P 500 7,351.70 +0.57% 다우존스 49,826.40 +0.42% 나스닥 100 27,872.40 +0.08% 러셀 20",
        "두 번째로 출시된 ETF는 지난 27년 동안 1,100% 이상의 수익률을 기록했지만 이에 대해 이야기하는 투자자는 거의 없습니다. 작성자 Ryne Mauck 2026년 12월 21일 오전 11시 3분(ET) 게시 · ETF 심사관 데스크 3분 읽기."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1,100%, 0.57%, 0.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1,100%, 0.57%, 0.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "c5efeac0a3158e2ddf4d",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "META",
      "relatedTickers": [
        "META"
      ],
      "relatedEntities": [
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Opinion: A “Massive CapEx Cut” Would Spark AI’s Biggest Rally, per Scott Galloway. So Where Does That Leave Meta?",
      "headlineKo": "의견: Scott Galloway에 따르면 \"대규모 CapEx 삭감\"은 AI의 최대 반등을 촉발할 것입니다. 그렇다면 메타는 어디로 떠나는가?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=2bcc6fc0e5cd2f80b312bf9697f123f2f7a2c30a6116cb81fed890d8afd309bc",
        "publishedAt": 1797868459,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "의견: Scott Galloway에 따르면 \"대규모 CapEx 삭감\"은 AI의 최대 반등을 촉발할 것입니다.",
        "| TIKR.com 가치 평가 의견: Scott Galloway에 따르면 \"대규모 CapEx 삭감\"은 AI의 최대 반등을 촉발할 것입니다.",
        "Gian Estrada • 5분 읽기 검토자: David Hanson 최종 업데이트: 2026년 12월 21일 Изображения пользователя Canva 주요 내용의 Maximusnd Zahar Scott Galloway가 12월에 말했습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $49.3 billion, $135 billion, $145 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "META에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $49.3 billion, $135 billion, $145 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "META",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "9d46093228ccda4a6221",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "ASML",
      "relatedTickers": [
        "ASML",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Wall Street Just Cut ASML’s Target But I’m Buying at $1,400 Because They’re Missing the 58% Upside Call Still Buried Inside",
      "headlineKo": "Wall Street는 ASML의 목표를 삭감했지만 $1,400에 매수합니다. 왜냐하면 그들은 아직 내부에 묻혀 있는 58% 상승 여력을 놓치고 있기 때문입니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=451cbe9a8a7e759e6ee3d96425391f32ad42c97c48ed45f5634e80fcf58d5511",
        "publishedAt": 1797868075,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Wall Street는 ASML의 목표를 삭감했지만 $1,400에 매수합니다. 왜냐하면 그들은 여전히 ​​내부에 묻혀 있는 58% 상승 여력을 놓치고 있기 때문입니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,362.00 +0.07% Dow Jones 49,910.40 +0.10% Nasdaq 100 27,899.10 −0.03% Russell 2000 2,700.56 +0.04% S&P 500 7,362.00 +0.07% 다우존스 49,910.40 +0.10% 나스닥 100 27,899.10 −0.03% 러셀 20",
        "© 20080825 Veldhoven ASML DSCF0349 ( CC BY-SA 3.0 ) by HHahn 저는 ASML( NASDAQ:ASML | ASML Price Prediction ) 포지션을 계속 추가하고 있는데 이번 달 목표 인하 라운드를 통해 그렇게 해야 할 이유가 한 가지 더 생겼습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $1,400, 58%, $2,200. — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ASML의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ASML에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $1,400, 58%, $2,200. — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ASML의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ASML",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "b7df36619af90beb61ae",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "BE",
      "relatedTickers": [
        "BE",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "$5,000 in Bloom Energy Stock: Here's What It Could Be Worth in 3 Years After More Than Doubling This Year",
      "headlineKo": "블룸 에너지 주식 5,000달러: 올해 두 배 이상 오른 후 3년 후 가치는 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1fd256ead2b77e0708214d4baa8f6e76d05660d2facdb2cb436aa0d49480cada",
        "publishedAt": 1797868021,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "5,000달러의 블룸 에너지 주식: 올해 두 배 이상 오른 후 3년 안에 가치가 높아질 수 있는 금액은 다음과 같습니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ 주식 고문 + ---% Motley Fool S&P 500에 가입 7,342.24 +0.6% +40.91 DJI",
        "NTT DATA와의 단일 계약은 Bloom이 올해 캘리포니아 공장에서 목표로 하는 연간 생산 능력 증가와 거의 일치합니다.",
        "주식은 올해 조정 수익에 대한 경영진 지침의 중간점의 약 65배에 거래됩니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 65 times, 1.25%, 30% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "BE의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "BE에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 65 times, 1.25%, 30% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "BE의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "BE",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "4b09b00d1b717264cd55",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "ANET",
      "relatedTickers": [
        "ANET",
        "GOOGL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Arista Networks Stock Just Had Its Best Week Since 2023. Time to Take Profits?",
      "headlineKo": "Arista Networks 주식은 2023년 이후 최고의 한 주를 보냈습니다. 이익을 얻을 시간인가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=9ce220d0c444c0de0c2e36c7de2494a9e86d2bc360189270aa54ca36a76aa1cf",
        "publishedAt": 1797867501,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Arista Networks 주식은 2023년 이후 최고의 한 주를 보냈습니다.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,335.70 −0.28% Dow Jones 49,913.40 +0.10% Nasdaq 100 27,642.80 −0.95% Russell 2000 2,692.57 −0.26% S&P 500 7,335.70 −0.28% 다우존스 49,913.40 +0.10% 나스닥 100 27,642.80 −0.95% 러셀 20",
        "작성자: Omor Ibne Ehsan 2026년 12월 21일 오전 10시 38분(ET) 게시 · 읽은 시간 3분 𝕏 f ⧉ Google 검색에서 우리를 기본 소스로 추가 이 게시물에는 스폰서 및 제휴사의 링크가 포함될 수 있으며 Flywheel Publishing은 이에 대한 보상을 받을 수 있습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $226.20, 2.97%, $189.56 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ANET의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ANET에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $226.20, 2.97%, $189.56 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ANET의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ANET",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "1ba9a4f9680477437931",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "GEV",
      "relatedTickers": [
        "GEV",
        "GOOGL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "AI Power Stocks Are Roaring Back. GE Vernova Is Still 30% Off Its High",
      "headlineKo": "AI파워주 반등. GE Vernova는 여전히 최고가에서 30% 할인되어 있습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=999120a50d3200abfdf9ba2e2884e4e08ac0a134f3193bb61f0be6ed00e5e43e",
        "publishedAt": 1797866608,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "GE Vernova는 여전히 최고가에서 30% 할인되어 있습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,316.40 −0.55% Dow Jones 49,812.60 −0.10% Nasdaq 100 27,481.40 −1.53% Russell 2000 2,685.91 −0.51% S&P 500 7,316.40 −0.55% 다우존스 49,812.60 −0.10% 나스닥 100 27,481.40 −1.53% 러셀 20",
        "GE Vernova는 여전히 최고 가격에서 30% 할인됩니다 작성자: Omor Ibne Ehsan 2026년 12월 21일 게시, 오전 10:23(ET) · 4분 읽기 𝕏 f ⧉ Google 검색에서 우리를 기본 소스로 추가 이 게시물에는 스폰서 및 계열사 및 Flywheel Publ의 링크가 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 30%, $817.66,, $1,111.92. — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GEV의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GEV에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 30%, $817.66,, $1,111.92. — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GEV의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GEV",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "bfd2f7133d3c31ba8a33",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "단기·중기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle: Why The AI Infrastructure Boom Still Warrants A Buy",
      "headlineKo": "Oracle: AI 인프라 붐이 여전히 구매를 보장하는 이유",
      "source": {
        "name": "SeekingAlpha",
        "url": "https://finnhub.io/api/news?id=85fb937dfb4bdabc47f47ae6a607870590ee91179345eac601a57ce373a0a431",
        "publishedAt": 1797866056,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Oracle: AI 인프라 붐이 여전히 구매를 보장하는 이유"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "risk",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "d0d04108957e1d323e3c",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "SNDK",
      "relatedTickers": [
        "MU",
        "SNDK"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "DRAM Has “a Much Healthier Supply-Demand Balance” Than NAND. That Favors Micron Over Sandisk",
      "headlineKo": "DRAM은 NAND보다 “훨씬 더 건강한 공급-수요 균형”을 가지고 있습니다. 샌디스크보다 마이크론 선호",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=4915b620ed64df365d0013340ca66e33ae4d580ac15889b6e855780995e0c006",
        "publishedAt": 1797864655,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "DRAM은 NAND보다 “훨씬 더 건강한 공급-수요 균형”을 가지고 있습니다. 샌디스크보다 마이크론 선호"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "SNDK",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "8e810ce36fbb72bf07a8",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AVGO",
      "relatedTickers": [
        "AVGO",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Broadcom",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Broadcom Is Reportedly Co-Signing OpenAI’s Chip Bill",
      "headlineKo": "Broadcom은 OpenAI의 칩 법안에 공동 서명한 것으로 알려졌습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=02d87361734809314db411b73dc5b8433df8d14688500ce16c1332282a3eecf5",
        "publishedAt": 1797862924,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Broadcom은 OpenAI의 칩 법안에 공동 서명한 것으로 알려졌습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,351.70 +0.57% Dow Jones 49,826.40 +0.42% Nasdaq 100 27,872.40 +0.08% Russell 2000 2,695.50 +0.22% S&P 500 7,351.70 +0.57% 다우존스 49,826.40 +0.42% 나스닥 100 27,872.40 +0.08% 러셀 20",
        "투자자들은 시장 역학 속에서 AVGO의 전략적 방향을 예리하게 관찰하고 있습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $391.05,, 0.51%, $1.87 trillion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AVGO에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $391.05,, 0.51%, $1.87 trillion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AVGO",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "ad5d611fc28ce7e3e65e",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "PWR",
      "relatedTickers": [
        "PWR",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Is Quanta Stock Paying You Enough For The Swings?",
      "headlineKo": "Quanta Stock은 스윙에 대해 충분한 비용을 지불하고 있습니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=f5ef5340a4cf43ebac0b2eccdf5949a43884bae31ad42b2a4cfc84e6781831b4",
        "publishedAt": 1797861606,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Quanta Stock은 스윙에 대해 충분한 비용을 지불하고 있습니까?",
        "| Trefis Trefis Storylines Quanta Stock은 스윙 비용을 충분히 지불하고 있습니까?",
        "2026년 12월 21일 · Trefis 팀 PWR YTD +57.1% SPY YTD +8.5% XLI YTD +8.4% PWR 분석 → 월 옆에 유틸리티, 전력 생산업체 및 대규모 기술 고객을 위한 전력선 및 그리드 장비를 구축하는 Quanta Services를 소유할 수 있습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 57.1%, 8.5%, 8.4% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PWR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PWR에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 57.1%, 8.5%, 8.4% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PWR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PWR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "1d93a9347b6a4d737c3b",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Alphabet",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Google’s Cloud Business Could Change How Investors Value Alphabet",
      "headlineKo": "Google의 클라우드 비즈니스는 투자자가 알파벳을 평가하는 방식을 바꿀 수 있습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=62175ffb5e887cdcee43870b1d1ac7b2fe1395ac0fea548167708b08c4ab274a",
        "publishedAt": 1797860866,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Google의 클라우드 비즈니스는 투자자가 알파벳을 평가하는 방식을 바꿀 수 있습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,356.00 +0.63% Dow Jones 49,837.40 +0.44% Nasdaq 100 28,000.20 +0.54% Russell 2000 2,695.61 +0.23% S&P 500 7,356.00 +0.63% 다우존스 49,837.40 +0.44% 나스닥 100 28,000.20 +0.54% 러셀 20",
        "𝕏 f ⧉ Google 검색에서 당사를 기본 소스로 추가하세요. 이 게시물에는 당사 스폰서 및 계열사의 링크가 포함될 수 있으며 Flywheel Publishing은 이를 통해 취한 조치에 대해 보상을 받을 수 있습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 103%, $30.71 billion, $11.12 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 103%, $30.71 billion, $11.12 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "812af086737db5e0aced",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "INTC",
      "relatedTickers": [
        "INTC",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Intel",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Intel’s Volatility Tests Retirees Who Bought It for the Dividends",
      "headlineKo": "인텔의 변동성 테스트는 배당금을 위해 인텔을 구입한 퇴직자를 테스트합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c5a561a1b0a21b4d875006343b5a1c02e9482262d5250b87b6fb2000957c90e8",
        "publishedAt": 1797860348,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "인텔의 변동성 테스트는 배당금을 위해 인텔을 구입한 퇴직자들을 테스트합니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,335.80 +0.35% Dow Jones 49,791.20 +0.35% Nasdaq 100 27,767.80 −0.29% Russell 2000 2,690.40 +0.03% S&P 500 7,335.80 +0.35% 다우존스 49,791.20 +0.35% 나스닥 100 27,767.80 −0.29% 러셀 20",
        "Intel(NASDAQ:INTC | INTC Price Prediction)은 오랫동안 퇴직자들이 배당금을 위해 소유한 꾸준한 칩 주식이었습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 7%, $58.98, 59.8% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "INTC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "INTC에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 7%, $58.98, 59.8% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "INTC의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "INTC",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "54d3032da51b60fa57e7",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Robotics Stocks’ Narrow Rebound Faces NVDA Earnings Test and a Quality Check",
      "headlineKo": "로봇공학 주식의 좁은 반등으로 NVDA 수익 테스트 및 품질 점검에 직면",
      "source": {
        "name": "ChartMill",
        "url": "https://finnhub.io/api/news?id=e970a6f4902c4f62d7ad2a2bd176c2e3feb7ce379a78750a089c2395bfaaafcd",
        "publishedAt": 1797860170,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Robotics Stocks’ Narrow Rebound Faces NVDA Earnings Test and a Quality Check",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 실적 발표 · 본업과 특이항목 분리 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "순이익이 크게 변해도 세금이나 투자평가손익 때문일 수 있습니다. 매출과 영업이익이 함께 좋아졌는지 보세요.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "매출·영업이익 성장",
        "정상화이익과 특이항목",
        "가이던스·OCF·FCF"
      ]
    },
    {
      "id": "78adfdb54288d080f8ba",
      "schemaVersion": 1,
      "eventType": "insider_sale",
      "eventLabel": "내부자 매도",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "GOOGL",
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Palantir Stock Is About $3 a Share From $500 Billion. Time to Take Profits?",
      "headlineKo": "Palantir 주식은 주당 5000억 달러에서 약 3달러입니다. 이익을 얻을 시간인가?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=2e3e8f4664359cb154572c8bc1e2cdfda143288b5d92e518d7513a3a202b3fcc",
        "publishedAt": 1797860004,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Palantir 주식은 주당 5000억 달러에서 약 3달러입니다.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,356.00 +0.63% Dow Jones 49,837.40 +0.44% Nasdaq 100 28,000.20 +0.54% Russell 2000 2,695.61 +0.23% S&P 500 7,356.00 +0.63% 다우존스 49,837.40 +0.44% 나스닥 100 28,000.20 +0.54% 러셀 20",
        "작성자: Omor Ibne Ehsan 2026년 12월 21일 오전 8:33(ET) 게시 · 3분 읽음 𝕏 f ⧉ Google 검색에서 우리를 기본 소스로 추가 © 24/7 Wall St."
      ],
      "marketInterpretation": [
        "내부자 매도만으로 전망 악화를 단정할 수 없으며 옵션 행사·10b5-1 계획·보유비중을 함께 봐야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $3, $500 Billion, $204.26 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 내부자 매도 · 맥락 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "임원이 주식을 팔았다는 사실만으로 회사가 나빠졌다고 볼 수는 없습니다. 반복 여부와 보유 주식 중 얼마나 팔았는지가 중요합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "내부자 매도만으로 전망 악화를 단정할 수 없으며 옵션 행사·10b5-1 계획·보유비중을 함께 봐야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $3, $500 Billion, $204.26 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "Form 4 거래 코드",
        "전체 보유주식 대비 비율",
        "여러 임원의 반복 매도"
      ]
    },
    {
      "id": "9ec134be1e7d7d0d168e",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Can Oracle Stock Hit $170?",
      "headlineKo": "오라클 주가가 170달러에 도달할 수 있습니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1dd2265797018267a48f8b15aa14518ffbb0274c9077acca10c4b3cfdb638d59",
        "publishedAt": 1797859813,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "| Trefis Trefis 스토리라인 오라클 주가가 170달러에 도달할 수 있습니까?",
        "2026년 12월 21일 · 작성자: Trefis Team ORCL YTD -37.4% SPY YTD +7.9% QQQ YTD +10.7% ORCL 분석 → 오라클 주식은 금요일에 약 120달러로 마감했는데, 이는 지난 해 최고 종가보다 50% 이상 낮은 수치입니다.",
        "오라클은 AI 데이터 센터에 대한 수년간의 계약을 고객과 체결했으며 해당 비즈니스가 판매로 전환된 다음 현금으로 전환된다면 현재 가격이 낮아 보일 수 있습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $170, 37.4%, 7.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $170, 37.4%, 7.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "277e3292900d5f5cc0b2",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Exascale and SUNON Establish Partner-Owned Model With $8.2 Million NVIDIA B300 Cluster Contract",
      "headlineKo": "Exascale과 SUNON, 820만 달러 규모의 NVIDIA B300 클러스터 계약으로 파트너 소유 모델 확립",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=72d92c57c9fa7bec7ec6829bfd21800f41b1f2c30068f7fa1eb1080aa40c1c10",
        "publishedAt": 1797859800,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Exascale과 SUNON, 820만 달러 규모의 NVIDIA B300 클러스터 계약으로 파트너 소유 모델 확립"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "463348871bacc3d602f3",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "MSFT",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Microsoft Backs OpenAI and Anthropic as Nadella Warns AI Could Cost Everyone More for Cybersecurity",
      "headlineKo": "Nadella가 AI가 사이버 보안을 위해 모든 사람에게 더 많은 비용을 초래할 수 있다고 경고함에 따라 Microsoft는 OpenAI와 Anthropic을 지원합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c163e16cd1b8e1b7ec291ea3f7c724bb8f3e8657f01b501617372361ce11ad1f",
        "publishedAt": 1797859090,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Nadella가 AI가 사이버 보안을 위해 모든 사람에게 더 많은 비용을 초래할 수 있다고 경고함에 따라 Microsoft는 OpenAI와 Anthropic을 지원합니다. - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,356.00 +0.63% Dow Jones 49,837.40 +0.44% Nasdaq 100 28,000.20 +0.54% Russell 2000 2,695.61 +0.23% S&P 500 7,356.00 +0.63% 다우존스 49,837.40 +0.44% 나스닥 100 28,000.20 +0.54% 러셀 20",
        "© Justin Sullivan / Getty Images Satya Nadella는 AI가 모든 사람에게 보안 비용을 더 비싸게 만들고 있다고 경고하면서 일요일을 보냈습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 24%, $44.9 billion, $452.15, — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 24%, $44.9 billion, $452.15, — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "c9d6f92058300bd55c37",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "GOOGL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Amazon’s Retail Business Could Be Hiding a Much More Valuable Stock Story",
      "headlineKo": "Amazon의 소매 사업은 훨씬 더 가치 있는 주식 이야기를 숨기고 있을 수 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=140933cd77f0f2dc5afa9d34ef3d6d4185b61bc2edd2802c89a0cd5d5ff4d49e",
        "publishedAt": 1797857241,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "아마존의 소매 사업은 훨씬 더 가치 있는 주식 이야기를 숨기고 있을 수 있습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,356.00 +0.63% Dow Jones 49,837.40 +0.44% Nasdaq 100 28,000.20 +0.54% Russell 2000 2,695.61 +0.23% S&P 500 7,356.00 +0.63% 다우존스 49,837.40 +0.44% 나스닥 100 28,000.20 +0.54% 러셀 20",
        "𝕏 f ⧉ Google 검색에서 우리를 선호 소스로 추가 © jetcityimage / iStock Editorial via Getty Images 대부분의 투자자들은 여전히 ​​Amazon(NASDAQ:AMZN | AMZN Price Prediction)을 소매업체로 생각하지만 아마존의 가장 가치 있는 사업은 이제 아마존에 자리잡고 있습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $321.70, 21.6%, $264.38. — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $321.70, 21.6%, $264.38. — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "6c7753549919b51fb990",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "8 Losing Months and Still a Winning Year? It Would Be an S&P 500 First Since at Least 1928",
      "headlineKo": "8개월의 손실을 입었지만 여전히 승리하는 해인가요? 적어도 1928년 이후 처음으로 S&P 500이 될 것이다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=bd713e9f84fb6eb31ec9557a91ddd29240a465f15086db44b64b090173f3b60c",
        "publishedAt": 1797857226,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "8개월의 손실을 입었지만 여전히 승리하는 해인가요?",
        "적어도 1928년 이후 처음으로 S&P 500이 될 것이다 - 월 스트리트 24시간",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,356.00 +0.63% Dow Jones 49,837.40 +0.44% Nasdaq 100 28,000.20 +0.54% Russell 2000 2,695.61 +0.23% S&P 500 7,356.00 +0.63% 다우존스 49,837.40 +0.44% 나스닥 100 28,000.20 +0.54% 러셀 20"
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.63%, 0.44%, 0.54% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.63%, 0.44%, 0.54% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "9c83825160a0a7a65acc",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "TSM",
      "relatedTickers": [
        "TSM"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "low",
        "score": 42,
        "kind": "reported",
        "reason": "속보·의견 성격이 강해 원문 재확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기·장기",
      "impactProbability": "낮음·확인 필요",
      "verificationStatus": "needs_confirmation",
      "headline": "Here's How Much $1,000 Invested In Taiwan Semiconductor 10 Years Ago Would Be Worth Today",
      "headlineKo": "10년 전 대만 반도체에 투자한 1,000달러의 현재 가치는 다음과 같습니다.",
      "source": {
        "name": "Benzinga",
        "url": "https://finnhub.io/api/news?id=bed5e2c0bb109de57b010ff7fff84b5c9518f5197ffd1ac7409d371641f713c9",
        "publishedAt": 1797856818,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "10년 전 대만 반도체에 투자한 1,000달러의 현재 가치는 다음과 같습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "TSM",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "785b76420964518cbf62",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "‘Fewer Jobs, Less Tax Revenue, Higher Cost Of Living’: Anthony Pompliano Slams NYC Delivery Bill As Mamdani Celebrates Win Over Amazon",
      "headlineKo": "'일자리 감소, 세수 감소, 생활비 증가': Mamdani가 Amazon에 대한 승리를 축하하면서 Anthony Pompliano는 NYC 배송비를 비난합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=e12058f45dafdd0f6c309f67b806c01b1a7f78e36ff7c2cbeaa230a8e47a448d",
        "publishedAt": 1797856205,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "‘Fewer Jobs, Less Tax Revenue, Higher Cost Of Living’: Anthony Pompliano Slams NYC Delivery Bill As Mamdani Celebrates Win Over Amazon",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 실적 발표 · 본업과 특이항목 분리 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "순이익이 크게 변해도 세금이나 투자평가손익 때문일 수 있습니다. 매출과 영업이익이 함께 좋아졌는지 보세요.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "매출·영업이익 성장",
        "정상화이익과 특이항목",
        "가이던스·OCF·FCF"
      ]
    },
    {
      "id": "fb34118ca6d26ff9758f",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL",
        "INTC"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Intel",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "NowVertical Partners with Google Cloud to Launch Atalaya, an AI-Powered Fraud and Collusion Intelligence Solution",
      "headlineKo": "NowVertical, Google Cloud와 협력하여 AI 기반 사기 및 담합 인텔리전스 솔루션인 Atalaya 출시",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=68827e78186dcceea298082210e85b149d0a81b05a211c4be08698a168a23421",
        "publishedAt": 1797856200,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "NowVertical, Google Cloud와 협력하여 AI 기반 사기 및 담합 인텔리전스 솔루션인 Atalaya 출시"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "4fd4dd6f2f903ec30cd1",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Apple lawsuit: How to claim part of $250m iPhone 16 settlement",
      "headlineKo": "Apple 소송: 2억 5천만 달러의 iPhone 16 합의금 일부를 청구하는 방법",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c71329be23a3233d95c592aac008c124c6ac98a53512a6225b44d95f1e62549f",
        "publishedAt": 1797855617,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Apple 소송: 2억 5천만 달러의 iPhone 16 합의금 일부를 청구하는 방법 | The Independent 등록해 주셔서 감사합니다 자동으로 로그인하려면 페이지를 새로 고치거나 사이트의 다른 페이지로 이동하십시오. 로그인하려면 브라우저를 새로 고치십시오",
        "지금 독립 멤버십을 시작하세요.",
        "Apple의 Siri 비서와 관련된 2억 5천만 달러 규모의 집단 소송 기한은 12월 21일 월요일에 종료되며 수백만 명의 사람들이 지불금을 공유받을 자격이 있습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $250, $250 million, $25 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AAPL에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $250, $250 million, $25 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AAPL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "6d9bebb3a462a1a605fd",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "AVGO",
      "relatedTickers": [
        "AVGO",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Broadcom",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Why Broadcom Is Stepping In as Lenders Tighten the Leash on OpenAI",
      "headlineKo": "대출기관이 OpenAI에 대한 규제를 강화함에 따라 Broadcom이 개입하는 이유",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=6c389ab9d3fd100b59ea45c3b8729e784dd2ed7bd0cf579539e96a574a4ea07c",
        "publishedAt": 1797855509,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "대출기관이 OpenAI에 대한 규제를 강화함에 따라 Broadcom이 개입하는 이유 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,356.00 +0.63% Dow Jones 49,837.40 +0.44% Nasdaq 100 28,000.20 +0.54% Russell 2000 2,695.61 +0.23% S&P 500 7,356.00 +0.63% 다우존스 49,837.40 +0.44% 나스닥 100 28,000.20 +0.54% 러셀 20",
        "2026년 12월 21일 Financial Times는 OpenAI의 컴퓨팅 하드웨어에 자금을 조달하는 대출 기관이 새로운 칩 담보 대출에 대해 더 엄격한 조건을 요구하고 있다고 보도했습니다."
      ],
      "marketInterpretation": [
        "경쟁사의 신제품·시장 진입은 가격·점유율·고객 선택에 영향을 줄 수 있어 성능과 실제 수주를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $392.60, 11.1%, 5.3% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AVGO에 대한 경쟁사 진입 · 해자 점검 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "새 경쟁자가 같은 시장에 들어왔다는 뜻입니다. 제품 발표만으로 기존 회사 매출이 바로 줄지는 않습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "경쟁사의 신제품·시장 진입은 가격·점유율·고객 선택에 영향을 줄 수 있어 성능과 실제 수주를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $392.60, 11.1%, 5.3% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AVGO",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "성능·가격 비교",
        "실제 고객 수주",
        "기존 회사 점유율·마진"
      ]
    },
    {
      "id": "cc79c210595c66539389",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "ARM",
      "relatedTickers": [
        "ARM",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "ARM Holdings Has More Than Halved Over Half a Year: Barclays Says 70% Returns Within Reach",
      "headlineKo": "ARM Holdings는 반년 동안 절반 이상 감소했습니다. Barclays는 도달 가능한 범위 내에서 70%의 수익을 얻었다고 말합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=53e9ac88f3b9078fae6cae0d7937b9fd08a4b24f3d0c8e00ad0c0f2b3305054e",
        "publishedAt": 1797855436,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "ARM Holdings는 반년 동안 절반 이상 감소했습니다: Barclays는 도달 가능한 범위 내에서 70%의 수익을 얻었다고 말합니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,297.40 −0.80% Dow Jones 49,692.00 −0.34% Nasdaq 100 27,381.40 −1.88% Russell 2000 2,674.56 −0.93% S&P 500 7,297.40 −0.80% 다우존스 49,692.00 −0.34% 나스닥 100 27,381.40 −1.88% 러셀 20",
        "Arm Holdings(NASDAQ:ARM | ARM Price Prediction)는 현재 195.25달러에 거래되고 있으며 월스트리트의 평균 목표 가격은 264.90달러입니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 70%, $195.25,, $264.90. — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ARM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ARM에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 70%, $195.25,, $264.90. — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ARM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ARM",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "caacd50d88305f4229af",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "SPY",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "What Must Be True To Buy Tesla Stock Now?",
      "headlineKo": "지금 Tesla 주식을 구매하려면 무엇이 사실이어야 합니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=73cd183ce201356a6661bed06ee8be332a794c0d723d7c0eadf1b0b4bcde98f9",
        "publishedAt": 1797855015,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "지금 Tesla 주식을 구매하려면 무엇이 사실이어야 합니까?",
        "| Trefis Trefis 스토리라인 지금 Tesla 주식을 구매하려면 무엇이 사실이어야 할까요?",
        "2026년 12월 21일 · 작성자: Trefis Team TSLA YTD -12.5% ​​SPY YTD +7.9% XLY YTD -0.8% TSLA 분석 → Tesla 구매를 고려 중이셨다면 금요일의 약 5% 급등으로 결정이 긴급하게 느껴질 수 있습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 12.5%, 7.9%, 0.8% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 12.5%, 7.9%, 0.8% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "4f7e4d371c33bb54509b",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "GOOGL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "The Nasdaq Got a Death Cross and Stocks Took Off. Is the S&P 500 Next?",
      "headlineKo": "나스닥은 데드크로스를 얻었고 주식은 폭락했습니다. S&P 500이 다음 차례인가?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c37d8f359cc2cb507757ca08327a9187a75762926c2999b3c9281641124b8a2a",
        "publishedAt": 1797854834,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "나스닥은 데드크로스를 얻었고 주식은 폭락했습니다.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,356.00 +0.63% Dow Jones 49,837.40 +0.44% Nasdaq 100 28,000.20 +0.54% Russell 2000 2,695.61 +0.23% S&P 500 7,356.00 +0.63% 다우존스 49,837.40 +0.44% 나스닥 100 28,000.20 +0.54% 러셀 20",
        "작성자: Omor Ibne Ehsan 2026년 12월 21일 오전 7시 07분(ET) 게시 · 3분 읽음 𝕏 f ⧉ Google 검색에서 우리를 기본 소스로 추가 이 게시물에는 후원자 및 제휴사의 링크가 포함될 수 있으며 Flywheel Publishing은 AC에 대한 보상을 받을 수 있습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.63%, 0.44%, 0.54% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.63%, 0.44%, 0.54% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "3371ddb6f44af3aebe03",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "VST",
      "relatedTickers": [
        "AMZN",
        "QQQ",
        "SPY",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "XE Stock Rockets As X-Energy Partners With Vistra, Amazon On 960MW Nuclear Project",
      "headlineKo": "XE, 960MW 원자력 프로젝트에서 Vistra, Amazon과 X-Energy 파트너로 시작",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=8ac84e3f37e7025b03e7c1697caecc5f44a17d4962b22af2e718cf3681f01ca1",
        "publishedAt": 1797854808,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "X-Energy가 펜실베이니아에서 960MW SMR 원자력 프로젝트를 위해 Vistra, Amazon과 협력한 후 XE 주가 상승 AI 에이전트 동향 뉴스 수익 전체 DIA 0.36% SPY 0.62% QQQ 0.42% 추세 ASTS 17.43% VKTX 17.41% XE 12.72% UUUU 5.42% MLYS 10.21%V",
        "XE, 960MW 원자력 프로젝트에서 Vistra, Amazon과 X-Energy 파트너십 체결 X-energy CEO J.",
        "Clay Sell은 회사가 Vistra의 기존 인프라와 운영 전문 지식을 활용하여 PJM 그리드에 새로운 무탄소 원자력 용량을 도입하고 있다고 말했습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.36%, 0.62%, 0.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "VST에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.36%, 0.62%, 0.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "56631b42a64705e3bba9",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "MSFT"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기·중기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "AI’s Revenue Math “Would Require a 10% Reduction in Compensation Across the OECD.” Can Microsoft Get There?",
      "headlineKo": "AI의 수익 계산에 따르면 \"OECD 전체에서 보상이 10% 감소해야 합니다.\" 마이크로소프트가 거기까지 갈 수 있을까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=dbc64613efda7f37ebb872e6baccac3825ad1e7d1df0016f538e4f0061f32574",
        "publishedAt": 1797853667,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI의 수익 계산에 따르면 \"OECD 전체에서 보상이 10% 감소해야 합니다.\" 마이크로소프트가 거기까지 갈 수 있을까?"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "5e836d24b77d3cfc89cc",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "VST",
      "relatedTickers": [
        "AMZN",
        "QQQ",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Vistra and X-Energy Shares Rise Following Amazon Agreement to Explore 960 MW Nuclear Power Development at Beaver Valley",
      "headlineKo": "Vistra와 X-Energy 주가는 Beaver Valley에서 960MW 원자력 개발을 탐색하기 위한 Amazon 계약에 따라 상승",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=e2b31449e041f07cb2617c00cea7b0ec57f169991a1b43f53f920f06613ff21a",
        "publishedAt": 1797853102,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Vistra 및 X-Energy 주식은 Beaver Valley 보드에서 960MW 원자력 개발을 탐색하기 위한 Amazon 계약에 따라 상승합니다. 인용문: 인기 모니터 무버 레벨 2 뉴스 메뉴 보드 주식 상품 외환 암호화폐 The Lo",
        "시작하기 Beaver Valley에서 960MW 원자력 발전을 탐색하기 위한 Amazon 계약에 따라 Vistra 및 X-Energy 주가 상승 Fiona Craig NYSE:VST NASDAQ:XE NASDAQ:AMZN 최신 뉴스 2026년 12월 21일 오전 6:38 선호 출처로 추가 © Ado",
        "제안된 개발은 PJM 지역 전력망을 위한 추가 발전 용량 960MW를 목표로 합니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 5.6%, 10.8% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "VST에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 5.6%, 10.8% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "85cf6a38c36e6979ed1d",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Own An S&P 500 Fund? You Own Nvidia's Fall",
      "headlineKo": "S&P 500 펀드를 소유하고 계십니까? Nvidia의 몰락은 당신의 소유입니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=bd34d10ff195746f2ed1ba1ec0d262392f468bd9c11899fed068f4bcd5ad4577",
        "publishedAt": 1797852013,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "당신은 Nvidia의 가을을 소유하고 있습니다 | Trefis Trefis Storylines가 S&P 500 펀드를 소유하고 있나요?",
        "당신은 Nvidia의 가을을 소유하고 있습니다. 2026년 12월 21일 · 작성자: Trefis Team SPY YTD +7.9% SPY YTD +7.9% QQQ YTD +10.7% SPY 분석 → S&P 500 인덱스 펀드를 소유하고 있고 10월 이후 하락세를 보인다면 금요일 주식 시장이 붕괴되고 있는지 궁금할 것입니다.",
        "SPDR S&P 500 ETF(SPY)는 12월 18일 금요일에 마감되었으며, 이는 10월 6일 기록보다 거의 7% 낮은 수준입니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 7.9%, 10.7%, 7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 7.9%, 10.7%, 7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "ec2afbcb78442c01ba95",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Micron Is “Two and a Half Full Percentage Points” of S&P Earnings Growth, Talkington Says. Index Funds Ride Memory Prices",
      "headlineKo": "Talkington은 마이크론이 S&P 수익 성장의 \"2.5% 포인트\"라고 말합니다. 인덱스 펀드 라이드 메모리 가격",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=aa3ebdfc82e276a8c106370a39e2b612cf4c027502bf9174ab4bad8caebaefd8",
        "publishedAt": 1797849749,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Talkington은 마이크론이 S&P 수익 성장의 \"2.5% 포인트\"라고 말합니다.",
        "인덱스 펀드 라이드 메모리 가격 | TIKR.com 수익 업데이트 Miken은 S&P 수익 성장의 \"2.5% 포인트\"라고 Talkington은 말합니다.",
        "인덱스 펀드 라이드 메모리 가격 Wiltone Asuncion • 6분 읽기 검토자: Michael Douglass 최종 업데이트: 2026년 12월 21일 Getty Images의 Alexander Kuzmin 및 Canva를 통한 pixabay의 MrWashingt0n 주요 내용 Bryn Talkington은 Micron이 알로라고 말합니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 87%, 42%, $68.0 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 87%, 42%, $68.0 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "a321b66d5a8041422608",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "PLTR Stock Rises Premarket: Palantir CEO Alex Karp Signals Shorter Contracts — ‘Pay Us A Lot Of Money And Re-Up When You See It’",
      "headlineKo": "PLTR 주가 상승 프리마켓: Palantir CEO Alex Karp, 계약 단축 신호 — '우리에게 많은 돈을 지불하고 눈에 띄게 재계약하세요'",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=edd2f0c4d4963b061d125904a077aee623a4e68867a249340dd5e27581393655",
        "publishedAt": 1797846613,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "PLTR 주가 상승 프리마켓: Palantir CEO Alex Karp, 계약 단축 신호 — '많은 돈을 지불하고 눈에 띄게 재업하세요' AI 에이전트 동향 뉴스 수익 전체 DIA 0.34% SPY 0.54% QQQ 0.43% 추세 ASTS 15.75% VKTX 15.52% XE 14.30% UU",
        "PLTR 주가 상승 프리마켓: Palantir CEO Alex Karp, 계약 기간 단축 신호 — '많은 돈을 지불하고 눈에 띄게 재계약하세요' Alex Karp는 계약 기간 단축, 안정적인 직원 수 및 주권적인 AI 야망을 강조했습니다.",
        "Palantir CEO Alex Karp가 2026년 7월 27일 뉴욕시 Fox Business Network Studios에서 촬영되었습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.34%, 0.54%, 0.43% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.34%, 0.54%, 0.43% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "0c7af9c1f19f176b7417",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AVGO",
      "relatedTickers": [
        "AMZN",
        "AVGO",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Broadcom",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "ORCL, AMZN Stocks In Focus As Lenders Reportedly Impose Terms On OpenAI — Broadcom Agrees To Backstop Jalapeno Chip Deployment",
      "headlineKo": "대출 기관이 OpenAI에 조건을 부과한 것으로 보고됨에 따라 ORCL, AMZN 주식에 초점이 맞춰졌습니다. Broadcom은 Jalapeno 칩 배포를 지원하기로 동의했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c8ceb70f7295591797b45835ca61862c7d07be612b83c60a01e7e1fb4d67b089",
        "publishedAt": 1797845632,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "대출 기관이 OpenAI에 조건을 부과한 것으로 보고됨에 따라 ORCL, AMZN 주식에 초점이 맞춰짐 - Broadcom은 Jalapeno 칩 배포 AI 에이전트를 백스톱하는 데 동의",
        "대출 기관이 OpenAI에 조건을 부과한 것으로 보고됨에 따라 ORCL, AMZN 주식에 주목 — Broadcom, 백스톱 Jalapeno 칩 배포에 동의",
        "OpenAI 샘 알트만(Sam Altman)이 2025년 2월 4일 대한민국 서울에서 열린 기자회견에서 연설하고 있습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.35%, 0.56%, 0.48% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AVGO에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.35%, 0.56%, 0.48% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AVGO",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "8dc2250184467d9e7aac",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기·중기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "After Micron's Latest Earnings, Here's My Prediction for the Stock Price by the End of 2027",
      "headlineKo": "Micron의 최근 수익 이후 2027년 말까지 주가에 대한 나의 예측은 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=92f0d27e033086313415a05dfe46149fc1842255095ede392658c966fe5d105a",
        "publishedAt": 1797845161,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Micron의 최근 수익 이후 2027년 말까지 주가에 대한 나의 예측은 다음과 같습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "26d27064a4f517ece74e",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "PLTR"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "low",
        "score": 42,
        "kind": "reported",
        "reason": "속보·의견 성격이 강해 원문 재확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "낮음·확인 필요",
      "verificationStatus": "needs_confirmation",
      "headline": "Palantir Stock Nears 52-Week High on FAA Contract Buzz and Surging Enterprise AI Demand",
      "headlineKo": "Palantir 주가는 FAA 계약 관련 소문과 기업 AI 수요 급증으로 52주 최고가에 근접했습니다.",
      "source": {
        "name": "Benzinga",
        "url": "https://finnhub.io/api/news?id=e816b87e240a72fa3975b27d3c567cb47eea704ffa55120ea2c8f0b39e2ab91f",
        "publishedAt": 1797844247,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Palantir 주가는 FAA 계약 관련 소문과 기업 AI 수요 급증으로 52주 최고가에 근접했습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "6b53dd7fee19628d2884",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "ARM",
      "relatedTickers": [
        "AMD",
        "ARM",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "OpenAI Faces “Harsher Demands From Lenders.” Arm Has a Big Problem: SoftBank’s $25 Billion Arm-Backed Loan",
      "headlineKo": "OpenAI는 “대출 기관의 더 가혹한 요구”에 직면해 있습니다. Arm에 큰 문제가 있다: SoftBank의 250억 달러 Arm 담보 대출",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=0dec5d6fd79b6bbf108093e780ce6c545d828db8f1b24dded24b73e2a168bf1f",
        "publishedAt": 1797836602,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "기사에서 언급된 규모: $25 Billion, 86.4%, $33, $20 billion, $600 billion, $45 billion, $45.3 billion, $1.77.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 ARM의 사업과 관련된 'OpenAI Faces “Harsher Demands From Lenders.” Arm Has a Big Problem: SoftBank’s $25 Billion Arm-Backed Loan' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 매출·EPS·영업이익률 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "e84737a5f9383622e385",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "AVGO",
      "relatedTickers": [
        "AVGO",
        "MSFT",
        "MU",
        "NVDA"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Broadcom",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia, Broadcom, Microsoft and Micron Will Deliver “Half of the Expected 16% Growth” in S&P Earnings, Talkington Says",
      "headlineKo": "Nvidia, Broadcom, Microsoft 및 Micron은 S&P 수익에서 \"예상 16% 성장의 절반\"을 제공할 것이라고 Talkington이 말합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1f75ba50562b4935131184e1f153ad219082dd6f40e514f06c6219532712c121",
        "publishedAt": 1797834490,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Nvidia, Broadcom, Microsoft 및 Micron은 S&P 수익에서 \"예상 16% 성장의 절반\"을 달성할 것이라고 Talkington이 밝혔습니다 | TIKR.com 일반 투자 Nvidia, Broadcom, Microsoft 및 Micron은 S&P에서 \"예상된 16% 성장의 절반\"을 제공할 것입니다.",
        "그녀는 마이크론만으로도 그 포인트 중 2.5개가 추가되었으며, 마이크론의 주가는 기록적인 분기 이후에도 같은 날 6% 하락했다고 말했습니다.",
        "분석가들은 이번 회계연도에 Micron의 주당 수익이 두 배 이상 증가할 것으로 예상하고 있으며, 2027 회계연도 규모의 약 80%가 약속되어 있지만 대부분의 다년간 계약은 여전히 ​​최저 가격 범위 내에서 가격을 책정합니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6%, 80%, 16% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AVGO에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6%, 80%, 16% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AVGO의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AVGO",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "e726b7033e31bc0affdd",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "AMZN",
        "GOOGL",
        "META",
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Dow Futures Slip, S&P 500, Nasdaq Futures Climb Overnight After Winning Week On Wall Street — ANT, META, GOOGL, AMZN Stocks In Focus",
      "headlineKo": "다우 선물 하락, S&P 500, 나스닥 선물은 월스트리트에서 한 주간 승리한 후 밤새 상승합니다 — ANT, META, GOOGL, AMZN 주식에 초점",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=940e41a050a267213bbfaf4a96ca7c665e3b682e4e62b46ee23a9c807738421e",
        "publishedAt": 1797825693,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "기술 랠리 이후 월스트리트가 PCE로 향합니다 — ANT, META, GOOGL, AMZN 주식에 초점 AI 에이전트 동향 뉴스 수익 전체 DIA 0.04% SPY 0.32% QQQ 0.41% 추세 NVDA 1.93% IREN 4.58% RDDT 2.38% GOOG 3.25% HIMS 2.71% ANT 2.73% BTC 0.05%",
        "다우 선물 하락, S&P 500, 나스닥 선물은 월스트리트에서 한 주간 승리한 후 밤새 상승했습니다 — 지난 주 미국에서 ANT, META, GOOGL, AMZN 주식에 초점이 맞춰졌습니다.",
        "나스닥 종합 지수는 5.51% 급등했고, S&P 500 지수는 3.33%, 다우 지수는 1% 이상 상승하는 등 시장이 녹색으로 변했습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $20 trillion, 1.92%, 10% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $20 trillion, 1.92%, 10% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "9374c9e78d2f1c72bdfa",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia’s Chips Rental Model Could Offer ‘Substantially More Attractive Economics,’ Bernstein Says – As AI Export Rules Face House Test On Monday",
      "headlineKo": "Bernstein은 Nvidia의 칩 임대 모델이 '실질적으로 더 매력적인 경제성'을 제공할 수 있다고 말합니다. AI 수출 규정에 따라 월요일에 하우스 테스트가 진행됩니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=11f536d7bb4a7e4e7356b12fed07ddf2f78a928301c1cabac7277ff5cefeb628",
        "publishedAt": 1797823869,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Bernstein은 Nvidia가 AI 칩을 판매하는 것보다 임대하여 더 많은 돈을 벌 수 있다고 말합니다. 그러나 더 엄격한 수출 규정으로 인해 월요일 하원 투표가 실시됩니다. AI 에이전트 동향 뉴스 수익 전체 DIA 0.04% SPY 0.32% QQQ 0.41% Trending NVDA 1.93% IREN 4.58% RDDT 2.3",
        "Bernstein은 Nvidia의 칩 임대 모델이 '실질적으로 더 매력적인 경제성'을 제공할 수 있다고 말합니다. AI 수출 규정에 따라 월요일에 House Test에 직면하게 되면서 Bernstein은 Nvidia가 자체 칩을 임대하면 클라우드 플레이어에 비해 몇 가지 이점을 볼 수 있을 것이라고 말했습니다.",
        "Nvidia CEO Jensen Huang(오른쪽)이 2026년 12월 2일 워싱턴 DC의 Ronald Reagan 빌딩 및 국제 무역 센터에서 열린 Nvidia GPU 기술 컨퍼런스(GTC)를 둘러보고 있습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.04%, 0.32%, 0.41% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.04%, 0.32%, 0.41% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "e6ee627e66d6e8c6813e",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "PLTR",
        "QQQ",
        "SPY",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Tom Lee Calls Tesla A ‘Granny Shot’ As Musk Sees Used Model S And X Outpricing New Ones",
      "headlineKo": "머스크가 중고 모델 S와 X가 새 모델보다 가격이 더 비싼 것을 보고 Tom Lee는 Tesla를 '할머니 샷'이라고 부릅니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=09173c1eaa06ab3798022190aeaa6b0b6d1f178248bc57d7c1c303a25bf37616",
        "publishedAt": 1797819781,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Tom Lee의 Tesla Bet은 2019년 이후 17배의 수익을 달성했습니다. 그리고 그는 TSLA AI 에이전트를 소유해야 하는 또 다른 이유를 봅니다 Trending News Earnings All DIA 0.01% SPY 0.27% QQQ 0.35% Trending IREN 4.30% ANT 2.95% RDDT 2.00% KORU 7.68% PLTR 1.65% HIMS 2.18",
        "Tom Lee는 Musk가 중고 모델 S와 X가 새 모델보다 가격이 더 높다고 보고 Tesla를 '할머니 샷'이라고 부릅니다. Tesla 주가는 Fundstrat가 2019년 1월 분할 조정된 23달러에 처음 주식을 선택한 이후 17배 이상 상승했습니다.",
        "Fundstrat의 공동 창립자이자 연구 책임자인 Tom Lee가 2025년 11월 6일 뉴욕 증권 거래소에서 열린 NYSE에서 열린 Ethereum Foundation 및 BitMine의 \"NextFin\"에서 무대에서 연설하고 있습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.01%, 0.27%, 0.35% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.01%, 0.27%, 0.35% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "8afa9f909825f705f718",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "MU",
        "NVDA",
        "ORCL",
        "PLTR",
        "QQQ",
        "SPY",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "SPCX, NVDA, TSLA, MU, ORCL: Why Retail Traders Couldn't Take Their Eyes Off These Stocks Last Week",
      "headlineKo": "SPCX, NVDA, TSLA, MU, ORCL: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=a6b4d448b03c8fd53632dc38c474160360950c135680d9c73c76ac37f0e421af",
        "publishedAt": 1797819658,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "SPCX, NVDA, TSLA, MU, ORCL: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유 AI 에이전트 Trending News Earnings All DIA 0.01% SPY 0.27% QQQ 0.35% Trending IREN 4.30% ANT 2.95% RDDT 2.00% KORU 7.68% PLTR 1.65% HIMS 2.18%K",
        "SPCX, NVDA, TSLA, MU, ORCL: 지난 주 소매 거래자들이 이 주식에서 눈을 뗄 수 없었던 이유 SpaceX는 Starship의 주요 테스트를 취소했고 Nvidia는 워싱턴의 칩 싸움에 더 깊이 빠져들었으며 Micron과 Oracle은 기록적인 수치를 달성했습니다.",
        "이 사진 일러스트에서는 2026년 10월 20일 중국 충칭에서 SpaceX 로고를 배경으로 스마트폰 화면에 Tesla 로고가 표시되어 있습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.01%, 0.27%, 0.35% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.01%, 0.27%, 0.35% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "1522335306989839304c",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "QQQ",
        "SPY",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Tesla's Year-End Delivery Report Is Expected in About 2 Weeks. History Says What Happened to the Stock After the Last 5.",
      "headlineKo": "Tesla의 연말 납품 보고서는 약 2주 후에 예상됩니다. 역사는 지난 5일 이후 주식에 무슨 일이 일어났는지 말해줍니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=345a3c1769a67aada44533525dd19664810279107961ab7248634c7bb149d92b",
        "publishedAt": 1797815521,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Tesla의 연말 납품 보고서는 약 2주 후에 예상됩니다.",
        "역사는 지난 5일 이후 주식에 무슨 일이 일어났는지 말해줍니다.",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $45,718.00 -1.9% -$864.07 ANT $155.07 +12."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 2%, 3%, 4.60% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 2%, 3%, 4.60% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "c797587c72c1b88276a0",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle Earnings Summary: Stock Rose +24% On The Week, As Forward Estimate Revisions Remain Quiet",
      "headlineKo": "Oracle 수익 요약: 향후 추정 수정이 조용해짐에 따라 주가가 이번 주에 24% 상승했습니다.",
      "source": {
        "name": "SeekingAlpha",
        "url": "https://finnhub.io/api/news?id=fad8b3c26cab3cf5bd2fa79051c35f94f0659af2b77adf47b71e6a1cb2af7553",
        "publishedAt": 1797807360,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Oracle Earnings Summary: Stock Rose +24% On The Week, As Forward Estimate Revisions Remain Quiet",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 실적 발표 · 본업과 특이항목 분리 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "순이익이 크게 변해도 세금이나 투자평가손익 때문일 수 있습니다. 매출과 영업이익이 함께 좋아졌는지 보세요.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "매출·영업이익 성장",
        "정상화이익과 특이항목",
        "가이던스·OCF·FCF"
      ]
    },
    {
      "id": "0d552497bbfa68f6a965",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "PWR",
      "relatedTickers": [
        "PWR"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Quanta Services Just Gained 18% in a Month. Take Profits, or Buy More?",
      "headlineKo": "Quanta 서비스는 한 달 만에 18% 증가했습니다. 이익을 얻겠습니까, 아니면 더 많이 사겠습니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b70160b9c45ec19e8e34232dd610ef0d3f4cedd88e73e1f6df3adfe19a3d82f6",
        "publishedAt": 1797804488,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Quanta 서비스는 한 달 만에 18% 증가했습니다.",
        "| TIKR.com 평가 Quanta Services는 한 달 만에 18%의 수익을 올렸습니다.",
        "David Hanson • 5분 읽기 검토자: David Hanson 최종 업데이트 2026년 12월 20일 @Ali Raza via Canva, @Tuu Sitthikorn의 이미지 via Canva 주요 내용 Quanta Services는 지난 한 달 동안 18% 상승했으며 거의 ​​모든 변화가 AI hea에서 나왔습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 18%, 15%, 20% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PWR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PWR에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 18%, 15%, 20% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PWR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PWR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "58567eec00b68eea8827",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Micron CEO drops a bombshell after Micron’s huge earnings beat",
      "headlineKo": "마이크론 CEO, 마이크론의 막대한 실적 부진에 폭탄 선언",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=fc784f65e85f8a133dbad4ccdcf2f8f98f4ab01e95c2c30a3d86db87df1e0644",
        "publishedAt": 1797802856,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Micron CEO drops a bombshell after Micron’s huge earnings beat",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 실적 발표 · 본업과 특이항목 분리 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "순이익이 크게 변해도 세금이나 투자평가손익 때문일 수 있습니다. 매출과 영업이익이 함께 좋아졌는지 보세요.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "매출·영업이익 성장",
        "정상화이익과 특이항목",
        "가이던스·OCF·FCF"
      ]
    },
    {
      "id": "3b20e30f4d3eee75c712",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "SPY Holders Pay About $687.4 Million a Year in Fees. SPYM Tracks the Same S&P 500 for Less Than a Quarter of SPY’s Rate",
      "headlineKo": "SPY 보유자는 연간 수수료로 약 6억 8,740만 달러를 지불합니다. SPYM은 SPY 금리의 4분의 1 미만으로 동일한 S&P 500을 추적합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=42b70b31a297a659f37754493b3fb1a5c509098a58a2af5cf1b53763d3b17be6",
        "publishedAt": 1797802426,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "SPY 보유자는 연간 수수료로 약 6억 8,740만 달러를 지불합니다.",
        "SPYM은 SPY 금리의 1/4 미만으로 동일한 S&P 500을 추적합니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,331.00 +0.29% Dow Jones 49,625.90 +0.02% Nasdaq 100 27,998.10 +0.53% Russell 2000 2,693.15 +0.13% S&P 500 7,331.00 +0.29% 다우존스 49,625.90 +0.02% 나스닥 100 27,998.10 +0.53% 러셀 20"
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $687.4 Million, 0.29%, 0.02% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $687.4 Million, 0.29%, 0.02% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "07422ac28270abec9ab2",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia (NVDA) Unveils AI Chip Revenue Sharing As Senate Passes Export Curbs",
      "headlineKo": "엔비디아(NVDA), 상원이 수출 억제 조치를 통과함에 따라 AI 칩 수익 공유 공개",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=015ee9f791fb315cea44be34ebe2e0104cf0800343cfb1bbe914d1e738e76833",
        "publishedAt": 1797800823,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Nvidia (NVDA) Unveils AI Chip Revenue Sharing As Senate Passes Export Curbs",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 실적 발표 · 본업과 특이항목 분리 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "순이익이 크게 변해도 세금이나 투자평가손익 때문일 수 있습니다. 매출과 영업이익이 함께 좋아졌는지 보세요.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "매출·영업이익·현금흐름과 순이익 특이항목을 분리해야 다음 실적의 반복 가능성을 판단할 수 있습니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "매출·영업이익 성장",
        "정상화이익과 특이항목",
        "가이던스·OCF·FCF"
      ]
    },
    {
      "id": "b47e106b1ad99c4d5eb9",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL"
      ],
      "relatedEntities": [
        {
          "name": "Alphabet",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Alphabet: Neon, Nano Banana, A Test Of Conviction, And A Price Too Attractive (Rating Upgrade)",
      "headlineKo": "알파벳: 네온, 나노 바나나, 확신의 시험, 그리고 너무 매력적인 가격(등급 업그레이드)",
      "source": {
        "name": "SeekingAlpha",
        "url": "https://finnhub.io/api/news?id=c8a55463d425909b403ea88877d0caa6bdcce219921af2ac634f5a13b0c701ac",
        "publishedAt": 1797798075,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "알파벳(GOOG): 네온, 나노 바나나, 확신의 테스트, 그리고 너무 매력적인 가격 | Alpha APAC Research 추구 1.58K 팔로워 요약 팔로우 요약 나는 Alphabet을 Strong Buy로 업그레이드합니다. 주가 하락은 선두 AI로서 가치를 회복했습니다.",
        "Neon의 발전, 저가형 Gemini 모델, 클라우드 인프라 및 TPU는 GOOG의 입지를 뒷받침하는 동시에 다양한 수익으로 AI 경쟁의 좌절을 완화합니다.",
        "GOOG는 GAAP 수익 대비 13.91배에 거래되지만 과도한 AI 지출로 인해 레버리지 잉여 현금 흐름이 마이너스로 떨어졌습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 13.91 times — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 13.91 times — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "5ad56fc4e73f28932da6",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "AMZN",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기 비용 절감 / 중기 FCF·부채 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "“Close to a Trillion Dollars” of AI Debt Is Coming. Oracle and CoreWeave Will Pay Up to Get Theirs",
      "headlineKo": "AI부채 1조달러 온다. Oracle과 CoreWeave는 이를 얻기 위해 비용을 지불할 것입니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=be53fdde5cd29ebba47911d4d7ed183531cc53b47e99fe9a265cf8bebad92123",
        "publishedAt": 1797794463,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "오라클이 AI 데이터센터 투자를 유지하면서 인건비·조직 비용을 줄이려는 내용입니다.",
        "AI 인프라 확장에 CAPEX·장기 계약·부채 부담이 함께 커질 수 있습니다.",
        "감원이 실제 비용 절감으로 이어지는지, 아니면 현금창출력 압박의 신호인지는 공시와 실적 확인이 필요합니다."
      ],
      "marketInterpretation": [
        "오라클의 핵심 질문은 AI 매출 증가 속도가 CAPEX·부채 증가 속도를 앞서는지입니다.",
        "비용 절감은 영업마진과 FCF를 방어할 수 있지만, 반복 감원과 신용스프레드 상승은 재무 부담을 시사할 수 있습니다.",
        "AI 수요가 강해도 자금조달 비용이 커지면 적정 PER과 주가 변동성이 달라집니다."
      ],
      "aiInference": [
        "이 기사는 ORCL의 사업과 관련된 '“Close to a Trillion Dollars” of AI Debt Is Coming. Oracle and CoreWeave Will Pay Up to Get Theirs' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 매출·EPS·영업이익률 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오라클이 AI 투자를 포기하는 것이 아니라 다른 비용을 줄여 계속 투자하려는 모습입니다.",
        "사람 비용을 줄이면 단기 이익에는 도움이 되지만, 부채·CAPEX가 너무 빠르게 늘고 있다는 뜻일 수도 있습니다.",
        "다음 실적에서 매출보다 FCF와 부채를 반드시 같이 봐야 합니다."
      ],
      "whyItMatters": [
        "오라클의 핵심 질문은 AI 매출 증가 속도가 CAPEX·부채 증가 속도를 앞서는지입니다.",
        "비용 절감은 영업마진과 FCF를 방어할 수 있지만, 반복 감원과 신용스프레드 상승은 재무 부담을 시사할 수 있습니다.",
        "AI 수요가 강해도 자금조달 비용이 커지면 적정 PER과 주가 변동성이 달라집니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "혼합·위험",
          "reason": "AI 매출 기회와 FCF·부채·신용 부담이 동시에 존재",
          "basis": "analysis"
        },
        {
          "ticker": "NVDA",
          "direction": "간접 긍정",
          "reason": "데이터센터 투자 지속 시 AI 컴퓨팅 수요 유지 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMZN",
          "direction": "간접 확인",
          "reason": "클라우드 CAPEX 경쟁과 가격·마진 압력 비교 필요",
          "basis": "analysis"
        }
      ],
      "watch": [
        "ORCL 클라우드 매출 성장률",
        "영업현금흐름·FCF와 CAPEX",
        "총부채·리스·이자비용",
        "신용등급·CDS 스프레드"
      ]
    },
    {
      "id": "87d2736f8e33f178240c",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL",
        "AMD",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Apple Has Given Micron an $8.5 Billion Opportunity. 3 Missing Details Matter for MU Stock.",
      "headlineKo": "Apple은 Micron에게 85억 달러의 기회를 제공했습니다. 3 MU 주식에 대한 누락된 세부 정보 문제입니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=be333b792a3afc1bade41c63aa3846864ccc255d91dccd8e73655a6825b80e8b",
        "publishedAt": 1797791403,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 AAPL의 사업과 관련된 'Apple Has Given Micron an $8.5 Billion Opportunity. 3 Missing Details Matter for MU Stock.' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "b0cef6b231032ccc0410",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "AVGO",
      "relatedTickers": [
        "AVGO",
        "NVDA"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Broadcom",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "low",
        "score": 42,
        "kind": "reported",
        "reason": "속보·의견 성격이 강해 원문 재확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기",
      "impactProbability": "낮음·확인 필요",
      "verificationStatus": "needs_confirmation",
      "headline": "Analysts Slash Nvidia Price Targets and Turn Bullish on Broadcom as a Safer AI Bet",
      "headlineKo": "분석가들은 Nvidia 가격 목표를 대폭 낮추고 보다 안전한 AI 베팅으로 Broadcom을 강세로 전환했습니다.",
      "source": {
        "name": "Benzinga",
        "url": "https://finnhub.io/api/news?id=641b7959404ea5d6283a9b52310777e4b042e7b9b27e5902137cd902acb00c1b",
        "publishedAt": 1797789005,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "분석가들은 Nvidia 가격 목표를 대폭 낮추고 보다 안전한 AI 베팅으로 Broadcom을 강세로 전환했습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "AVGO",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "21ace25c9844492edd31",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "CEG",
      "relatedTickers": [
        "CEG",
        "META",
        "QQQ",
        "SPY",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Constellation at $242 or Vistra at $129: Which Power Stock Could Turn $1,000 Into More Money by 2036?",
      "headlineKo": "242달러의 Constellation 또는 129달러의 Vistra: 2036년까지 어느 전력주가 1,000달러를 더 많은 돈으로 바꿀 수 있을까요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=f5b90104002d0bd20debea5c850717e685a6776aefd6dd7292609be624ea00ce",
        "publishedAt": 1797788102,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "242달러의 Constellation 또는 129달러의 Vistra: 2036년까지 어느 전력주가 1,000달러를 더 많은 돈으로 바꿀 수 있을까요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $45,076.00 -3.0% -$1,399.08 개미 $155.07 +1",
        "Vistra와 Meta Platforms의 20년 계약은 약 2.6기가와트의 원자력 발전을 포함하며, Cogentrix를 구입하여 약 5,500MW의 천연가스 용량을 추가했습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $242, $129, $1,000 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "CEG의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "CEG에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $242, $129, $1,000 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "CEG의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "CEG",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "14ab80b5aa830e29cb21",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "AMD",
        "MSFT",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "$1,000 in IREN Stock at Its Peak Is Now Worth About $174. Its $9.7 Billion Microsoft Deal Explains Why Bulls Haven’t Given Up.",
      "headlineKo": "최고치에 도달한 IREN 주식의 1,000달러는 현재 약 174달러의 가치가 있습니다. 97억 달러 규모의 Microsoft 거래는 Bulls가 포기하지 않은 이유를 설명합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=d233663f04efb5ffeddd35d049cfd24a88e94d9866114c7f7d185fc0c51b2663",
        "publishedAt": 1797784203,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 MSFT의 사업과 관련된 '$1,000 in IREN Stock at Its Peak Is Now Worth About $174. Its $9.7 Billion Microsoft Deal Explains Why Bulls Haven’t Given Up.' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "98874f78354a3c1237b8",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "SNDK",
      "relatedTickers": [
        "SNDK"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "5-star analyst resets SanDisk stock price target with blunt warning",
      "headlineKo": "5성급 분석가가 직설적인 경고로 SanDisk 주가 목표를 재설정했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=8a78774d896d1c525e6436a10178fbbff21896d52020c3e9f3e98286836ee8ec",
        "publishedAt": 1797782820,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "5-star analyst resets SanDisk stock price target with blunt warning",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SNDK에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SNDK",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "26bca10b82ff7b7e469e",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "S&P 500: The Last Rally Before The Fed Breaks The Market (Technical Analysis)",
      "headlineKo": "S&P 500: 연준이 시장을 돌파하기 전 마지막 랠리(기술적 분석)",
      "source": {
        "name": "SeekingAlpha",
        "url": "https://finnhub.io/api/news?id=ff07fb33704a1872803e4532959d068459ad7dbcf20fbbb48d6242a54f15685c",
        "publishedAt": 1797782400,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "S&P500: 연준이 시장을 돌파하기 전 마지막 반등(SP500) | 알파 찾기 Andrew McElroy 팔로워 18.22K 팔로우 요약 S&P 500은 소진 매도가 반전을 촉진하여 7,620을 목표로 하고 범위를 설정하면서 12월에 바닥을 칠 것으로 보입니다.",
        "주가가 상승하면 수익률, 석유 및 인플레이션 기대치가 높아질 수 있으며 AI 관련 수요가 지속적인 가격 압력을 가함에 따라 연준을 매파적으로 유지할 수 있습니다.",
        "1분기에는 약 7,700에서 6,500으로 두 번째 주요 하락이 예상됩니다. 7,620 근처에서 포지션을 줄여 강세를 유지할 계획입니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 3%, 6% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 3%, 6% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "619aa0c2bf463adda074",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "AMZN",
        "GOOGL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Amazon and Google Now Own About $575 Billion of Anthropic Stock",
      "headlineKo": "아마존과 구글은 현재 약 5,750억 달러 규모의 인류주식을 소유하고 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b65f6e22cedb16f8fa5093f96e44d79db7c3bbda3ed47458a75c3424cea69fc8",
        "publishedAt": 1797781110,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Amazon과 Google은 이제 약 5,750억 달러 규모의 인류 주식을 보유하고 있습니다. - 월스트리트 24시간 연중무휴",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,304.30 −0.08% Dow Jones 49,644.10 +0.05% Nasdaq 100 27,793.40 −0.20% Russell 2000 2,689.60 +0.00% S&P 500 7,304.30 −0.08% 다우존스 49,644.10 +0.05% 나스닥 100 27,793.40 −0.20% 러셀 20",
        "2026년 18일, 세션 동안 12.78% 상승했습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $575 Billion, 12.78%, $575.5 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $575 Billion, 12.78%, $575.5 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "500b3c22589facf7e044",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "QQQ",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "JPMorgan Sees $19 Billion of Index Buying as Anthropic Stock Joins the Nasdaq-100 Monday",
      "headlineKo": "JPMorgan은 Anthropic Stock이 월요일 Nasdaq-100에 합류함에 따라 190억 달러의 지수 매수를 보고 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=ea6d136787c375c55bc0ad1488a1caefe28c127d1170963a2940776ab1eb2b07",
        "publishedAt": 1797780183,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "JPMorgan은 Anthropic Stock이 월요일부터 연중무휴로 Nasdaq-100에 합류함에 따라 190억 달러의 지수 매수를 보고 있습니다.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,351.70 +0.57% Dow Jones 49,826.40 +0.42% Nasdaq 100 27,872.40 +0.08% Russell 2000 2,695.50 +0.22% S&P 500 7,351.70 +0.57% 다우존스 49,826.40 +0.42% 나스닥 100 27,872.40 +0.08% 러셀 20",
        "Anthropic(NASDAQ:ANT)은 12월 155.07달러로 마감했습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $19 Billion, 0.57%, 0.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "QQQ의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "QQQ에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $19 Billion, 0.57%, 0.42% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "QQQ의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "QQQ",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "5254d0c53c58ea2db536",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "63% of Businesses Expect Anthropic to Take the Biggest Share of New AI Spend. That’s Great News for Amazon",
      "headlineKo": "63%의 기업은 Anthropic이 새로운 AI 지출에서 가장 큰 비중을 차지할 것으로 예상합니다. 아마존에게는 좋은 소식입니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=951fc2e0d9b25fd35097b591540a780c7ed0cfcece83181996d65d65648f7c3a",
        "publishedAt": 1797779186,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "63%의 기업은 Anthropic이 새로운 AI 지출에서 가장 큰 비중을 차지할 것으로 예상합니다.",
        "Amazon에게는 좋은 소식입니다 | TIKR.com 주식 리뷰 기업의 63%는 Anthropic이 새로운 AI 지출에서 가장 큰 비중을 차지할 것으로 예상합니다.",
        "Amazon Rexielyn Diaz에 대한 좋은 소식입니다. • 5분 읽기 검토자: David Hanson 마지막 업데이트: 2026년 12월 20일 Sorapop Udomsri의 Sorapop Udomsri 및 Canva를 통한 Getty Images의 FeelPic 핵심 사항 110개 기업의 Bank of America 설문 조사에서"
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 63%, 14.7%, $100 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 63%, 14.7%, $100 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "7e923d9581fa24f6dd88",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "SNDK",
      "relatedTickers": [
        "MU",
        "SNDK"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "“$16.5 Billion in Customer Guarantees” Back Sandisk’s $88.9 Billion of Floor-Price Contracts. Micron’s NAND Warning Hits Softer Here",
      "headlineKo": "\"165억 달러의 고객 보장\"은 Sandisk의 889억 달러 최저 가격 계약을 뒷받침합니다. Micron의 NAND 경고가 더 부드러워졌습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=52635b2f7da6de8913dd7775202e5f3cfb8d240ac7387c0118cad522cc56434d",
        "publishedAt": 1797779181,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "\"165억 달러의 고객 보장\"은 Sandisk의 889억 달러 최저 가격 계약을 뒷받침합니다.",
        "마이크론의 NAND 경고가 더 부드러워졌습니다 | TIKR.com 수익은 Sandisk의 889억 달러 최저 가격 계약을 뒤로하고 \"165억 달러의 고객 보장\"을 업데이트합니다.",
        "Micron의 NAND 경고가 더 부드러워졌습니다. Wiltone Asuncion • 6분 읽기 검토자: Michael Douglass 마지막 업데이트 2026년 12월 20일 Canva를 통한 Pexels의 @Brett Sayles, Canva를 통한 @Imágenes de MAKSYM YEMELYANOV 주요 내용 Micron이 12월에 말했습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $16.5 Billion, $88.9 Billion, 80% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SNDK에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $16.5 Billion, $88.9 Billion, 80% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SNDK",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "cde8758f63148d05d988",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "LRCX",
      "relatedTickers": [
        "LRCX",
        "MU"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Micron’s Capex Trim Is Bad News for Lam Research. Here’s the Number That Matters",
      "headlineKo": "Micron의 Capex Trim은 Lam Research에 나쁜 소식입니다. 중요한 숫자는 다음과 같습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c815efad0300d508be60caf8ca5faba915c60235384db57100c40c53d2364702",
        "publishedAt": 1797779176,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Micron의 Capex Trim은 Lam Research에 나쁜 소식입니다.",
        "중요한 숫자는 다음과 같습니다 | TIKR.com 실적 업데이트 Micron의 Capex Trim은 Lam Research에 나쁜 소식입니다.",
        "여기에 중요한 숫자가 있습니다 Gian Estrada • 5분 읽기 검토자: David Hanson 마지막 업데이트 2026년 12월 20일 @Iulian Catalin의 이미지(Canva를 통해), @Kittipong Jiraukhanont의 PhonlamaiPhoto의 이미지(Canva를 통해) Micron cut its"
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $24 billion, $25 billion, 5.2% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "LRCX의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "LRCX에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $24 billion, $25 billion, 5.2% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "LRCX의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "LRCX",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "1d15325494d3bc1f9f07",
      "schemaVersion": 1,
      "eventType": "official_filing",
      "eventLabel": "중요사항 공시",
      "primaryTicker": "VST",
      "relatedTickers": [
        "VST"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "high",
        "score": 100,
        "kind": "official",
        "reason": "SEC 제출 원문"
      },
      "direction": "mixed",
      "expectedHorizon": "단기·중기",
      "impactProbability": "내용 확인 필요",
      "verificationStatus": "confirmed",
      "headline": "VST SEC Form 8-K filed",
      "headlineKo": "VST SEC Form 8-K 공식 제출",
      "source": {
        "name": "SEC EDGAR",
        "url": "https://www.sec.gov/Archives/edgar/data/1692819/000114036126048913/ef20088225_8k.htm",
        "publishedAt": 1797778800.0,
        "collectedAt": 1797957027.7012892
      },
      "confirmedFacts": [
        "VST가 2026-12-21에 SEC Form 8-K을 제출했습니다.",
        "SEC 원문에서 확인된 항목: 규정 FD 공개 · 재무제표·첨부자료",
        "원문에서 관련 표현이 확인된 주제: 가이던스·전망 · CAPEX·투자"
      ],
      "reportedClaims": [],
      "marketInterpretation": [
        "8-K·6-K는 계약·임원·재무·실적 등 여러 내용을 담을 수 있어 원문의 Item과 첨부자료 확인이 필요합니다."
      ],
      "aiInference": [
        "공시 제출 사실은 확인됐지만 세부 내용의 투자 영향은 원문 Item·첨부자료를 읽기 전까지 확정하지 않습니다."
      ],
      "unverified": [
        "공시의 세부 금액·조건·사업 영향은 원문 항목과 첨부자료를 추가 검증해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 중요한 내용을 SEC에 공식 제출했다는 뜻입니다. 아직 양식의 세부 항목을 읽기 전이므로 호재·악재로 단정하지 않습니다."
      ],
      "whyItMatters": [
        "8-K·6-K는 계약·임원·재무·실적 등 여러 내용을 담을 수 있어 원문의 Item과 첨부자료 확인이 필요합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "중립·원문 확인",
          "reason": "SEC 제출 사실 확인, 세부 내용 분석 대기",
          "basis": "official_filing"
        }
      ],
      "watch": [
        "공시 Item 번호와 첨부자료",
        "계약·재무·임원 변화의 실제 내용",
        "다음 실적과 현금흐름 영향"
      ],
      "earningsEvidence": null
    },
    {
      "id": "9633c58e230df5abd7a5",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기·중기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Tesla Stock Jumped 13% in a Week. At 432 Times Earnings, Time to Take Profits?",
      "headlineKo": "테슬라 주가는 일주일 만에 13% 급등했다. 432배 수익, 이익실현 시간?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=7c8a210c7855a0ffdd2b3d88ab5134cb58a887bf8a26589c7f9aab5175d593a8",
        "publishedAt": 1797778359,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "테슬라 주가는 일주일 만에 13% 급등했다. 432배 수익, 이익실현 시간?"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "51d442ee8a32559bc510",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle’s Jupiter Pipeline Is Three Months Late. Bloom Energy Has Up to 2.45 GW Waiting",
      "headlineKo": "오라클의 Jupiter 파이프라인은 3개월 늦춰졌습니다. Bloom Energy의 대기 용량은 최대 2.45GW입니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=93a862e0601f0b850d9337ba3e147e0590978d8bf3556193c9b05ae6d57f3808",
        "publishedAt": 1797778234,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "오라클의 Jupiter 파이프라인은 3개월 늦춰졌습니다.",
        "Bloom Energy의 대기 용량은 최대 2.45GW입니다 | TIKR.com 주식 리뷰 오라클의 Jupiter 파이프라인은 3개월 늦었습니다.",
        "Bloom Energy는 최대 2.45GW를 대기 중입니다. Rexielyn Diaz • 5분 읽기 검토자: David Hanson 마지막 업데이트 2026년 12월 20일 @Iulian Catalin의 이미지(Canva를 통해), @primeimages(Getty Images에서 Canva를 통한 서명) 주요 사항 가스 파이프라인 f"
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $323.9 million, $17.3 million, $306.5 million — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $323.9 million, $17.3 million, $306.5 million — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "b12289f7ebda02373460",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "TSM",
      "relatedTickers": [
        "QQQ",
        "SPY",
        "TSM"
      ],
      "relatedEntities": [
        {
          "name": "TSMC",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Trump Calls TSMC’s Taiwan Chips “Made in China”",
      "headlineKo": "트럼프, TSMC 대만 칩 '메이드 인 차이나' 언급",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=31409eb88883d633cb9092127d7bb543f1373b1fc86fdd9a96d46180bf6cf784",
        "publishedAt": 1797777425,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "트럼프, TSMC의 대만 칩을 '메이드 인 차이나'라고 부르다 - 월스트리트 24시간 연중무휴",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,358.30 +0.66% Dow Jones 49,869.40 +0.51% Nasdaq 100 27,901.60 +0.19% Russell 2000 2,697.15 +0.28% S&P 500 7,358.30 +0.66% 다우존스 49,869.40 +0.51% 나스닥 100 27,901.60 +0.19% 러셀 20",
        "도널드 트럼프 미국 대통령이 미국 민주당 대선 후보에 대해 토론하고 있다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $355.06,, 0.56%, 11.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSM에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $355.06,, 0.56%, 11.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSM",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "94ab0fac392ddba10ad8",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Opinion: AI Will Be “15 to 20 Percent” of Apple Services, per Dan Ives. Time to Buy?",
      "headlineKo": "의견: Dan Ives에 따르면 AI는 Apple 서비스의 \"15~20%\"가 될 것입니다. 구매할 시간인가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=ad25d2b9344416fc69fc54942ff333524ad2b99aa87e412c75092683bce6262b",
        "publishedAt": 1797771929,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "의견: Dan Ives에 따르면 AI는 Apple 서비스의 \"15~20%\"가 될 것입니다.",
        "| TIKR.com 가치 평가 의견: Dan Ives에 따르면 AI는 Apple 서비스의 \"15~20%\"가 될 것입니다.",
        "Gian Estrada • 5분 읽기 검토자: David Hanson 최종 업데이트 2026년 12월 20일 @Jean-Daniel Francoeur from Pexels via Canva, @ready made from Pexels via Canva 핵심 사항 Dan Ives는 Apple을 최고의 구매로 꼽았고 AI가 보완할 것이라고 말했습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 15%, 20%, $18 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AAPL에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 15%, 20%, $18 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AAPL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "aecd5abaceab4cf844d9",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "QQQ",
        "SPY",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Amazon Plans to Back 12 Small Nuclear Reactors at a Vistra Plant",
      "headlineKo": "Amazon은 Vistra 공장에 12개의 소형 원자로를 지원할 계획입니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=cc44de9791ee0e78cff8ad6c76245e8f6b4dced3c2bef3da69aada6451de9c2e",
        "publishedAt": 1797770852,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Amazon은 월스트리트의 연중무휴 24시간 운영되는 Vistra 공장에 소형 원자로 12기를 지원할 계획입니다.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,306.60 −0.05% Dow Jones 49,630.90 +0.03% Nasdaq 100 27,817.30 −0.12% Russell 2000 2,688.10 −0.05% S&P 500 7,306.60 −0.05% 다우존스 49,630.90 +0.03% 나스닥 100 27,817.30 −0.12% 러셀 20",
        "© Andrei Stanescu / Getty Images Bloomberg는 문서를 인용하여 Amazon(NASDAQ:AMZN | AMZN Price Prediction)이 Beaver Valley 발전소에 12개의 소형 차세대 원자로를 건설하는 프로젝트에 투자할 계획이라고 보도했습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $139.86,, 3.22%, 8.31% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $139.86,, 3.22%, 8.31% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "0e4b05bfb4796b64c5e0",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle Has Just Delivered Incredible News for Nvidia Investors, Making the AI Stock a No-Brainer Buy",
      "headlineKo": "오라클은 Nvidia 투자자들에게 AI 주식을 쉽게 구매할 수 있는 놀라운 소식을 전했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=399a420237d1e2db1ecf0e035eabaa246cdcc53c90911dcececf85972835c4a0",
        "publishedAt": 1797767761,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "기사에서 언급된 규모: 0.38%, 2.50%, $42 billion, $22.1 billion, $30 billion, $141.22, $3.45, $3.39.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 ORCL의 사업과 관련된 'Oracle Has Just Delivered Incredible News for Nvidia Investors, Making the AI Stock a No-Brainer Buy' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 매출·EPS·영업이익률 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "7027a57f26626923cfb5",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Stanley Druckenmiller Hasn’t Returned to Nvidia Yet. But He Just Opened a Position in This High-Growth AI Big Spender.",
      "headlineKo": "Stanley Druckenmiller는 아직 Nvidia로 돌아오지 않았습니다. 하지만 그는 방금 이 고성장 AI 빅 스펜더에 포지션을 열었습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=6a9bc300d1d5a384db0dfd90f601662fe672b4bc6a314b6a618805e2c67da76b",
        "publishedAt": 1797764702,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Stanley Druckenmiller는 아직 Nvidia로 돌아오지 않았습니다.",
        "하지만 그는 방금 이 고성장 AI 빅 스펜더에 포지션을 열었습니다.",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $47,170.00 -0.1% -$27.83 ANT $155.07 +12.8"
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 30%, $4.4 billion, $100 million — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 30%, $4.4 billion, $100 million — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "38b9b361f257e2d0dfb6",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "AMD",
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Cathie Wood Just Sold Nvidia and Bought This Chip Stock. Should You Follow Her Lead?",
      "headlineKo": "Cathie Wood는 방금 Nvidia를 팔고 이 칩 스톡을 샀습니다. 그녀의 지시를 따라야합니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=be7e9b3b3cae67b935ba738f4461c932100d891f129130d69ffca5c3ca667c21",
        "publishedAt": 1797764702,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Cathie Wood는 방금 Nvidia를 팔고 이 칩 스톡을 샀습니다.",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $47,170.00 -0.1% -$27.83 ANT $155.07 +12.8",
        "Wood는 또한 Nvidia의 주요 라이벌인 AMD의 지분도 추가했습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 2.50%, 0.09%, $5.5 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 2.50%, 0.09%, $5.5 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "03a66da71896f3e03fcf",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Alphabet",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Berkshire Hathaway Owns Alphabet. Here's Why Warren Buffett's Successor Might Buy More.",
      "headlineKo": "버크셔 해서웨이는 알파벳을 소유하고 있습니다. 워렌 버핏의 후계자가 더 많은 주식을 매입할 수 있는 이유는 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=77ade137388052fca7d9ed9891e74f4b463b1d8b3116a530d64790618066d062",
        "publishedAt": 1797763681,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "워렌 버핏의 후계자가 더 많은 주식을 매입할 수 있는 이유는 다음과 같습니다.",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $47,221.00 -0.1% -$45.23 ANT $155.07 +12.8",
        "인공지능 분야에서 알파벳의 위치는 매우 강력해 보입니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 1.21%, 0.92%, 1.49% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 1.21%, 0.92%, 1.49% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "acfb6790b709dea8d0bd",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "ARM",
      "relatedTickers": [
        "ARM",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "1 Reason to Buy Arm Holdings Stock in December",
      "headlineKo": "12월에 Arm Holdings 주식을 매수해야 하는 1가지 이유",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1a727b52b4e5c411723ced3c88a7fd65112f77eda5c038ac1bcfd1080509c84f",
        "publishedAt": 1797762002,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "12월에 Arm Holdings 주식을 매수해야 하는 1가지 이유 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,333.41 +0.4% +32.08 DJI 49,776.95 +0.4% +202.32 NASDAQ 24,964.90 +0.3% +76.72 Bitco",
        "로봇과 자동차에는 Arm의 가장 큰 강점 중 하나인 저전력 실시간 컴퓨팅이 필요합니다.",
        "주식은 예상 수익 성장에 비해 프리미엄으로 거래되지만 빠르게 성장하는 물리적 AI 로열티가 이를 정당화합니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.97%, 56%, 62% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ARM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ARM에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.97%, 56%, 62% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ARM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ARM",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "78b20a3c0ffb9c024454",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "The Market Won’t “Give Credit for These Long-Term Supply Agreements,” per Mike Santoli. Half of Micron’s 2028 Is Booked Anyway",
      "headlineKo": "Mike Santoli에 따르면 시장은 \"이러한 장기 공급 계약에 대해 신용을 부여\"하지 않습니다. 어쨌든 Micron의 2028년 절반이 예약되었습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b70d12e456e3fec0bb7a4f307521ac5b03300645ec392e42cd4f8e58f2c3fafd",
        "publishedAt": 1797761473,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Mike Santoli에 따르면 시장은 \"이러한 장기 공급 계약에 대해 신용을 부여\"하지 않습니다.",
        "어쨌든 Micron의 2028년 절반이 예약되었습니다 | TIKR.com 수익 업데이트 Mike Santoli에 따르면 시장은 \"이러한 장기 공급 계약에 대해 신용을 부여\"하지 않습니다.",
        "어쨌든 Micron의 2028년 절반이 예약되었습니다 Wiltone Asuncion • 5분 읽기 검토자: Michael Douglass 마지막 업데이트 2026년 12월 20일 Canva를 통한 Pexels의 @Tima Miroshnichenko, Canva를 통한 Pexels의 @Sergei Starostin 주요 내용 Micron Reporte"
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $63.6 billion, $41 billion, 6.22% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $63.6 billion, $41 billion, 6.22% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "efe522d571022fcda1ca",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Should You Buy Micron Technology Stock While It's Below $1,000?",
      "headlineKo": "$1,000 미만일 때 Micron Technology 주식을 매수해야 할까요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=da3bbfd617df31cd9514aa78c0638feda14c76c95302e1cfc79bdb6fd4c95f9a",
        "publishedAt": 1797760261,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "$1,000 미만일 때 Micron Technology 주식을 매수해야 할까요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $47,170.00 -0.1% -$27.83 ANT $155.07 +12.8",
        "마이크론의 매출은 가장 최근 분기 동안 전년 동기 대비 366% 증가했지만 둔화세가 곧 나타날 수 있습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $1,000, 366%, 6.21% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $1,000, 366%, 6.21% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "dfbad32ce0f00d96f013",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Alphabet",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "YouTube Is Alphabet's Most Overlooked Business",
      "headlineKo": "YouTube는 Alphabet에서 가장 간과되는 사업입니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=5ed050b38d59c91e76ce59077ee77e03785344ae656853c6aa96550b9cf860d6",
        "publishedAt": 1797758402,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "YouTube는 Alphabet에서 가장 간과되는 사업입니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트",
        "창작자, 시청자, 광고주 간의 네트워크 효과는 경쟁사가 따라하기 매우 어려울 것입니다.",
        "프리미엄 콘텐츠의 가격 상승은 모니터링할 가치가 있는 위험입니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.92%, 1.21%, $1.65 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.92%, 1.21%, $1.65 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "1120c34d030d4eddd977",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle Is Down 33% in a Year. What Will It Take to Get ORCL Stock Back to $175?",
      "headlineKo": "오라클은 1년 만에 33% 하락했습니다. ORCL 주식을 175달러로 되돌리려면 무엇이 필요합니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=18fe150dc900e0efffd92406fe3f0c2189f24cf10eda9298fdd196f56f56ff66",
        "publishedAt": 1797756643,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "ORCL 주식을 175달러로 되돌리려면 무엇이 필요합니까?",
        "| TIKR.com 평가 오라클은 1년 만에 33% 하락했습니다.",
        "ORCL 주식을 175달러로 되돌리려면 무엇이 필요합니까?"
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 33%, $175, $15.7 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 33%, $175, $15.7 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "004d53355193a2869778",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "AMD",
        "ARM",
        "NVDA"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia, AMD, Arm Are Betting Big On This $200 Billion AI Chip Opportunity, Says Beth Kindig: ‘Wall Street Is Panicking’",
      "headlineKo": "Nvidia, AMD, Arm은 이 2천억 달러 규모의 AI 칩 기회에 큰 투자를 하고 있다고 Beth Kindig는 말합니다: '월스트리트가 당황하고 있습니다'",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=a8c22776c8ed5fbd91737724580fd8c9cce83f020c55c5f33715169fd711aecb",
        "publishedAt": 1797754563,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Nvidia, AMD, Arm은 이 2천억 달러 규모의 AI 칩 기회에 큰 투자를 하고 있다고 Beth Kindig는 말합니다: '월스트리트가 당황하고 있습니다'"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "b27f08f6991d43485411",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "CRM",
        "MSFT"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Opinion: AI Will Be “30, 40% of IT Budgets,” per Dan Ives. Microsoft Collects; Salesforce Has to Fight",
      "headlineKo": "의견: Dan Ives에 따르면 AI는 \"IT 예산의 30~40%\"가 될 것입니다. Microsoft는 수집합니다. Salesforce는 싸워야 합니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=9f4b4ebf7d1dc1a81a30902ddf57537460cb978e3570b42883bbeea920a8f92f",
        "publishedAt": 1797754165,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "의견: Dan Ives에 따르면 AI는 \"IT 예산의 30~40%\"가 될 것입니다.",
        "Microsoft는 수집합니다. Salesforce는 싸워야 합니다 | TIKR.com 일반 투자 의견: Dan Ives에 따르면 AI는 \"IT 예산의 30~40%\"가 될 것입니다.",
        "Microsoft는 수집합니다. Salesforce는 Wiltone Asuncion과 싸워야 합니다. • 5분 읽기 검토자: Michael Douglass 마지막 업데이트 2026년 12월 20일 @可画上新啦 with AI via Canva 주요 내용 Dan Ives는 AI가 IT 예산의 30~40%를 차지할 것이라고 말했습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 40%, 30%, 19% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 40%, 30%, 19% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "0d8c43734c5a10a39546",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Alphabet",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Anthropic Spends 76% of Its Compute on Training, Google Just 40%, per Morgan Stanley. That’s Great News for Alphabet",
      "headlineKo": "Morgan Stanley에 따르면 Anthropic은 컴퓨팅의 76%를 교육에 지출하고 Google은 40%만 지출합니다. Alphabet에 있어서 좋은 소식이네요",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b7c93503de82cdc4b4437e7e3c1797b04ada5f9101e3a39c11460c56f8fbbf43",
        "publishedAt": 1797753797,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Morgan Stanley에 따르면 Anthropic은 컴퓨팅의 76%를 교육에 지출하고 Google은 40%만 지출합니다.",
        "Alphabet에 있어서 좋은 소식입니다 | TIKR.com 기본 분석 Morgan Stanley에 따르면 Anthropic은 컴퓨팅의 76%를 교육에 지출하고 Google은 40%에 불과합니다.",
        "Alphabet Wiltone Asuncion에 대한 좋은 소식입니다. • 5분 읽기 검토자: Michael Douglass 마지막 업데이트: 2026년 12월 20일 geralt from pixabay and ภгаพขมoselote via Canva 주요 내용 Morgan Stanley는 Anthropic이 자사 회사의 76%를 투자한다고 추정합니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 76%, 40%, 64% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 76%, 40%, 64% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "1ff0797afd9e2c680a87",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Tesla’s Robotaxi Lead Could Go the Way of EVs: “Now Everyone Offers One,” Warns Gary Black",
      "headlineKo": "Tesla의 Robotaxi 선두는 EV의 길을 갈 수 있습니다: \"이제 모두가 하나를 제공합니다\"라고 Gary Black이 경고합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c0c82c4c67c3937c8c2796c4c7c37e06ad77d0d05c6018e2249826dbff6d3d95",
        "publishedAt": 1797753549,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Tesla의 Robotaxi 선두는 EV의 길을 갈 수 있습니다: \"이제 모든 사람이 하나를 제공합니다\"라고 Gary Black이 경고합니다 | TIKR.com 가치 평가 Tesla의 Robotaxi 리드가 EV의 길을 갈 수 있음: \"이제 모두가 하나를 제공합니다\"라고 Gary Black Wiltone Asuncion이 경고함 • 6분 읽기 Revi",
        "그는 8~10개의 자동차 제조업체가 Uber에 무인 자동차를 공급하고 있으며 최저 비용과 최고의 마케팅을 통해 누가 승자가 될지 결정하고 있으며 Lucid는 이미 Uber와 함께 로봇택시 프로그램을 운영하고 있습니다.",
        "테슬라의 매출총이익률은 전기차 가격 전쟁으로 인해 2022년 25.6%에서 2025년 18.0%로 하락했다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 25.6%, 18.0%, $145 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 25.6%, 18.0%, $145 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "ab5b66e2e84d017e55ba",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기·중기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Micron: Why We Are Still Bearish After Record Earnings",
      "headlineKo": "마이크론: 기록적인 수익 이후에도 여전히 약세를 보이는 이유",
      "source": {
        "name": "SeekingAlpha",
        "url": "https://finnhub.io/api/news?id=df29396c68f77dfe74a09cbbacd545c95d10b2ffeaf3b038ffec237e3ebd2989",
        "publishedAt": 1797752700,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "마이크론: 기록적인 수익 이후에도 여전히 약세를 보이는 이유"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "dfcf9cb4beb389f728df",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "PLTR",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Prediction: Palantir Stock Will Be Worth This Much by Year-End 2027",
      "headlineKo": "예측: Palantir 주식은 2027년 말까지 이만큼 가치가 있을 것입니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=66a09a013f10ad439072ca67d7054a0f787f0da59bbaeabd9ddb7ff67a72bd66",
        "publishedAt": 1797747602,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "예측: Palantir 주식은 2027년 말까지 이만큼 가치가 있을 것입니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888",
        "Palantir 역사상 처음으로 정부 수익을 달성했습니다.",
        "육군은 8개의 TITAN 시스템 생산을 주도하기 위해 Palantir에게 약 1억 2,700만 달러를 지원했으며, 2027 회계연도에는 더 많은 생산 주문이 가능합니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $127 million, $3, 4.86% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "PLTR에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $127 million, $3, 4.86% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "PLTR의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "PLTR",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "72eded05a6a8f0d4f4dc",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "VST",
      "relatedTickers": [
        "VST"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Vistra (VST) Tied To Plan For 12 Reactors And 20 Year Power Deal",
      "headlineKo": "Vistra(VST), 12기 원자로 및 20년 전력 계약 계획 체결",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=849652e05736f631d72e9dd6d206d2533b64481c42d624681083c3355ddf18ce",
        "publishedAt": 1797743677,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Vistra (VST) Tied To Plan For 12 Reactors And 20 Year Power Deal",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "VST에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "VST의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "VST",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "8249b731dfee39daa442",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "META",
      "relatedTickers": [
        "META",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Meta Power Deal Might Change The Case For Investing In Vistra (VST)",
      "headlineKo": "메타 파워 거래로 인해 Vistra(VST) 투자 사례가 바뀔 수 있음",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c1be8b0f0da7145361618fbba5f5f7548d869d8758a799fcce130d288f27a498",
        "publishedAt": 1797739961,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Meta Power Deal Might Change The Case For Investing In Vistra (VST)",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "META에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "META",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "b978389b6f2f02f2408d",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle: Risk-Reward Dynamic Still Favors The Buyers",
      "headlineKo": "Oracle: 위험 보상 역학은 여전히 ​​구매자에게 유리합니다.",
      "source": {
        "name": "SeekingAlpha",
        "url": "https://finnhub.io/api/news?id=70c45a057b5c50671fd21658f4190aa56d41fedab7a896e50dc9f130b64012d7",
        "publishedAt": 1797739311,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Oracle: 위험 보상 역학은 여전히 ​​구매자에게 유리합니다(NYSE:ORCL) | Alpha Red Wood 투자 추구 116 팔로어 요약 팔로우 저는 Oracle을 매수로 시작합니다. 13배의 비GAAP 순익이 152달러의 확률 가중치로 상승 여력을 저평가합니다.",
        "OCI 성장 146%, GPU 활용도 98%로 수요 지원 순차적 백로그 감소는 주로 규제 조정 및 수익 전환을 반영합니다.",
        "ORCL의 자금 조달 브리지는 관리 가능한 것처럼 보이지만 시작되지 않은 임대로 인한 2,630억 달러와 장기간의 현금 소진으로 인해 대차대조표가 노출되었습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $152, 146%, 98% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $152, 146%, 98% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "1fab3153a15a0f484af3",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Reddit Soars 14% in a Week as Its Update “Puts to Rest” Google Deal Speculation, per B. Riley",
      "headlineKo": "B. Riley에 따르면 Reddit은 업데이트로 Google 거래 추측이 \"잠잠해지자\" 일주일 만에 14% 급등했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=14db7c57fba7032fc3978fcc7b40049b97ffd7adcaab5802b573f57e580f6d82",
        "publishedAt": 1797736796,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "B. Riley에 따르면 Reddit은 업데이트로 Google 거래 추측이 \"잠잠해지자\" 일주일 만에 14% 급등했습니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "4f1e279a81ee6d664112",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Wells Fargo resets Nvidia stock price target",
      "headlineKo": "Wells Fargo, Nvidia 주가 목표 재설정",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=3d1c624e2a5e1f02da59dfedbe7f919293c28f5c72c9333a24767284e650c45e",
        "publishedAt": 1797734820,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Wells Fargo, Nvidia 주가 목표 재설정"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "9ea5d809b5b96af09f61",
      "schemaVersion": 1,
      "eventType": "supply_chain",
      "eventLabel": "공급망 문제",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Micron Stock Slides Nearly 7% Overnight: Sanjay Mehrotra Calls Memory Market ‘Totally Undersupplied’ Through 2028",
      "headlineKo": "Micron 주가 밤새 거의 7% 하락: Sanjay Mehrotra는 2028년까지 메모리 시장이 '완전히 공급 부족'이라고 말합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=e4d6c3282c8755407072106e84ebe5f3688e6a85f3f0624d51b496e60c4b123c",
        "publishedAt": 1797733804,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Micron Stock Slides Nearly 7% Overnight: Sanjay Mehrotra Calls Memory Market ‘Totally Undersupplied’ Through 2028",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "일시적 사건인지 구조적 변화인지에 따라 주가 영향이 달라집니다.",
        "다음 실적에서 매출·이익·현금흐름에 실제 반영됐는지 확인해야 합니다."
      ],
      "aiInference": [
        "이 기사는 MU의 사업과 관련된 'Micron Stock Slides Nearly 7% Overnight: Sanjay Mehrotra Calls Memory Market ‘Totally Undersupplied’ Through 2028' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "뉴스가 나왔다고 바로 매수·매도할 필요는 없습니다.",
        "기사의 전망과 회사가 공시한 실제 숫자를 구분해서 보세요."
      ],
      "whyItMatters": [
        "일시적 사건인지 구조적 변화인지에 따라 주가 영향이 달라집니다.",
        "다음 실적에서 매출·이익·현금흐름에 실제 반영됐는지 확인해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "다음 실적 매출·EPS",
        "영업현금흐름과 CAPEX",
        "회사 공식 가이던스",
        "주가 반응이 하루 이상 지속되는지"
      ]
    },
    {
      "id": "b88aa25c3ffe0001bce2",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SNDK",
      "relatedTickers": [
        "QQQ",
        "SNDK",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Here's What $1,000 Invested in Sandisk Could Be Worth by the End of 2027",
      "headlineKo": "2027년 말까지 Sandisk에 투자한 1,000달러의 가치는 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=839eff76e9092153c829fdf3dcc37e97620d2bdaa5ccf93799a26a69d5fd7e2c",
        "publishedAt": 1797733202,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "2027년 말까지 Sandisk에 투자한 1,000달러의 가치는 다음과 같습니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 2",
        "Sandisk는 마진이 하락할 것으로 추정하지만 여전히 상당히 강합니다.",
        "Sandisk보다 우리가 더 좋아하는 10가지 주식 > Sandisk(SNDK -4.38%) 주식을 언제 발견했는지에 따라 해당 주식에 대한 견해가 다를 수 있습니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.38%, 200%, 70% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SNDK에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.38%, 200%, 70% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SNDK",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "6b4d38e604aaaed826df",
      "schemaVersion": 1,
      "eventType": "competitor_supply_contract",
      "eventLabel": "경쟁사 공급 계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Micron Trimmed Its First-Half Capex to $24 Billion From $25 Billion. Holding Back Supply Protects Its Pricing",
      "headlineKo": "마이크론은 상반기 Capex를 250억 달러에서 240억 달러로 줄였습니다. 공급을 억제하면 가격이 보호됩니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=beed7136da9a89e7b0b8e36c3ef96db34cf63d7f3d59b2979560aca6a4991e03",
        "publishedAt": 1797727819,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "마이크론은 상반기 Capex를 250억 달러에서 240억 달러로 줄였습니다.",
        "공급을 억제하면 가격이 보호됩니다 | TIKR.com 수익 업데이트 Micron은 상반기 Capex를 250억 달러에서 240억 달러로 줄였습니다.",
        "공급 보류로 가격 보호 Wiltone Asuncion • 5분 읽기 검토자: Michael Douglass 마지막 업데이트 2026년 12월 20일 Canva를 통해 Getty Images Pro에서 @undef, Canva를 통해 Getty Images Pro에서 @Stefan Dinse 주요 사항 Micron 지금"
      ],
      "marketInterpretation": [
        "경쟁사의 신제품·시장 진입은 가격·점유율·고객 선택에 영향을 줄 수 있어 성능과 실제 수주를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $24 Billion, $25 Billion, $24 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 경쟁사 진입 · 해자 점검 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "새 경쟁자가 같은 시장에 들어왔다는 뜻입니다. 제품 발표만으로 기존 회사 매출이 바로 줄지는 않습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "경쟁사의 신제품·시장 진입은 가격·점유율·고객 선택에 영향을 줄 수 있어 성능과 실제 수주를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $24 Billion, $25 Billion, $24 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "성능·가격 비교",
        "실제 고객 수주",
        "기존 회사 점유율·마진"
      ]
    },
    {
      "id": "b25d74ed79fc37fb6597",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "QQQ",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "QQQ Is the Growth Fund Everyone Knows. Fidelity’s Blue Chip Growth ETF Has Averaged About 17.4% a Year Since 2020",
      "headlineKo": "QQQ는 모두가 아는 성장펀드입니다. Fidelity의 Blue Chip Growth ETF는 2020년 이후 연평균 약 17.4%를 기록했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=4a93ee55f0406afcc413f524fb468e0f229d79c5f85aff2635e3ad9de5f24e53",
        "publishedAt": 1797726829,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "QQQ는 모두가 아는 성장펀드입니다.",
        "Fidelity의 Blue Chip Growth ETF는 2020년 이후 연평균 약 17.4%를 기록했습니다.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,331.00 +0.29% Dow Jones 49,625.90 +0.02% Nasdaq 100 27,998.10 +0.53% Russell 2000 2,693.15 +0.13% S&P 500 7,331.00 +0.29% 다우존스 49,625.90 +0.02% 나스닥 100 27,998.10 +0.53% 러셀 20"
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 17.4%, 0.29%, 0.02% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "QQQ의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "QQQ에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 17.4%, 0.29%, 0.02% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "QQQ의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "QQQ",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "ead215e5a18e508dda8a",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "QQQ",
        "SPY",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Bought Tesla Stock for the SpaceX Merger? Here Are Your 3 Options Now.",
      "headlineKo": "SpaceX 합병을 위해 Tesla 주식을 샀나요? 이제 3가지 옵션이 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=2188bc53bec05b729a30601970a1ce6efe3f480968f4ac230306d68fd8c20d19",
        "publishedAt": 1797723301,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "SpaceX 합병을 위해 Tesla 주식을 샀나요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $46,439.00 -1.4% -$651.81 ANT $155.07 +12.",
        "합병 논의가 불가능하더라도 Tesla는 여전히 자체적인 성장 촉매제를 많이 보유하고 있습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.60%, 1.04%, 44% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.60%, 1.04%, 44% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "b4ad5e49bf8447539fc8",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "“There Wasn’t a Big Beat and Raise” at Micron. Its Price-Capped Contracts Mean Fewer Blowouts Ahead",
      "headlineKo": "마이크론 “큰 비트 앤 레이즈 없었다” 가격 상한선 계약은 앞으로의 폭발 감소를 의미합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=a0c479004719d1797396b32ad8dd317c342cfebc775670a7cb05b9b1ed742fbd",
        "publishedAt": 1797722463,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "마이크론 “큰 비트 앤 레이즈 없었다” 가격 상한선 계약은 앞으로의 폭발 감소를 의미합니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "9851190df65c33e41a1c",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Cramer’s OpenAI warning sends a signal to Oracle stock investors",
      "headlineKo": "Cramer의 OpenAI 경고는 Oracle 주식 투자자에게 신호를 보냅니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=041801a93663b91cfae968565c88b856987ef1cac879b00d5ba87a34634ab14e",
        "publishedAt": 1797721620,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 ORCL의 사업과 관련된 'Cramer’s OpenAI warning sends a signal to Oracle stock investors' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "4aab544b15357995f881",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "MU",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Week in review: Lutnick testifies, NYC takes on Amazon and fresh economic data",
      "headlineKo": "주간 검토: Lutnick이 증언하고 NYC가 Amazon 및 새로운 경제 데이터를 인수합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b14b986c933e4ff011f48ee64fd4ad10382dead1b935ccfd70f7fb65beca4902",
        "publishedAt": 1797716130,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "주간 검토: 뜨거운 자리에 있는 Lutnick, Oracle 및 Micron 보고서, NYC가 Amazon과 대결 | Fox Business 추천 동영상 왼쪽 화살표 PCE 보고서에서 공개할 내용입니다. 기술 OpenAI 및 Ant에 대한 EU 세금 제안의 경제적 영향 내부",
        "그는 정부의 보호 조치에 의존하기보다는 온라인에서 어린이를 안전하게 보호하는 데 있어 부모의 책임을 강조합니다.",
        "상원 은행위원회는 중국에 대한 칩 수출에 대한 정부의 개입에 대한 조사가 계속되는 가운데 이번 주 하워드 루트닉 상무장관을 심문했습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 2.50%, $10 million, 1.91% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 2.50%, $10 million, 1.91% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "c526ac2c8f21bf716cfd",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "QQQ",
        "SPY",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Cathie Wood’s Ark Invest Predicts Tesla Stock Will Soar 1,031% by 2031. Time to Buy?",
      "headlineKo": "Cathie Wood의 Ark Invest는 Tesla 주가가 2031년까지 1,031% 급등할 것으로 예측합니다. 매수 시점?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=4e93ab438a4f7fd30c2f8a918bfb2f00f0f8093ffaa9db4844dac867bdfefe7e",
        "publishedAt": 1797713402,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Cathie Wood의 Ark Invest는 Tesla 주가가 2031년까지 1,031% 급등할 것으로 예측합니다.",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $46,439.00 -1.4% -$651.81 ANT $155.07 +12.",
        "수학적으로는 실현 가능성이 낮은 대규모 로보택시 함대가 필요합니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 1,031%, 4.60%, $4,400 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 1,031%, 4.60%, $4,400 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "3e2ad32c01b33c48b009",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "TSM",
      "relatedTickers": [
        "QQQ",
        "SPY",
        "TSM"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Is Taiwan Semiconductor Stock a Buy After It Picked Texas for a New Chip Plant?",
      "headlineKo": "새로운 칩 공장을 위해 텍사스를 선택한 후 대만 반도체 주식을 매수할 수 있나요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=913c7ebf3da3e9c7db873b284aaa9821df05017d314d5f3b262aad338e5e27fd",
        "publishedAt": 1797712382,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "새로운 칩 공장을 위해 텍사스를 선택한 후 대만 반도체 주식을 매수할 수 있나요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,349.16 +0.7% +47.83 DJI 49,799.83 +0.5% +225.20 NASDAQ 25,017.28 +0.5% +129.10 비트코인 $44,843.00 -3.9% -$1,815.18 개미 $148.50 -4.",
        "칩 제조업체의 자본 지출은 3분기에만 총 138억 달러에 달했습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $13.8 billion, 0.84%, $22.6 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSM에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $13.8 billion, 0.84%, $22.6 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSM의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSM",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "80549fe75bc3b6926207",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AAPL",
      "relatedTickers": [
        "AAPL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Apple Is in the Magnificent Seven and Michael Hartnett's \"Cloud 9.\" Which One Is It Really?",
      "headlineKo": "Apple은 Magnificent Seven과 Michael Hartnett의 \"Cloud 9\"에 속합니다. 어느 쪽이 정말인가요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=632d8adc81834136bd47c320c7939fa0c6f6eaf7382c4a15e91d303e633185bd",
        "publishedAt": 1797711602,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Apple은 Magnificent Seven과 Michael Hartnett의 \"Cloud 9\"에 속합니다. 어느 쪽이 정말인가요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $47,221.00 -0.1% -$45.23 ANT $155.07 +12.8",
        "전 세계적으로 25억 개의 활성 장치를 통해 새로운 Siri AI 출시를 위해 사용자에게 직접 연결됩니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 10.4%, 8.1%, $571 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AAPL에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 10.4%, 8.1%, $571 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AAPL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AAPL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "6132a18552563bdf43a2",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "AMD",
        "MSFT",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Satya Nadella Sold Half His Microsoft Stock for $285 Million in 2021, Weeks Before Washington’s 7% Capital Gains Tax. A 66-Year-Old With 2,500 Shares Can Sell Half and Owe the State $0",
      "headlineKo": "Satya Nadella는 워싱턴의 7% 양도소득세가 부과되기 몇 주 전인 2021년에 자신의 Microsoft 주식 절반을 2억 8,500만 달러에 매각했습니다. 2,500주를 보유한 66세 노인은 절반을 팔고 주정부에 0달러의 빚을 지게 될 수 있습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=105cc255be00d42198dd282d61945c9649027cde943bda8245762e709c62520f",
        "publishedAt": 1797711420,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "기사에서 언급된 규모: $285 Million, 7%, $0, $285 million, $340., $20 million, $0., $334.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 MSFT의 사업과 관련된 'Satya Nadella Sold Half His Microsoft Stock for $285 Million in 2021, Weeks Before Washington’s 7% Capital Gains Tax. A 66-Year-Old With 2,500 Shares Can Sell Half and Owe the State $0' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 매출·EPS·영업이익률 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "2e1d81f7726ceb88bdc3",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "If You Had Invested $10,000 in Amazon Stock 20 Years Ago, Here's How Much You'd Have Today",
      "headlineKo": "20년 전에 Amazon 주식에 10,000달러를 투자했다면 현재 얼마를 갖게 될지 알려드립니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1c2f183789a563e841432b3e7b8b9ac3e54df8de5d5e11686c4b5cef637818f3",
        "publishedAt": 1797708121,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "20년 전에 Amazon 주식에 10,000달러를 투자했다면 현재 얼마를 갖게 될지 알려드립니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ 주식 고문 + ---% Motley Fool S&P 500에 가입 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2",
        "경영진은 AI가 이제 막 시작되었다고 믿습니다.",
        "Amazon보다 더 좋아하는 10가지 주식 › Amazon(AMZN +1.91%)은 매출 기준으로 세계에서 가장 큰 회사이고 총 가치 기준으로는 다섯 번째로 큰 회사입니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.91%, 40%, $10,000 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.91%, 40%, $10,000 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "f6db983fc5531c481009",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Bank of America resets Micron stock price target after earnings",
      "headlineKo": "Bank of America, 실적 발표 후 마이크론 주가 목표 재설정",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=7b4c3492addcd9bceb2bb17aa015cdeeb42880bb805f7ae3302ed32488496fce",
        "publishedAt": 1797706980,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Bank of America resets Micron stock price target after earnings",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "be5fb1623edfff2fd858",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "META",
        "NVDA",
        "PLTR"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기·중기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Cathie Wood Keeps Selling Nvidia, Ark Also Cuts Meta, Palantir, Amazon Stakes",
      "headlineKo": "Cathie Wood는 Nvidia를 계속 판매하고 Ark는 Meta, Palantir, Amazon 지분도 삭감합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=eb448f209402a692745ad6e14f43a7308fd16ae2b7a08bc4f6254f0d3a8f70fe",
        "publishedAt": 1797706807,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Cathie Wood는 Nvidia를 계속 판매하고 Ark는 Meta, Palantir, Amazon 지분도 삭감합니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "28b72413ec932ea32bf3",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU",
        "SNDK"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "NAND Demand Runs “Above Our Available Supply” Through 2028, Says Micron’s CEO. Sandisk’s Near-Term Hit Looks Temporary",
      "headlineKo": "Micron의 CEO는 NAND 수요가 2028년까지 \"가용 공급량을 초과\"한다고 말했습니다. Sandisk의 단기 히트는 일시적인 것으로 보입니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=ccac2c195f7575c9929cabab8c2e1f2eac9d51db795f387ccb97da3cdc9a9336",
        "publishedAt": 1797706237,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Micron의 CEO는 NAND 수요가 2028년까지 \"가용 공급량을 초과\"한다고 말했습니다.",
        "Sandisk의 단기 히트는 일시적인 것으로 보입니다 | TIKR.com 실적 업데이트 Micron의 CEO는 2028년까지 NAND 수요가 \"가용 공급량을 초과\"할 것이라고 밝혔습니다.",
        "Sandisk의 단기 히트작은 일시적인 것 같습니다 Rexielyn Diaz • 5분 읽기 검토자: David Hanson 마지막 업데이트 2026년 12월 19일 @Proxima Studio via Canva; @Oleksii Mach(Canva 주요 내용) Micron의 CEO가 수출을 언급한 후 Sandisk 주가는 4.4% 하락했습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.4%, $92, 10% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.4%, $92, 10% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "65326dccae2ae93f8484",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "The Market Says Memory Profits Won’t “Look Anything Like” Today’s, per Goldman’s Ben Snider. Micron’s 2028 Contracts Disagree",
      "headlineKo": "Goldman의 Ben Snider에 따르면 시장에서는 메모리 이익이 오늘날과 \"같지 않을 것\"이라고 말합니다. 마이크론의 2028년 계약에 동의하지 않음",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c7bd498c803686abed930ea93c576d0de1ffbdc9060c8c20943b595183865434",
        "publishedAt": 1797703629,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Goldman의 Ben Snider에 따르면 시장에서는 메모리 이익이 오늘날과 \"같지 않을 것\"이라고 말합니다. 마이크론의 2028년 계약에 동의하지 않음"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "bdc937d31b6f018c7426",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Is Nvidia Stock a Steal at $137 Before 2027? Here's What the Valuation Says.",
      "headlineKo": "Nvidia 주식은 2027년 이전에 137달러에 거래됩니까? 평가에서 말하는 내용은 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=bbbd43bc6454725a8574617bcede73d41327c94bb50fcbbfdd32f89ad5923cbb",
        "publishedAt": 1797702781,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Nvidia 주식은 2027년 이전에 137달러에 거래됩니까?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $46,782.00 +2.2% +$1,010.15 개미 $155.07 +1",
        "회사는 강력한 매출과 수익 성과, 믿을 수 없는 수요 전망에 힘입어 10월 초 평생 시가총액 최고치를 기록했지만 강세 모멘텀은 빠르게 반전되었습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $137, 40%, 14 times — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $137, 40%, 14 times — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "03ed93ef9a56174b9059",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN",
        "INTC",
        "VST"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Intel",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "X-Energy SMRs Touted for Amazon-Vistra Nuclear Project in Pennsylvania",
      "headlineKo": "펜실베니아의 Amazon-Vistra 원자력 프로젝트에 X-Energy SMR 홍보",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=8c889f2be3d48ac5d12d4afa53a76289e856822d70cbd0558658f129a802c9e3",
        "publishedAt": 1797702235,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "펜실베이니아 에너지 및 엔지니어링 그룹의 Amazon-Vistra 원자력 프로젝트에 X-Energy SMR이 홍보됨: 검색 로그인 이메일 또는 사용자 이름 비밀번호 비밀번호를 잊으셨나요?",
        "로그인할 수 없는 경우 clientservices@accessintel.com 또는 1-888-707-5814로 고객 서비스 팀에 문의하세요.",
        "홈 원자력 X-Energy SMR, 펜실베니아의 Amazon-Vistra 원자력 프로젝트 홍보 기술 대기업 Amazon은 Vistra Energy의 기존 발전소에 최대 12개의 소형 모듈형 원자로(SMR)를 배치하는 원자력 프로젝트에 투자할 계획입니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $4.2 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $4.2 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "b8b6f686f3a4264cee43",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "META",
      "relatedTickers": [
        "AMD",
        "META",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Meta’s new AI video tool sends a signal to Meta stock investors",
      "headlineKo": "Meta의 새로운 AI 비디오 도구는 Meta 주식 투자자에게 신호를 보냅니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=20cf8cfc1dc52c4da3a8bb6efbce3a5162ef31007ed6813bc633df4e33fa452e",
        "publishedAt": 1797701580,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 META의 사업과 관련된 'Meta’s new AI video tool sends a signal to Meta stock investors' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "8a50a766c23de0bf407a",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "AMZN",
      "relatedTickers": [
        "AMZN"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Is Amazon’s Anthropic Stake Now Worth About $505 Billion? Amazon’s Near-Decade-Low P/E Doesn’t Show It",
      "headlineKo": "Amazon의 인류 지분은 현재 약 5,050억 달러 가치가 있나요? Amazon의 거의 10년 최저 P/E는 이를 보여주지 않습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=805a222b7fba0a7d69c4ceaff841637b31741ad92bd2223c62fd6e45a2bbed2d",
        "publishedAt": 1797700901,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Amazon의 인류 지분은 현재 약 5,050억 달러 가치가 있나요?",
        "아마존의 10년 가까이 낮은 P/E는 나타나지 않습니다 | TIKR.com 가치 평가 Amazon의 인류 지분은 현재 약 5,050억 달러 가치가 있나요?",
        "Amazon의 10년 가까이 낮은 P/E는 표시되지 않습니다 Aditya Raghunath • 5분 읽기 검토자: Michael Douglass 마지막 업데이트 2026년 12월 19일 @alengo from Getty Images Signature via Canva; Canva Key T를 통한 Getty Images 서명의 @shylendrahoode"
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $505 Billion, $2.12 trillion, 14.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMZN에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $505 Billion, $2.12 trillion, 14.7% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMZN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMZN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "33419d4ee2b416f34015",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "TSLA",
      "relatedTickers": [
        "QQQ",
        "SPY",
        "TSLA"
      ],
      "relatedEntities": [
        {
          "name": "Tesla",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "2026 Is Drawing to a Close. 3 Things Tesla Investors Should Know Before 2027.",
      "headlineKo": "2026년이 다가오고 있습니다. 2027년 이전에 Tesla 투자자가 알아야 할 3가지 사항.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=557282dabf352d061d9cfbfd917db16f44a64ff030d656bb73da66d33608b3c8",
        "publishedAt": 1797700802,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "2027년 이전에 Tesla 투자자가 알아야 할 3가지 사항.",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $46,782.00 +2.2% +$1,010.15 개미 $155.07 +1",
        "로보택시와 옵티머스가 발전하고 있지만 상업적 수익성은 아직 입증되지 않은 상태다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.60%, $28 billion, 56% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "TSLA에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 4.60%, $28 billion, 56% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "TSLA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "TSLA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "9fb7ef054178aa64399e",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "3 Things Investors Should Know About Micron's Q1",
      "headlineKo": "투자자가 Micron의 1분기에 대해 알아야 할 3가지",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=80e21e045eb2454a6c6292fae817afbaba55be267e2d5a466d0f941fcea4257c",
        "publishedAt": 1797699732,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "투자자가 Micron의 1분기에 대해 알아야 할 3가지 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 B",
        "Micron은 19개에서 증가한 29개의 전략적 고객 계약으로 분기를 마감했습니다.",
        "경영진은 2026년 스마트폰 대수가 10%대 초반으로 감소할 것으로 예상하고 있습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6.21%, $63.6 billion, $68 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 6.21%, $63.6 billion, $68 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "827ff2e6333aa2f74807",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "“About Half of Our Volume” for Fiscal 2028 Is Already Contracted, Says Micron’s CEO. The 2028 Bears Have Less Room",
      "headlineKo": "Micron의 CEO는 2028 회계연도에 \"우리 거래량의 약 절반\"이 이미 계약되었다고 말했습니다. 2028년 베어스는 공간이 더 적습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=382d8ab9c35bc828525aba6497580ec49e9a05afafebdb97833cba0f67b2715c",
        "publishedAt": 1797699031,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Micron의 CEO는 2028 회계연도에 \"우리 거래량의 약 절반\"이 이미 계약되었다고 말했습니다.",
        "2028년 베어스의 공간은 더 적습니다 | TIKR.com 2028 회계연도 수익 업데이트 \"우리 거래량의 약 절반\"이 이미 계약되었다고 Micron의 CEO가 말했습니다.",
        "2028년 Bears에는 공간이 적음 Wiltone Asuncion • 6분 읽기 검토자: Michael Douglass 최종 업데이트: 2026년 12월 19일 @mmac72 Getty Images 서명(Canva를 통한 서명) 주요 시사점 Micron의 CEO는 회사의 2028 회계연도 볼륨의 절반에 대해 말했습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 80%, 12%, 30% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 80%, 12%, 30% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "948e7ecbbb08ed5efea3",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU",
        "QQQ",
        "SNDK",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Is Sandisk Stock a Buy After What Micron Just Said About the Flash Market?",
      "headlineKo": "Micron이 방금 플래시 시장에 대해 말한 이후 Sandisk 주식을 매수할 수 있나요?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=96a46cc42748a8b3682e0ecfdb38bef50a5693c57dd52cbbbf0d6b05a9c98159",
        "publishedAt": 1797698462,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Micron이 방금 플래시 시장에 대해 말한 이후 Sandisk 주식을 매수할 수 있나요?",
        "| The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 $46,782.00 +2.2% +$1,010.15 개미 $155.07 +1",
        "지난 분기 Sandisk 매출의 절반 이상이 PC, 휴대폰 및 기타 장치용 플래시에서 나왔습니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 6.21%, 4.38%, $11.0 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 6.21%, 4.38%, $11.0 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "0c4a01ecaede91f71510",
      "schemaVersion": 1,
      "eventType": "earnings_result",
      "eventLabel": "실적 발표",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "low",
        "score": 42,
        "kind": "reported",
        "reason": "속보·의견 성격이 강해 원문 재확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "단기·중기",
      "impactProbability": "낮음·확인 필요",
      "verificationStatus": "needs_confirmation",
      "headline": "VOO Nears $200 Billion in 2026 Inflows as SPYM Tops $86 Billion and SPY Keeps Losing Ground",
      "headlineKo": "SPYM이 860억 달러를 돌파하고 SPY가 계속해서 입지를 잃으면서 VOO는 2026년에 2,000억 달러에 가까워집니다.",
      "source": {
        "name": "Benzinga",
        "url": "https://finnhub.io/api/news?id=0a9c064271103383a44776f3eb42988294441c7d0a7e53523b4b2eef48fa21d5",
        "publishedAt": 1797697805,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "SPYM이 860억 달러를 돌파하고 SPY가 계속해서 입지를 잃으면서 VOO는 2026년에 2,000억 달러에 가까워집니다."
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "mixed",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "c55fe22c27b6cda5c4c9",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "This Alternative S&P 500 Index Fund Is Outperforming SPY This Year and Is Worth a Look",
      "headlineKo": "이 대체 S&P 500 인덱스 펀드는 올해 SPY를 능가하며 살펴볼 가치가 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=cad1d3d1756ae4bb6c1042ff32c9e68a17a294abdb587a9e83bde90eaf8b4a3c",
        "publishedAt": 1797697202,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "이 대체 S&P 500 인덱스 펀드는 올해 SPY를 능가하며 살펴볼 가치가 있습니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ 주식 고문 + ---% Motley Fool S&P 500에 가입 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +6",
        "사실, 그들은 올해 잘 알려진 경쟁사들을 가까스로 능가했습니다.",
        "Invesco S&P 500 Equal Weight ETF보다 우리가 더 좋아하는 10가지 주식 › 투자자들이 기술주에 대한 사랑과 기술주에 대한 두려움 사이를 격렬하게 번갈아가며 변동성이 매우 높은 기술 부문이 S&P 500 인덱스 펀드를 밀어붙이는 것을 보는 것이 지치셨나요?"
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.5%, 1.2%, 1.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.5%, 1.2%, 1.9% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "0f7cd3e5a9d8aaf68e2b",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "AMD",
        "GOOGL",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Google",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Alphabet",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Google Stock Has a $515 Target in Sight as Investors Begin to Recognize Alphabet’s AI Potential",
      "headlineKo": "투자자들이 알파벳의 AI 잠재력을 인식하기 시작함에 따라 Google 주식은 $ 515 목표를 가지고 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=eb6407dcdbecdb62c0d22c5d121f91551c2ae3def63f6238eb99fb1c1f6d5c9a",
        "publishedAt": 1797696003,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 GOOGL의 사업과 관련된 'Google Stock Has a $515 Target in Sight as Investors Begin to Recognize Alphabet’s AI Potential' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "971926284d2cf2649619",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle Is Down by 50% This Year, but Now Might Be the Best Time to Buy",
      "headlineKo": "오라클은 올해 50% 하락했지만 지금이 구매 최적기일 수 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=ac84b2c5b2792a643b58b663ecb1cfc2594de7971e62f8f6d76f3fb3065d2929",
        "publishedAt": 1797696002,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "오라클은 올해 50% 하락했지만 지금이 최적의 구매 시기일 수 있습니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,",
        "OpenAI와의 거래가 아무런 문제 없이 성사된다면 투자자들은 특히 주식이 15.4의 P/E 비율로만 거래되기 때문에 랠리를 기대해야 합니다.",
        "Oracle은 OpenAI 없이도 여전히 인상적인 속도로 성장하고 있으며, 클라우드 인프라 부문은 지난 분기에 비해 두 배 이상 성장했습니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.38%, 70%, $664 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 0.38%, 70%, $664 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "69b2b984916449d105dc",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기·장기",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Revenue Will “Well Exceed” What Micron’s Contracts Lock In, Says Its CFO. The Floors Are the Worst Case",
      "headlineKo": "Micron의 CFO는 수익이 Micron의 계약에 따른 수익을 \"훌륭하게 초과\"할 것이라고 말했습니다. 바닥은 최악의 경우이다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=734020f1798e32dc12006c0864c87e3ef1325d241a139e71487e33cbdc3718a1",
        "publishedAt": 1797695482,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Micron의 CFO는 수익이 Micron의 계약에 따른 수익을 \"훌륭하게 초과\"할 것이라고 말했습니다. 바닥은 최악의 경우이다"
      ],
      "marketInterpretation": [],
      "aiInference": [
        "사업·실적 연결 경로는 다음 공시에서 확인합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "이 뉴스가 실제 매출·이익에 연결되는지 다음 공시에서 확인해야 합니다."
      ],
      "whyItMatters": [
        "일시적 주가 반응인지 구조적 사업 변화인지 구분해야 합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "positive",
          "reason": "기사 사건이 사업·실적에 연결되는지 다음 공시에서 확인",
          "basis": "rule"
        }
      ],
      "watch": []
    },
    {
      "id": "b557ef8a1709f38f2f77",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "mixed",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia Can Pay a “$50 Billion Fine,” per Josh Brown. A Data Center Moratorium Is the Real Threat",
      "headlineKo": "Josh Brown에 따르면 Nvidia는 \"500억 달러의 벌금\"을 지불할 수 있습니다. 데이터 센터 유예가 진짜 위협입니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=871a00fab798865a4e231bc4f751ab1814f358cbfc9c7c5afd4740b627811462",
        "publishedAt": 1797693698,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "기사에서 언급된 규모: $50 Billion, $50 billion, $52.1 billion, $96.7 billion, 11.75%, $137.77, $423 billion, $920 billion.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 NVDA의 사업과 관련된 'Nvidia Can Pay a “$50 Billion Fine,” per Josh Brown. A Data Center Moratorium Is the Real Threat' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 매출·EPS·영업이익률 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "9bb83a9afa7f61245c8f",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "AAPL",
        "MSFT"
      ],
      "relatedEntities": [
        {
          "name": "Apple",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Apple Is “Doing Nothing in AI” and Still Led Big Tech This Year. Microsoft’s Capex Has Some Explaining to Do",
      "headlineKo": "애플은 “AI 분야에서 아무것도 하지 않고” 올해에도 여전히 빅테크를 주도하고 있다. Microsoft의 Capex에는 몇 가지 설명이 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=5bab757c722f701dd42c73011076e803c2d715464334f128ffb4cf3637c720b9",
        "publishedAt": 1797693653,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "애플은 “AI 분야에서 아무것도 하지 않고” 올해에도 여전히 빅테크를 주도하고 있다.",
        "Microsoft의 Capex에는 설명할 내용이 있습니다 | TIKR.com 기본 분석 Apple은 \"AI 분야에서 아무것도 하지 않고\" 올해에도 여전히 거대 기술을 주도하고 있습니다.",
        "Microsoft의 Capex에는 Rexielyn Diaz에 대한 설명이 있습니다. • 5분 읽기 검토자: David Hanson 마지막 업데이트 2026년 12월 19일 @pixelshot via Canva, @Africa 이미지 via Canva 주요 내용 Apple은 2026년 거대 기술 기업에서 가장 실적이 좋은 주식입니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $9.04 billion, $116 billion, 24.6% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $9.04 billion, $116 billion, 24.6% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "82aa6c3ac1c98729c0de",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "SNDK",
      "relatedTickers": [
        "SNDK"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "NAND “Over Earned as an Overflow From DRAM.” Sandisk’s Record Profit May Have Been Borrowed",
      "headlineKo": "NAND “DRAM 과잉으로 초과 수익” Sandisk의 기록적인 이익은 차입되었을 수 있습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=78f0f1e54a562ee623d138685b1865f67568027a96d5c859aa5c201da3693fd8",
        "publishedAt": 1797693648,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "NAND “DRAM 과잉으로 초과 수익” Sandisk의 기록적인 이익 차입 가능성 | TIKR.com 주식 리뷰 NAND \"DRAM의 오버플로로 초과 수익을 얻었습니다.\" Sandisk의 기록적인 이익은 Wiltone Asuncion에서 차입되었을 수 있습니다. • 6분 소요",
        "17일 단기적으로 NAND 수요가 DRAM보다 큰 타격을 입었고 샌디스크는 12월 4.38% 하락했다고 밝혔다.",
        "SemiAnalytic의 Doug O'Laughlin 사장은 NAND 제조업체들이 DRAM의 파급 효과로 과도한 수익을 올렸다고 말했습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 4.38%, 29.8%, 85.0% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SNDK에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 4.38%, 29.8%, 85.0% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SNDK의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SNDK",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "3c7f0f6f133eaeef0962",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "MSFT",
      "relatedTickers": [
        "MSFT"
      ],
      "relatedEntities": [
        {
          "name": "Microsoft",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Opinion: “99% of the Population” Will Barely Feel AI, per Elad Gil. So Who Pays for Microsoft’s Build?",
      "headlineKo": "의견: Elad Gil에 따르면 “인구의 99%”는 AI를 거의 느끼지 못할 것입니다. 그렇다면 Microsoft의 빌드 비용은 누가 지불합니까?",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=55f88546dfe723263fdfd678aae7fb9209f168c16b6d6ec9f3a6baa6fed46bff",
        "publishedAt": 1797692790,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "의견: Elad Gil에 따르면 “인구의 99%”는 AI를 거의 느끼지 못할 것입니다.",
        "| TIKR.com 기본 분석 의견: Elad Gil에 따르면 \"인구의 99%\"는 AI를 거의 느끼지 못할 것입니다.",
        "Aditya Raghunath • 5분 읽기 검토자: Michael Douglass 마지막 업데이트: 2026년 12월 19일 Canva를 통해 기본 이미지에서 가져온 Natee Meepian의 이미지와 Mike Marchetti 주요 내용 투자자 Elad Gil은 No Priors 팟캐스트에서 “99%의"
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 99%, $116 billion, $478 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MSFT에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 99%, $116 billion, $478 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MSFT의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MSFT",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "c1707ace698e34018e8c",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Can Bitcoin Get Back Above $58,000 Before Year-End? Gemini Responds to Fidelity’s Jurrien Timmer",
      "headlineKo": "비트코인이 연말 전에 $58,000 이상으로 돌아올 수 있습니까? Gemini는 Fidelity의 Jurrien Timmer에 응답합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=c2ae0d0e578fd491749bbef8d8f0225c1735d6ea4cfd79c6e509c6022eba85a2",
        "publishedAt": 1797688911,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "비트코인이 연말 전에 $58,000 이상으로 돌아올 수 있습니까?",
        "Gemini는 Fidelity의 Jurrien Timmer에 응답합니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,310.00 +1.77% Dow Jones 49,618.30 +1.24% Nasdaq 100 27,849.40 +2.17% Russell 2000 2,689.55 +0.80% S&P 500 7,310.00 +1.77% 다우존스 49,618.30 +1.24% 나스닥 100 27,849.40 +2.17% 러셀 20"
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $58,000, $47,264,, 6.8% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 판매량·ASP(평균판매가격)·매출총이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $58,000, $47,264,, 6.8% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "3cb3077f65d58ad4b122",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "ETN",
      "relatedTickers": [
        "ETN",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Caterpillar or Eaton? Here's Where I'd Invest $10,000 Today",
      "headlineKo": "캐터필러 또는 이튼? 오늘 내가 $10,000를 투자할 곳은 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=a5513bfe597bb904ba19ef5090bd12d8e6da742f71dbf1698afdb54f6eab129d",
        "publishedAt": 1797688201,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "오늘 내가 $10,000를 투자할 곳은 다음과 같습니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ Stock Advisor + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 ​​$45,",
        "Eaton은 데이터 센터 확장과 항공우주 성장에 따른 수요를 포착하여 전력 관리 부문의 선두주자로 자리매김했습니다.",
        "2027년을 바라보는 투자자들에게 어떤 산업계의 거물이 더 나은 선택일까요?"
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.26%, 1.10%, $77.8 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ETN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ETN에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 0.26%, 1.10%, $77.8 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ETN의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ETN",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    },
    {
      "id": "4327378c37264aa6a99b",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "GOOGL",
      "relatedTickers": [
        "GOOGL"
      ],
      "relatedEntities": [
        {
          "name": "Alphabet",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Alphabet and Anthropic Could Face “a Strict Liability Standard” for AI Cyberattacks Under a Senate Bill",
      "headlineKo": "Alphabet과 Anthropic은 상원 법안에 따라 AI 사이버 공격에 대해 “엄격한 책임 기준”에 직면할 수 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=0a6fa8dff79ef4e16f2ad964a5d9a83f46ae110f5b91ee176db73343ba879d56",
        "publishedAt": 1797685599,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Alphabet과 Anthropic은 상원 법안에 따라 AI 사이버 공격에 대해 \"엄격한 책임 기준\"을 직면할 수 있습니다 | TIKR.com General Investing Alphabet 및 Anthropic은 상원 법안에 따라 AI 사이버 공격에 대해 \"엄격한 책임 기준\"에 직면할 수 있습니다.",
        "Angus King의 법안은 Alphabet 및 Anthropic과 같은 AI 개발자에게 과실 증명 없이 자신의 모델을 사용하는 중요 인프라에 대한 사이버 공격에 대해 엄격한 책임을 묻는 것입니다.",
        "보험사가 그 비용을 감당할 가능성은 거의 없습니다. 법학자들은 20년 동안의 사이버 보험이 보험사들이 여전히 이런 종류의 위험에 대한 가격을 적절하게 책정할 수 없다는 것을 보여준다고 주장하기 때문입니다."
      ],
      "marketInterpretation": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $1 billion, 74%, $10.81 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "GOOGL에 대한 회사 전망 변경 · 추정치 재평가 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사가 앞으로 벌 돈의 예상치를 바꾼 뉴스입니다. 실제 실적이 새 전망을 달성하는지 확인해야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "가이던스 변화는 다음 분기의 매출·EPS 컨센서스와 적정가 계산을 직접 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $1 billion, 74%, $10.81 — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "GOOGL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "GOOGL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 매출·EPS 가이던스",
        "컨센서스 추정치 변경",
        "마진·FCF 전망"
      ]
    },
    {
      "id": "1bc4d929931771c36f2a",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "META",
      "relatedTickers": [
        "GOOGL",
        "META"
      ],
      "relatedEntities": [
        {
          "name": "Alphabet",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Meta",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Meta’s 2027 Plan Is to Train a Model “in the Same Class as Today’s Leaders.” Meta’s Capex Isn’t Done",
      "headlineKo": "Meta의 2027년 계획은 \"현재의 리더와 동일한 수준\"의 모델을 교육하는 것입니다. 메타의 Capex가 완료되지 않았습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=1b922560703a946b371165b2a4b5ba42d19b2116cbc9ec25d356f176c7004c6b",
        "publishedAt": 1797685597,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Meta의 2027년 계획은 \"현재의 리더와 동일한 수준\"의 모델을 교육하는 것입니다. Meta의 Capex가 완료되지 않았습니다 | TIKR.com 주식 리뷰 Meta의 2027년 계획은 \"현재의 리더와 동일한 클래스\"로 모델을 교육하는 것입니다. Meta의 Capex가 완료되지 않았습니다. Wiltone Asunc",
        "이 목표는 Meta의 모델이 Alphabet의 Gemini와 같은 경쟁사를 추격하고 2027년에 더 많은 자본 지출을 따라잡을 수 있음을 인정합니다.",
        "분석가들은 빌드가 진행됨에 따라 Meta의 잉여 현금 흐름이 2027년에 마이너스 493억 달러로 떨어질 것으로 예상합니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $49.3 billion, $43.6 billion, $9.6 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "META에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $49.3 billion, $43.6 billion, $9.6 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "META의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "META",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "bcc7a0ea0caa751b14d8",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "AMD",
      "relatedTickers": [
        "AMD",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Breakfast News: Two Fools Duel Over AMD",
      "headlineKo": "아침 뉴스: AMD를 둘러싼 두 바보의 결투",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=e56a670ed263d31d5448919d31847bbb5ced7f3270a5cbf544a78426a3f5e06d",
        "publishedAt": 1797684602,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "아침 뉴스: AMD를 둘러싼 두 바보의 결투 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ 증권 고문 + ---% Join The Motley Fool S&P 500 7,301.33 +1.5% +104.73 DJI 49,574.63 +1.2% +600.84 NASDAQ 24,888.18 +1.9% +468.00 비트코인 ​​$4",
        "Motley Fool CEO이자 공동 창업자인 Tom Gardner는 지난 달 시장 특별 보고서 실시간 스트리밍에서 그 이유를 설명했습니다.",
        "\"우리는 '매수'라고 말하는 기업이 되고 싶지 않습니다. 우리 회사 전체는 이 주식을 구매해야 한다고 믿습니다.\"라고 그는 말했습니다."
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 1.12%, $13.4 billion, 45% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMD의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMD에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 1.12%, $13.4 billion, 45% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMD의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMD",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "7a0d40eb116d785c0479",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "AMZN",
        "ORCL",
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "Amazon",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        },
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "The S&P 500 Is 43 Points From Ending a 3-Month Losing Streak",
      "headlineKo": "S&P 500은 3개월 연속 하락세를 마감하기까지 43포인트 남았습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=4d664ed71e95d3fd160085c4704238effe5c50d029bf4e5e90884bfc01774af2",
        "publishedAt": 1797682671,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "S&P 500은 3개월 연속 하락세를 마감하기까지 43포인트 남았습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,310.00 +1.77% Dow Jones 49,618.30 +1.24% Nasdaq 100 27,849.40 +2.17% Russell 2000 2,689.55 +0.80% S&P 500 7,310.00 +1.77% 다우존스 49,618.30 +1.24% 나스닥 100 27,849.40 +2.17% 러셀 20",
        "거래자들은 다가오는 Fed 회의와 같은 중요한 발표에 앞서 Amazon 및 Oracle과 같은 회사에 영향을 미치는 경제 지표에 집중하는 것을 반영하여 분주한 금융 현장에서 시장 데이터를 꼼꼼하게 모니터링합니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.77%, 1.24%, 2.17% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.77%, 1.24%, 2.17% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "0f924330afada7ab4aed",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA",
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "3 AI Infrastructure Stocks Investors Are Watching After Nvidia Stock Fell 40%",
      "headlineKo": "Nvidia 주식이 40% 하락한 후 투자자들이 주목하고 있는 3가지 AI 인프라 주식",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=71934ff93ca13ad9c9b808afbd4c7bdec950415834e9b42f891e787a61467b49",
        "publishedAt": 1797678667,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "구체적인 투자 규모와 집행 시점은 원문 확인이 필요합니다.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 NVDA의 사업과 관련된 '3 AI Infrastructure Stocks Investors Are Watching After Nvidia Stock Fell 40%' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 다음 실적의 매출·이익·현금흐름 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "ee178929d1eab13c373c",
      "schemaVersion": 1,
      "eventType": "major_customer_contract",
      "eventLabel": "주요 고객 계약",
      "primaryTicker": "MU",
      "relatedTickers": [
        "MU"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Wolfspeed (WOLF) After Micron Deal Looks Full Valued or Still Misunderstood",
      "headlineKo": "Micron 거래 이후 Wolfspeed (WOLF)는 완전한 가치를 지니거나 여전히 오해를 받고 있습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=b9d29a30b1f62568f2592c7aa2d7f5e54a23e3dd71a23d3c139f900df27efd71",
        "publishedAt": 1797678631,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Wolfspeed (WOLF) After Micron Deal Looks Full Valued or Still Misunderstood",
        "제목만으로는 수치와 원인을 확정할 수 없습니다."
      ],
      "marketInterpretation": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MU에 대한 고객 계약 · 매출 연결 확인 뉴스입니다. 현재 확인된 기사 내용이 다음 실적의 매출·이익·현금흐름에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다.",
        "현재 캐시는 제목 또는 제한된 본문을 기반으로 하므로 세부 조건을 확정 사실로 저장하지 않습니다."
      ],
      "beginnerExplanation": [
        "회사가 새 고객을 확보했다는 뜻입니다. 발표 당일 매출이 생긴 것은 아니며 실제 주문과 매출 인식 시점을 봐야 합니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "계약 발표는 향후 매출 가시성을 높일 수 있지만 계약 금액·기간·매출 인식 시점이 확인돼야 합니다.",
        "MU의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MU",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 금액·기간·취소 조건",
        "수주잔고와 매출 인식 시점",
        "관련 사업부 매출총이익률"
      ]
    },
    {
      "id": "0aeb2bdd9528c81d9f13",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle’s Jupiter Pipeline Approval Is Bigger News for Bloom Energy Than for Oracle",
      "headlineKo": "Oracle의 Jupiter 파이프라인 승인은 Oracle보다 Bloom Energy에게 더 큰 뉴스입니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=a7854ee47a572ad253cc926fc370a4dd3f37bfa194380b5226b58901e4110258",
        "publishedAt": 1797678413,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Oracle의 Jupiter 파이프라인 승인은 Oracle보다 Bloom Energy에 더 큰 뉴스입니다 | TIKR.com 주식 리뷰 오라클의 Jupiter 파이프라인 승인은 Oracle Gian Estrada보다 Bloom Energy에 대한 더 큰 뉴스입니다. • 5분 읽기 검토자: David H",
        "17일, 오라클 주가는 이날 7% 상승했다.",
        "Bloom Energy에게는 승인이 더 중요합니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 7%, 10.5%, 26% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 7%, 10.5%, 26% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "2119377ff1acf3d675a9",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia Could Cover Up to 25% of Losses on Anthropic’s $17 Billion Chip Loan. Its Financing Role Isn’t Over",
      "headlineKo": "Nvidia는 Anthropic의 170억 달러 칩 대출 손실을 최대 25%까지 보상할 수 있습니다. 금융 역할은 끝나지 않았습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=65fcc74d17d09b0f9eb5a89f72525bab00405614f5a12dace0ce76922fc492b5",
        "publishedAt": 1797677446,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Nvidia는 Anthropic의 170억 달러 칩 대출 손실을 최대 25%까지 보상할 수 있습니다.",
        "금융 역할은 끝나지 않았습니다 | TIKR.com 주식 리뷰 Nvidia는 Anthropic의 170억 달러 칩 대출 손실의 최대 25%를 보상할 수 있습니다.",
        "자금 조달 역할은 Wiltone Asuncion에 국한되지 않습니다. • 6분 읽기 검토자: Michael Douglass 최종 업데이트: 2026년 12월 19일 마지막 업데이트 Photo Images의 Jupiterimages 및 Getty Images의 Petrovich9 Canva를 통한 서명 주요 사항 Anthropic이 논의 중입니다."
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 25%, $17 Billion, $17 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 25%, $17 Billion, $17 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "433f77aac4488833aa5d",
      "schemaVersion": 1,
      "eventType": "analyst_target_change",
      "eventLabel": "애널리스트 목표주가 변경",
      "primaryTicker": "NVDA",
      "relatedTickers": [
        "NVDA",
        "SPY"
      ],
      "relatedEntities": [
        {
          "name": "NVIDIA",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "neutral",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Nvidia Stock: $10,000 Invested Today Will Be Worth This Much by Year-End 2027, According to Wall Street",
      "headlineKo": "Nvidia 주식: 월스트리트에 따르면 오늘 투자한 10,000달러는 2027년 말까지 이만큼 가치가 있을 것이라고 합니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=6422ec4fc455808dfc1f423cf09bf001b36752cd38e560113dc09c5ce926a29f",
        "publishedAt": 1797676321,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Nvidia 주식: 월스트리트에 따르면 오늘 투자된 10,000달러의 가치는 2027년 말까지 이만큼 가치가 있을 것입니다 | The Motley Fool 접근성 도움말 ▲ S&P 500 + ---% | ▲ 주식 고문 + ---% The Motley Fool S&P 500에 가입 7,301.33 +1.5% +104.73 DJI 4",
        "CEO Jensen Huang은 Vera Rubin 플랫폼이 Grace Blackwell 아키텍처의 250억 달러에서 기가와트당 400억 달러까지 증가한 Nvidia의 수익 기회를 제공한다고 말합니다.",
        "엔비디아는 조정 수익의 17배로 거래되는데, 이는 2028회계연도까지 수익이 연간 73% 증가할 것으로 예상되는 회사에 비해 매우 낮은 평가입니다."
      ],
      "marketInterpretation": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $40 billion, $25 billion, 17 times — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "NVDA에 대한 목표주가 변경 · 근거 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "증권사가 생각하는 적정 가격을 바꾼 것입니다. 회사가 실제로 그 가격을 보장하는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "목표주가 변경은 애널리스트의 EPS·PER 가정 변화이며 회사 공식 전망과는 구분해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $40 billion, $25 billion, 17 times — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "NVDA의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "목표주가 산식의 EPS",
        "적용 PER 변화",
        "회사 공식 가이던스"
      ]
    },
    {
      "id": "e2a8ded7974f473bce3e",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "PLTR",
      "relatedTickers": [
        "AMD",
        "MU",
        "NVDA",
        "ORCL",
        "PLTR"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "positive",
      "expectedHorizon": "중기 투자 사이클",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Palantir Billionaire Peter Thiel Has 62% of His Portfolio Split Between a Mega-Cap AI Stock and an AI Index Fund",
      "headlineKo": "Palantir의 억만장자 Peter Thiel은 포트폴리오의 62%를 초대형 AI 주식과 AI 인덱스 펀드로 분할했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=d5a15e43ec133fada853f689b48cf65bf7cb4dfa7cc96c4c52963b2a0679f5d4",
        "publishedAt": 1797675421,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "AI 데이터센터·반도체·전력·에너지저장 등으로 자금 공급 범위가 넓어지는 내용입니다.",
        "기사에서 언급된 규모: 39%, 62%, 27%, 1.91%, 35%, 0.03%, 26%, 12%.",
        "대출·투자은행·자본시장 조달 등 여러 방식의 자금 공급이 포함될 수 있습니다."
      ],
      "marketInterpretation": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "aiInference": [
        "이 기사는 PLTR의 사업과 관련된 'Palantir Billionaire Peter Thiel Has 62% of His Portfolio Split Between a Mega-Cap AI Stock and an AI Index Fund' 이슈입니다. 기사에 나온 전망은 아직 회사가 공시한 실적이 아니므로, 뉴스 → 매출·EPS·영업이익률 → 주가 반영 순서로 확인해야 합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI에 돈을 대는 주체가 많아졌다는 뜻입니다.",
        "반도체뿐 아니라 전력·가스·배터리·핵심광물 기업도 수혜를 받을 수 있습니다.",
        "투자금액보다 실제 매출·현금흐름으로 돌아오는지가 더 중요합니다."
      ],
      "whyItMatters": [
        "AI 투자가 빅테크 자체 자금뿐 아니라 금융기관·채권시장까지 동원하는 단계로 확장됐다는 의미입니다.",
        "전력·가스·저장장치·핵심광물처럼 데이터센터 주변 산업으로 수혜 범위가 넓어질 수 있습니다.",
        "반대로 프로젝트 수익성이 낮으면 신용시장 부담과 부채 문제가 함께 커질 수 있습니다."
      ],
      "impacts": [
        {
          "ticker": "NVDA",
          "direction": "긍정",
          "reason": "AI 컴퓨팅 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "AMD",
          "direction": "긍정",
          "reason": "AI 가속기·서버 경쟁 수요 확대 가능성",
          "basis": "analysis"
        },
        {
          "ticker": "MU",
          "direction": "긍정",
          "reason": "AI 서버 메모리 수요와 가격 강세",
          "basis": "analysis"
        },
        {
          "ticker": "ORCL",
          "direction": "혼합",
          "reason": "클라우드 수요와 자본 부담 동시 확대",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 수주·가동 데이터센터",
        "관련 기업 매출·수주잔고",
        "CAPEX 대비 영업현금흐름",
        "금리와 프로젝트 부채 비용"
      ]
    },
    {
      "id": "c2fb3fd92f5f4dff5e7f",
      "schemaVersion": 1,
      "eventType": "dilution_warrant",
      "eventLabel": "워런트·신주·희석 가능성",
      "primaryTicker": "AMD",
      "relatedTickers": [
        "AMD"
      ],
      "relatedEntities": [],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "OpenAI’s IPO Plans Are Good News for AMD. Here’s the Number That Matters",
      "headlineKo": "OpenAI의 IPO 계획은 AMD에게 좋은 소식입니다. 중요한 숫자는 다음과 같습니다",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=d5abc305100e536b5e2a50e9c9f8dfa275bf779ea5baebacef84dcec2810a29b",
        "publishedAt": 1797674375,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "OpenAI의 IPO 계획은 AMD에게 좋은 소식입니다.",
        "중요한 숫자는 다음과 같습니다 | TIKR.com 주식 리뷰 OpenAI의 IPO 계획은 AMD에게 좋은 소식입니다.",
        "중요한 숫자는 다음과 같습니다. Nikko Henson • 5분 읽기 검토자: David Hanson 최종 업데이트: 2026년 12월 19일 Canva를 통한 Alexander의 이미지 주요 내용 AMD(Advanced Micro Devices)는 OpenAI의 잠재적인 2027년 봄 IPO로 이익을 얻을 수 있습니다."
      ],
      "marketInterpretation": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $52.3 billion, $96 billion, 84% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMD의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "AMD에 대한 주식 희석 · 주당가치 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "회사 전체 가치는 같아도 주식 수가 늘면 한 주가 차지하는 몫이 줄 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "신주·워런트는 회사 자금을 늘리지만 기존 주주의 지분과 주당 이익을 희석할 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: $52.3 billion, $96 billion, 84% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "AMD의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "AMD",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "신규 주식 수·행사가격",
        "조달 자금 사용처",
        "완전희석 주식수와 EPS"
      ]
    },
    {
      "id": "751eff1f0c73f1c6f86b",
      "schemaVersion": 1,
      "eventType": "ai_investment_change",
      "eventLabel": "AI·데이터센터 투자 변화",
      "primaryTicker": "SPY",
      "relatedTickers": [
        "QQQ",
        "SPY"
      ],
      "relatedEntities": [],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "S&P 500 On Track For Grim Milestone Last Seen In 1941. 98 Years Of Market History Says Here’s What Happens Next",
      "headlineKo": "S&P 500은 1941년에 마지막으로 목격된 암울한 이정표를 향해 나아가고 있습니다. 98년의 시장 역사에 따르면 다음에 일어날 일은 다음과 같습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=a2cc98fee9246a39e879be656e4b754a951414483ebfb2547401639c5def6776",
        "publishedAt": 1797673796,
        "collectedAt": 1797954082.1271768
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "S&P 500은 1941년에 마지막으로 목격된 암울한 이정표를 향해 가고 있습니다.",
        "98년의 시장 역사를 통해 앞으로 일어날 일은 다음과 같습니다 - 24/7 Wall St.",
        "내용으로 건너뛰기 ❚❚ ● 시장 개시 종료 시 S&P 500 7,310.00 +1.77% Dow Jones 49,618.30 +1.24% Nasdaq 100 27,849.40 +2.17% Russell 2000 2,689.55 +0.80% S&P 500 7,310.00 +1.77% 다우존스 49,618.30 +1.24% 나스닥 100 27,849.40 +2.17% 러셀 20"
      ],
      "marketInterpretation": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.77%, 1.24%, 2.17% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "SPY에 대한 AI 투자 변화 · 수요와 현금 부담 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "AI 투자가 늘면 공급업체에는 주문 기회지만, 투자하는 회사에는 현금 부담이 커질 수 있습니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "AI CAPEX 변화는 반도체·클라우드 수요와 투자 기업의 현금흐름을 서로 다른 방향으로 바꿀 수 있습니다.",
        "이번 기사에서 확인된 구체적 수치: 1.77%, 1.24%, 2.17% — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "SPY의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "SPY",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "실제 CAPEX 집행",
        "공급업체 수주·매출",
        "투자 기업 OCF·FCF·부채"
      ]
    },
    {
      "id": "4986f58c3e004f701425",
      "schemaVersion": 1,
      "eventType": "long_term_supply",
      "eventLabel": "장기 공급계약",
      "primaryTicker": "ORCL",
      "relatedTickers": [
        "ORCL"
      ],
      "relatedEntities": [
        {
          "name": "Oracle",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "medium",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Oracle Has the Most Riding on OpenAI’s IPO. OpenAI Is “About Half of the Backlog”",
      "headlineKo": "Oracle은 OpenAI의 IPO에서 가장 많은 부분을 차지하고 있습니다. OpenAI는 \"백로그의 절반 정도\"",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=3928b2548dc2cd6629d570ddb90f679a7f92ee1a6c3c35e71f60076089c5f5ee",
        "publishedAt": 1797671990,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "Oracle은 OpenAI의 IPO에서 가장 많은 부분을 차지하고 있습니다.",
        "OpenAI는 “백로그의 절반 정도” | TIKR.com 주식 리뷰 Oracle은 OpenAI의 IPO에 가장 많은 관심을 갖고 있습니다.",
        "OpenAI는 \"백로그의 절반 정도\"입니다. Nikko Henson • 6분 읽기 검토자: David Hanson 최종 업데이트 2026년 12월 19일 Canva를 통한 Getty Images의 @gorodenkoff, Canva를 통한 Getty Images의 서명 @DKosig ORCL(Key Takeaways Oracle) 보고서"
      ],
      "marketInterpretation": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $638 billion, 24%, $22.4 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "ORCL에 대한 장기 공급계약 · 매출 가시성 확인 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "오랫동안 공급하기로 한 계약입니다. 계약 기간 전체 금액이 한 번에 매출로 잡히는 것은 아닙니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "장기 계약은 매출 가시성을 높일 수 있지만 최소구매 의무·취소 조건·실제 인식 시점이 확인돼야 합니다.",
        "이번 기사에서 확인된 구체적 수치: $638 billion, 24%, $22.4 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "ORCL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "ORCL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "계약 기간·최소구매 조건",
        "연도별 매출 인식",
        "수주잔고·취소 조건"
      ]
    },
    {
      "id": "0a6f1d7598bcb702aa03",
      "schemaVersion": 1,
      "eventType": "regulatory_legal_export",
      "eventLabel": "규제·소송·수출 제한",
      "primaryTicker": "MRVL",
      "relatedTickers": [
        "LITE",
        "MRVL"
      ],
      "relatedEntities": [
        {
          "name": "Marvell",
          "role": "기사에 직접 언급",
          "verification": "headline_or_analysis"
        }
      ],
      "importance": "high",
      "sourceReliability": {
        "level": "medium",
        "score": 65,
        "kind": "reported",
        "reason": "일반 매체 보도, 회사 공시와 교차확인 필요"
      },
      "direction": "risk",
      "expectedHorizon": "다음 실적까지 확인",
      "impactProbability": "보통",
      "verificationStatus": "needs_confirmation",
      "headline": "Lumentum Soars 20% in a Week, Marvell Up 18%, as China Says Trump Is “Willing to Export More Chips”",
      "headlineKo": "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 일주일 만에 20%, Marvell은 18% 급등했습니다.",
      "source": {
        "name": "Yahoo",
        "url": "https://finnhub.io/api/news?id=67fb8bf00d6321b44d326e14332c0718b4dfe2a13cefb24d10869548bc51d74e",
        "publishedAt": 1797670666,
        "collectedAt": 1797956949.0062695
      },
      "confirmedFacts": [],
      "reportedClaims": [
        "중국이 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말하면서 Lumentum은 일주일 만에 20%, Marvell은 18% 상승 | TIKR.com 주식 리뷰 Lumentum은 일주일 만에 20% 상승, Marvell은 18% 상승, 중국은 트럼프가 \"더 많은 칩을 수출할 의향이 있다\"고 말함 Gian Estrada •",
        "Lumentum의 사업에는 자체 소식이 없었고 가격은 Lumentum 주식 1주당 자사주 4.5주를 지불하는 Marvell의 가격을 따릅니다.",
        "분석가들은 Lumentum의 정규 EPS가 이번 회계연도에 거의 3배로 증가할 것으로 예상하고 있으며 규제 당국이 거래를 차단할 경우 Marvell은 32억 달러의 빚을 지고 있어 주식이 거래를 소유하는 합리적인 방법이 됩니다."
      ],
      "marketInterpretation": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 20%, 18%, $3.2 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MRVL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "aiInference": [
        "MRVL에 대한 규제·법무 · 비선형 위험 뉴스입니다. 현재 확인된 기사 내용이 매출·EPS·영업이익률에 어떤 영향을 주는지 다음 공시와 비교합니다."
      ],
      "unverified": [
        "기사의 계약 금액·워런트 규모·목표주가·거래 수치는 회사 공시 또는 규제기관 원문으로 재확인해야 합니다."
      ],
      "beginnerExplanation": [
        "정부 규칙이나 소송 때문에 팔 수 있는 제품과 지역이 달라질 수 있다는 뜻입니다.",
        "뉴스의 방향과 현재 주가에 이미 반영된 기대는 별개로 봐야 합니다."
      ],
      "whyItMatters": [
        "규제와 수출 제한은 매출 시장·제품 출하·비용을 동시에 바꿀 수 있어 공식 문서의 적용 범위를 확인해야 합니다.",
        "이번 기사에서 확인된 구체적 수치: 20%, 18%, $3.2 billion — 공식 실적·가이던스와 일치하는지 확인이 필요합니다.",
        "MRVL의 다음 공시에서 기사 내용이 실제 숫자로 연결되는지 확인합니다."
      ],
      "impacts": [
        {
          "ticker": "MRVL",
          "direction": "확인 필요",
          "reason": "회사 실적과의 연결고리 확인",
          "basis": "analysis"
        }
      ],
      "watch": [
        "공식 규제 적용일·대상 제품",
        "회사의 매출 영향 추정",
        "대체 제품·지역 판매"
      ]
    }
  ],
  "byTicker": {
    "TSLA": [
      "49f9ff0c71c74ec466e7",
      "6fe78a91e0cfd38c649c",
      "f5f72536473b31c68b96",
      "c9ce5d803a4d173d6969",
      "255aec42b77fcdf069aa",
      "caacd50d88305f4229af",
      "e6ee627e66d6e8c6813e",
      "8afa9f909825f705f718",
      "1522335306989839304c",
      "9633c58e230df5abd7a5",
      "1ff0797afd9e2c680a87",
      "ead215e5a18e508dda8a",
      "c526ac2c8f21bf716cfd",
      "33419d4ee2b416f34015"
    ],
    "GOOGL": [
      "37e57c4cb6c077068c73",
      "e2358929ea5cd7b34360",
      "8ce0de49d46443084aaf",
      "7dcba58ec418e718428b",
      "02bff97eb68d8f70bab4",
      "24b40430b7d9702cd997",
      "94889ab0276c51fe94c6",
      "4b09b00d1b717264cd55",
      "1ba9a4f9680477437931",
      "1d93a9347b6a4d737c3b",
      "78adfdb54288d080f8ba",
      "c9d6f92058300bd55c37",
      "fb34118ca6d26ff9758f",
      "4f7e4d371c33bb54509b",
      "e726b7033e31bc0affdd",
      "b47e106b1ad99c4d5eb9",
      "619aa0c2bf463adda074",
      "03a66da71896f3e03fcf",
      "dfbad32ce0f00d96f013",
      "0d8c43734c5a10a39546",
      "1fab3153a15a0f484af3",
      "0f7cd3e5a9d8aaf68e2b",
      "c1707ace698e34018e8c",
      "4327378c37264aa6a99b",
      "1bc4d929931771c36f2a"
    ],
    "INTC": [
      "37e57c4cb6c077068c73",
      "2067cd0190f93957b0e5",
      "93ac74fe3dec552e70ca",
      "465a1c14c4a5cafe94d8",
      "7c8a6d058bdd155c39b7",
      "cb6d8984bfa805e1b658",
      "82a03b346a69ed117939",
      "ae6933eb8de55b60dad4",
      "812af086737db5e0aced",
      "fb34118ca6d26ff9758f",
      "03ed93ef9a56174b9059"
    ],
    "QQQ": [
      "37e57c4cb6c077068c73",
      "e2358929ea5cd7b34360",
      "93ac74fe3dec552e70ca",
      "b959015c8b6b2a7a6d46",
      "d594968d57f56e34cc99",
      "0d764666d7585ba4d43d",
      "01f83eaa2adf95d62d11",
      "2bdab51083a559fbf4b3",
      "24b40430b7d9702cd997",
      "96621d52c5a4da82eb26",
      "87c4a34e40696fae5bc6",
      "953dbdd930572fd05223",
      "5cb5ef9026ea3bf9f81c",
      "465a1c14c4a5cafe94d8",
      "428145ea7ec42649d373",
      "7c8a6d058bdd155c39b7",
      "7f7fa4b7eb29e2ab2557",
      "cb6d8984bfa805e1b658",
      "a961c9271809c962f922",
      "ab9538bcd3ecbc8b7046",
      "fc9159527f6afc49ea80",
      "6fe78a91e0cfd38c649c",
      "82a03b346a69ed117939",
      "01ee213511c26bfaa6eb",
      "0c3e2c52bf4dc9e78643",
      "6846e17fdcc7e78ed1d8",
      "41bba3f6253cfd348df8",
      "524ec59b86a2e36f44a0",
      "1c7f5d74e2a53034a4eb",
      "2c9c4e79729012762f5e",
      "9c01ac7cb625652d7524",
      "3e7166f2b3632c7b842d",
      "03d4d44d7e23ff4c0932",
      "497e7b7fbf3e2c65e068",
      "e36e63fc8d2a3b3a3bd0",
      "d12eee61d229914ec496",
      "c30a9bccd3498a77745b",
      "fac523a9635f8ec0d7e4",
      "9b2470565a8edb8ba0a1",
      "84b691154950ab86b20d",
      "a6389e2b74ab51e70ff1",
      "fa6b779c0ac50314c5cb",
      "c8489b7c4de0ffb2165d",
      "c9ce5d803a4d173d6969",
      "a19b56b21e745b94d043",
      "26eeeb2191cf53d6e7b2",
      "d94cc648d6826f23b631",
      "9d46093228ccda4a6221",
      "4b09b00d1b717264cd55",
      "1ba9a4f9680477437931",
      "8e810ce36fbb72bf07a8",
      "1d93a9347b6a4d737c3b",
      "812af086737db5e0aced",
      "78adfdb54288d080f8ba",
      "9ec134be1e7d7d0d168e",
      "463348871bacc3d602f3",
      "c9d6f92058300bd55c37",
      "6c7753549919b51fb990",
      "6d9bebb3a462a1a605fd",
      "cc79c210595c66539389",
      "4f7e4d371c33bb54509b",
      "3371ddb6f44af3aebe03",
      "5e836d24b77d3cfc89cc",
      "85cf6a38c36e6979ed1d",
      "a321b66d5a8041422608",
      "e726b7033e31bc0affdd",
      "9374c9e78d2f1c72bdfa",
      "e6ee627e66d6e8c6813e",
      "8afa9f909825f705f718",
      "1522335306989839304c",
      "3b20e30f4d3eee75c712",
      "21ace25c9844492edd31",
      "619aa0c2bf463adda074",
      "500b3c22589facf7e044",
      "b12289f7ebda02373460",
      "aecd5abaceab4cf844d9",
      "7027a57f26626923cfb5",
      "38b9b361f257e2d0dfb6",
      "03a66da71896f3e03fcf",
      "acfb6790b709dea8d0bd",
      "efe522d571022fcda1ca",
      "dfbad32ce0f00d96f013",
      "dfcf9cb4beb389f728df",
      "b88aa25c3ffe0001bce2",
      "b25d74ed79fc37fb6597",
      "ead215e5a18e508dda8a",
      "c526ac2c8f21bf716cfd",
      "3e2ad32c01b33c48b009",
      "80549fe75bc3b6926207",
      "bdc937d31b6f018c7426",
      "33419d4ee2b416f34015",
      "9fb7ef054178aa64399e",
      "948e7ecbbb08ed5efea3",
      "971926284d2cf2649619",
      "c1707ace698e34018e8c",
      "3cb3077f65d58ad4b122",
      "bcc7a0ea0caa751b14d8",
      "7a0d40eb116d785c0479",
      "751eff1f0c73f1c6f86b"
    ],
    "SPY": [
      "37e57c4cb6c077068c73",
      "e2358929ea5cd7b34360",
      "93ac74fe3dec552e70ca",
      "b959015c8b6b2a7a6d46",
      "d594968d57f56e34cc99",
      "0d764666d7585ba4d43d",
      "01f83eaa2adf95d62d11",
      "2bdab51083a559fbf4b3",
      "b7d3da73d30fb0a6b9a0",
      "24b40430b7d9702cd997",
      "96621d52c5a4da82eb26",
      "87c4a34e40696fae5bc6",
      "953dbdd930572fd05223",
      "5cb5ef9026ea3bf9f81c",
      "465a1c14c4a5cafe94d8",
      "428145ea7ec42649d373",
      "7c8a6d058bdd155c39b7",
      "7f7fa4b7eb29e2ab2557",
      "57817b4f15c8a216787a",
      "cb6d8984bfa805e1b658",
      "a961c9271809c962f922",
      "ab9538bcd3ecbc8b7046",
      "fc9159527f6afc49ea80",
      "6fe78a91e0cfd38c649c",
      "82a03b346a69ed117939",
      "01ee213511c26bfaa6eb",
      "0c3e2c52bf4dc9e78643",
      "6846e17fdcc7e78ed1d8",
      "41bba3f6253cfd348df8",
      "524ec59b86a2e36f44a0",
      "1c7f5d74e2a53034a4eb",
      "2c9c4e79729012762f5e",
      "94889ab0276c51fe94c6",
      "9c01ac7cb625652d7524",
      "3e7166f2b3632c7b842d",
      "03d4d44d7e23ff4c0932",
      "497e7b7fbf3e2c65e068",
      "e36e63fc8d2a3b3a3bd0",
      "d12eee61d229914ec496",
      "c30a9bccd3498a77745b",
      "fac523a9635f8ec0d7e4",
      "9b2470565a8edb8ba0a1",
      "84b691154950ab86b20d",
      "a6389e2b74ab51e70ff1",
      "2f6fd5563c53910bd038",
      "fa6b779c0ac50314c5cb",
      "c8489b7c4de0ffb2165d",
      "c9ce5d803a4d173d6969",
      "a19b56b21e745b94d043",
      "26eeeb2191cf53d6e7b2",
      "d94cc648d6826f23b631",
      "9d46093228ccda4a6221",
      "b7df36619af90beb61ae",
      "4b09b00d1b717264cd55",
      "1ba9a4f9680477437931",
      "8e810ce36fbb72bf07a8",
      "ad5d611fc28ce7e3e65e",
      "1d93a9347b6a4d737c3b",
      "812af086737db5e0aced",
      "78adfdb54288d080f8ba",
      "9ec134be1e7d7d0d168e",
      "463348871bacc3d602f3",
      "c9d6f92058300bd55c37",
      "6c7753549919b51fb990",
      "6d9bebb3a462a1a605fd",
      "cc79c210595c66539389",
      "caacd50d88305f4229af",
      "4f7e4d371c33bb54509b",
      "3371ddb6f44af3aebe03",
      "85cf6a38c36e6979ed1d",
      "a321b66d5a8041422608",
      "e726b7033e31bc0affdd",
      "9374c9e78d2f1c72bdfa",
      "e6ee627e66d6e8c6813e",
      "8afa9f909825f705f718",
      "1522335306989839304c",
      "3b20e30f4d3eee75c712",
      "21ace25c9844492edd31",
      "26bca10b82ff7b7e469e",
      "619aa0c2bf463adda074",
      "500b3c22589facf7e044",
      "b12289f7ebda02373460",
      "aecd5abaceab4cf844d9",
      "7027a57f26626923cfb5",
      "38b9b361f257e2d0dfb6",
      "03a66da71896f3e03fcf",
      "acfb6790b709dea8d0bd",
      "efe522d571022fcda1ca",
      "dfbad32ce0f00d96f013",
      "dfcf9cb4beb389f728df",
      "b88aa25c3ffe0001bce2",
      "b25d74ed79fc37fb6597",
      "ead215e5a18e508dda8a",
      "c526ac2c8f21bf716cfd",
      "3e2ad32c01b33c48b009",
      "80549fe75bc3b6926207",
      "2e1d81f7726ceb88bdc3",
      "bdc937d31b6f018c7426",
      "33419d4ee2b416f34015",
      "9fb7ef054178aa64399e",
      "948e7ecbbb08ed5efea3",
      "0c4a01ecaede91f71510",
      "c55fe22c27b6cda5c4c9",
      "971926284d2cf2649619",
      "c1707ace698e34018e8c",
      "3cb3077f65d58ad4b122",
      "bcc7a0ea0caa751b14d8",
      "7a0d40eb116d785c0479",
      "433f77aac4488833aa5d",
      "751eff1f0c73f1c6f86b"
    ],
    "NVDA": [
      "2067cd0190f93957b0e5",
      "3905fe940822fabe53bd",
      "b959015c8b6b2a7a6d46",
      "9e3b5063a890430d3baf",
      "96621d52c5a4da82eb26",
      "c2063293c7df213f739f",
      "3bb14ef7ab02005f6879",
      "32f1f781e9ce7416b4f7",
      "465a1c14c4a5cafe94d8",
      "8b68dfac935e0d75afd6",
      "7c8a6d058bdd155c39b7",
      "48c90717a3ed3d3be4e3",
      "cb6d8984bfa805e1b658",
      "67a76dc585a4c57ec527",
      "fc9159527f6afc49ea80",
      "931b53b0d2126818a6c3",
      "82a03b346a69ed117939",
      "23da9ab86ec599c9154d",
      "03d4d44d7e23ff4c0932",
      "497e7b7fbf3e2c65e068",
      "fa6b779c0ac50314c5cb",
      "44d496d35e18eb434ba7",
      "5df02d29b1972e5c2f60",
      "54d3032da51b60fa57e7",
      "277e3292900d5f5cc0b2",
      "85cf6a38c36e6979ed1d",
      "6b53dd7fee19628d2884",
      "e84737a5f9383622e385",
      "e726b7033e31bc0affdd",
      "9374c9e78d2f1c72bdfa",
      "8afa9f909825f705f718",
      "07422ac28270abec9ab2",
      "5ad56fc4e73f28932da6",
      "87d2736f8e33f178240c",
      "b0cef6b231032ccc0410",
      "14ab80b5aa830e29cb21",
      "0e4b05bfb4796b64c5e0",
      "7027a57f26626923cfb5",
      "38b9b361f257e2d0dfb6",
      "004d53355193a2869778",
      "4f1e279a81ee6d664112",
      "9851190df65c33e41a1c",
      "6132a18552563bdf43a2",
      "be5fb1623edfff2fd858",
      "bdc937d31b6f018c7426",
      "b8b6f686f3a4264cee43",
      "0f7cd3e5a9d8aaf68e2b",
      "b557ef8a1709f38f2f77",
      "0f924330afada7ab4aed",
      "2119377ff1acf3d675a9",
      "433f77aac4488833aa5d",
      "e2a8ded7974f473bce3e"
    ],
    "PLTR": [
      "e2358929ea5cd7b34360",
      "0d764666d7585ba4d43d",
      "96621d52c5a4da82eb26",
      "c2063293c7df213f739f",
      "306bf5f462736618f6e9",
      "fc9159527f6afc49ea80",
      "82a03b346a69ed117939",
      "0c3e2c52bf4dc9e78643",
      "41bba3f6253cfd348df8",
      "23da9ab86ec599c9154d",
      "7616b8bc8be9aec3efb7",
      "84b691154950ab86b20d",
      "78adfdb54288d080f8ba",
      "a321b66d5a8041422608",
      "26d27064a4f517ece74e",
      "e6ee627e66d6e8c6813e",
      "8afa9f909825f705f718",
      "dfcf9cb4beb389f728df",
      "be5fb1623edfff2fd858",
      "e2a8ded7974f473bce3e"
    ],
    "AMZN": [
      "93ac74fe3dec552e70ca",
      "edb02e0f5a77cfb9ed39",
      "3905fe940822fabe53bd",
      "bebf8b2cec432e1df9e8",
      "b7d3da73d30fb0a6b9a0",
      "02bff97eb68d8f70bab4",
      "fc9159527f6afc49ea80",
      "c51c70acd844721052de",
      "52bd9522390fbd73e180",
      "f1fee3a0d9843a467709",
      "9be882619a652be1eb4c",
      "fac523a9635f8ec0d7e4",
      "ad0e2f979e3a88de4a27",
      "9b2470565a8edb8ba0a1",
      "44d496d35e18eb434ba7",
      "c9d6f92058300bd55c37",
      "785b76420964518cbf62",
      "3371ddb6f44af3aebe03",
      "5e836d24b77d3cfc89cc",
      "0c7af9c1f19f176b7417",
      "e726b7033e31bc0affdd",
      "5ad56fc4e73f28932da6",
      "619aa0c2bf463adda074",
      "5254d0c53c58ea2db536",
      "aecd5abaceab4cf844d9",
      "4aab544b15357995f881",
      "2e1d81f7726ceb88bdc3",
      "be5fb1623edfff2fd858",
      "03ed93ef9a56174b9059",
      "8a50a766c23de0bf407a",
      "7a0d40eb116d785c0479"
    ],
    "COHR": [
      "93ac74fe3dec552e70ca",
      "428145ea7ec42649d373",
      "7c8a6d058bdd155c39b7",
      "3e7166f2b3632c7b842d"
    ],
    "VST": [
      "93ac74fe3dec552e70ca",
      "edb02e0f5a77cfb9ed39",
      "bebf8b2cec432e1df9e8",
      "b7d3da73d30fb0a6b9a0",
      "48500ee3aa126481b502",
      "c51c70acd844721052de",
      "52bd9522390fbd73e180",
      "9be882619a652be1eb4c",
      "fac523a9635f8ec0d7e4",
      "ad0e2f979e3a88de4a27",
      "9b2470565a8edb8ba0a1",
      "44d496d35e18eb434ba7",
      "3371ddb6f44af3aebe03",
      "5e836d24b77d3cfc89cc",
      "21ace25c9844492edd31",
      "1d15325494d3bc1f9f07",
      "aecd5abaceab4cf844d9",
      "72eded05a6a8f0d4f4dc",
      "8249b731dfee39daa442",
      "03ed93ef9a56174b9059"
    ],
    "AMD": [
      "3905fe940822fabe53bd",
      "9e3b5063a890430d3baf",
      "5cb5ef9026ea3bf9f81c",
      "3bb14ef7ab02005f6879",
      "32f1f781e9ce7416b4f7",
      "465a1c14c4a5cafe94d8",
      "8b68dfac935e0d75afd6",
      "48c90717a3ed3d3be4e3",
      "cb6d8984bfa805e1b658",
      "67a76dc585a4c57ec527",
      "82a03b346a69ed117939",
      "23da9ab86ec599c9154d",
      "c8489b7c4de0ffb2165d",
      "5df02d29b1972e5c2f60",
      "6b53dd7fee19628d2884",
      "87d2736f8e33f178240c",
      "14ab80b5aa830e29cb21",
      "0e4b05bfb4796b64c5e0",
      "38b9b361f257e2d0dfb6",
      "004d53355193a2869778",
      "9851190df65c33e41a1c",
      "6132a18552563bdf43a2",
      "b8b6f686f3a4264cee43",
      "0f7cd3e5a9d8aaf68e2b",
      "b557ef8a1709f38f2f77",
      "bcc7a0ea0caa751b14d8",
      "0f924330afada7ab4aed",
      "e2a8ded7974f473bce3e",
      "c2fb3fd92f5f4dff5e7f"
    ],
    "MU": [
      "3905fe940822fabe53bd",
      "d594968d57f56e34cc99",
      "9e3b5063a890430d3baf",
      "3bb14ef7ab02005f6879",
      "32f1f781e9ce7416b4f7",
      "465a1c14c4a5cafe94d8",
      "8b68dfac935e0d75afd6",
      "7c8a6d058bdd155c39b7",
      "48c90717a3ed3d3be4e3",
      "67a76dc585a4c57ec527",
      "b0211e14861ab9a1c540",
      "cf45d5fbbdd72f2fd2b9",
      "23da9ab86ec599c9154d",
      "be6c232668ecfabed1c5",
      "e35fa321888c5a6c5060",
      "255aec42b77fcdf069aa",
      "5df02d29b1972e5c2f60",
      "d0d04108957e1d323e3c",
      "ec2afbcb78442c01ba95",
      "8dc2250184467d9e7aac",
      "6b53dd7fee19628d2884",
      "e84737a5f9383622e385",
      "8afa9f909825f705f718",
      "58567eec00b68eea8827",
      "87d2736f8e33f178240c",
      "14ab80b5aa830e29cb21",
      "7e923d9581fa24f6dd88",
      "cde8758f63148d05d988",
      "0e4b05bfb4796b64c5e0",
      "78b20a3c0ffb9c024454",
      "efe522d571022fcda1ca",
      "ab5b66e2e84d017e55ba",
      "9ea5d809b5b96af09f61",
      "6b4d38e604aaaed826df",
      "b4ad5e49bf8447539fc8",
      "9851190df65c33e41a1c",
      "4aab544b15357995f881",
      "6132a18552563bdf43a2",
      "f6db983fc5531c481009",
      "28b72413ec932ea32bf3",
      "65326dccae2ae93f8484",
      "b8b6f686f3a4264cee43",
      "9fb7ef054178aa64399e",
      "827ff2e6333aa2f74807",
      "948e7ecbbb08ed5efea3",
      "0f7cd3e5a9d8aaf68e2b",
      "69b2b984916449d105dc",
      "b557ef8a1709f38f2f77",
      "0f924330afada7ab4aed",
      "ee178929d1eab13c373c",
      "e2a8ded7974f473bce3e"
    ],
    "ORCL": [
      "3905fe940822fabe53bd",
      "01f83eaa2adf95d62d11",
      "9e3b5063a890430d3baf",
      "24b40430b7d9702cd997",
      "3bb14ef7ab02005f6879",
      "8b68dfac935e0d75afd6",
      "48c90717a3ed3d3be4e3",
      "67a76dc585a4c57ec527",
      "2f9e288cefcdd21d6284",
      "2c9c4e79729012762f5e",
      "23da9ab86ec599c9154d",
      "5df02d29b1972e5c2f60",
      "8b0786c79e6c36603859",
      "bfd2f7133d3c31ba8a33",
      "9ec134be1e7d7d0d168e",
      "0c7af9c1f19f176b7417",
      "6b53dd7fee19628d2884",
      "8afa9f909825f705f718",
      "c797587c72c1b88276a0",
      "5ad56fc4e73f28932da6",
      "87d2736f8e33f178240c",
      "14ab80b5aa830e29cb21",
      "51d442ee8a32559bc510",
      "0e4b05bfb4796b64c5e0",
      "1120c34d030d4eddd977",
      "b978389b6f2f02f2408d",
      "9851190df65c33e41a1c",
      "4aab544b15357995f881",
      "6132a18552563bdf43a2",
      "b8b6f686f3a4264cee43",
      "0f7cd3e5a9d8aaf68e2b",
      "971926284d2cf2649619",
      "b557ef8a1709f38f2f77",
      "7a0d40eb116d785c0479",
      "0f924330afada7ab4aed",
      "0aeb2bdd9528c81d9f13",
      "e2a8ded7974f473bce3e",
      "4986f58c3e004f701425"
    ],
    "AAPL": [
      "b959015c8b6b2a7a6d46",
      "9014d320f43c012ba566",
      "c8ef1dbf56b9b08878c2",
      "48c90717a3ed3d3be4e3",
      "01ee213511c26bfaa6eb",
      "cf45d5fbbdd72f2fd2b9",
      "97a717fe7da2770cf99a",
      "4fd4dd6f2f903ec30cd1",
      "87d2736f8e33f178240c",
      "94ab0fac392ddba10ad8",
      "80549fe75bc3b6926207",
      "9bb83a9afa7f61245c8f"
    ],
    "MSFT": [
      "b959015c8b6b2a7a6d46",
      "02bff97eb68d8f70bab4",
      "87c4a34e40696fae5bc6",
      "8c9359a58c4cc0436193",
      "2f3da1058e854413e151",
      "67a76dc585a4c57ec527",
      "a961c9271809c962f922",
      "6fe78a91e0cfd38c649c",
      "573a9d4cf714d7b854ee",
      "b7faa6f702c9c6cb82af",
      "463348871bacc3d602f3",
      "56631b42a64705e3bba9",
      "e84737a5f9383622e385",
      "14ab80b5aa830e29cb21",
      "b27f08f6991d43485411",
      "6132a18552563bdf43a2",
      "9bb83a9afa7f61245c8f",
      "3c7f0f6f133eaeef0962"
    ],
    "META": [
      "2bdab51083a559fbf4b3",
      "8c9359a58c4cc0436193",
      "693002f1174bf22a79b2",
      "2f3da1058e854413e151",
      "94889ab0276c51fe94c6",
      "c5efeac0a3158e2ddf4d",
      "e726b7033e31bc0affdd",
      "21ace25c9844492edd31",
      "8249b731dfee39daa442",
      "be5fb1623edfff2fd858",
      "b8b6f686f3a4264cee43",
      "1bc4d929931771c36f2a"
    ],
    "AVGO": [
      "9e3b5063a890430d3baf",
      "7f7fa4b7eb29e2ab2557",
      "fa6b779c0ac50314c5cb",
      "8e810ce36fbb72bf07a8",
      "6d9bebb3a462a1a605fd",
      "0c7af9c1f19f176b7417",
      "e84737a5f9383622e385",
      "b0cef6b231032ccc0410"
    ],
    "QCOM": [
      "b1ed0fd239d3149e9033"
    ],
    "LITE": [
      "953dbdd930572fd05223",
      "972f7b057029221a8881",
      "0a6f1d7598bcb702aa03"
    ],
    "ASML": [
      "55a77063b29a77d93224",
      "cb6d8984bfa805e1b658",
      "8796d62dde81f9630d29",
      "9d46093228ccda4a6221"
    ],
    "AMAT": [
      "5cb5ef9026ea3bf9f81c",
      "cb6d8984bfa805e1b658",
      "e36e63fc8d2a3b3a3bd0",
      "8796d62dde81f9630d29"
    ],
    "TSM": [
      "3bb14ef7ab02005f6879",
      "ab9538bcd3ecbc8b7046",
      "8796d62dde81f9630d29",
      "9c83825160a0a7a65acc",
      "b12289f7ebda02373460",
      "3e2ad32c01b33c48b009"
    ],
    "ANET": [
      "428145ea7ec42649d373",
      "0112ba6257b945804105",
      "2f3da1058e854413e151",
      "c30a9bccd3498a77745b",
      "4b09b00d1b717264cd55"
    ],
    "SNDK": [
      "7c8a6d058bdd155c39b7",
      "171e4a3095f9cfadf7c6",
      "6846e17fdcc7e78ed1d8",
      "cc484a183933849535fc",
      "d0d04108957e1d323e3c",
      "98874f78354a3c1237b8",
      "7e923d9581fa24f6dd88",
      "b88aa25c3ffe0001bce2",
      "28b72413ec932ea32bf3",
      "948e7ecbbb08ed5efea3",
      "82aa6c3ac1c98729c0de"
    ],
    "MRVL": [
      "972f7b057029221a8881",
      "a6389e2b74ab51e70ff1",
      "5fb4ce6d8c94d75e2a47",
      "0a6f1d7598bcb702aa03"
    ],
    "KLAC": [
      "cb6d8984bfa805e1b658",
      "8796d62dde81f9630d29"
    ],
    "LRCX": [
      "cb6d8984bfa805e1b658",
      "8796d62dde81f9630d29",
      "cde8758f63148d05d988"
    ],
    "BE": [
      "1c7f5d74e2a53034a4eb",
      "b7df36619af90beb61ae"
    ],
    "CRM": [
      "c30a9bccd3498a77745b",
      "b27f08f6991d43485411"
    ],
    "CEG": [
      "2f6fd5563c53910bd038",
      "b5b491105e66ee47f36d",
      "21ace25c9844492edd31"
    ],
    "VRT": [
      "a19b56b21e745b94d043"
    ],
    "GEV": [
      "1ba9a4f9680477437931"
    ],
    "PWR": [
      "ad5d611fc28ce7e3e65e",
      "0d552497bbfa68f6a965"
    ],
    "ARM": [
      "cc79c210595c66539389",
      "6b53dd7fee19628d2884",
      "acfb6790b709dea8d0bd",
      "004d53355193a2869778"
    ],
    "ETN": [
      "3cb3077f65d58ad4b122"
    ]
  }
};
