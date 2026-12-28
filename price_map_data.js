const PRICE_MAP_DATA = {
  "_meta": {
    "title": "WO17 가격지도(price_map) - 화면용 production 데이터",
    "as_of": "2026-12-29",
    "input_snapshot_hash": "bc1fb9668465efc50ceb50ec1b305e2c072722350044343f6f66cb43b01ba659",
    "generated_by": "price_map_engine.py write_price_map_data_js()",
    "session_date": "2026-12-28",
    "session_date_source": "daily_run_arg(확정 종가 거래일)",
    "fxRates": {
      "EURUSD": {
        "rate": 1.0672,
        "asOf": "2026-12-28",
        "source": "Yahoo Finance chart API(query1.finance.yahoo.com)"
      },
      "TWDUSD": {
        "rate": 0.0303,
        "asOf": "2026-12-28",
        "source": "Yahoo Finance chart API(query1.finance.yahoo.com)"
      }
    },
    "ttmEpsRule": {
      "mode": "verified_quarterly_sum",
      "status": "applied",
      "quarterly_sum_count": 32,
      "fair_changed": [
        "SNDK",
        "WDC",
        "ANET",
        "HUBB",
        "VRT",
        "PWR",
        "COHR",
        "ORCL",
        "TSLA"
      ]
    },
    "dataDeficitCap": [],
    "dataDeficitGuardError": null,
    "pendingEpsHold": [],
    "pendingEpsHoldError": null,
    "corpSplits": {
      "SNDK": [
        [
          "2026-11-20",
          8
        ]
      ],
      "KLAC": [
        [
          "2026-06-12",
          10
        ]
      ]
    },
    "biasFixModes": {
      "fair_basis": "ex_capped_growth_floor",
      "low_conf_cap": "on",
      "sector_per": "trimmed_mean"
    },
    "ruleVersion": {
      "pm": "p-dfcc2d029abe",
      "codeFiles": {
        "_wo17_2_cyclical_runner.js": "f0db1bcc2836",
        "_wo17_2_extracted_funcs.js": "a159285c6986",
        "_wo17_5_next_earnings.js": "5e695b0640ae"
      },
      "settings": {
        "price_map_assumptions.json": "abed5c1b2ae8",
        "peer_groups.json": "d8434df52810",
        "one_off_items.json": "f4f5d32d5e6c",
        "fiscal_period_map.json": null
      },
      "computedAt": "2026-12-29T06:29:23"
    },
    "note": "142 엔진(computePriceValidity/pvIntegratedAction)과 완전히 독립된 산출물 - 기존 판정 로직을 전혀 안 건드림.",
    "riskOverlay": {
      "version": "v4(P0-29)",
      "resolutionsFrom": "final_opinion_current.json",
      "resolutionsMd5": "49cf6e792911",
      "source": "risk_events_by_id_v2.json",
      "sourceMd5": "90c06bfc1793",
      "registry": "sec_filings_cache.json",
      "registryMd5": "26f965aa17ed",
      "fields": "bizRiskBadge·bizRiskDetail = 엔진 재무 위험(그대로) / disclosureRisk* = 공시 위험(매 실행 재구성) / displayRiskBadge = 둘 중 하나",
      "isolation": "격리 후보 - 운영 미반영"
    },
    "opinionPipeline": {
      "runId": "20261229T062923-78ff9a",
      "engineMd5": "dcb444605530",
      "sessionDate": "2026-12-28",
      "opinionMd5": "49cf6e792911",
      "opinionContentSha256": "02a6df4bc6209b22567ff3bb1f6b67149aa6da3fb13d13483ce29e48f947a826",
      "mode": "A",
      "formsExt": "ok",
      "overlay": "ok",
      "watch": "ok",
      "finalOpinion": "ok 49cf6e792911",
      "at": "2026-12-29T06:29:25+09:00"
    },
    "opinionBundle": {
      "bundleVersion": "P0-34c-GPT",
      "pilotTickers": [
        "AMZN",
        "NVDA"
      ],
      "finalOpinionSourceMd5": "49cf6e792911",
      "finalOpinion": {
        "_meta": {
          "title": "검토 세션 종합 의견 v3.7 — AMZN·NVDA",
          "author": "검토 세션(클로드)",
          "version": "v3.7",
          "opinionDate": "2026-12-16",
          "priceDate": "2026-12-15",
          "rule": "claude/CLAUDE_OPINION_RULE_V2_NO_HOLD_20261216.md (v2.1: 가격 조건과 위험 조건 분리)",
          "estimatesVersion": "2026-12-15 조회 컨센서스(AMZN FY2026 12.80/54명·FY2027 10.69/59명, NVDA FY2027 9.65·FY2028 16.62)",
          "riskEventsVersion": "risk_events_by_id_v2.json 90c06bfc1793",
          "staleRule": {
            "priceOnly": "매 종가마다 priceZones로 행동을 다시 매기고 괴리율·시나리오 수익률을 재계산(경계를 넘으면 ±10% 미만이어도 즉시 반영)",
            "companyInfo": "새 10-Q/10-K(sec_filings_cache) · 컨센서스 EPS 값 변경(estimatesSnapshot과 비교, ±3% 초과) · 위험 사건 상태 변경 · 주식 분할 → 기존 의견을 '과거 의견(작성일)'으로 표시하고, 오늘 가격 평가(priceZones)와 현재 위험은 함께 표시. 검토 세션 재검토 대상 목록에 올림",
            "failure": "자동 갱신 실패 시 실패 사실과 마지막 정상 분석 시각 표시"
          },
          "note": "finalOpinion·시나리오는 검토 세션만 작성. 개발은 표시·만료 판정만. 비중(1/3, 2/3)은 목표 비중 기준 판단 규칙이며 통계 검증값이 아님. 시나리오의 FY2028 이후(AMZN)·FY2029(NVDA) 값은 애널리스트 전망이 아니라 자체 가정.",
          "evalPoints": {
            "T1": "2027-12-15",
            "T2": "2028-12-15",
            "rule": "평가 시점 T의 NTM EPS = 엔진과 같은 365일 날짜가중. AMZN T1 = FY2027×16/365 + FY2028×349/365, T2 = FY2028×16/365 + FY2029×349/365. NVDA(결산 1/31 표기 기준) T1 = FY2028×47/365 + FY2029×318/365, T2 = FY2029×47/365 + FY2030×318/365. 계절성은 반영 안 한 근사."
          },
          "estimatesSnapshot": {
            "AMZN": {
              "FY2026": 12.8,
              "FY2027": 10.69,
              "asOf": "2026-12-15"
            },
            "NVDA": {
              "FY2027": 9.65,
              "FY2028": 16.62,
              "asOf": "2026-12-15"
            }
          },
          "zoneRule": "구간은 반올림 전 값으로 계산 후 센트 단위 한 번만 반올림. 경계 포함: AMZN p≥240.38 부담 대기 / 209.02<p<240.38 대기 / 177.67<p≤209.02 분할매수 1/3 / p≤177.67 분할매수 2/3. NVDA p>129.13 대기 / p≤129.13 분할매수(1/3 상한). 각 가격은 정확히 한 구간.",
          "verifiedBy": "GPT 14:32 독립 산술 검산(v3) 반영",
          "changes_v3_2": "gapReference 숫자 필드 추가(문자열 파싱 대신 사용), NVDA 가격 조건 $98.38~$129.13로 판정 숫자와 통일, AMZN 읽는 법 +4%→+3.22% 정정, AMZN headline $209.02 표기",
          "changes_v3_3": "의견 작성 당시 검토한 공시 접수번호 목록(baselineAccessions) 고정. 감시 기준선은 이 목록만 사용(나중 수집 목록으로 재구성 금지)",
          "baselineSource": "운영 sec_filings_cache.json(md5 d882a9acaafc, 2026-12-16 15:5x 조회)의 AMZN·NVDA 전체 접수번호 — 검토 세션이 카드·위험 원장(P0-25 risk_events) 작성 때 반영한 공시. NT 10-Q 0001045810-26-000095(12/04)는 수집기에 없어 수동 포함",
          "changes_v3_4": "설명 문장에서 현재가에 따라 변하는 수익률·괴리 숫자 제거(표가 현재가로 재계산). 가격에 의존하는 고정 숫자는 '12/15 종가 기준' 표시. 판단·가격 구간·시나리오 값 변경 없음",
          "analysisAsOf": "2026-12-15 종가",
          "changes_v3_5": "가격 상태를 말하는 설명 문장에 분석 기준일(12/15 종가) 표시. 현재 판단·구간은 화면이 현재가로 자동 계산. 판단·가격 구간·시나리오 값·감시 기준선 변경 없음",
          "changes_v3_6": "NVDA 가격 조건 이름 '1/3 안에서 지금 매수' → '1/3 한도 안에서 매수'('지금'은 현재가 상태를 단정). 그 밖의 값 변경 없음 / 설명 문장 '현재가 대비 수익률은 표 참조' → '기준 종가 대비 …'(표 제목과 같은 말)",
          "changes_v3_7": "engineNote(엔진 판단과 행동 비교 문장)에 작성 시점·기준일 표시. finalOpinion은 작성 시점 의견(현재 행동은 priceZones로 계산). 그 밖의 값 변경 없음"
        },
        "tickers": {
          "AMZN": {
            "price": 250.87,
            "latestFiling": "10-Q 0001018724-26-000040 (2026-09-30 분기)",
            "finalOpinion": "대기",
            "headline": "(12/15 종가 기준) 비교 기업보다 비쌌고, AI 설비투자로 현금이 빠져나가는 중. $209.02 이하부터 분할매수.",
            "priceConditions": [
              {
                "label": "1차 분할매수(목표 비중 1/3)",
                "price": "≤ $209.02",
                "basis": "NTM EPS 10.78 × 피어 P/NTM 중간값 19.40 = 209.02"
              },
              {
                "label": "2차(2/3까지)",
                "price": "≤ $177.67",
                "basis": "기준가 −15% (177.67)"
              },
              {
                "label": "부담 구간",
                "price": "≥ $240.38",
                "basis": "기준가 +15% (240.38)"
              }
            ],
            "riskConditions": [
              {
                "label": "비중 상한 2/3",
                "condition": "TTM FCF 마이너스(최근 4분기 −$46.9B)인 동안",
                "lift": "TTM FCF 플러스 전환 확인 → 상한 해제. 단, 그 시점 EPS·피어 배수로 기준가를 다시 계산하고 새 기준가 이하에서만 나머지 매수(가격 무관 매수 없음)"
              }
            ],
            "sizeGuide": "FCF 마이너스 동안 최대 2/3 (판단 규칙, 미검증)",
            "requiredEarnings": "(12/15 종가 $250.87 기준) 피어 배수 19.4배로 설명하려면 EPS $12.93 필요 — FY2027 전망 $10.69보다 21% 높음",
            "declineCause": "10/1→12/15 AMZN +1.1%, QQQ −15.6%. 시장보다 약 20% 잘 버팀 — 가격 하락 문제 아님(상대수익률 계산, 원인 분해 아님)",
            "scenarios": {
              "basis": "T1·T2 시점 NTM(날짜가중) EPS × 배수. 출발점 FY2027 컨센서스 10.69057. FY2028 이후는 자체 가정",
              "rows": [
                {
                  "case": "보수",
                  "assume": "EPS 연 +5%, 배수 17.5",
                  "y1": {
                    "eps": 11.2,
                    "price": 196.03,
                    "ret": "-21.86%"
                  },
                  "y2": {
                    "eps": 11.76,
                    "price": 205.83,
                    "ret": "-17.95%"
                  }
                },
                {
                  "case": "기본",
                  "assume": "EPS 연 +12%, 배수 19.4",
                  "y1": {
                    "eps": 11.92,
                    "price": 231.19,
                    "ret": "-7.84%"
                  },
                  "y2": {
                    "eps": 13.35,
                    "price": 258.94,
                    "ret": "+3.22%"
                  }
                },
                {
                  "case": "낙관",
                  "assume": "EPS 연 +20%, 배수 23.3",
                  "y1": {
                    "eps": 12.74,
                    "price": 296.72,
                    "ret": "+18.28%"
                  },
                  "y2": {
                    "eps": 15.28,
                    "price": 356.07,
                    "ret": "+41.93%"
                  }
                }
              ],
              "read": "(12/15 종가 기준) 기본 가정에서는 2년 기대수익이 거의 없었음 — 그 가격은 낙관 가정이 맞아야 의미 있는 수익. 기준 종가 대비 수익률은 표 참조",
              "assumptionWhy": [
                "보수 +5%: 설비투자 급증(분기 39.5B→77.3B)에 따른 감가상각이 AWS 성장을 상쇄",
                "기본 +12%: 자체 가정. 참고로 외부 자료(stockanalysis 12/14) 조정 기준 2026 $9.60 → 2027 $10.93은 +13.85%. 우리 자료(12.80 → 10.69, −16.45%)와 회계 기준이 같은지 원문 미확인이라 컨센서스 성장률로 표시하지 않음",
                "낙관 +20%: AWS 매출 +39%(3분기)가 이익으로 전환되는 경우",
                "배수: 보수 17.5(피어 중간값 −10%) / 기본 19.4(피어 중간값) / 낙관 23.3(현재 자기 배수 유지)"
              ],
              "stress": "더 나쁜 경우 예시(손실 한도 아님): EPS −10%(9.62) × 15배 = $144.32"
            },
            "changeConditions": [
              "2월 실적: 분기 FCF 부호, 2027 EPS 전망 방향, 순부채 증가(9/30 +$80.2B 금융리스 포함)",
              "EPS 전망이 올라 기준가가 그때 주가 근처로 오면 분할매수로 변경",
              "가격이 $209 이하로 오면 1차 분할매수"
            ],
            "engineNote": "(12/16 작성 시점 비교, 이후 가격 변화로 달라질 수 있음) 엔진 가격 판단 '분할매수'(적정가 320.72 = 과거 PER 51.5×TTM·PEG 상한 30 포함 후보 중앙값)는 참고. 종합 의견과 다름.",
            "priceZones": [
              {
                "cond": "p>=240.38",
                "action": "대기",
                "label": "부담 구간"
              },
              {
                "cond": "209.02<p<240.38",
                "action": "대기",
                "label": "평균 위쪽"
              },
              {
                "cond": "177.67<p<=209.02",
                "action": "분할매수",
                "size": "목표 비중 1/3",
                "label": "1차"
              },
              {
                "cond": "p<=177.67",
                "action": "분할매수",
                "size": "목표 비중 2/3(FCF 마이너스 상한)",
                "label": "2차"
              }
            ],
            "resolutionPolicy": "NT는 같은 회사·같은 보고기간 10-Q/10-K 접수로 자동 해소. 내부통제·재작성·조사 사건은 검토 세션이 공시 원문을 읽고 resolutions에 근거(원문 인용·접수번호·섹션·주체·판정)를 기록해야 해소. 키워드는 보조 검사",
            "resolutions": [],
            "priceZonesSource": "기준가 209.024358 = NTM 10.7770884 × 피어 중간값 19.3952533 / ×0.85 = 177.6707 / ×1.15 = 240.3780",
            "gapReference": {
              "value": 209.024358,
              "label": "기준가",
              "text": "기준가 $209.02 대비"
            },
            "baselineAccessions": [
              "0001018724-26-000040",
              "0001104659-26-134848"
            ],
            "filingsReviewedThrough": "2026-12-04"
          },
          "NVDA": {
            "price": 119.22,
            "latestFiling": "10-Q 0001045810-26-000101 (2026-10-25 분기)",
            "finalOpinion": "분할매수",
            "headline": "(12/15 종가 기준) 주가는 네 가지 계산 조합 중 가장 낮은 칸 안. 회계 신뢰성 사건이 열려 있어 목표 비중 1/3까지만.",
            "priceConditions": [
              {
                "label": "1/3 한도 안에서 매수",
                "price": "$98.38 ~ $129.13",
                "basis": "주당 매출 14.96(최근 4분기 ÷ 희석 24,186M) × 이익률 35.8%(FY19~26 중간값) × 피어 배수 18.37~24.11. 네 조합 중 가장 낮은 칸이며, 모든 하방 시나리오의 바닥은 아님"
              },
              {
                "label": "$98.38 아래",
                "price": "< $98.38",
                "basis": "1/3을 아직 다 못 채웠으면 채움. 가격이 내려가도 1/3 상한은 풀리지 않음"
              }
            ],
            "riskConditions": [
              {
                "label": "비중 상한 1/3",
                "condition": "회계 신뢰성 사건 열림(독립 조사, 중대한 약점 2건, 공시통제 비효과, 과거 결론 신뢰 불가)",
                "lift": "① 중대한 약점이 경영진·감사인 문구로 해소 확인 ② 독립 조사가 재작성 없이 종결 공시 — 둘 다 되면 상한 해제. 해제 시점 가격으로 다시 평가한 뒤 비중 확대(자동 확대 없음)"
              },
              {
                "label": "중대 사건",
                "condition": "재작성 또는 감사인 사임 공시",
                "lift": "보유자 비중 축소 / 미보유자 신규 진입 대기 — 검토 세션이 사건 확인 후 결정"
              }
            ],
            "sizeGuide": "회계 신뢰성 사건 열림 → 최대 1/3 (판단 규칙, 미검증)",
            "requiredEarnings": "(12/15 종가 $119.22 기준) 피어 배수 21.24배를 적용하면 그 가격을 설명하는 EPS는 $5.61 — FY2028 컨센서스 $16.62보다 훨씬 낮음(배수 선택에 따른 계산이며 시장 참여자의 실제 기대를 뜻하지 않음)",
            "declineCause": "10/1→12/15 NVDA −48%, 반도체(SOXX) −33.2%, QQQ −15.6%. 업종 하락을 빼고도 SOXX 대비 약 −22% 더 떨어짐 — 같은 기간 독립 조사(11/12)·공시 지연(12/4)·내부통제 약점 공시(12/4~12/9). 상대수익률 계산이며 원인별 정확한 분해는 아님",
            "scenarios": {
              "basis": "T1·T2 시점 NTM(날짜가중, 결산 1/31 표기 기준) EPS × 배수. FY2029 이후 컨센서스 없음 → 자체 가정",
              "assumptionWhy": [
                "보수: 매출이 최근 4분기 수준(주당 14.96)에서 멈추고 이익률 35.8%(FY19~26 중간값) — EPS 5.36 유지",
                "기본: FY2028 매출 컨센서스 $725.8B(주당 30.01) × 이익률 35.8% = 10.74, 이후 연 +10%(+72% 성장한 해 다음이라 둔화 가정)",
                "낙관: FY2028 EPS 컨센서스 16.62, 이후 연 +15%",
                "배수: 피어(MRVL 18.37 ~ AMD 24.11) 하단/중간 21.24/상단"
              ],
              "rows": [
                {
                  "case": "보수",
                  "assume": "매출 멈춤·이익률 35.8%·배수 18.37",
                  "y1": {
                    "eps": 5.36,
                    "price": 98.38,
                    "ret": "-17.48%"
                  },
                  "y2": {
                    "eps": 5.36,
                    "price": 98.38,
                    "ret": "-17.48%"
                  }
                },
                {
                  "case": "기본",
                  "assume": "FY2028 매출 전망 × 35.8%(10.74) 후 연 +10%·배수 21.24",
                  "y1": {
                    "eps": 11.68,
                    "price": 248.07,
                    "ret": "+108.08%"
                  },
                  "y2": {
                    "eps": 12.85,
                    "price": 272.87,
                    "ret": "+128.88%"
                  }
                },
                {
                  "case": "낙관",
                  "assume": "FY2028 EPS 전망 16.62 후 연 +15%·배수 24.11",
                  "y1": {
                    "eps": 18.79,
                    "price": 453.07,
                    "ret": "+280.03%"
                  },
                  "y2": {
                    "eps": 21.61,
                    "price": 521.04,
                    "ret": "+337.04%"
                  }
                }
              ],
              "stress": "더 나쁜 경우 예시(손실 한도 아님): 보수 EPS 5.36 × 12배 = $64.27. 실적 하향과 배수 축소가 함께 오면 보수 시나리오보다 크게 내려갈 수 있음",
              "read": "범위가 매우 넓음. 숫자를 믿을 수 있으면 기대수익이 크고, 성장이 멈추면 손실, 배수까지 줄면 손실이 더 커짐. 회계 신뢰성이 이 차이를 가르므로 비중을 제한(기준 종가 대비 수익률은 표 참조)"
            },
            "changeConditions": [
              "재작성·감사인 사임 → 보유자 비중 축소 / 미보유자 대기(검토 세션 확인 후)",
              "중대한 약점 해소 + 조사 종결(재작성 없음) → 상한 해제 후 가격 재평가",
              "다음 두세 분기 매출이 전망(FY2028 $726B) 경로를 벗어나면 기본 시나리오를 보수 쪽으로 재평가"
            ],
            "engineNote": "(12/16 작성 시점 비교, 이후 가격 변화로 달라질 수 있음) 엔진 가격 판단 '분할매수 · 모델 점검 필요'와 행동은 같음. 정규화 후보 적정가 413.66은 판정에 쓰지 않음.",
            "priceZones": [
              {
                "cond": "p>129.13",
                "action": "대기",
                "label": "네 조합 중 가장 낮은 칸 위"
              },
              {
                "cond": "p<=129.13",
                "action": "분할매수",
                "size": "목표 비중 1/3(회계 위험 상한, 가격으로 안 풀림)",
                "label": "가장 낮은 칸 안·아래"
              }
            ],
            "resolutionPolicy": "NT는 같은 회사·같은 보고기간 10-Q/10-K 접수로 자동 해소. 내부통제·재작성·조사 사건은 검토 세션이 공시 원문을 읽고 resolutions에 근거(원문 인용·접수번호·섹션·주체·판정)를 기록해야 해소. 키워드는 보조 검사",
            "resolutions": [],
            "priceZonesSource": "14.96 × 0.358 × 24.11 = 129.1254 / × 18.37 = 98.3838",
            "gapReference": {
              "value": 129.1254448,
              "label": "매수 구간 상단",
              "text": "매수 구간 상단 $129.13(네 조합 중 가장 낮은 칸 상단) 대비 — 적정가가 아님"
            },
            "baselineAccessions": [
              "0001045810-26-000075",
              "0001045810-26-000082",
              "0001045810-26-000088",
              "0001045810-26-000090",
              "0001045810-26-000095",
              "0001045810-26-000100",
              "0001045810-26-000101"
            ],
            "filingsReviewedThrough": "2026-12-09"
          }
        }
      },
      "validation": {
        "AMZN": {
          "ok": true,
          "errors": []
        },
        "NVDA": {
          "ok": true,
          "errors": []
        }
      },
      "secFilingsIndex": {
        "_meta": {
          "source": "sec_filings_cache.json",
          "sourceMd5": "26f965aa17ed",
          "generatedAt": "2026-12-29T06:29:24+09:00",
          "forms": [
            "10-Q",
            "10-K",
            "10-Q/A",
            "10-K/A",
            "NT 10-Q",
            "NT 10-K",
            "8-K"
          ]
        },
        "tickers": {
          "AMZN": [
            {
              "form": "10-Q",
              "accessionNumber": "0001018724-26-000040",
              "filingDate": "2026-10-30",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001104659-26-134848",
              "filingDate": "2026-12-04",
              "reportDate": "2026-12-01",
              "items": [
                "8.01",
                "9.01"
              ]
            }
          ],
          "NVDA": [
            {
              "form": "10-Q",
              "accessionNumber": "0001045810-26-000075",
              "filingDate": "2026-08-26",
              "reportDate": "2026-07-26"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001045810-26-000088",
              "filingDate": "2026-11-17",
              "reportDate": "2026-11-17",
              "items": [
                "2.02",
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001045810-26-000090",
              "filingDate": "2026-11-23",
              "reportDate": "2026-11-22",
              "items": [
                "5.02",
                "9.01"
              ]
            },
            {
              "form": "NT 10-Q",
              "accessionNumber": "0001045810-26-000095",
              "filingDate": "2026-12-04",
              "reportDate": "2026-12-04"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001045810-26-000100",
              "filingDate": "2026-12-09",
              "reportDate": "2026-12-07",
              "items": [
                "5.02"
              ]
            },
            {
              "form": "10-Q",
              "accessionNumber": "0001045810-26-000101",
              "filingDate": "2026-12-09",
              "reportDate": "2026-10-25"
            }
          ],
          "MSFT": [
            {
              "form": "10-Q",
              "accessionNumber": "0001193125-26-436133",
              "filingDate": "2026-10-28",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-492053",
              "filingDate": "2026-12-09",
              "reportDate": "2026-12-08",
              "items": null
            }
          ],
          "GOOGL": [
            {
              "form": "10-Q",
              "accessionNumber": "0001652044-26-000084",
              "filingDate": "2026-10-29",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-475973",
              "filingDate": "2026-11-24",
              "reportDate": "2026-11-24",
              "items": [
                "8.01",
                "9.01"
              ]
            }
          ],
          "META": [
            {
              "form": "10-Q",
              "accessionNumber": "0001628280-26-066773",
              "filingDate": "2026-10-22",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-075541",
              "filingDate": "2026-11-23",
              "reportDate": "2026-11-18",
              "items": [
                "8.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-077948",
              "filingDate": "2026-12-08",
              "reportDate": "2026-12-03",
              "items": [
                "5.02"
              ]
            }
          ],
          "AAPL": [
            {
              "form": "10-K",
              "accessionNumber": "0000320193-26-000026",
              "filingDate": "2026-11-03",
              "reportDate": "2026-09-26"
            }
          ],
          "TSLA": [
            {
              "form": "10-Q",
              "accessionNumber": "0001628280-26-066775",
              "filingDate": "2026-10-22",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-077324",
              "filingDate": "2026-12-04",
              "reportDate": "2026-12-03",
              "items": null
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-077532",
              "filingDate": "2026-12-07",
              "reportDate": "2026-12-07",
              "items": [
                "8.01"
              ]
            }
          ],
          "ORCL": [
            {
              "form": "10-Q",
              "accessionNumber": "0001193125-26-389274",
              "filingDate": "2026-09-11",
              "reportDate": "2026-08-31"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-470351",
              "filingDate": "2026-11-20",
              "reportDate": "2026-11-18",
              "items": null
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-495937",
              "filingDate": "2026-12-14",
              "reportDate": "2026-12-14",
              "items": [
                "2.02",
                "8.01",
                "9.01"
              ]
            },
            {
              "form": "10-Q",
              "accessionNumber": "0001193125-26-497485",
              "filingDate": "2026-12-15",
              "reportDate": "2026-11-30"
            }
          ],
          "CRM": [
            {
              "form": "10-Q",
              "accessionNumber": "0001108524-26-000190",
              "filingDate": "2026-08-27",
              "reportDate": "2026-07-31"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001108524-26-000258",
              "filingDate": "2026-12-02",
              "reportDate": "2026-12-02",
              "items": [
                "2.02",
                "9.01"
              ]
            },
            {
              "form": "10-Q",
              "accessionNumber": "0001108524-26-000260",
              "filingDate": "2026-12-03",
              "reportDate": "2026-10-31"
            }
          ],
          "PLTR": [
            {
              "form": "10-Q",
              "accessionNumber": "0001321655-26-000048",
              "filingDate": "2026-11-03",
              "reportDate": "2026-09-30"
            }
          ],
          "AMD": [
            {
              "form": "10-Q",
              "accessionNumber": "0000002488-26-000191",
              "filingDate": "2026-11-04",
              "reportDate": "2026-09-26"
            },
            {
              "form": "8-K",
              "accessionNumber": "0000002488-26-000218",
              "filingDate": "2026-11-20",
              "reportDate": "2026-11-18",
              "items": [
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0000002488-26-000223",
              "filingDate": "2026-12-08",
              "reportDate": "2026-12-02",
              "items": [
                "5.02"
              ]
            }
          ],
          "AVGO": [
            {
              "form": "10-Q",
              "accessionNumber": "0001730168-26-000080",
              "filingDate": "2026-09-10",
              "reportDate": "2026-08-02"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001730168-26-000089",
              "filingDate": "2026-12-09",
              "reportDate": "2026-12-09",
              "items": [
                "2.02",
                "8.01",
                "9.01"
              ]
            },
            {
              "form": "10-K",
              "accessionNumber": "0001730168-26-000094",
              "filingDate": "2026-12-16",
              "reportDate": "2026-11-01"
            }
          ],
          "QCOM": [
            {
              "form": "10-K",
              "accessionNumber": "0000804328-26-000128",
              "filingDate": "2026-11-04",
              "reportDate": "2026-09-27"
            },
            {
              "form": "8-K",
              "accessionNumber": "0000804328-26-000138",
              "filingDate": "2026-11-24",
              "reportDate": "2026-11-20",
              "items": [
                "5.02",
                "9.01"
              ]
            }
          ],
          "ARM": [],
          "MRVL": [
            {
              "form": "10-Q",
              "accessionNumber": "0001835632-26-000025",
              "filingDate": "2026-08-28",
              "reportDate": "2026-08-01"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001104659-26-133339",
              "filingDate": "2026-12-01",
              "reportDate": "2026-12-01",
              "items": [
                "2.02",
                "9.01"
              ]
            },
            {
              "form": "10-Q",
              "accessionNumber": "0001835632-26-000034",
              "filingDate": "2026-12-01",
              "reportDate": "2026-10-31"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-078397",
              "filingDate": "2026-12-10",
              "reportDate": "2026-12-10",
              "items": [
                "8.01",
                "9.01"
              ]
            }
          ],
          "INTC": [
            {
              "form": "10-Q",
              "accessionNumber": "0000050863-26-000191",
              "filingDate": "2026-10-30",
              "reportDate": "2026-09-26"
            }
          ],
          "TSM": [],
          "ASML": [],
          "AMAT": [
            {
              "form": "10-K",
              "accessionNumber": "0001628280-26-078645",
              "filingDate": "2026-12-11",
              "reportDate": "2026-10-25"
            }
          ],
          "LRCX": [
            {
              "form": "10-Q",
              "accessionNumber": "0000707549-26-000054",
              "filingDate": "2026-10-22",
              "reportDate": "2026-09-27"
            }
          ],
          "KLAC": [
            {
              "form": "10-Q",
              "accessionNumber": "0000319201-26-000034",
              "filingDate": "2026-10-29",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-501779",
              "filingDate": "2026-12-18",
              "reportDate": "2026-12-17",
              "items": [
                "5.02"
              ]
            }
          ],
          "MU": [
            {
              "form": "10-K",
              "accessionNumber": "0000723125-26-000023",
              "filingDate": "2026-10-09",
              "reportDate": "2026-09-03"
            },
            {
              "form": "8-K",
              "accessionNumber": "0000723125-26-000042",
              "filingDate": "2026-12-17",
              "reportDate": "2026-12-17",
              "items": [
                "2.02",
                "9.01"
              ]
            },
            {
              "form": "10-Q",
              "accessionNumber": "0000723125-26-000044",
              "filingDate": "2026-12-18",
              "reportDate": "2026-12-03"
            }
          ],
          "SNDK": [
            {
              "form": "10-Q",
              "accessionNumber": "0001628280-26-068601",
              "filingDate": "2026-10-30",
              "reportDate": "2026-10-02"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-074848",
              "filingDate": "2026-11-18",
              "reportDate": "2026-11-17",
              "items": null
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-075127",
              "filingDate": "2026-11-19",
              "reportDate": "2026-11-19",
              "items": [
                "9.01"
              ]
            }
          ],
          "WDC": [
            {
              "form": "10-Q",
              "accessionNumber": "0001628280-26-066933",
              "filingDate": "2026-10-23",
              "reportDate": "2026-10-02"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-463554",
              "filingDate": "2026-11-16",
              "reportDate": "2026-11-13",
              "items": [
                "1.01",
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-075289",
              "filingDate": "2026-11-20",
              "reportDate": "2026-11-20",
              "items": null
            }
          ],
          "ANET": [
            {
              "form": "10-Q",
              "accessionNumber": "0001596532-26-000254",
              "filingDate": "2026-11-04",
              "reportDate": "2026-09-30"
            }
          ],
          "COHR": [
            {
              "form": "10-Q",
              "accessionNumber": "0000820318-26-000023",
              "filingDate": "2026-11-04",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-467737",
              "filingDate": "2026-11-19",
              "reportDate": "2026-11-18",
              "items": [
                "7.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-470356",
              "filingDate": "2026-11-20",
              "reportDate": "2026-11-18",
              "items": null
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-489658",
              "filingDate": "2026-12-07",
              "reportDate": "2026-12-01",
              "items": [
                "5.02"
              ]
            }
          ],
          "LITE": [
            {
              "form": "10-Q",
              "accessionNumber": "0001628280-26-069615",
              "filingDate": "2026-11-03",
              "reportDate": "2026-09-26"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-075535",
              "filingDate": "2026-11-23",
              "reportDate": "2026-11-18",
              "items": [
                "9.01"
              ]
            }
          ],
          "GEV": [
            {
              "form": "10-Q",
              "accessionNumber": "0001996810-26-000163",
              "filingDate": "2026-10-28",
              "reportDate": "2026-09-30"
            }
          ],
          "CEG": [
            {
              "form": "10-Q",
              "accessionNumber": "0001868275-26-000119",
              "filingDate": "2026-11-09",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001868275-26-000125",
              "filingDate": "2026-12-09",
              "reportDate": "2026-12-09",
              "items": [
                "5.02",
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001868275-26-000134",
              "filingDate": "2026-12-22",
              "reportDate": "2026-12-22",
              "items": [
                "8.01"
              ]
            }
          ],
          "VST": [
            {
              "form": "10-Q",
              "accessionNumber": "0001692819-26-000025",
              "filingDate": "2026-11-09",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001140361-26-044139",
              "filingDate": "2026-11-16",
              "reportDate": "2026-11-16",
              "items": [
                "7.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001140361-26-048913",
              "filingDate": "2026-12-21",
              "reportDate": "2026-12-21",
              "items": [
                "7.01",
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001140361-26-049274",
              "filingDate": "2026-12-22",
              "reportDate": "2026-12-22",
              "items": [
                "8.01"
              ]
            }
          ],
          "ETN": [
            {
              "form": "10-Q",
              "accessionNumber": "0001551182-26-000040",
              "filingDate": "2026-11-03",
              "reportDate": "2026-09-30"
            }
          ],
          "PWR": [
            {
              "form": "10-Q",
              "accessionNumber": "0001050915-26-000041",
              "filingDate": "2026-10-29",
              "reportDate": "2026-09-30"
            }
          ],
          "HUBB": [
            {
              "form": "10-Q",
              "accessionNumber": "0001628280-26-067729",
              "filingDate": "2026-10-28",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-488507",
              "filingDate": "2026-12-04",
              "reportDate": "2026-12-02",
              "items": [
                "5.02",
                "7.01",
                "9.01"
              ]
            }
          ],
          "VRT": [
            {
              "form": "10-Q",
              "accessionNumber": "0001628280-26-067893",
              "filingDate": "2026-10-28",
              "reportDate": "2026-09-30"
            }
          ],
          "MOD": [
            {
              "form": "10-Q",
              "accessionNumber": "0001104659-26-122523",
              "filingDate": "2026-11-04",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001104659-26-128553",
              "filingDate": "2026-11-16",
              "reportDate": "2026-11-13",
              "items": [
                "7.01",
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001104659-26-129392",
              "filingDate": "2026-11-18",
              "reportDate": "2026-11-13",
              "items": [
                "7.01",
                "8.01",
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001104659-26-135799",
              "filingDate": "2026-12-09",
              "reportDate": "2026-12-08",
              "items": [
                "1.01",
                "5.02",
                "8.01",
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001104659-26-139115",
              "filingDate": "2026-12-18",
              "reportDate": "2026-12-16",
              "items": [
                "5.02",
                "9.01"
              ]
            }
          ],
          "STX": [
            {
              "form": "10-Q",
              "accessionNumber": "0001137789-26-000309",
              "filingDate": "2026-10-29",
              "reportDate": "2026-10-02"
            }
          ],
          "EME": [
            {
              "form": "10-Q",
              "accessionNumber": "0000105634-26-000130",
              "filingDate": "2026-10-29",
              "reportDate": "2026-09-30"
            }
          ],
          "FIX": [
            {
              "form": "10-Q",
              "accessionNumber": "0001104659-26-118159",
              "filingDate": "2026-10-22",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001104659-26-129104",
              "filingDate": "2026-11-17",
              "reportDate": "2026-11-16",
              "items": [
                "8.01",
                "9.01"
              ]
            }
          ],
          "SBGSY": [],
          "BE": [
            {
              "form": "10-Q",
              "accessionNumber": "0001628280-26-066931",
              "filingDate": "2026-10-22",
              "reportDate": "2026-09-30"
            }
          ]
        }
      },
      "watch": {
        "_meta": {
          "generatedAt": "2026-12-29T06:29:24+09:00",
          "runId": "20261229T062923-78ff9a",
          "opinion": "final_opinion_current.json",
          "opinionMd5": "49cf6e792911",
          "analysisDate": "2026-12-16",
          "inputs": {
            "opinionMd5": "49cf6e792911",
            "priceMapEngineMd5": "dcb444605530",
            "priceMapMd5": "de5c8e27e438",
            "sessionDate": "2026-12-28",
            "overlayStatus": "ok"
          },
          "ntAmendMonitoring": "NT·정정 공시 감시 연결됨(SEC 실조회, 2026-12-29 06:29)",
          "formsExtStage": "ok",
          "classes": {
            "A": "전제 훼손",
            "B": "기업 정보 변경",
            "C": "참고 공시(상태 불변)"
          },
          "isolation": "격리 후보 - 운영 미반영"
        },
        "tickers": {
          "AMZN": {
            "runId": "20261229T062923-78ff9a",
            "status": "ok",
            "items": [],
            "failures": [],
            "analysisDate": "2026-12-16",
            "checkedAt": "2026-12-29T06:29:24+09:00",
            "lastOkCheckAt": "2026-12-29T06:29:24+09:00",
            "split": null,
            "splitUnknown": [],
            "priceBasis": {
              "close": 274.04,
              "sessionDate": "2026-12-28",
              "source": "price_map_data.js currentPrice + _meta.session_date(정기 실행 확정 종가)",
              "prevSessionDate": "2026-12-24",
              "prevCloseRaw": 274.21,
              "prevClose": 274.21,
              "prevUnit": "같은 단위(사이에 분할 없음)"
            },
            "detail": {
              "baselineCount": 2,
              "baselineFrom": "의견 파일 baselineAccessions (검토 기준 2026-12-04까지)",
              "eps": [
                {
                  "fy": "FY2026",
                  "snapshot": 12.8,
                  "current": 12.79863,
                  "chgPct": -0.011,
                  "endDate": "2026-12-31",
                  "exactDateBaseline": false
                },
                {
                  "fy": "FY2027",
                  "snapshot": 10.69,
                  "current": 10.69616,
                  "chgPct": 0.058,
                  "endDate": "2027-12-31",
                  "exactDateBaseline": false
                }
              ],
              "plannedEvents": [],
              "formsExtFetch": {
                "status": "ok",
                "reason": null,
                "lastOkAt": "2026-12-29T06:29:23+09:00",
                "mode": "fetch"
              }
            }
          },
          "NVDA": {
            "runId": "20261229T062923-78ff9a",
            "status": "ok",
            "items": [],
            "failures": [],
            "analysisDate": "2026-12-16",
            "checkedAt": "2026-12-29T06:29:24+09:00",
            "lastOkCheckAt": "2026-12-29T06:29:24+09:00",
            "split": null,
            "splitUnknown": [],
            "priceBasis": {
              "close": 141.85,
              "sessionDate": "2026-12-28",
              "source": "price_map_data.js currentPrice + _meta.session_date(정기 실행 확정 종가)",
              "prevSessionDate": "2026-12-24",
              "prevCloseRaw": 141.83,
              "prevClose": 141.83,
              "prevUnit": "같은 단위(사이에 분할 없음)"
            },
            "detail": {
              "baselineCount": 7,
              "baselineFrom": "의견 파일 baselineAccessions (검토 기준 2026-12-09까지)",
              "eps": [
                {
                  "fy": "FY2027",
                  "snapshot": 9.65,
                  "current": 9.65313,
                  "chgPct": 0.032,
                  "endDate": "2027-01-31",
                  "exactDateBaseline": false
                },
                {
                  "fy": "FY2028",
                  "snapshot": 16.62,
                  "current": 16.64063,
                  "chgPct": 0.124,
                  "endDate": "2028-01-31",
                  "exactDateBaseline": false
                }
              ],
              "plannedEvents": [],
              "formsExtFetch": {
                "status": "ok",
                "reason": null,
                "lastOkAt": "2026-12-29T06:29:24+09:00",
                "mode": "fetch"
              }
            }
          }
        }
      },
      "pilotRegistry": {
        "status": "ok",
        "targets": [
          "AMZN",
          "NVDA"
        ],
        "reason": null,
        "detail": "",
        "html": {
          "ok": true,
          "htmlMd5": "c76be6bc4e07",
          "approved": [
            "c76be6bc4e07"
          ],
          "reason": null
        }
      },
      "computed": {
        "_meta": {
          "liveCodeMd5": "18049b17a271",
          "screenPilot": [
            "AMZN",
            "NVDA"
          ],
          "registry": {
            "status": "ok",
            "targets": [
              "AMZN",
              "NVDA"
            ],
            "reason": null,
            "detail": "",
            "html": {
              "ok": true,
              "htmlMd5": "c76be6bc4e07",
              "approved": [
                "c76be6bc4e07"
              ],
              "reason": null
            }
          },
          "bundlePilot": [
            "AMZN",
            "NVDA"
          ],
          "pilotListMismatch": false,
          "runId": "20261229T062923-78ff9a",
          "sessionDate": "2026-12-28",
          "opinionMd5": "49cf6e792911",
          "opinionDate": "2026-12-16",
          "bundleWhy": null,
          "htmlMd5": "c76be6bc4e07",
          "screenContract": "P0-34c-GPT-20261222-1",
          "riskLedger": {
            "schema": 1,
            "initialized": true,
            "runId": "20261229T062923-78ff9a",
            "sessionDate": "2026-12-28",
            "tickers": {
              "AMZN": {
                "open": {},
                "resolved": {},
                "lastConfirmedSession": "2026-12-28",
                "lastConfirmedAt": "2026-12-29T06:29:25+09:00",
                "lastKnownCap": "없음"
              },
              "NVDA": {
                "open": {
                  "NVDA-E01": {
                    "eventId": "NVDA-E01",
                    "type": "INVESTIGATION",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-28",
                    "lastConfirmedAt": "2026-12-29T06:29:25+09:00",
                    "runId": "20261229T062923-78ff9a",
                    "sourceMd5": "90c06bfc1793",
                    "accession": "0001045810-26-000101"
                  },
                  "NVDA-E02": {
                    "eventId": "NVDA-E02",
                    "type": "DC_NOT_EFFECTIVE",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-28",
                    "lastConfirmedAt": "2026-12-29T06:29:25+09:00",
                    "runId": "20261229T062923-78ff9a",
                    "sourceMd5": "90c06bfc1793",
                    "accession": "0001045810-26-000101"
                  },
                  "NVDA-E03": {
                    "eventId": "NVDA-E03",
                    "type": "MATERIAL_WEAKNESS",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-28",
                    "lastConfirmedAt": "2026-12-29T06:29:25+09:00",
                    "runId": "20261229T062923-78ff9a",
                    "sourceMd5": "90c06bfc1793",
                    "accession": "0001045810-26-000101"
                  },
                  "NVDA-E04": {
                    "eventId": "NVDA-E04",
                    "type": "NON_RELIANCE",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-28",
                    "lastConfirmedAt": "2026-12-29T06:29:25+09:00",
                    "runId": "20261229T062923-78ff9a",
                    "sourceMd5": "90c06bfc1793",
                    "accession": "0001045810-26-000101"
                  }
                },
                "resolved": {
                  "NVDA-E07": {
                    "eventId": "NVDA-E07",
                    "type": "NT_UNRESOLVED",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-28",
                    "lastConfirmedAt": "2026-12-29T06:29:25+09:00",
                    "runId": "20261229T062923-78ff9a",
                    "sourceMd5": "90c06bfc1793",
                    "resolutionCheck": "같은 회사·같은 보고기간(2026-10-25) 10-Q 접수 확인(0001045810-26-000101, 2026-12-09 > 2026-12-04 사건 공시 중 해소 문서 제외 최근일) - NT는 해당 공시 접수 자체가 해소 근거",
                    "accession": "0001045810-26-000101",
                    "wasOpen": false
                  }
                },
                "lastConfirmedSession": "2026-12-28",
                "lastConfirmedAt": "2026-12-29T06:29:25+09:00",
                "lastKnownCap": "1/3"
              }
            }
          },
          "riskAssessment": {
            "AMZN": {
              "runId": "20261229T062923-78ff9a",
              "sessionDate": "2026-12-28",
              "cap": "",
              "effectiveCap": null,
              "openIds": [],
              "lastConfirmedSession": "2026-12-28",
              "lastConfirmedAt": "2026-12-29T06:29:25+09:00",
              "why": null,
              "status": "none"
            },
            "NVDA": {
              "runId": "20261229T062923-78ff9a",
              "sessionDate": "2026-12-28",
              "cap": "1/3(회계 위험: NVDA-E01,NVDA-E02,NVDA-E03,NVDA-E04)",
              "effectiveCap": "1/3",
              "openIds": [
                "NVDA-E01",
                "NVDA-E02",
                "NVDA-E03",
                "NVDA-E04"
              ],
              "lastConfirmedSession": "2026-12-28",
              "lastConfirmedAt": "2026-12-29T06:29:25+09:00",
              "why": null,
              "status": "open"
            }
          }
        },
        "tickers": {
          "AMZN": {
            "ticker": "AMZN",
            "sessionDate": "2026-12-28",
            "runId": "20261229T062923-78ff9a",
            "opinionMd5": "49cf6e792911",
            "opinionDate": "2026-12-16",
            "riskCap": "",
            "riskCapWhy": null,
            "riskCapEvents": [],
            "state": "정상",
            "action": "대기",
            "zoneAction": "대기",
            "zoneCond": "p>=240.38",
            "zoneLabel": "부담 구간",
            "sizeStep": "",
            "display": "대기",
            "close": 274.04,
            "splitRatio": 1,
            "why": null,
            "prevSessionDate": "2026-12-24",
            "prevCloseRaw": 274.21,
            "prevClose": 274.21,
            "prevUnit": "같은 단위(사이에 분할 없음)",
            "unitChangedSincePrev": false,
            "watchStatus": "ok",
            "watchFailures": [],
            "watchItems": []
          },
          "NVDA": {
            "ticker": "NVDA",
            "sessionDate": "2026-12-28",
            "runId": "20261229T062923-78ff9a",
            "opinionMd5": "49cf6e792911",
            "opinionDate": "2026-12-16",
            "riskCap": "1/3(회계 위험: NVDA-E01,NVDA-E02,NVDA-E03,NVDA-E04)",
            "riskCapWhy": null,
            "riskCapEvents": [
              "NVDA-E01",
              "NVDA-E02",
              "NVDA-E03",
              "NVDA-E04"
            ],
            "state": "정상",
            "action": "대기",
            "zoneAction": "대기",
            "zoneCond": "p>129.13",
            "zoneLabel": "네 조합 중 가장 낮은 칸 위",
            "sizeStep": "",
            "display": "대기",
            "close": 141.85,
            "splitRatio": 1,
            "why": null,
            "prevSessionDate": "2026-12-24",
            "prevCloseRaw": 141.83,
            "prevClose": 141.83,
            "prevUnit": "같은 단위(사이에 분할 없음)",
            "unitChangedSincePrev": false,
            "watchStatus": "ok",
            "watchFailures": [],
            "watchItems": []
          }
        }
      }
    }
  },
  "tickers": {
    "AMAT": {
      "ticker": "AMAT",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "분할매수",
        "lastQuarter": "2026-10-31",
        "approvedThrough": "2026-07-26",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 303.989990234375,
      "fairPrice": 518.4756058270849,
      "ratio": 0.5863149332733655,
      "bandAggressiveLe": 414.78048466166797,
      "bandDcaHigh": 466.62804524437644,
      "bandFairHigh": 570.3231664097934,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±47% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 50.4% · 2027-10-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 21.66318284232996,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 25.59516,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 25.59516,
        "peers": [
          {
            "ticker": "LRCX",
            "per": 22.60512
          },
          {
            "ticker": "KLAC",
            "per": 25.59516
          },
          {
            "ticker": "ASML",
            "per": 30.59394
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 20.25678315068493,
      "ttmEps": 12.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 13.09494536705285,
        "peTTM": 23.2143,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-01-25",
          "2026-04-26",
          "2026-07-26",
          "2026-10-31"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 12.62,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-07-26)",
          "역산 주식수 일관(±0.4%)",
          "공시 주식수 대조 +1.7%"
        ],
        "gapPct": 3.76343397030785,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 273.3893674702041,
        "fairHistProxy": 367.17425877331044,
        "proxyPer": 18.125990491283677,
        "trailingPer": 21.66318284232996,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-25",
        "latestOfficialSource": "10-K 2026-12-11",
        "valuationActualPeriodEnd": "2026-10-31",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-10-31",
          "eps": "반영",
          "revenue": "결측",
          "cashflow": "결측",
          "fcfProxy": false
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6230011895829218,
        "candSpread": 2.2228497770191438,
        "fairAltExCappedGrowth": 395.9324866486445,
        "fairAltGapPct": -23.635271901164312,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.59516,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 273.3893674702041,
          "per": 21.66318284232996,
          "eps": 12.62,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 518.4756058270849,
          "per": 25.59516,
          "eps": 20.25678315068493,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 607.7034945205479,
          "per": 30,
          "eps": 20.25678315068493,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 516.1978539706356,
          "newFairPrice": 516.5774792800438,
          "changePct": 0.07354259737581027,
          "epsEffect": 0.3796253094081412,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 20.1678->20.1826(적정PER 25.60배 유지 가정 시 +0.38) + 적정PER 25.60->25.60배(EPS 20.1826 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 516.5774792800438,
          "newFairPrice": 516.9571045894521,
          "changePct": 0.07348855198592798,
          "epsEffect": 0.3796253094083231,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 20.1826->20.1975(적정PER 25.60배 유지 가정 시 +0.38) + 적정PER 25.60->25.60배(EPS 20.1975 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 516.9571045894521,
          "newFairPrice": 518.4756058270849,
          "changePct": 0.2937383438880731,
          "epsEffect": 1.5185012376328377,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 20.1975->20.2568(적정PER 25.60배 유지 가정 시 +1.52) + 적정PER 25.60->25.60배(EPS 20.2568 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LRCX": {
      "ticker": "LRCX",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 185.92999267578125,
      "fairPrice": 279.1013871938039,
      "ratio": 0.6661736602071211,
      "bandAggressiveLe": 223.2811097550431,
      "bandDcaHigh": 251.1912484744235,
      "bandFairHigh": 307.0115259131843,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±44% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 65.9% · 2027-06-30 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 23.421686011624622,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 25.59516,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 25.59516,
        "peers": [
          {
            "ticker": "AMAT",
            "per": 20.81932
          },
          {
            "ticker": "KLAC",
            "per": 25.59516
          },
          {
            "ticker": "ASML",
            "per": 30.59394
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 10.904459561643836,
      "ttmEps": 6.71,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 7.024310722748115,
        "peTTM": 26.4695,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-28",
          "2026-03-29",
          "2026-06-28",
          "2026-09-27"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 6.71,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-27)",
          "역산 주식수 일관(±0.6%)",
          "공시 주식수 대조 +0.6%"
        ],
        "gapPct": 4.684213453772212,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 157.15951313800122,
        "fairHistProxy": 209.91167469545366,
        "proxyPer": 19.250075944507394,
        "trailingPer": 23.421686011624622,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-27",
        "latestOfficialSource": "10-Q 2026-10-22",
        "valuationActualPeriodEnd": "2026-09-27",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-27",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6153445718302498,
        "candSpread": 2.0815398337487854,
        "fairAltExCappedGrowth": 218.13045016590254,
        "fairAltGapPct": -21.845443923058696,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.59516,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 157.15951313800122,
          "per": 23.421686011624622,
          "eps": 6.71,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 279.1013871938039,
          "per": 25.59516,
          "eps": 10.904459561643836,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 327.1337868493151,
          "per": 30,
          "eps": 10.904459561643836,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 278.04622006104984,
          "newFairPrice": 278.7402191503233,
          "changePct": 0.24959846212657802,
          "epsEffect": 0.6939990892734169,
          "perEffect": 3.869029103186707e-14,
          "otherEffect": 0,
          "note": "EPS 10.8632->10.8903(적정PER 25.60배 유지 가정 시 +0.69) + 적정PER 25.60->25.60배(EPS 10.8903 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 278.7402191503233,
          "newFairPrice": 278.9137368041918,
          "changePct": 0.06225066995979851,
          "epsEffect": 0.17351765386851056,
          "perEffect": -3.871437599724381e-14,
          "otherEffect": 0,
          "note": "EPS 10.8903->10.8971(적정PER 25.60배 유지 가정 시 +0.17) + 적정PER 25.60->25.60배(EPS 10.8971 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 278.9137368041918,
          "newFairPrice": 279.1013871938039,
          "changePct": 0.067279005961555,
          "epsEffect": 0.18765038961207514,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.8971->10.9045(적정PER 25.60배 유지 가정 시 +0.19) + 적정PER 25.60->25.60배(EPS 10.9045 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "KLAC": {
      "ticker": "KLAC",
      "asOf": "2026-12-29",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "관망(적정가 근처)",
        "chosenAction": "관망(적정가 근처)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 1,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 141.75999450683594,
      "fairPrice": 144.8443055596537,
      "ratio": 0.9787060247836427,
      "bandAggressiveLe": 115.87544444772296,
      "bandDcaHigh": 130.35987500368833,
      "bandFairHigh": 159.32873611561908,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±33%",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 53.5% · 2027-06-30 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 24.249066143849046,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 22.60512,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 22.60512,
        "peers": [
          {
            "ticker": "AMAT",
            "per": 20.81932
          },
          {
            "ticker": "LRCX",
            "per": 22.60512
          },
          {
            "ticker": "ASML",
            "per": 30.59394
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 6.407588438356164,
      "ttmEps": 4,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.127673539527831,
        "peTTM": 34.3438,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 4,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.7%)",
          "공시 주식수 대조 +0.7%"
        ],
        "gapPct": 3.191838488195775,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 96.99626457539618,
        "fairHistProxy": 153.09401349633686,
        "proxyPer": 23.892610296239997,
        "trailingPer": 24.249066143849046,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-29",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6242598191943458,
        "candSpread": 1.9818047013683133,
        "fairAltExCappedGrowth": 120.92028506752493,
        "fairAltGapPct": -16.517059748873407,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 22.60512,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 96.99626457539618,
          "per": 24.249066143849046,
          "eps": 4,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 144.8443055596537,
          "per": 22.60512,
          "eps": 6.407588438356164,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 192.22765315068494,
          "per": 30,
          "eps": 6.407588438356164,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 144.36917442589808,
          "newFairPrice": 144.4483629481907,
          "changePct": 0.05485140620046777,
          "epsEffect": 0.07918852229261744,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.3866->6.3901(적정PER 22.61배 유지 가정 시 +0.08) + 적정PER 22.61->22.61배(EPS 6.3901 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 144.4483629481907,
          "newFairPrice": 144.52755147048327,
          "changePct": 0.05482133592679436,
          "epsEffect": 0.07918852229259736,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.3901->6.3936(적정PER 22.61배 유지 가정 시 +0.08) + 적정PER 22.61->22.61배(EPS 6.3936 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 144.52755147048327,
          "newFairPrice": 144.8443055596537,
          "changePct": 0.21916519441976898,
          "epsEffect": 0.31675408917040954,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.3936->6.4076(적정PER 22.61배 유지 가정 시 +0.32) + 적정PER 22.61->22.61배(EPS 6.4076 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ASML": {
      "ticker": "ASML",
      "asOf": "2026-12-29",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 1402.1099853515625,
      "fairPrice": 1287.1690781787615,
      "ratio": 1.0892974428312348,
      "bandAggressiveLe": 1029.7352625430092,
      "bandDcaHigh": 1158.4521703608855,
      "bandFairHigh": 1415.8859859966378,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: ADR 통화환산 적용(EUR->USD); WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": 34.10063896490935,
        "historicalPerYearsUsed": 4,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 22.60512,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 22.60512,
        "peers": [
          {
            "ticker": "AMAT",
            "per": 20.81932
          },
          {
            "ticker": "LRCX",
            "per": 22.60512
          },
          {
            "ticker": "KLAC",
            "per": 25.59516
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 56.94148397260274,
      "ttmEps": 37.352,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 30.06632482703704,
        "peTTM": 46.6339,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": 37.352,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-30)",
          "역산 주식수 일관(±0.8%)",
          "EUR35.00(보통주1주) x ADR비율1 x EURUSD=X(1.0672) = $37.35(ADR 1주)"
        ],
        "gapPct": -19.505448631834867,
        "gapPrevPct": 2.2616805040210464,
        "gapCause": "period",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1273.727066617294,
        "fairHistProxy": 1496.5581511975413,
        "proxyPer": 26.28238758086471,
        "trailingPer": 34.10063896490935,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": null,
        "latestOfficialSource": null,
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": null,
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": false
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6559716641380794,
        "candSpread": 1.3411385876526591,
        "fairAltExCappedGrowth": 1280.4480723980278,
        "fairAltGapPct": -0.5221540739809738,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 22.60512,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 1273.727066617294,
          "per": 34.10063896490935,
          "eps": 37.352,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 1287.1690781787615,
          "per": 22.60512,
          "eps": 56.94148397260274,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1708.244519178082,
          "per": 30,
          "eps": 56.94148397260274,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.51배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "ADR 통화환산 적용(EUR->USD)",
        "WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 1281.3840192206465,
          "newFairPrice": 1282.3481957136655,
          "changePct": 0.07524492880795342,
          "epsEffect": 0.9641764930190809,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 56.6856->56.7282(적정PER 22.61배 유지 가정 시 +0.96) + 적정PER 22.61->22.61배(EPS 56.7282 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 1282.3481957136655,
          "newFairPrice": 1283.3123722066848,
          "changePct": 0.07518835338499474,
          "epsEffect": 0.9641764930192416,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 56.7282->56.7709(적정PER 22.61배 유지 가정 시 +0.96) + 적정PER 22.61->22.61배(EPS 56.7709 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 1283.3123722066848,
          "newFairPrice": 1287.1690781787615,
          "changePct": 0.300527451897392,
          "epsEffect": 3.8567059720768055,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 56.7709->56.9415(적정PER 22.61배 유지 가정 시 +3.86) + 적정PER 22.61->22.61배(EPS 56.9415 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MU": {
      "ticker": "MU",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "분할매수",
        "lastQuarter": "2026-12-03",
        "approvedThrough": "2026-09-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 746.260009765625,
      "fairPrice": 1199.1295597858652,
      "ratio": 0.6223347624746141,
      "bandAggressiveLe": 959.3036478286922,
      "bandDcaHigh": 1079.2166038072787,
      "bandFairHigh": 1319.0425157644518,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: 경기순환형(WO8-B 최종본, 39종목 적용) - 정상화 EPS 사용(과거PER 후보 포함); 경기순환형(item2)인데 비교군 정상화 EPS 유효 비교군 부족 - 업종PER 후보를 비움(forwardPE 기준으로 섞어 쓰지 않음, 원래 forwardPE 기준 업종PER None는 참고용으로만 보관) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 하향 수정이 상향보다 많음(방향은 혼조)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "stockType": "경기순환형",
      "stockTypeReason": "(A) EPS 30%+·매출 5%+ 동반 감소 2회(2019→2020 EPS -57%·매출 -8%, 2022→2023 EPS -169%·매출 -49%, 기준 2회 이상)",
      "candidates": {
        "historicalPer": 14.394941218632205,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "정상화 EPS",
        "sectorPer": null,
        "sectorPerValidPeers": 1,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS(또는 정상화 EPS)"
      },
      "sectorPeerDisplay": {
        "basis": "normalized_eps",
        "medianPer": null,
        "peers": [
          {
            "ticker": "STX",
            "per": 51.97706788749699
          }
        ],
        "excluded": [
          {
            "ticker": "SNDK",
            "reason": "정상화 EPS 산출 제한(종목 고유 5년 중앙값 PER(perMedian5Y) 미확보 - 평균 기반(avgPe3Y)은 트로프 연도 왜곡 위험이 커 대체하지 않고 산출 제한)"
          },
          {
            "ticker": "WDC",
            "reason": "정상화 EPS 산출 제한(순이익률 계산 가능 연도 1개(3개 미만) - 정상화 모델 산출 제한)"
          }
        ],
        "note": "업종 비교 불가(정상화 비교군 부족) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)"
      },
      "epsUsedForCandidates": 54.021,
      "ttmEps": 110.8,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 73.77318298129869,
        "peTTM": 10.1156,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-02-26",
          "2026-05-28",
          "2026-09-03",
          "2026-12-03"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 110.8,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-03)",
          "역산 주식수 일관(±0.4%)",
          "공시 주식수 대조 +1.4%"
        ],
        "gapPct": -33.41770489052465,
        "gapPrevPct": -0.5886228523127701,
        "gapCause": "period",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 188.6075787671233,
        "normalized_eps": 54.021,
        "change_pct": -71.35799083307222,
        "fair_without_normalization": 3626.5934250190735,
        "basis_without_normalization": "적정가 후보 2개 평균",
        "candidates_without_normalization": [
          {
            "candidate": "historical_per",
            "fairPrice": 1594.9594870244482,
            "per": 14.394941218632205,
            "eps": 110.8,
            "epsBasis": "TTM EPS"
          },
          {
            "candidate": "growth_per_peg",
            "fairPrice": 5658.227363013699,
            "per": 30,
            "eps": 188.6075787671233,
            "epsBasis": "NTM EPS"
          }
        ],
        "note": "표시 전용 참고값 - 정상화 EPS 대신 NTM EPS, 정상화 기준 업종PER 대신 forwardPE 기준 업종PER, 과거PER 후보는 TTM EPS. 판정·행동에 쓰지 않음."
      },
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 777.6291195717304,
        "fairHistProxy": 597.9763923663425,
        "proxyPer": 11.069332155390356,
        "trailingPer": 14.394941218632205,
        "modelSplitEligible": false,
        "modelSplitRatio": 2.0840654744160583,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-12-03",
        "latestOfficialSource": "10-Q 2026-12-18",
        "valuationActualPeriodEnd": "2026-12-03",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-12-17",
        "earningsReleaseAtUtc": "2026-12-18T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-12-03",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 2.051054219655319,
        "candSpread": 2.0840654744160583,
        "fairAltExCappedGrowth": 777.6291195717304,
        "fairAltGapPct": -35.150533716257016,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "경기순환형(WO8-B 최종본: (A) EPS 30%+·매출 5%+ 동반 감소 2회(2019→2020 EPS -57%·매출 -8%, 2022→2023 EPS -169%·매출 -49%, 기준 2회 이상)) - NTM EPS(188.6076) 대신 정상화 EPS 54.0210(순이익률 사이클 중앙값 22% x NTM매출/주식수 245.55, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
      "convertedFairPer": 22.197470609316102,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 777.6291195717304,
          "per": 14.394941218632205,
          "eps": 54.021,
          "epsBasis": "정상화 EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1620.63,
          "per": 30,
          "eps": 54.021,
          "epsBasis": "NTM EPS(또는 정상화 EPS)"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.08배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "경기순환형(WO8-B 최종본, 39종목 적용) - 정상화 EPS 사용(과거PER 후보 포함)",
        "경기순환형(item2)인데 비교군 정상화 EPS 유효 비교군 부족 - 업종PER 후보를 비움(forwardPE 기준으로 섞어 쓰지 않음, 원래 forwardPE 기준 업종PER None는 참고용으로만 보관) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)",
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-16",
          "prevFairPrice": 1185.993096679272,
          "newFairPrice": 1192.3415732735364,
          "changePct": 0.5352878201432929,
          "epsEffect": 6.348476594264436,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "규칙 변경(TTM 출처) - 시장 변화 아님 · EPS 53.4292->53.7152(적정PER 22.20배 유지 가정 시 +6.35) + 적정PER 22.20->22.20배(EPS 53.7152 유지 가정 시 +0.00)",
          "ruleChange": "TTM 출처(Finnhub 역산 66.33 → SEC 검증 분기 합 74.21)"
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 1192.3415732735364,
          "newFairPrice": 1193.1717586743248,
          "changePct": 0.06962647444298826,
          "epsEffect": 0.8301854007883801,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 53.7152->53.7526(적정PER 22.20배 유지 가정 시 +0.83) + 적정PER 22.20->22.20배(EPS 53.7526 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 1193.1717586743248,
          "newFairPrice": 1199.1295597858652,
          "changePct": 0.4993246838292478,
          "epsEffect": 5.957801111540436,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 53.7526->54.0210(적정PER 22.20배 유지 가정 시 +5.96) + 적정PER 22.20->22.20배(EPS 54.0210 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "SNDK": {
      "ticker": "SNDK",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.13배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
        "lastQuarter": "2026-10-02",
        "approvedThrough": "2026-07-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 87.69999694824219,
      "fairPrice": 661.2128556149154,
      "ratio": 0.13263504513487243,
      "bandAggressiveLe": 528.9702844919324,
      "bandDcaHigh": 595.0915700534239,
      "bandFairHigh": 727.334141176407,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음 / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 하향 수정이 상향보다 많음(방향은 혼조)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": 23.657809110629067,
        "historicalPerYearsUsed": 1,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": null,
        "sectorPerValidPeers": 2,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [
          {
            "ticker": "WDC",
            "per": 12.21712
          },
          {
            "ticker": "STX",
            "per": 13.41285
          }
        ],
        "excluded": [
          {
            "ticker": "MU",
            "reason": "NTM PER 4.9배 <5배 제외"
          }
        ],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 31.78372501369863,
      "ttmEps": 15.59375,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 17.108856213078848,
        "peTTM": 5.126,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-01-02",
          "2026-04-03",
          "2026-07-03",
          "2026-10-02"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "splitAdjusted": {
          "2026-01-02": 8,
          "2026-04-03": 8,
          "2026-07-03": 8,
          "2026-10-02": 8
        },
        "quarterly": 15.59375,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-07-03)",
          "역산 주식수 일관(±1.9%)",
          "공시 주식수 대조 +8.2%"
        ],
        "gapPct": 9.716111987679987,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 368.913960818872,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": 23.657809110629067,
        "modelSplitEligible": false,
        "modelSplitRatio": 2.58464534195037,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-02",
        "latestOfficialSource": "10-Q 2026-10-30",
        "valuationActualPeriodEnd": "2026-10-02",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-10-02",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.49062059256047463,
        "candSpread": 2.58464534195037,
        "fairAltExCappedGrowth": 368.913960818872,
        "fairAltGapPct": -44.2064748611415,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 20.80350416226971,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 368.913960818872,
          "per": 23.657809110629067,
          "eps": 15.59375,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 953.5117504109588,
          "per": 30,
          "eps": 31.78372501369863,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(1년치)",
        "WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))",
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 659.4749580806689,
          "newFairPrice": 659.7646076697099,
          "changePct": 0.04392124151067073,
          "epsEffect": 0.4021250975118781,
          "perEffect": -0.11247550847080888,
          "otherEffect": 0,
          "note": "EPS 31.6679->31.6872(적정PER 20.82배 유지 가정 시 +0.40) + 적정PER 20.82->20.82배(EPS 31.6872 유지 가정 시 -0.11)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 659.7646076697099,
          "newFairPrice": 660.054257258751,
          "changePct": 0.04390195922514877,
          "epsEffect": 0.4020565556183714,
          "perEffect": -0.11240696657729106,
          "otherEffect": 0,
          "note": "EPS 31.6872->31.7065(적정PER 20.82배 유지 가정 시 +0.40) + 적정PER 20.82->20.82배(EPS 31.7065 유지 가정 시 -0.11)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 660.054257258751,
          "newFairPrice": 661.2128556149154,
          "changePct": 0.17553077545111173,
          "epsEffect": 1.6079523888476268,
          "perEffect": -0.44935403268329954,
          "otherEffect": 0,
          "note": "EPS 31.7065->31.7837(적정PER 20.82배 유지 가정 시 +1.61) + 적정PER 20.82->20.80배(EPS 31.7837 유지 가정 시 -0.45)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "WDC": {
      "ticker": "WDC",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.47배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.47배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.44배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "보류 적용 기록(pending_eps_hold)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.44배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "보류 적용 기록(pending_eps_hold)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.44배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "보류 적용 기록(pending_eps_hold)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.44배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.47배)",
        "lastQuarter": "2026-10-02",
        "approvedThrough": "2026-07-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 358.4700012207031,
      "fairPrice": 768.6049790526054,
      "ratio": 0.4663904228965039,
      "bandAggressiveLe": 614.8839832420844,
      "bandDcaHigh": 691.7444811473448,
      "bandFairHigh": 845.4654769578659,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음 / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 하향 수정이 상향보다 많음(방향은 혼조)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 1개년(<5년 기준) - corporate_events.json 기업분할/분리상장(2025-02-21) 이전 회계연도 7개 제외",
      "candidates": {
        "historicalPer": 22.199341021416803,
        "historicalPerYearsUsed": 1,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": null,
        "sectorPerValidPeers": 1,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [
          {
            "ticker": "STX",
            "per": 13.41285
          }
        ],
        "excluded": [
          {
            "ticker": "MU",
            "reason": "NTM PER 4.9배 <5배 제외"
          },
          {
            "ticker": "SNDK",
            "reason": "NTM PER 4.9배 <5배 제외"
          }
        ],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 32.16860575342466,
      "ttmEps": 25.773367999999998,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 30.438142245113625,
        "peTTM": 11.777,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-01-02",
          "2026-04-03",
          "2026-07-03",
          "2026-10-02"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 25.773367999999998,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-07-03)",
          "역산 주식수 일관(±1.9%)",
          "공시 주식수 대조 +2.6%"
        ],
        "gapPct": 18.099203197322232,
        "gapPrevPct": 25.708006606572155,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 572.1517855024711,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": 22.199341021416803,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.6867170514118262,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-02",
        "latestOfficialSource": "10-Q 2026-10-23",
        "valuationActualPeriodEnd": "2026-10-02",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-10-02",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.8011963029282416,
        "candSpread": 1.6867170514118262,
        "fairAltExCappedGrowth": 572.1517855024711,
        "fairAltGapPct": -25.559708680561187,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 1개년 <5년) - corporate_events.json 기업분할/분리상장(2025-02-21) 이전 회계연도 7개 제외 - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 23.8930149769012,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 572.1517855024711,
          "per": 22.199341021416803,
          "eps": 25.773367999999998,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 965.0581726027397,
          "per": 30,
          "eps": 32.16860575342466,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(1년치)",
        "WO8-B 분류 불가(이력 부족 - 유효 1개년 <5년; corporate_events.json 기업분할/분리상장(2025-02-21) 이전 회계연도 7개 제외)",
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 764.9034146690437,
          "newFairPrice": 765.520342066304,
          "changePct": 0.08065428725105117,
          "epsEffect": 0.9855111729527818,
          "perEffect": -0.36858377569249756,
          "otherEffect": 0,
          "note": "EPS 31.9218->31.9630(적정PER 23.96배 유지 가정 시 +0.99) + 적정PER 23.96->23.95배(EPS 31.9630 유지 가정 시 -0.37)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 765.520342066304,
          "newFairPrice": 823.1367162965948,
          "changePct": 7.526432814936289,
          "epsEffect": 0.9850368960478832,
          "perEffect": 56.63133733424291,
          "otherEffect": 0,
          "note": "EPS 31.9630->32.0041(적정PER 23.95배 유지 가정 시 +0.99) + 적정PER 23.95->25.72배(EPS 32.0041 유지 가정 시 +56.63)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 823.1367162965948,
          "newFairPrice": 768.6049790526054,
          "changePct": -6.624869983850952,
          "epsEffect": 4.23125555696211,
          "perEffect": -58.76299280095153,
          "otherEffect": 0,
          "note": "EPS 32.0041->32.1686(적정PER 25.72배 유지 가정 시 +4.23) + 적정PER 25.72->23.89배(EPS 32.1686 유지 가정 시 -58.76)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "STX": {
      "ticker": "STX",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.04배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.04배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.02배)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.02배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-08",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-08, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.04배)",
        "chosenAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.04배)",
        "lastQuarter": "2026-10-02",
        "approvedThrough": "2026-07-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 606.510009765625,
      "fairPrice": 296.9252865944078,
      "ratio": 2.04263509087423,
      "bandAggressiveLe": 237.54022927552626,
      "bandDcaHigh": 267.232757934967,
      "bandFairHigh": 326.6178152538486,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음 / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 하향 수정이 상향보다 많음(방향은 혼조)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "stockType": "경기순환형",
      "stockTypeReason": "(B) EPS 30%+·매출 5%+ 동반 감소 1회(2022→2023 EPS -135%·매출 -37%) + 이익 정점 의심(당해 회계연도 예상 EPS $40.24 · 2027-06-30 결산이 과거 8년 EPS 중앙값 $6.06의 3배 초과)",
      "candidates": {
        "historicalPer": 20.892171704786744,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "정상화 EPS",
        "sectorPer": null,
        "sectorPerValidPeers": 1,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS(또는 정상화 EPS)"
      },
      "sectorPeerDisplay": {
        "basis": "normalized_eps",
        "medianPer": null,
        "peers": [
          {
            "ticker": "MU",
            "per": 13.814257599185964
          }
        ],
        "excluded": [
          {
            "ticker": "SNDK",
            "reason": "정상화 EPS 산출 제한(종목 고유 5년 중앙값 PER(perMedian5Y) 미확보 - 평균 기반(avgPe3Y)은 트로프 연도 왜곡 위험이 커 대체하지 않고 산출 제한)"
          },
          {
            "ticker": "WDC",
            "reason": "정상화 EPS 산출 제한(순이익률 계산 가능 연도 1개(3개 미만) - 정상화 모델 산출 제한)"
          }
        ],
        "note": "업종 비교 불가(정상화 비교군 부족) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)"
      },
      "epsUsedForCandidates": 11.668800000000001,
      "ttmEps": 19.040250999999998,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 19.324159732035042,
        "peTTM": 31.3861,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-01-02",
          "2026-04-03",
          "2026-07-03",
          "2026-10-02"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 19.040250999999998,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-07-03)",
          "역산 주식수 일관(±1.7%)",
          "공시 주식수 대조 +1.1%"
        ],
        "gapPct": 1.491097633298244,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 52.43266336986301,
        "normalized_eps": 11.668800000000001,
        "change_pct": -77.74517018582937,
        "fair_without_normalization": 985.3860471450639,
        "basis_without_normalization": "적정가 후보 2개 평균",
        "candidates_without_normalization": [
          {
            "candidate": "historical_per",
            "fairPrice": 397.7921931942375,
            "per": 20.892171704786744,
            "eps": 19.040250999999998,
            "epsBasis": "TTM EPS"
          },
          {
            "candidate": "growth_per_peg",
            "fairPrice": 1572.9799010958902,
            "per": 30,
            "eps": 52.43266336986301,
            "epsBasis": "NTM EPS"
          }
        ],
        "note": "표시 전용 참고값 - 정상화 EPS 대신 NTM EPS, 정상화 기준 업종PER 대신 forwardPE 기준 업종PER, 과거PER 후보는 TTM EPS. 판정·행동에 쓰지 않음."
      },
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 243.78657318881557,
        "fairHistProxy": 137.9803871950896,
        "proxyPer": 11.824728095013162,
        "trailingPer": 20.892171704786744,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.435944545349802,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-02",
        "latestOfficialSource": "10-Q 2026-10-29",
        "valuationActualPeriodEnd": "2026-10-02",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-10-02",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 1.6317231420540241,
        "candSpread": 1.435944545349802,
        "fairAltExCappedGrowth": 243.78657318881557,
        "fairAltGapPct": -17.896324700084676,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2022→2023 EPS -135%·매출 -37%) + 이익 정점 의심(당해 회계연도 예상 EPS $40.24 · 2027-06-30 결산이 과거 8년 EPS 중앙값 $6.06의 3배 초과)) - NTM EPS(52.4327) 대신 정상화 EPS 11.6688(순이익률 사이클 중앙값 13.2% x NTM매출/주식수 88.4, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
      "convertedFairPer": 25.44608585239337,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 243.78657318881557,
          "per": 20.892171704786744,
          "eps": 11.668800000000001,
          "epsBasis": "정상화 EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 350.064,
          "per": 30,
          "eps": 11.668800000000001,
          "epsBasis": "NTM EPS(또는 정상화 EPS)"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "경기순환형(WO8-B 최종본, 39종목 적용) - 정상화 EPS 사용(과거PER 후보 포함)",
        "경기순환형(item2)인데 비교군 정상화 EPS 유효 비교군 부족 - 업종PER 후보를 비움(forwardPE 기준으로 섞어 쓰지 않음, 원래 forwardPE 기준 업종PER None는 참고용으로만 보관) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)",
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "recentChanges": [
        {
          "date": "2026-10-31",
          "prevFairPrice": 281.13853493158297,
          "newFairPrice": 277.57811859911607,
          "changePct": -1.2664277180406283,
          "epsEffect": -3.560416332466882,
          "perEffect": -3.875470611092169e-14,
          "otherEffect": 0,
          "note": "EPS 11.0484->10.9085(적정PER 25.45배 유지 가정 시 -3.56) + 적정PER 25.45->25.45배(EPS 10.9085 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-09",
          "prevFairPrice": 277.57811859911607,
          "newFairPrice": 296.9252865944078,
          "changePct": 6.969990319457889,
          "epsEffect": 19.34716799529173,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.9085->11.6688(적정PER 25.45배 유지 가정 시 +19.35) + 적정PER 25.45->25.45배(EPS 11.6688 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "NVDA": {
      "ticker": "NVDA",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-15",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.46배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-15, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "분할매수",
        "lastQuarter": "2026-10-25",
        "approvedThrough": "2026-07-26",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 141.85000610351562,
      "fairPrice": 256.52166578506336,
      "ratio": 0.552974758172552,
      "bandAggressiveLe": 205.2173326280507,
      "bandDcaHigh": 230.86949920655704,
      "bandFairHigh": 282.1738323635697,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: 경기순환형(WO8-B 최종본, 39종목 적용) - 정상화 EPS 사용(과거PER 후보 포함); 경기순환형(item2)인데 비교군 정상화 EPS 유효 비교군 부족 - 업종PER 후보를 비움(forwardPE 기준으로 섞어 쓰지 않음, 원래 forwardPE 기준 업종PER 30.06626는 참고용으로만 보관) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "경기순환형",
      "stockTypeReason": "(B) EPS 30%+·매출 5%+ 동반 감소 1회(2019→2020 EPS -32%·매출 -7%) + 이익 정점 의심(당해 회계연도 예상 EPS $9.65 · 2027-01-31 결산이 과거 8년 EPS 중앙값 $0.28의 3배 초과)",
      "candidates": {
        "historicalPer": 51.28655313443737,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "정상화 EPS",
        "sectorPer": null,
        "sectorPerValidPeers": 1,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS(또는 정상화 EPS)"
      },
      "sectorPeerDisplay": {
        "basis": "normalized_eps",
        "medianPer": null,
        "peers": [
          {
            "ticker": "AVGO",
            "per": 37.73049334937841
          }
        ],
        "excluded": [
          {
            "ticker": "AMD",
            "reason": "정상화기준 PER 253.3배 >80배 제외"
          },
          {
            "ticker": "MRVL",
            "reason": "정상화 EPS 산출 제한(사이클 중앙 순이익률(-9.3%)이 0 이하 - 정상화 모델 산출 제한)"
          }
        ],
        "note": "업종 비교 불가(정상화 비교군 부족) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)"
      },
      "epsUsedForCandidates": 6.311539999999999,
      "ttmEps": 9.31,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.428632605952675,
        "peTTM": 15.0446,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-01-25",
          "2026-04-26",
          "2026-07-26",
          "2026-10-25"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 9.31,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-07-26)",
          "역산 주식수 일관(±0.9%)",
          "공시 주식수 대조 +0.8%"
        ],
        "gapPct": 1.2742492583531106,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 16.008883424657537,
        "normalized_eps": 6.311539999999999,
        "change_pct": -60.57476444435401,
        "fair_without_normalization": 479.4025305185279,
        "basis_without_normalization": "B안: 성장 PER 상한 후보 제외, 나머지 두 후보의 평균 (A안 상한 포함 $480.27, 낮은 쪽 적용)",
        "candidates_without_normalization": [
          {
            "candidate": "historical_per",
            "fairPrice": 477.4778096816119,
            "per": 51.28655313443737,
            "eps": 9.31,
            "epsBasis": "TTM EPS"
          },
          {
            "candidate": "sector_per",
            "fairPrice": 481.3272513554439,
            "per": 30.06626,
            "eps": 16.008883424657537,
            "epsBasis": "NTM EPS"
          },
          {
            "candidate": "growth_per_peg",
            "fairPrice": 480.2665027397261,
            "per": 30,
            "eps": 16.008883424657537,
            "epsBasis": "NTM EPS"
          }
        ],
        "note": "표시 전용 참고값 - 정상화 EPS 대신 NTM EPS, 정상화 기준 업종PER 대신 forwardPE 기준 업종PER, 과거PER 후보는 TTM EPS. 판정·행동에 쓰지 않음."
      },
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 323.69713157012677,
        "fairHistProxy": 183.70444979223132,
        "proxyPer": 29.106121452487244,
        "trailingPer": 51.28655313443737,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.7095517711479122,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-25",
        "latestOfficialSource": "10-Q 2026-12-09",
        "valuationActualPeriodEnd": "2026-10-25",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-11-17",
        "earningsReleaseAtUtc": "2026-11-18T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-10-25",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 1.475075813509857,
        "candSpread": 1.7095517711479122,
        "fairAltExCappedGrowth": 323.69713157012677,
        "fairAltGapPct": 26.187053471479093,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2019→2020 EPS -32%·매출 -7%) + 이익 정점 의심(당해 회계연도 예상 EPS $9.65 · 2027-01-31 결산이 과거 8년 EPS 중앙값 $0.28의 3배 초과)) - NTM EPS(16.0089) 대신 정상화 EPS 6.3115(순이익률 사이클 중앙값 35.8% x NTM매출/주식수 17.63, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
      "convertedFairPer": 40.643276567218685,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 323.69713157012677,
          "per": 51.28655313443737,
          "eps": 6.311539999999999,
          "epsBasis": "정상화 EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 189.34619999999998,
          "per": 30,
          "eps": 6.311539999999999,
          "epsBasis": "NTM EPS(또는 정상화 EPS)"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.71배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "경기순환형(WO8-B 최종본, 39종목 적용) - 정상화 EPS 사용(과거PER 후보 포함)",
        "경기순환형(item2)인데 비교군 정상화 EPS 유효 비교군 부족 - 업종PER 후보를 비움(forwardPE 기준으로 섞어 쓰지 않음, 원래 forwardPE 기준 업종PER 30.06626는 참고용으로만 보관) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-07",
          "prevFairPrice": 248.51900462897802,
          "newFairPrice": 255.79415113451017,
          "changePct": 2.9274004683840773,
          "epsEffect": 7.275146505532155,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.1146->6.2936(적정PER 40.64배 유지 가정 시 +7.28) + 적정PER 40.64->40.64배(EPS 6.2936 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 255.79415113451017,
          "newFairPrice": 255.5031452742889,
          "changePct": -0.11376564277587778,
          "epsEffect": -0.291005860221279,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.2936->6.2865(적정PER 40.64배 유지 가정 시 -0.29) + 적정PER 40.64->40.64배(EPS 6.2865 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 255.5031452742889,
          "newFairPrice": 256.52166578506336,
          "changePct": 0.3986332574031753,
          "epsEffect": 1.0185205107744946,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.2865->6.3115(적정PER 40.64배 유지 가정 시 +1.02) + 적정PER 40.64->40.64배(EPS 6.3115 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01",
      "engineBizRiskBadge": false,
      "engineBizRiskDetail": [],
      "priceAction": "분할매수",
      "finalOpinion": "",
      "sizeCap": "1/3",
      "sizeCapReason": "corp_accounting_risk",
      "sizeCapBasis": "목표 비중 기준 · 격리 시험용 가정(운영 비중 미확정)",
      "severeAccountingEvent": false,
      "disclosureRiskBadge": true,
      "disclosureRiskEvents": [
        {
          "eventId": "NVDA-E01",
          "type": "INVESTIGATION",
          "status": "열림",
          "firstDisclosed": "2026-11-12",
          "lastUpdated": "2026-12-09",
          "firstAccession": "0001045810-26-000082",
          "lastAccession": "0001045810-26-000101",
          "title": "이사회 독립 조사(CEO 관계·직원 관계·전 임원 규정 위반·수출통제 위반 여부)",
          "resolutionCheck": "검토 세션 해소 근거 레코드 없음 → 열림",
          "resolutionClass": "근거 없음",
          "effectiveStatus": "열림"
        },
        {
          "eventId": "NVDA-E02",
          "type": "DC_NOT_EFFECTIVE",
          "status": "열림",
          "firstDisclosed": "2026-12-04",
          "lastUpdated": "2026-12-09",
          "firstAccession": "0001045810-26-000095",
          "lastAccession": "0001045810-26-000101",
          "title": "공시통제 비효과(2026-10-25 기준)",
          "resolutionCheck": "검토 세션 해소 근거 레코드 없음 → 열림",
          "resolutionClass": "근거 없음",
          "effectiveStatus": "열림"
        },
        {
          "eventId": "NVDA-E03",
          "type": "MATERIAL_WEAKNESS",
          "status": "열림",
          "firstDisclosed": "2026-12-04",
          "lastUpdated": "2026-12-09",
          "firstAccession": "0001045810-26-000095",
          "lastAccession": "0001045810-26-000101",
          "title": "재무보고 내부통제 중대한 약점 2건",
          "resolutionCheck": "검토 세션 해소 근거 레코드 없음 → 열림",
          "resolutionClass": "근거 없음",
          "effectiveStatus": "열림"
        },
        {
          "eventId": "NVDA-E04",
          "type": "NON_RELIANCE",
          "status": "열림",
          "firstDisclosed": "2026-12-04",
          "lastUpdated": "2026-12-09",
          "firstAccession": "0001045810-26-000095",
          "lastAccession": "0001045810-26-000101",
          "title": "과거 결론 신뢰 불가(FY26 10-K ICFR 결론·PwC ICFR 의견·10-K와 Q1·Q2 FY27 10-Q 공시통제 결론)",
          "resolutionCheck": "검토 세션 해소 근거 레코드 없음 → 열림",
          "resolutionClass": "근거 없음",
          "effectiveStatus": "열림"
        },
        {
          "eventId": "NVDA-E05",
          "type": "REGULATORY",
          "status": "열림",
          "firstDisclosed": "2026-12-04",
          "lastUpdated": "2026-12-09",
          "firstAccession": "0001045810-26-000095",
          "lastAccession": "0001045810-26-000101",
          "title": "수출통제 검토(대만 납품 통제품목, 고객 1곳)",
          "resolutionCheck": "검토 세션 해소 근거 레코드 없음 → 열림",
          "resolutionClass": "근거 없음",
          "effectiveStatus": "열림"
        },
        {
          "eventId": "NVDA-E06",
          "type": "LITIGATION",
          "status": "열림",
          "firstDisclosed": "2026-12-09",
          "lastUpdated": "2026-12-09",
          "firstAccession": "0001045810-26-000101",
          "lastAccession": "0001045810-26-000101",
          "title": "증권 집단소송·주주 대표소송",
          "resolutionCheck": "검토 세션 해소 근거 레코드 없음 → 열림",
          "resolutionClass": "근거 없음",
          "effectiveStatus": "열림"
        },
        {
          "eventId": "NVDA-E07",
          "type": "NT_UNRESOLVED",
          "status": "해소",
          "firstDisclosed": "2026-12-04",
          "lastUpdated": "2026-12-09",
          "firstAccession": "0001045810-26-000095",
          "lastAccession": "0001045810-26-000101",
          "title": "10-Q 지연 제출(NT 10-Q)",
          "resolutionCheck": "같은 회사·같은 보고기간(2026-10-25) 10-Q 접수 확인(0001045810-26-000101, 2026-12-09 > 2026-12-04 사건 공시 중 해소 문서 제외 최근일) - NT는 해당 공시 접수 자체가 해소 근거",
          "resolutionClass": "해소",
          "effectiveStatus": "해소"
        },
        {
          "eventId": "NVDA-I01",
          "type": "GOVERNANCE_INFO",
          "status": "참고",
          "firstDisclosed": "2026-12-09",
          "lastUpdated": "2026-12-09",
          "firstAccession": "0001045810-26-000100",
          "lastAccession": "0001045810-26-000100",
          "title": "CEO 복귀 후 보상 변경(기본급 $1, 임원 4명 각 $15M 유보 RSU)",
          "effectiveStatus": "참고"
        }
      ],
      "disclosureRiskDetail": [
        "NVDA-E01 · INVESTIGATION · 최초 공시 2026-11-12 · 최근 갱신 2026-12-09 · 0001045810-26-000101",
        "NVDA-E02 · DC_NOT_EFFECTIVE · 최초 공시 2026-12-04 · 최근 갱신 2026-12-09 · 0001045810-26-000101",
        "NVDA-E03 · MATERIAL_WEAKNESS · 최초 공시 2026-12-04 · 최근 갱신 2026-12-09 · 0001045810-26-000101",
        "NVDA-E04 · NON_RELIANCE · 최초 공시 2026-12-04 · 최근 갱신 2026-12-09 · 0001045810-26-000101",
        "NVDA-E05 · REGULATORY · 최초 공시 2026-12-04 · 최근 갱신 2026-12-09 · 0001045810-26-000101",
        "NVDA-E06 · LITIGATION · 최초 공시 2026-12-09 · 최근 갱신 2026-12-09 · 0001045810-26-000101"
      ],
      "riskScanIssues": [],
      "displayRiskBadge": true,
      "riskScan": "점검"
    },
    "AMD": {
      "ticker": "AMD",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지",
        "chosenAction": "신규 추격 금지",
        "lastQuarter": "2026-09-26",
        "approvedThrough": "2026-06-27",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 484.1300048828125,
      "fairPrice": 299.0336096806181,
      "ratio": 1.6189819110965018,
      "bandAggressiveLe": 239.2268877444945,
      "bandDcaHigh": 269.1302487125563,
      "bandFairHigh": 328.93697064867996,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±77% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 56.86381299208111,
        "historicalPerYearsUsed": 3,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 16.99006,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 16.99006,
        "peers": [
          {
            "ticker": "NVDA",
            "per": 14.47479
          },
          {
            "ticker": "AVGO",
            "per": 16.99006
          },
          {
            "ticker": "MRVL",
            "per": 30.06626
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 17.600503452054795,
      "ttmEps": 4.6,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.674743608790528,
        "peTTM": 103.5629,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-27",
          "2026-03-28",
          "2026-06-27",
          "2026-09-26"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 4.6,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-27)",
          "역산 주식수 일관(±1.3%)",
          "공시 주식수 대조 +1.4%"
        ],
        "gapPct": 1.6248610606636626,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 261.5735397635731,
        "fairHistProxy": 730.1150388733201,
        "proxyPer": 41.48262240692222,
        "trailingPer": 56.86381299208111,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-26",
        "latestOfficialSource": "10-Q 2026-11-04",
        "valuationActualPeriodEnd": "2026-09-26",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-26",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.2613561602104607,
        "candSpread": 2.0186105369789993,
        "fairAltExCappedGrowth": 280.3035747220956,
        "fairAltGapPct": -6.263521675214712,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 16.99006,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 261.5735397635731,
          "per": 56.86381299208111,
          "eps": 4.6,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 299.0336096806181,
          "per": 16.99006,
          "eps": 17.600503452054795,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 528.0151035616439,
          "per": 30,
          "eps": 17.600503452054795,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 3.35배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 296.15713387200003,
          "newFairPrice": 296.80890795016325,
          "changePct": 0.22007711569930066,
          "epsEffect": 0.6517740781632407,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 17.4312->17.4696(적정PER 16.99배 유지 가정 시 +0.65) + 적정PER 16.99->16.99배(EPS 17.4696 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 296.80890795016325,
          "newFairPrice": 297.2538482962542,
          "changePct": 0.14990801629365808,
          "epsEffect": 0.44494034609098093,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 17.4696->17.4958(적정PER 16.99배 유지 가정 시 +0.44) + 적정PER 16.99->16.99배(EPS 17.4958 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 297.2538482962542,
          "newFairPrice": 299.0336096806181,
          "changePct": 0.5987345141416363,
          "epsEffect": 1.7797613843638633,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 17.4958->17.6005(적정PER 16.99배 유지 가정 시 +1.78) + 적정PER 16.99->16.99배(EPS 17.6005 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AVGO": {
      "ticker": "AVGO",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": 924.2565,
      "fairPriceB": 634.0055220490564,
      "fairBasisMode": "ex_capped_growth_floor_b",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 404.1199951171875,
      "fairPrice": 634.0055220490564,
      "ratio": 0.6374076897802139,
      "bandAggressiveLe": 507.2044176392451,
      "bandDcaHigh": 570.6049698441508,
      "bandFairHigh": 697.4060742539621,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±46% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 68.5% · 2026-10-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 35.44466654459635,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 30.06626,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 30.06626,
        "peers": [
          {
            "ticker": "NVDA",
            "per": 14.47479
          },
          {
            "ticker": "AMD",
            "per": 39.75855
          },
          {
            "ticker": "MRVL",
            "per": 30.06626
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 30.80855,
      "ttmEps": 9.640750016512932,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.640750016512932,
        "peTTM": 41.9179,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-02-01",
          "2026-05-03",
          "2026-08-02",
          "2026-11-01"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": null,
        "checks": [],
        "gapPct": null,
        "gapCause": null,
        "failReason": "분기 EPS 결측(Q4'26)",
        "source": "finnhub_peTTM(분기 검증 실패 - 임시)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 341.71316957511266,
        "fairHistProxy": 1091.0231047354007,
        "proxyPer": 35.41299751969504,
        "trailingPer": 35.44466654459635,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-11-01",
        "latestOfficialSource": "10-K 2026-12-16",
        "valuationActualPeriodEnd": "2026-11-01",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-12-09",
        "earningsReleaseAtUtc": "2026-12-10T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-11-01",
          "eps": "결측",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.3129244971448813,
        "candSpread": 2.7107467812105748,
        "fairAltExCappedGrowth": 634.0055220490564,
        "fairAltGapPct": 0,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.578882227467908,
      "fairPriceBasis": "B안: 성장 PER 상한 후보 제외, 나머지 두 후보의 평균 (A안 상한 포함 $924.26, 낮은 쪽 적용)",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 341.71316957511266,
          "per": 35.44466654459635,
          "eps": 9.640750016512932,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 926.297874523,
          "per": 30.06626,
          "eps": 30.80855,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 924.2565,
          "per": 30,
          "eps": 30.80855,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 630.0082381100897,
          "newFairPrice": 631.5195898766676,
          "changePct": 0.23989396886487172,
          "epsEffect": 0,
          "perEffect": 1.5113517665779226,
          "otherEffect": 0,
          "note": "EPS 30.8086->30.8086(적정PER 20.45배 유지 가정 시 +0.00) + 적정PER 20.45->20.50배(EPS 30.8086 유지 가정 시 +1.51)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 631.5195898766676,
          "newFairPrice": 635.6667679929666,
          "changePct": 0.6566982533525019,
          "epsEffect": 0,
          "perEffect": 4.147178116298936,
          "otherEffect": 0,
          "note": "EPS 30.8086->30.8086(적정PER 20.50배 유지 가정 시 +0.00) + 적정PER 20.50->20.63배(EPS 30.8086 유지 가정 시 +4.15)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 635.6667679929666,
          "newFairPrice": 634.0055220490564,
          "changePct": -0.261339120991865,
          "epsEffect": 0,
          "perEffect": -1.6612459439101257,
          "otherEffect": 0,
          "note": "EPS 30.8086->30.8086(적정PER 20.63배 유지 가정 시 +0.00) + 적정PER 20.63->20.58배(EPS 30.8086 유지 가정 시 -1.66)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MRVL": {
      "ticker": "MRVL",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지",
        "chosenAction": "신규 추격 금지",
        "lastQuarter": "2026-10-31",
        "approvedThrough": "2026-08-01",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 161.91000366210938,
      "fairPrice": 140.5948514055156,
      "ratio": 1.1516069190550569,
      "bandAggressiveLe": 112.4758811244125,
      "bandDcaHigh": 126.53536626496405,
      "bandFairHigh": 154.65433654606719,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: 과거 PER 이력 부족(1년치)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 10.273504664755276,
        "historicalPerYearsUsed": 1,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 16.99006,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 16.99006,
        "peers": [
          {
            "ticker": "NVDA",
            "per": 14.47479
          },
          {
            "ticker": "AMD",
            "per": 39.75855
          },
          {
            "ticker": "AVGO",
            "per": 16.99006
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 8.275123890410958,
      "ttmEps": 1.58,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.643462728102485,
        "peTTM": 98.5176,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-01-31",
          "2026-05-02",
          "2026-08-01",
          "2026-10-31"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 1.58,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-08-01)",
          "역산 주식수 흔들림 8.4% - SEC 대조 확인(SEC 자동 대조): SEC XBRL EarningsPerShareDiluted 4개 분기 자동 일치",
          "공시 주식수 대조 +5.2%"
        ],
        "gapPct": 4.016628360916763,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 16.232137370313335,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": 10.273504664755276,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-31",
        "latestOfficialSource": "10-Q 2026-12-01",
        "valuationActualPeriodEnd": "2026-10-31",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-12-01",
        "earningsReleaseAtUtc": "2026-12-02T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-10-31",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.1909336972985832,
        "candSpread": 15.293963515017778,
        "fairAltExCappedGrowth": 78.41349438791447,
        "fairAltGapPct": -44.22733577793143,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 16.99006,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 16.232137370313335,
          "per": 10.273504664755276,
          "eps": 1.58,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 140.5948514055156,
          "per": 16.99006,
          "eps": 8.275123890410958,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 248.25371671232875,
          "per": 30,
          "eps": 8.275123890410958,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.92배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "과거 PER 이력 부족(1년치)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 139.38773510590025,
          "newFairPrice": 139.58892115583615,
          "changePct": 0.14433554701426715,
          "epsEffect": 0.20118604993590597,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 8.2041->8.2159(적정PER 16.99배 유지 가정 시 +0.20) + 적정PER 16.99->16.99배(EPS 8.2159 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 139.58892115583615,
          "newFairPrice": 139.79010720577205,
          "changePct": 0.14412751977020874,
          "epsEffect": 0.2011860499358758,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 8.2159->8.2278(적정PER 16.99배 유지 가정 시 +0.20) + 적정PER 16.99->16.99배(EPS 8.2278 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 139.79010720577205,
          "newFairPrice": 140.5948514055156,
          "changePct": 0.5756803652485778,
          "epsEffect": 0.8047441997435635,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 8.2278->8.2751(적정PER 16.99배 유지 가정 시 +0.80) + 적정PER 16.99->16.99배(EPS 8.2751 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSM": {
      "ticker": "TSM",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 348.0299987792969,
      "fairPrice": 551.4158934224727,
      "ratio": 0.6311569958913938,
      "bandAggressiveLe": 441.1327147379782,
      "bandDcaHigh": 496.2743040802254,
      "bandFairHigh": 606.55748276472,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: ADR 통화환산 적용(TWD->USD); WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": 25.01733266719146,
        "historicalPerYearsUsed": 4,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 23.57275,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 23.57275,
        "peers": [
          {
            "ticker": "INTC",
            "per": 36.93003
          },
          {
            "ticker": "UMC",
            "per": 23.57275
          },
          {
            "ticker": "GFS",
            "per": 17.25392
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 23.392090164383564,
      "ttmEps": 14.88639,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 16.12915179927874,
        "peTTM": 21.5777,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": 14.88639,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-30)",
          "역산 주식수 일관(±4.2%)",
          "TWD491.30(원천값이 이미 ADR 1주 기준, ADR비율 미적용) x TWDUSD=X(0.0303) = $14.89(ADR 1주)"
        ],
        "gapPct": 8.348308752348554,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 372.4177708435523,
        "fairHistProxy": 355.643063566364,
        "proxyPer": 15.203560736434774,
        "trailingPer": 25.01733266719146,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": null,
        "latestOfficialSource": null,
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": null,
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": false
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6363856284491323,
        "candSpread": 1.8843426921920652,
        "fairAltExCappedGrowth": 461.91683213301246,
        "fairAltGapPct": -16.230772880695632,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 23.57275,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 372.4177708435523,
          "per": 25.01733266719146,
          "eps": 14.88639,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 551.4158934224727,
          "per": 23.57275,
          "eps": 23.392090164383564,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 701.762704931507,
          "per": 30,
          "eps": 23.392090164383564,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "ADR 통화환산 적용(TWD->USD)",
        "WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 549.1218050173904,
          "newFairPrice": 549.504153084904,
          "changePct": 0.06962900835844262,
          "epsEffect": 0.3823480675136779,
          "perEffect": -8.281727508340874e-14,
          "otherEffect": 0,
          "note": "EPS 23.2948->23.3110(적정PER 23.57배 유지 가정 시 +0.38) + 적정PER 23.57->23.57배(EPS 23.3110 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 549.504153084904,
          "newFairPrice": 549.8865011524177,
          "changePct": 0.06958056010445234,
          "epsEffect": 0.38234806751367784,
          "perEffect": 8.287489980727501e-14,
          "otherEffect": 0,
          "note": "EPS 23.3110->23.3272(적정PER 23.57배 유지 가정 시 +0.38) + 적정PER 23.57->23.57배(EPS 23.3272 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 549.8865011524177,
          "newFairPrice": 551.4158934224727,
          "changePct": 0.27812871689880053,
          "epsEffect": 1.529392270054879,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 23.3272->23.3921(적정PER 23.57배 유지 가정 시 +1.53) + 적정PER 23.57->23.57배(EPS 23.3921 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "INTC": {
      "ticker": "INTC",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 58.439998626708984,
      "fairPrice": 44.13341969773658,
      "ratio": 1.3241665619151224,
      "bandAggressiveLe": 35.30673575818926,
      "bandDcaHigh": 39.720077727962924,
      "bandFairHigh": 48.54676166751024,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: EPS 일회성 정상화 적용; TTM EPS 미확보(peTTM 없음) - 과거PER 후보가 적정가에 못 들어감 / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 수정 방향 하향(하향)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 수정 방향 하향(하향)"
      ],
      "stockType": "이익훼손형",
      "stockTypeReason": "TTM EPS $-2.41(적자)",
      "candidates": {
        "historicalPer": 11.656726240621182,
        "historicalPerYearsUsed": 4,
        "historicalPerEpsBasis": null,
        "sectorPer": 18.88111,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 18.88111,
        "peers": [
          {
            "ticker": "TSM",
            "per": 18.88111
          },
          {
            "ticker": "UMC",
            "per": 23.57275
          },
          {
            "ticker": "GFS",
            "per": 17.25392
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 1.8057453972602742,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-27",
          "2026-03-28",
          "2026-06-27",
          "2026-09-26"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": -2.41,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-27)",
          "역산 주식수 흔들림 12.4% - SEC 대조 확인(SEC 자동 대조): SEC XBRL EarningsPerShareDiluted 4개 분기 자동 일치",
          "공시 주식수 대조 +4.1%"
        ],
        "gapPct": null,
        "gapCause": null,
        "oneOffApplied": [
          {
            "quarterEnd": "2026-06-27",
            "matchedEnd": "2026-06-27",
            "impact": 2.45,
            "op": "+2.45",
            "category": "CHIPS Act 에스크로 주식(Escrowed Shares) 공정가치 평가손실"
          }
        ],
        "oneOffAdjust": 2.45,
        "quarterlyRaw": -2.41,
        "oneOffNote": "#13-1 일회성 보정(최근 4분기): -2.4100 +2.4500 = 0.0400",
        "source": "없음(일회성 보정 후 최근 4분기 합 $0.04 - 사실상 0, 과거PER 후보 미사용)",
        "nearZero": 0.04
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": null,
        "fairHistProxy": 21.96137384085341,
        "proxyPer": 12.1619436904969,
        "trailingPer": 11.656726240621182,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.5888896362554958,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-26",
        "latestOfficialSource": "10-Q 2026-10-30",
        "valuationActualPeriodEnd": "2026-09-26",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-26",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": null,
        "candSpread": 1.5888896362554958,
        "fairAltExCappedGrowth": 34.09447747766493,
        "fairAltGapPct": -22.746803417516503,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 24.440555,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "sector_per",
          "fairPrice": 34.09447747766493,
          "per": 18.88111,
          "eps": 1.8057453972602742,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 54.172361917808225,
          "per": 30,
          "eps": 1.8057453972602742,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.57배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "EPS 일회성 정상화 적용",
        "TTM EPS 미확보(peTTM 없음) - 과거PER 후보가 적정가에 못 들어감",
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 수정 방향 하향(하향)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 44.993878564296296,
          "newFairPrice": 44.850468753203,
          "changePct": -0.31873182679363693,
          "epsEffect": -0.14340981109329143,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 1.8410->1.8351(적정PER 24.44배 유지 가정 시 -0.14) + 적정PER 24.44->24.44배(EPS 1.8351 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 44.850468753203,
          "newFairPrice": 44.707058942109725,
          "changePct": -0.31975097491714927,
          "epsEffect": -0.14340981109328602,
          "perEffect": 6.498681386023086e-15,
          "otherEffect": 0,
          "note": "EPS 1.8351->1.8292(적정PER 24.44배 유지 가정 시 -0.14) + 적정PER 24.44->24.44배(EPS 1.8292 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 44.707058942109725,
          "newFairPrice": 44.13341969773658,
          "changePct": -1.2831066456774567,
          "epsEffect": -0.5736392443731442,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 1.8292->1.8057(적정PER 24.44배 유지 가정 시 -0.57) + 적정PER 24.44->24.44배(EPS 1.8057 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "QCOM": {
      "ticker": "QCOM",
      "asOf": "2026-12-29",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "관망(적정가 근처)",
        "chosenAction": "관망(적정가 근처)",
        "lastQuarter": "2026-09-27",
        "approvedThrough": "2026-06-28",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 1,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 164.41000366210938,
      "fairPrice": 175.29595784150686,
      "ratio": 0.9378995710258192,
      "bandAggressiveLe": 140.2367662732055,
      "bandDcaHigh": 157.7663620573562,
      "bandFairHigh": 192.82555362565756,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±22% / 사업 위험으로 신뢰도 1단계 하향(보통→낮음): EPS 수정 방향 하향(하향)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 수정 방향 하향(하향)"
      ],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 16.7725857173171,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 17.03275,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 13.4774997,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 17.03275,
        "peers": [
          {
            "ticker": "ARM",
            "per": 75.93895
          },
          {
            "ticker": "SWKS",
            "per": 17.03275
          },
          {
            "ticker": "QRVO",
            "per": 15.2291
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 10.291700273972603,
      "ttmEps": 12.7,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.700755020286705,
        "peTTM": 12.9449,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-28",
          "2026-03-29",
          "2026-06-28",
          "2026-09-27"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 12.7,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-28)",
          "역산 주식수 일관(±1.1%)",
          "공시 주식수 대조 -0.1%"
        ],
        "gapPct": 0.0059450416276085605,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 213.01183860992714,
        "fairHistProxy": 137.11461849987305,
        "proxyPer": 13.322834405373401,
        "trailingPer": 16.7725857173171,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-27",
        "latestOfficialSource": "10-K 2026-11-04",
        "valuationActualPeriodEnd": "2026-09-27",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-27",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 1.234004067541484,
        "candSpread": 1.5357031689162273,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 17.03275,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 213.01183860992714,
          "per": 16.7725857173171,
          "eps": 12.7,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 175.29595784150686,
          "per": 17.03275,
          "eps": 10.291700273972603,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 138.70638735495567,
          "per": 13.4774997,
          "eps": 10.291700273972603,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 수정 방향 하향(하향)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 173.78800415219177,
          "newFairPrice": 174.70357746253424,
          "changePct": 0.5268334341078396,
          "epsEffect": 0.91557331034247,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.2032->10.2569(적정PER 17.03배 유지 가정 시 +0.92) + 적정PER 17.03->17.03배(EPS 10.2569 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 174.70357746253424,
          "newFairPrice": 174.8220535383288,
          "changePct": 0.06781548352663498,
          "epsEffect": 0.11847607579453612,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.2569->10.2639(적정PER 17.03배 유지 가정 시 +0.12) + 적정PER 17.03->17.03배(EPS 10.2639 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 174.8220535383288,
          "newFairPrice": 175.29595784150686,
          "changePct": 0.27107810118142384,
          "epsEffect": 0.47390430317808396,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.2639->10.2917(적정PER 17.03배 유지 가정 시 +0.47) + 적정PER 17.03->17.03배(EPS 10.2917 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ARM": {
      "ticker": "ARM",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.16배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.16배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.14배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.14배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.14배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.16배)",
        "chosenAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.16배)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 187.1199951171875,
      "fairPrice": 86.51850657534246,
      "ratio": 2.162774214719469,
      "bandAggressiveLe": 69.21480526027396,
      "bandDcaHigh": 77.86665591780822,
      "bandFairHigh": 95.17035723287671,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": null,
        "historicalPerYearsUsed": 0,
        "historicalPerEpsBasis": null,
        "sectorPer": null,
        "sectorPerValidPeers": 2,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [
          {
            "ticker": "CDNS",
            "per": 34.05574
          },
          {
            "ticker": "SNPS",
            "per": 25.31176
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 2.883950219178082,
      "ttmEps": 0.87,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 0.8857960904030273,
        "peTTM": 211.245,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": 0.87,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±2.0%)",
          "공시 주식수 대조 +1.8%"
        ],
        "gapPct": 1.8156425750606164,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": null,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": null,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": null,
        "latestOfficialSource": null,
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": null,
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": false
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.30166956219096863,
        "candSpread": null,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 30,
      "fairPriceBasis": "적정가 후보 1개(growth_per_peg)만 사용",
      "fairPriceCandidates": [
        {
          "candidate": "growth_per_peg",
          "fairPrice": 86.51850657534246,
          "per": 30,
          "eps": 2.883950219178082,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(0년치)",
        "WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 86.10935917808219,
          "newFairPrice": 86.17755041095889,
          "changePct": 0.0791914299764721,
          "epsEffect": 0.0681912328766998,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.8703->2.8726(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8726 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 86.17755041095889,
          "newFairPrice": 86.2457416438356,
          "changePct": 0.0791287667745571,
          "epsEffect": 0.06819123287671312,
          "perEffect": 1.0213547535878292e-14,
          "otherEffect": 0,
          "note": "EPS 2.8726->2.8749(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8749 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 86.2457416438356,
          "newFairPrice": 86.51850657534246,
          "changePct": 0.3162648106538161,
          "epsEffect": 0.27276493150685255,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.8749->2.8840(적정PER 30.00배 유지 가정 시 +0.27) + 적정PER 30.00->30.00배(EPS 2.8840 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ANET": {
      "ticker": "ANET",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지",
        "chosenAction": "신규 추격 금지",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 234.69000244140625,
      "fairPrice": 179.47102494023875,
      "ratio": 1.3076762810016527,
      "bandAggressiveLe": 143.57681995219102,
      "bandDcaHigh": 161.52392244621487,
      "bandFairHigh": 197.41812743426263,
      "modelCheckNeeded": false,
      "confidence": "높음",
      "confidenceNote": "적정가 후보 모두 중앙값 ±1% 안",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "NTM PER 53.6배(기준 40 초과); 당해 회계연도 예상 EPS 성장률 46.9% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 47.64727228338068,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": null,
        "sectorPerValidPeers": 2,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [
          {
            "ticker": "CSCO",
            "per": 19.97198
          },
          {
            "ticker": "CIEN",
            "per": 20.94424834590576
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 6.056473232876712,
      "ttmEps": 3.7199999999999998,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 3.7636754159368255,
        "peTTM": 62.3566,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 3.7199999999999998,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.4%)",
          "공시 주식수 대조 +1.2%"
        ],
        "gapPct": 1.1740703208824144,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 177.2478528941761,
        "fairHistProxy": 167.28417030759707,
        "proxyPer": 27.620723129678588,
        "trailingPer": 47.64727228338068,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.0250854609493063,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-11-04",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6142188460119833,
        "candSpread": 1.0250854609493063,
        "fairAltExCappedGrowth": 177.2478528941761,
        "fairAltGapPct": -1.2387359167324807,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 29.63292629875842,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 177.2478528941761,
          "per": 47.64727228338068,
          "eps": 3.7199999999999998,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 181.69419698630136,
          "per": 30,
          "eps": 6.056473232876712,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.59배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 179.0544704196908,
          "newFairPrice": 179.12389617311544,
          "changePct": 0.03877353816517957,
          "epsEffect": 0.13746452212766194,
          "perEffect": -0.0680387687030142,
          "otherEffect": 0,
          "note": "EPS 6.0287->6.0333(적정PER 29.70배 유지 가정 시 +0.14) + 적정PER 29.70->29.69배(EPS 6.0333 유지 가정 시 -0.07)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 179.12389617311544,
          "newFairPrice": 179.1933219265401,
          "changePct": 0.038758510119482004,
          "epsEffect": 0.13741232716239063,
          "perEffect": -0.06798657373772009,
          "otherEffect": 0,
          "note": "EPS 6.0333->6.0380(적정PER 29.69배 유지 가정 시 +0.14) + 적정PER 29.69->29.68배(EPS 6.0380 유지 가정 시 -0.07)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 179.1933219265401,
          "newFairPrice": 179.47102494023875,
          "changePct": 0.15497397487417797,
          "epsEffect": 0.5494408488677515,
          "perEffect": -0.2717378351691136,
          "otherEffect": 0,
          "note": "EPS 6.0380->6.0565(적정PER 29.68배 유지 가정 시 +0.55) + 적정PER 29.68->29.63배(EPS 6.0565 유지 가정 시 -0.27)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ETN": {
      "ticker": "ETN",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "분할매수",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 336.07000732421875,
      "fairPrice": 403.2154091523288,
      "ratio": 0.8334751095716595,
      "bandAggressiveLe": 322.57232732186304,
      "bandDcaHigh": 362.89386823709594,
      "bandFairHigh": 443.5369500675617,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±24%",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 30.479426771830145,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 26.89923,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 24.6675,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 26.89923,
        "peers": [
          {
            "ticker": "HUBB",
            "per": 18.66361
          },
          {
            "ticker": "VRT",
            "per": 26.89923
          },
          {
            "ticker": "MOD",
            "per": 49.113981669793674
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.346018410958905,
      "ttmEps": 10.01,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 10.059687236563498,
        "peTTM": 33.4076,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 10.01,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.3%)",
          "공시 주식수 대조 +0.2%"
        ],
        "gapPct": 0.4963759896453368,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 305.09906198601976,
        "fairHistProxy": 414.3629761525198,
        "proxyPer": 25.34947445518092,
        "trailingPer": 30.479426771830145,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-11-03",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6123815444432003,
        "candSpread": 1.4411558854309614,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 24.6675,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 305.09906198601976,
          "per": 30.479426771830145,
          "eps": 10.01,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 439.6953088206181,
          "per": 26.89923,
          "eps": 16.346018410958905,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 403.2154091523288,
          "per": 24.6675,
          "eps": 16.346018410958905,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 402.16889620931505,
          "newFairPrice": 402.34331503315076,
          "changePct": 0.04336954584994293,
          "epsEffect": 0.1744188238356982,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.3036->16.3107(적정PER 24.67배 유지 가정 시 +0.17) + 적정PER 24.67->24.67배(EPS 16.3107 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 402.34331503315076,
          "newFairPrice": 402.51773385698624,
          "changePct": 0.0433507448287316,
          "epsEffect": 0.17441882383552293,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.3107->16.3177(적정PER 24.67배 유지 가정 시 +0.17) + 적정PER 24.67->24.67배(EPS 16.3177 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 402.51773385698624,
          "newFairPrice": 403.2154091523288,
          "changePct": 0.17332784040527058,
          "epsEffect": 0.6976752953425299,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.3177->16.3460(적정PER 24.67배 유지 가정 시 +0.70) + 적정PER 24.67->24.67배(EPS 16.3460 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "HUBB": {
      "ticker": "HUBB",
      "asOf": "2026-12-29",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-16",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-16, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "관망(적정가 근처)",
        "chosenAction": "관망(적정가 근처)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 1,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 447.4800109863281,
      "fairPrice": 458.0723307193263,
      "ratio": 0.9768763162001846,
      "bandAggressiveLe": 366.4578645754611,
      "bandDcaHigh": 412.2650976473937,
      "bandFairHigh": 503.879563791259,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±35%",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 26.85066416877645,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 26.89923,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 18.81000075,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 26.89923,
        "peers": [
          {
            "ticker": "ETN",
            "per": 23.57188
          },
          {
            "ticker": "VRT",
            "per": 26.89923
          },
          {
            "ticker": "MOD",
            "per": 49.113981669793674
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 23.048504328767123,
      "ttmEps": 17.060000000000002,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 17.305483897884503,
        "peTTM": 25.8577,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 17.060000000000002,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.7%)",
          "공시 주식수 대조 +0.4%"
        ],
        "gapPct": 1.4389443017848835,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 458.0723307193263,
        "fairHistProxy": 496.3976427146703,
        "proxyPer": 21.537086989853407,
        "trailingPer": 26.85066416877645,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-28",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.7401781806165707,
        "candSpread": 1.4300493847667708,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 19.874275752791497,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 458.0723307193263,
          "per": 26.85066416877645,
          "eps": 17.060000000000002,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 619.9870190955024,
          "per": 26.89923,
          "eps": 23.048504328767123,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 433.54238371048785,
          "per": 18.81000075,
          "eps": 23.048504328767123,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-10-29",
          "prevFairPrice": 453.5077178106343,
          "newFairPrice": 458.0723307193263,
          "changePct": 1.0065127294257024,
          "epsEffect": 0.9837325624101527,
          "perEffect": 3.5808803462818743,
          "otherEffect": 0,
          "note": "EPS 22.5957->22.6447(적정PER 20.07배 유지 가정 시 +0.98) + 적정PER 20.07->20.23배(EPS 22.6447 유지 가정 시 +3.58)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 458.0723307193263,
          "newFairPrice": 440.8243069954278,
          "changePct": -3.7653493929252155,
          "epsEffect": 5.6558355914848715,
          "perEffect": -22.90385931538339,
          "otherEffect": 0,
          "note": "EPS 22.6447->22.9243(적정PER 20.23배 유지 가정 시 +5.66) + 적정PER 20.23->19.23배(EPS 22.9243 유지 가정 시 -22.90)",
          "ruleChange": null
        },
        {
          "date": "2026-12-17",
          "prevFairPrice": 440.8243069954278,
          "newFairPrice": 458.0723307193263,
          "changePct": 3.9126752881341083,
          "epsEffect": 0.11645998255358966,
          "perEffect": 17.131563741344962,
          "otherEffect": 0,
          "note": "EPS 22.9243->22.9304(적정PER 19.23배 유지 가정 시 +0.12) + 적정PER 19.23->19.98배(EPS 22.9304 유지 가정 시 +17.13)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "VRT": {
      "ticker": "VRT",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "적극 모아가기",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "적극 모아가기",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-07",
            "action": "적극 모아가기",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-07, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "적극 모아가기",
        "chosenAction": "적극 모아가기",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 3,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 적극 모아가기 · Finnhub 쪽 결과 적극 모아가기"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 187.5800018310547,
      "fairPrice": 254.17990340515314,
      "ratio": 0.7379812460313169,
      "bandAggressiveLe": 203.34392272412254,
      "bandDcaHigh": 228.76191306463784,
      "bandFairHigh": 279.5978937456685,
      "modelCheckNeeded": false,
      "confidence": "높음",
      "confidenceNote": "적정가 후보 모두 중앙값 ±17% 안",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 71.2% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 47.510262318720216,
        "historicalPerYearsUsed": 3,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 23.57188,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 23.57188,
        "peers": [
          {
            "ticker": "ETN",
            "per": 23.57188
          },
          {
            "ticker": "HUBB",
            "per": 18.66361
          },
          {
            "ticker": "MOD",
            "per": 49.113981669793674
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.913538246575342,
      "ttmEps": 5.35,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 5.8852136074324335,
        "peTTM": 31.8731,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 5.35,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.8%)",
          "공시 주식수 대조 +1.8%"
        ],
        "gapPct": 10.003992662288486,
        "gapPrevPct": 33.14962912743062,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 254.17990340515314,
        "fairHistProxy": 351.1382794502086,
        "proxyPer": 35.4200761339182,
        "trailingPer": 47.510262318720216,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-28",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.5396660472710811,
        "candSpread": 1.2727028985384279,
        "fairAltExCappedGrowth": 243.93031866441876,
        "fairAltGapPct": -4.032413500605092,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.63967547035593,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 254.17990340515314,
          "per": 47.510262318720216,
          "eps": 5.35,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 233.6807339236844,
          "per": 23.57188,
          "eps": 9.913538246575342,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 297.40614739726027,
          "per": 30,
          "eps": 9.913538246575342,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.02배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-11-17",
          "prevFairPrice": 244.0818722009765,
          "newFairPrice": 254.17990340515314,
          "changePct": 4.13714919224396,
          "epsEffect": -0.5958936718305741,
          "perEffect": 10.69392487600721,
          "otherEffect": 0,
          "note": "EPS 9.5738->9.5504(적정PER 25.49배 유지 가정 시 -0.60) + 적정PER 25.49->26.61배(EPS 9.5504 유지 가정 시 +10.69)",
          "ruleChange": null
        },
        {
          "date": "2026-12-07",
          "prevFairPrice": 254.17990340515314,
          "newFairPrice": 284.75679654384976,
          "changePct": 12.02962654760247,
          "epsEffect": 4.715077899336113,
          "perEffect": 25.8618152393605,
          "otherEffect": 0,
          "note": "EPS 9.5504->9.7276(적정PER 26.61배 유지 가정 시 +4.72) + 적정PER 26.61->29.27배(EPS 9.7276 유지 가정 시 +25.86)",
          "ruleChange": null
        },
        {
          "date": "2026-12-08",
          "prevFairPrice": 284.75679654384976,
          "newFairPrice": 254.17990340515314,
          "changePct": -10.737897570774251,
          "epsEffect": 0.21777848995044763,
          "perEffect": -30.79467162864707,
          "otherEffect": 0,
          "note": "EPS 9.7276->9.7350(적정PER 29.27배 유지 가정 시 +0.22) + 적정PER 29.27->26.11배(EPS 9.7350 유지 가정 시 -30.79)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MOD": {
      "ticker": "MOD",
      "asOf": "2026-12-29",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "관망(적정가 근처)",
        "chosenAction": "관망(적정가 근처)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 1,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 253.75,
      "fairPrice": 244.96807109619942,
      "ratio": 1.0358492797224659,
      "bandAggressiveLe": 195.97445687695955,
      "bandDcaHigh": 220.4712639865795,
      "bandFairHigh": 269.4648782058194,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: 과거 PER 이력 부족(0년치); WO8-B 분류 불가(이력 부족 - 유효 0개년 <5년; corporate_events.json 기업분할/분리상장(2026-10-01) 이전 회계연도 8개 제외)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 0개년(<5년 기준) - corporate_events.json 기업분할/분리상장(2026-10-01) 이전 회계연도 8개 제외",
      "candidates": {
        "historicalPer": null,
        "historicalPerYearsUsed": 0,
        "historicalPerEpsBasis": null,
        "sectorPer": 23.57188,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 23.57188,
        "peers": [
          {
            "ticker": "ETN",
            "per": 23.57188
          },
          {
            "ticker": "HUBB",
            "per": 18.66361
          },
          {
            "ticker": "VRT",
            "per": 26.89923
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.145397589041094,
      "ttmEps": 2.39,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 2.4520224957965326,
        "peTTM": 103.486,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 2.39,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±2.4%)",
          "공시 주식수 대조 +0.7%"
        ],
        "gapPct": 2.5950835061310684,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": null,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": null,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.2727028985384279,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-11-04",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.26133363549594946,
        "candSpread": 1.2727028985384279,
        "fairAltExCappedGrowth": 215.574214521166,
        "fairAltGapPct": -11.999056221286242,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 0개년 <5년) - corporate_events.json 기업분할/분리상장(2026-10-01) 이전 회계연도 8개 제외 - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 26.785940000000004,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "sector_per",
          "fairPrice": 215.574214521166,
          "per": 23.57188,
          "eps": 9.145397589041094,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 274.3619276712328,
          "per": 30,
          "eps": 9.145397589041094,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(0년치)",
        "WO8-B 분류 불가(이력 부족 - 유효 0개년 <5년; corporate_events.json 기업분할/분리상장(2026-10-01) 이전 회계연도 8개 제외)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 247.23257134261098,
          "newFairPrice": 247.6045656709945,
          "changePct": 0.15046331733856308,
          "epsEffect": 0.37199432838354074,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.2299->9.2438(적정PER 26.79배 유지 가정 시 +0.37) + 적정PER 26.79->26.79배(EPS 9.2438 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 247.6045656709945,
          "newFairPrice": 243.47807126072985,
          "changePct": -1.6665663652372833,
          "epsEffect": -4.1264944102646615,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.2438->9.0898(적정PER 26.79배 유지 가정 시 -4.13) + 적정PER 26.79->26.79배(EPS 9.0898 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 243.47807126072985,
          "newFairPrice": 244.96807109619942,
          "changePct": 0.611964694707147,
          "epsEffect": 1.4899998354695574,
          "perEffect": 3.249097911265542e-14,
          "otherEffect": 0,
          "note": "EPS 9.0898->9.1454(적정PER 26.79배 유지 가정 시 +1.49) + 적정PER 26.79->26.79배(EPS 9.1454 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PWR": {
      "ticker": "PWR",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-10-29",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-10-29, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지",
        "chosenAction": "신규 추격 금지",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 669.1400146484375,
      "fairPrice": 476.4864067382812,
      "ratio": 1.4043213094554758,
      "bandAggressiveLe": 381.18912539062495,
      "bandDcaHigh": 428.8377660644531,
      "bandFairHigh": 524.1350474121093,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±37%",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 69.2% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 43.16000061035156,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 19.40473,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 19.40473,
        "peers": [
          {
            "ticker": "EME",
            "per": 17.70811
          },
          {
            "ticker": "FIX",
            "per": 19.40473
          },
          {
            "ticker": "MTZ",
            "per": 20.864999369790063
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 21.784264164383558,
      "ttmEps": 11.04,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 11.18660186786251,
        "peTTM": 59.8162,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 11.04,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.7%)",
          "공시 주식수 대조 +1.4%"
        ],
        "gapPct": 1.3279154697691142,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 476.4864067382812,
        "fairHistProxy": 752.3445207423425,
        "proxyPer": 34.53614568135825,
        "trailingPer": 43.16000061035156,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-29",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.5067878316518939,
        "candSpread": 1.546014811852574,
        "fairAltExCappedGrowth": 449.60208554840983,
        "fairAltGapPct": -5.642201080594111,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.872963123414483,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 476.4864067382812,
          "per": 43.16000061035156,
          "eps": 11.04,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 422.71776435853855,
          "per": 19.40473,
          "eps": 21.784264164383558,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 653.5279249315067,
          "per": 30,
          "eps": 21.784264164383558,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.22배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-10-28",
          "prevFairPrice": 406.9705253875068,
          "newFairPrice": 407.74198015388055,
          "changePct": 0.18956035345290984,
          "epsEffect": 0.7714547663737414,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 19.3396->19.3763(적정PER 21.04배 유지 가정 시 +0.77) + 적정PER 21.04->21.04배(EPS 19.3763 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-10-29",
          "prevFairPrice": 407.74198015388055,
          "newFairPrice": 407.9253739010761,
          "changePct": 0.04497789193213665,
          "epsEffect": 0.18339374719552945,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 19.3763->19.3850(적정PER 21.04배 유지 가정 시 +0.18) + 적정PER 21.04->21.04배(EPS 19.3850 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-10-30",
          "prevFairPrice": 407.9253739010761,
          "newFairPrice": 476.4864067382812,
          "changePct": 16.807248880240397,
          "epsEffect": 0.183393747195679,
          "perEffect": 68.37763909000938,
          "otherEffect": 0,
          "note": "EPS 19.3850->19.3937(적정PER 21.04배 유지 가정 시 +0.18) + 적정PER 21.04->24.57배(EPS 19.3937 유지 가정 시 +68.38)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "EME": {
      "ticker": "EME",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "분할매수",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 692.280029296875,
      "fairPrice": 856.0718186627894,
      "ratio": 0.8086705042787622,
      "bandAggressiveLe": 684.8574549302316,
      "bandDcaHigh": 770.4646367965105,
      "bandFairHigh": 941.6790005290684,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±44% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 35.0% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 18.28518526053723,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 20.864999369790063,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 20.864999369790063,
        "peers": [
          {
            "ticker": "PWR",
            "per": 30.49887
          },
          {
            "ticker": "FIX",
            "per": 19.40473
          },
          {
            "ticker": "MTZ",
            "per": 20.864999369790063
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 41.02908432876713,
      "ttmEps": 34.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 35.37093957167765,
        "peTTM": 19.572,
        "finnhubUpdated": "2026-12-28 23:28",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 34.62,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±1.5%)",
          "공시 주식수 대조 +1.0%"
        ],
        "gapPct": 2.169091772610221,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 633.0331137197988,
        "fairHistProxy": 531.5184157430302,
        "proxyPer": 12.95467409128508,
        "trailingPer": 18.28518526053723,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-29",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.8437916801308318,
        "candSpread": 1.9444046499087855,
        "fairAltExCappedGrowth": 744.5524661912941,
        "fairAltGapPct": -13.026868779034439,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.864999369790063,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 633.0331137197988,
          "per": 18.28518526053723,
          "eps": 34.62,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 856.0718186627894,
          "per": 20.864999369790063,
          "eps": 41.02908432876713,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1230.8725298630138,
          "per": 30,
          "eps": 41.02908432876713,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.64배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 859.0784655464129,
          "newFairPrice": 822.2852227387533,
          "changePct": -4.282873367598313,
          "epsEffect": 0.3523734888793485,
          "perEffect": -37.14561629653887,
          "otherEffect": 0,
          "note": "EPS 40.9284->40.9451(적정PER 20.99배 유지 가정 시 +0.35) + 적정PER 20.99->20.08배(EPS 40.9451 유지 가정 시 -37.15)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 822.2852227387533,
          "newFairPrice": 841.8326342290984,
          "changePct": 2.377205737108992,
          "epsEffect": 0.33714349035433067,
          "perEffect": 19.210267999990762,
          "otherEffect": 0,
          "note": "EPS 40.9451->40.9619(적정PER 20.08배 유지 가정 시 +0.34) + 적정PER 20.08->20.55배(EPS 40.9619 유지 가정 시 +19.21)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 841.8326342290984,
          "newFairPrice": 856.0718186627894,
          "changePct": 1.6914507533591163,
          "epsEffect": 1.3800665007404032,
          "perEffect": 12.859117932950594,
          "otherEffect": 0,
          "note": "EPS 40.9619->41.0291(적정PER 20.55배 유지 가정 시 +1.38) + 적정PER 20.55->20.86배(EPS 41.0291 유지 가정 시 +12.86)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "FIX": {
      "ticker": "FIX",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "분할매수",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 1186.030029296875,
      "fairPrice": 1402.6062634655825,
      "ratio": 0.8455901418594928,
      "bandAggressiveLe": 1122.0850107724661,
      "bandDcaHigh": 1262.3456371190243,
      "bandFairHigh": 1542.866889812141,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±44% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 76.3% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 25.175573140306934,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 20.864999369790063,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 20.864999369790063,
        "peers": [
          {
            "ticker": "PWR",
            "per": 30.49887
          },
          {
            "ticker": "EME",
            "per": 17.70811
          },
          {
            "ticker": "MTZ",
            "per": 20.864999369790063
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 67.22292383561644,
      "ttmEps": 46.32,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 46.435046582524855,
        "peTTM": 25.5417,
        "finnhubUpdated": "2026-12-28 23:28",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 46.32,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.4%)",
          "공시 주식수 대조 +0.5%"
        ],
        "gapPct": 0.24837345104675723,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1166.1325478590172,
        "fairHistProxy": 946.9683987796154,
        "proxyPer": 14.08698617595516,
        "trailingPer": 25.175573140306934,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-22",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6890506594635574,
        "candSpread": 1.7293812086551126,
        "fairAltExCappedGrowth": 1284.3694056622999,
        "fairAltGapPct": -8.429796792090539,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.864999369790063,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 1166.1325478590172,
          "per": 25.175573140306934,
          "eps": 46.32,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 1402.6062634655825,
          "per": 20.864999369790063,
          "eps": 67.22292383561644,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 2016.6877150684932,
          "per": 30,
          "eps": 67.22292383561644,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 1405.3357245343693,
          "newFairPrice": 1345.4981287205135,
          "changePct": -4.257886195391629,
          "epsEffect": 0.9434517291108635,
          "perEffect": -60.78104754296685,
          "otherEffect": 0,
          "note": "EPS 66.9532->66.9982(적정PER 20.99배 유지 가정 시 +0.94) + 적정PER 20.99->20.08배(EPS 66.9982 유지 가정 시 -60.78)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 1345.4981287205135,
          "newFairPrice": 1377.8425940556413,
          "changePct": 2.403902662123015,
          "epsEffect": 0.9026746306727372,
          "perEffect": 31.441790704455016,
          "otherEffect": 0,
          "note": "EPS 66.9982->67.0431(적정PER 20.08배 유지 가정 시 +0.90) + 적정PER 20.08->20.55배(EPS 67.0431 유지 가정 시 +31.44)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 1377.8425940556413,
          "newFairPrice": 1402.6062634655825,
          "changePct": 1.7972785510317322,
          "epsEffect": 3.6950172686146976,
          "perEffect": 21.068652141326556,
          "otherEffect": 0,
          "note": "EPS 67.0431->67.2229(적정PER 20.55배 유지 가정 시 +3.70) + 적정PER 20.55->20.86배(EPS 67.2229 유지 가정 시 +21.07)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "COHR": {
      "ticker": "COHR",
      "asOf": "2026-12-29",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "관망(적정가 근처)",
        "chosenAction": "관망(적정가 근처)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 1,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 252,
      "fairPrice": 275.2192634808873,
      "ratio": 0.9156335817950484,
      "bandAggressiveLe": 220.17541078470987,
      "bandDcaHigh": 247.6973371327986,
      "bandFairHigh": 302.7411898289761,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: 과거 PER 이력 부족(2년치)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 32.88331099928821,
        "historicalPerYearsUsed": 2,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": null,
        "sectorPerValidPeers": 2,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [
          {
            "ticker": "LITE",
            "per": 32.50994
          },
          {
            "ticker": "AAOI",
            "per": 17.8492
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 13.06469893150685,
      "ttmEps": 4.82,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.7883801973876725,
        "peTTM": 52.6274,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 4.82,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 흔들림 6.0% - SEC 대조 확인(SEC 자동 대조): SEC XBRL EarningsPerShareDiluted 4개 분기 자동 일치",
          "공시 주식수 대조 +2.8%"
        ],
        "gapPct": -0.6560125023304497,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 158.4975590165692,
        "fairHistProxy": 282.88878148510605,
        "proxyPer": 21.652912399143847,
        "trailingPer": 32.88331099928821,
        "modelSplitEligible": true,
        "modelSplitRatio": 2.4728517611065057,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-11-04",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.3689331093865531,
        "candSpread": 2.4728517611065057,
        "fairAltExCappedGrowth": 158.4975590165692,
        "fairAltGapPct": -42.41044140154233,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.06587108694622,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 158.4975590165692,
          "per": 32.88331099928821,
          "eps": 4.82,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 391.9409679452055,
          "per": 30,
          "eps": 13.06469893150685,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(2년치)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 273.87987115212024,
          "newFairPrice": 274.10310320691474,
          "changePct": 0.0815072877957156,
          "epsEffect": 0.31412641160142807,
          "perEffect": -0.0908943568069336,
          "otherEffect": 0,
          "note": "EPS 12.9754->12.9903(적정PER 21.11배 유지 가정 시 +0.31) + 적정PER 21.11->21.10배(EPS 12.9903 유지 가정 시 -0.09)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 274.10310320691474,
          "newFairPrice": 274.32633526170923,
          "changePct": 0.08144090752083914,
          "epsEffect": 0.3140222797882145,
          "perEffect": -0.09079022499372096,
          "otherEffect": 0,
          "note": "EPS 12.9903->13.0052(적정PER 21.10배 유지 가정 시 +0.31) + 적정PER 21.10->21.09배(EPS 13.0052 유지 가정 시 -0.09)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 274.32633526170923,
          "newFairPrice": 275.2192634808873,
          "changePct": 0.32549854111754484,
          "epsEffect": 1.2556735451848056,
          "perEffect": -0.3627453260067167,
          "otherEffect": 0,
          "note": "EPS 13.0052->13.0647(적정PER 21.09배 유지 가정 시 +1.26) + 적정PER 21.09->21.07배(EPS 13.0647 유지 가정 시 -0.36)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LITE": {
      "ticker": "LITE",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 633.5399780273438,
      "fairPrice": 977.8249084931507,
      "ratio": 0.6479073835454269,
      "bandAggressiveLe": 782.2599267945207,
      "bandDcaHigh": 880.0424176438356,
      "bandFairHigh": 1075.607399342466,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 부족(2개 미만)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "이익훼손형",
      "stockTypeReason": "TTM EPS $-78.72(적자)",
      "candidates": {
        "historicalPer": 29.03731331896426,
        "historicalPerYearsUsed": 3,
        "historicalPerEpsBasis": null,
        "sectorPer": null,
        "sectorPerValidPeers": 2,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [
          {
            "ticker": "COHR",
            "per": 24.78042273437235
          },
          {
            "ticker": "AAOI",
            "per": 17.8492
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 32.59416361643836,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-27",
          "2026-03-28",
          "2026-06-27",
          "2026-09-26"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": null,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-27)"
        ],
        "gapPct": null,
        "gapCause": null,
        "failReason": "분기별 역산 주식수 불일치(최대 20.3% - 분할·단위·기본/희석 섞임 의심)",
        "source": "없음(분기 검증 실패·peTTM 없음)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": null,
        "fairHistProxy": 994.7738707317131,
        "proxyPer": 30.51999991280692,
        "trailingPer": 29.03731331896426,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-26",
        "latestOfficialSource": "10-Q 2026-11-03",
        "valuationActualPeriodEnd": "2026-09-26",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-26",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": null,
        "candSpread": null,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 30,
      "fairPriceBasis": "적정가 후보 1개(growth_per_peg)만 사용",
      "fairPriceCandidates": [
        {
          "candidate": "growth_per_peg",
          "fairPrice": 977.8249084931507,
          "per": 30,
          "eps": 32.59416361643836,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "TTM EPS 미확보(peTTM 없음) - 과거PER 후보가 적정가에 못 들어감"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 970.3814104109589,
          "newFairPrice": 971.6219934246577,
          "changePct": 0.1278448865970582,
          "epsEffect": 1.2405830136987817,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 32.3460->32.3874(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 32.3874 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 971.6219934246577,
          "newFairPrice": 972.8625764383562,
          "changePct": 0.12768165213364754,
          "epsEffect": 1.2405830136985685,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 32.3874->32.4288(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 32.4288 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 972.8625764383562,
          "newFairPrice": 977.8249084931507,
          "changePct": 0.5100753359186215,
          "epsEffect": 4.962332054794487,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 32.4288->32.5942(적정PER 30.00배 유지 가정 시 +4.96) + 적정PER 30.00->30.00배(EPS 32.5942 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "CEG": {
      "ticker": "CEG",
      "asOf": "2026-12-29",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 275.05999755859375,
      "fairPrice": 284.1948486028176,
      "ratio": 0.9678570843590819,
      "bandAggressiveLe": 227.3558788822541,
      "bandDcaHigh": 255.77536374253586,
      "bandFairHigh": 312.6143334630994,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±44% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 34.7% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 23.331337203522644,
        "historicalPerYearsUsed": 3,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 11.8974,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 11.8974,
        "peers": [
          {
            "ticker": "VST",
            "per": 13.65204
          },
          {
            "ticker": "NRG",
            "per": 9.74034
          },
          {
            "ticker": "TLN",
            "per": 11.8974
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 13.378279397260274,
      "ttmEps": 12.180821275855074,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.180821275855074,
        "peTTM": 22.5814,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": null,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)"
        ],
        "gapPct": null,
        "gapCause": null,
        "failReason": "분기별 역산 주식수 불일치(최대 15.4% - 분할·단위·기본/희석 섞임 의심)",
        "source": "finnhub_peTTM(분기 검증 실패 - 임시)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 284.1948486028176,
        "fairHistProxy": 230.20787516759034,
        "proxyPer": 17.207584647599333,
        "trailingPer": 23.331337203522644,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-11-09",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": false
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.9104923670789514,
        "candSpread": 2.5215593322910888,
        "fairAltExCappedGrowth": 221.680794951891,
        "fairAltGapPct": -21.996898943898323,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.243004437552532,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 284.1948486028176,
          "per": 23.331337203522644,
          "eps": 12.180821275855074,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 159.16674130096436,
          "per": 11.8974,
          "eps": 13.378279397260274,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 401.3483819178082,
          "per": 30,
          "eps": 13.378279397260274,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.52배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 296.48134853612714,
          "newFairPrice": 290.93674004914675,
          "changePct": -1.870137367614127,
          "epsEffect": 0.04481330334435584,
          "perEffect": -5.58942179032475,
          "otherEffect": 0,
          "note": "EPS 13.3662->13.3682(적정PER 22.18배 유지 가정 시 +0.04) + 적정PER 22.18->21.76배(EPS 13.3682 유지 가정 시 -5.59)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 290.93674004914675,
          "newFairPrice": 289.8986343879336,
          "changePct": -0.35681490795482707,
          "epsEffect": 0.043968587139028306,
          "perEffect": -1.0820742483521628,
          "otherEffect": 0,
          "note": "EPS 13.3682->13.3702(적정PER 21.76배 유지 가정 시 +0.04) + 적정PER 21.76->21.68배(EPS 13.3702 유지 가정 시 -1.08)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 289.8986343879336,
          "newFairPrice": 284.1948486028176,
          "changePct": -1.9675104014058111,
          "epsEffect": 0.17522032202498072,
          "perEffect": -5.879006107141,
          "otherEffect": 0,
          "note": "EPS 13.3702->13.3783(적정PER 21.68배 유지 가정 시 +0.18) + 적정PER 21.68->21.24배(EPS 13.3783 유지 가정 시 -5.88)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "VST": {
      "ticker": "VST",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": true,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 147.99000549316406,
      "fairPrice": 127.85066348759092,
      "ratio": 1.1575223894518767,
      "bandAggressiveLe": 102.28053079007275,
      "bandDcaHigh": 115.06559713883183,
      "bandFairHigh": 140.63572983635004,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±138% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(2/3: FCF 2년 연속 악화(3.8B→2.5B→1.3B), 부채/자본 3.45)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "현금흐름 거부권(2/3: FCF 2년 연속 악화(3.8B→2.5B→1.3B), 부채/자본 3.45)"
      ],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 15.123076805701622,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 11.8974,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 11.8974,
        "peers": [
          {
            "ticker": "CEG",
            "per": 19.95291
          },
          {
            "ticker": "NRG",
            "per": 9.74034
          },
          {
            "ticker": "TLN",
            "per": 11.8974
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 10.154302958904111,
      "ttmEps": 8.454011384732857,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 8.454011384732857,
        "peTTM": 17.5053,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": null,
        "checks": [],
        "gapPct": null,
        "gapCause": null,
        "failReason": "분기 EPS 결측(Q4'25)",
        "source": "finnhub_peTTM(분기 검증 실패 - 임시)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 127.85066348759092,
        "fairHistProxy": 124.96343469441958,
        "proxyPer": 12.306451284757223,
        "trailingPer": 15.123076805701622,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-11-09",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.8325545750355713,
        "candSpread": 2.5215593322910888,
        "fairAltExCappedGrowth": 124.33023375542834,
        "fairAltGapPct": -2.7535482696218305,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 12.590786783201219,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 127.85066348759092,
          "per": 15.123076805701622,
          "eps": 8.454011384732857,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 120.80980402326577,
          "per": 11.8974,
          "eps": 10.154302958904111,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 304.62908876712333,
          "per": 30,
          "eps": 10.154302958904111,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.52배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "⚠ 사업 경고(현금흐름/EPS 하향): 현금흐름 거부권 발동(2/3: FCF 2년 연속 악화(3.8B→2.5B→1.3B), 부채/자본 3.45)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 128.87538521608462,
          "newFairPrice": 129.23944152800297,
          "changePct": 0.2824870795209929,
          "epsEffect": 0.04309237266616934,
          "perEffect": 0.32096393925217276,
          "otherEffect": 0,
          "note": "EPS 10.1340->10.1374(적정PER 12.72배 유지 가정 시 +0.04) + 적정PER 12.72->12.75배(EPS 10.1374 유지 가정 시 +0.32)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 129.23944152800297,
          "newFairPrice": 129.48013119242952,
          "changePct": 0.1862354569014467,
          "epsEffect": 0.043199658277543816,
          "perEffect": 0.19749000614900827,
          "otherEffect": 0,
          "note": "EPS 10.1374->10.1407(적정PER 12.75배 유지 가정 시 +0.04) + 적정PER 12.75->12.77배(EPS 10.1407 유지 가정 시 +0.20)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 129.48013119242952,
          "newFairPrice": 127.85066348759092,
          "changePct": -1.258469303229958,
          "epsEffect": 0.17306259741973193,
          "perEffect": -1.802530302258344,
          "otherEffect": 0,
          "note": "EPS 10.1407->10.1543(적정PER 12.77배 유지 가정 시 +0.17) + 적정PER 12.77->12.59배(EPS 10.1543 유지 가정 시 -1.80)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GEV": {
      "ticker": "GEV",
      "asOf": "2026-12-29",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-11",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-11, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "관망(적정가 근처)",
        "chosenAction": "관망(적정가 근처)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 1,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 1216.3863415341004,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 816.0900268554688,
      "fairPrice": 787.4139,
      "ratio": 1.036418111053753,
      "bandAggressiveLe": 629.9311200000001,
      "bandDcaHigh": 708.67251,
      "bandFairHigh": 866.15529,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: 다음회계연도 대안 기준 사용; 과거 PER 이력 부족(2년치); WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": 47.94687991364474,
        "historicalPerYearsUsed": 2,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 23.06984,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 23.06984,
        "peers": [
          {
            "ticker": "ETN",
            "per": 23.57188
          },
          {
            "ticker": "HUBB",
            "per": 18.66361
          },
          {
            "ticker": "SMNEY",
            "per": 23.06984
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 26.24713,
      "ttmEps": 38.11,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 39.28155543842567,
        "peTTM": 20.7754,
        "finnhubUpdated": "2026-12-28 23:27",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 38.11,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±2.0%)",
          "공시 주식수 대조 +1.4%"
        ],
        "gapPct": 3.07414179592147,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1827.255593509001,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": 47.94687991364474,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-28",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 1.451968272340633,
        "candSpread": 3.017677989632289,
        "fairAltExCappedGrowth": 1216.3863415341004,
        "fairAltGapPct": 54.47864732056424,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 30.000000000000004,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 1827.255593509001,
          "per": 47.94687991364474,
          "eps": 38.11,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 605.5170895591999,
          "per": 23.06984,
          "eps": 26.24713,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 787.4139,
          "per": 30,
          "eps": 26.24713,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.08배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "다음회계연도 대안 기준 사용",
        "과거 PER 이력 부족(2년치)",
        "WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))"
      ],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 787.7925,
          "newFairPrice": 789.9048,
          "changePct": 0.2681289806643253,
          "epsEffect": 2.112299999999969,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 26.2598->26.3302(적정PER 30.00배 유지 가정 시 +2.11) + 적정PER 30.00->30.00배(EPS 26.3302 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 789.9048,
          "newFairPrice": 787.7925,
          "changePct": -0.2674119716705108,
          "epsEffect": -2.112299999999969,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 26.3302->26.2598(적정PER 30.00배 유지 가정 시 -2.11) + 적정PER 30.00->30.00배(EPS 26.2598 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-12",
          "prevFairPrice": 787.7925,
          "newFairPrice": 787.4139,
          "changePct": -0.0480583402355323,
          "epsEffect": -0.37860000000005556,
          "perEffect": 9.324853778025499e-14,
          "otherEffect": 0,
          "note": "EPS 26.2598->26.2471(적정PER 30.00배 유지 가정 시 -0.38) + 적정PER 30.00->30.00배(EPS 26.2471 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "BE": {
      "ticker": "BE",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": true,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 214.13999938964844,
      "fairPrice": 161.19702328767124,
      "ratio": 1.328436437734309,
      "bandAggressiveLe": 128.957618630137,
      "bandDcaHigh": 145.07732095890412,
      "bandFairHigh": 177.3167256164384,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 부족(2개 미만) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(2/3: 부채/자본 1.38, 발행주식수 +3.9%(3개분기)); EPS 하향 수정이 상향보다 많음(방향은 혼조)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "현금흐름 거부권(2/3: 부채/자본 1.38, 발행주식수 +3.9%(3개분기))",
        "EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": null,
        "historicalPerYearsUsed": 0,
        "historicalPerEpsBasis": null,
        "sectorPer": null,
        "sectorPerValidPeers": 0,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [],
        "excluded": [],
        "note": "비교군 없음(peer_groups.json에 비교군 정의 자체가 없음)"
      },
      "epsUsedForCandidates": 5.373234109589041,
      "ttmEps": 1.767261828494959,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.767261828494959,
        "peTTM": 121.1705,
        "finnhubUpdated": "2026-12-28 23:28",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": null,
        "checks": [],
        "gapPct": null,
        "gapCause": null,
        "failReason": "분기 EPS 결측(Q4'25)",
        "source": "finnhub_peTTM(분기 검증 실패 - 임시)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": null,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": null,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-22",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.32890095470456315,
        "candSpread": null,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 30.000000000000004,
      "fairPriceBasis": "적정가 후보 1개(growth_per_peg)만 사용",
      "fairPriceCandidates": [
        {
          "candidate": "growth_per_peg",
          "fairPrice": 161.19702328767124,
          "per": 30,
          "eps": 5.373234109589041,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(0년치)",
        "⚠ 사업 경고(현금흐름/EPS 하향): 현금흐름 거부권 발동(2/3: 부채/자본 1.38, 발행주식수 +3.9%(3개분기)); EPS 하향 수정이 상향보다 많음(방향은 혼조)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 160.15339315068496,
          "newFairPrice": 160.3273315068493,
          "changePct": 0.1086073499552315,
          "epsEffect": 0.17393835616435818,
          "perEffect": -1.8986570124332202e-14,
          "otherEffect": 0,
          "note": "EPS 5.3384->5.3442(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.3442 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 160.3273315068493,
          "newFairPrice": 160.5012698630137,
          "changePct": 0.10848952236005266,
          "epsEffect": 0.1739383561643848,
          "perEffect": 1.9007168563572645e-14,
          "otherEffect": 0,
          "note": "EPS 5.3442->5.3500(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.3500 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 160.5012698630137,
          "newFairPrice": 161.19702328767124,
          "changePct": 0.4334878005958196,
          "epsEffect": 0.6957534246575393,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 5.3500->5.3732(적정PER 30.00배 유지 가정 시 +0.70) + 적정PER 30.00->30.00배(EPS 5.3732 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AAPL": {
      "ticker": "AAPL",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 343.760009765625,
      "fairPrice": 196.2902412907534,
      "ratio": 1.7512842589888773,
      "bandAggressiveLe": 157.03219303260275,
      "bandDcaHigh": 176.66121716167808,
      "bandFairHigh": 215.91926541982878,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±58% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 수정 방향 하향(하향)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 수정 방향 하향(하향)"
      ],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 34.243968728400425,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 20.192149999999998,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 13.057500300000001,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 20.192149999999998,
        "peers": [
          {
            "ticker": "MSFT",
            "per": 24.5902
          },
          {
            "ticker": "GOOGL",
            "per": 17.65699
          },
          {
            "ticker": "META",
            "per": 18.7048
          },
          {
            "ticker": "AMZN",
            "per": 21.6795
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.721116438356164,
      "ttmEps": 9.045078298907123,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.045078298907123,
        "peTTM": 38.0052,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-27",
          "2026-03-28",
          "2026-06-27",
          "2026-09-26"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": null,
        "checks": [],
        "gapPct": null,
        "gapCause": null,
        "failReason": "분기 EPS 결측(Q3'26)",
        "source": "finnhub_peTTM(분기 검증 실패 - 임시)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 309.73937841370883,
        "fairHistProxy": 273.7421728087572,
        "proxyPer": 28.15954057793868,
        "trailingPer": 34.243968728400425,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-26",
        "latestOfficialSource": "10-K 2026-11-03",
        "valuationActualPeriodEnd": "2026-09-26",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-26",
          "eps": "결측",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.9304567388184316,
        "candSpread": 2.440170839377872,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.192149999999998,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 309.73937841370883,
          "per": 34.243968728400425,
          "eps": 9.045078298907123,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 196.2902412907534,
          "per": 20.192149999999998,
          "eps": 9.721116438356164,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 126.93348081017055,
          "per": 13.057500300000001,
          "eps": 9.721116438356164,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 2.62배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 수정 방향 하향(하향)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 195.90366064276986,
          "newFairPrice": 195.96809075076712,
          "changePct": 0.032888669760358286,
          "epsEffect": 0.06443010799725189,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.7020->9.7052(적정PER 20.19배 유지 가정 시 +0.06) + 적정PER 20.19->20.19배(EPS 9.7052 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 195.96809075076712,
          "newFairPrice": 196.03252085876434,
          "changePct": 0.03287785667063909,
          "epsEffect": 0.06443010799725189,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.7052->9.7084(적정PER 20.19배 유지 가정 시 +0.06) + 적정PER 20.19->20.19배(EPS 9.7084 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 196.03252085876434,
          "newFairPrice": 196.2902412907534,
          "changePct": 0.13146820275537402,
          "epsEffect": 0.25772043198904343,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.7084->9.7211(적정PER 20.19배 유지 가정 시 +0.26) + 적정PER 20.19->20.19배(EPS 9.7211 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MSFT": {
      "ticker": "MSFT",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "적극 모아가기",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "적극 모아가기",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "적극 모아가기",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "적극 모아가기",
        "chosenAction": "적극 모아가기",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 3,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 적극 모아가기 · Finnhub 쪽 결과 적극 모아가기"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 463.7300109863281,
      "fairPrice": 616.974287347463,
      "ratio": 0.7516196711860182,
      "bandAggressiveLe": 493.5794298779704,
      "bandDcaHigh": 555.2768586127168,
      "bandFairHigh": 678.6717160822094,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±27%",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 35.179752948855565,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 20.192149999999998,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 27.8249985,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 20.192149999999998,
        "peers": [
          {
            "ticker": "AAPL",
            "per": 35.75579
          },
          {
            "ticker": "GOOGL",
            "per": 17.65699
          },
          {
            "ticker": "META",
            "per": 18.7048
          },
          {
            "ticker": "AMZN",
            "per": 21.6795
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 22.173380794520547,
      "ttmEps": 19.16,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 19.087074190131016,
        "peTTM": 24.2955,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 19.16,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.2%)",
          "공시 주식수 대조 +0.3%"
        ],
        "gapPct": -0.38061487405524064,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 674.0440665000726,
        "fairHistProxy": 622.4630799896414,
        "proxyPer": 28.07253822761496,
        "trailingPer": 35.179752948855565,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-28",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.8640991726771224,
        "candSpread": 1.505475911088797,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 27.8249985,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 674.0440665000726,
          "per": 35.179752948855565,
          "eps": 19.16,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 447.72823101007805,
          "per": 20.192149999999998,
          "eps": 22.173380794520547,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 616.974287347463,
          "per": 27.8249985,
          "eps": 22.173380794520547,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 1.74배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 615.0562972412697,
          "newFairPrice": 615.3759622589686,
          "changePct": 0.05197329401107995,
          "epsEffect": 0.3196650176988925,
          "perEffect": -7.857159808013856e-14,
          "otherEffect": 0,
          "note": "EPS 22.1045->22.1159(적정PER 27.82배 유지 가정 시 +0.32) + 적정PER 27.82->27.82배(EPS 22.1159 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 615.3759622589686,
          "newFairPrice": 615.6956272766674,
          "changePct": 0.05194629581003073,
          "epsEffect": 0.31966501769889244,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 22.1159->22.1274(적정PER 27.82배 유지 가정 시 +0.32) + 적정PER 27.82->27.82배(EPS 22.1274 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 615.6956272766674,
          "newFairPrice": 616.974287347463,
          "changePct": 0.20767730257421593,
          "epsEffect": 1.2786600707955698,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 22.1274->22.1734(적정PER 27.82배 유지 가정 시 +1.28) + 적정PER 27.82->27.82배(EPS 22.1734 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-23",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-23, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "분할매수",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 290.1600036621094,
      "fairPrice": 345.067855175,
      "ratio": 0.840878103568806,
      "bandAggressiveLe": 276.05428414,
      "bandDcaHigh": 310.5610696575,
      "bandFairHigh": 379.5746406925,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: EPS 일회성 정상화 적용; 다음회계연도 대안 기준 사용; 과거 PER 중 일회성 정상화 적용된 연도 있음 / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 하향 수정이 상향보다 많음(방향은 보합)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 하향 수정이 상향보다 많음(방향은 보합)"
      ],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 80.7% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 24.0844831795528,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 23.13485,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 23.13485,
        "peers": [
          {
            "ticker": "AAPL",
            "per": 35.75579
          },
          {
            "ticker": "MSFT",
            "per": 24.5902
          },
          {
            "ticker": "META",
            "per": 18.7048
          },
          {
            "ticker": "AMZN",
            "per": 21.6795
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 14.9155,
      "ttmEps": 10.950000000000001,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 18.991517676072714,
        "peTTM": 15.2784,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 19.16,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±1.0%)"
        ],
        "gapPct": -0.8793440706017064,
        "gapCause": null,
        "oneOffApplied": [
          {
            "quarterEnd": "2026-06-30",
            "matchedEnd": "2026-06-30",
            "impact": 6.26,
            "op": "-6.26",
            "category": "지분증권 미실현 평가이익 (Other income (expense), net에 포함)"
          },
          {
            "quarterEnd": "2025-12-31",
            "matchedEnd": "2025-12-31",
            "impact": 0.15,
            "op": "-0.15",
            "category": "지분증권 평가손익 (Other income (expense), net에 포함)"
          },
          {
            "quarterEnd": "2026-03-31",
            "matchedEnd": "2026-03-31",
            "impact": 2.35,
            "op": "-2.35",
            "category": "지분증권 평가손익 (Other income (expense), net에 포함)"
          },
          {
            "quarterEnd": "2026-09-30",
            "matchedEnd": "2026-09-30",
            "impact": -0.55,
            "op": "+0.55",
            "category": "지분증권 평가손익 (Other income (expense), net에 포함)"
          }
        ],
        "oneOffAdjust": -8.209999999999999,
        "quarterlyRaw": 19.16,
        "oneOffNote": "#13-1 일회성 보정(최근 4분기): 19.1600 -8.2100 = 10.9500",
        "source": "quarterly_sum(검증 통과) + 일회성 보정"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 263.7250908161032,
        "fairHistProxy": 259.14754122074567,
        "proxyPer": 17.374378413110232,
        "trailingPer": 24.0844831795528,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-29",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.7341356307197212,
        "candSpread": 1.6967100044038643,
        "fairAltExCappedGrowth": 304.39647299555156,
        "fairAltGapPct": -11.78648824267391,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 23.13485,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 263.7250908161032,
          "per": 24.0844831795528,
          "eps": 10.950000000000001,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 345.067855175,
          "per": 23.13485,
          "eps": 14.9155,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 447.465,
          "per": 30,
          "eps": 14.9155,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "EPS 일회성 정상화 적용",
        "다음회계연도 대안 기준 사용",
        "과거 PER 중 일회성 정상화 적용된 연도 있음",
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 하향 수정이 상향보다 많음(방향은 보합)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 344.44992333150003,
          "newFairPrice": 344.327539975,
          "changePct": -0.03553008672969556,
          "epsEffect": -0.12238335650001067,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 14.8888->14.8835(적정PER 23.13배 유지 가정 시 -0.12) + 적정PER 23.13->23.13배(EPS 14.8835 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 344.327539975,
          "newFairPrice": 345.069705963,
          "changePct": 0.21554069943226029,
          "epsEffect": 0.7421659880000128,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 14.8835->14.9156(적정PER 23.13배 유지 가정 시 +0.74) + 적정PER 23.13->23.13배(EPS 14.9156 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-24",
          "prevFairPrice": 345.069705963,
          "newFairPrice": 345.067855175,
          "changePct": -0.0005363519219538143,
          "epsEffect": -0.001850788000012125,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 14.9156->14.9155(적정PER 23.13배 유지 가정 시 -0.00) + 적정PER 23.13->23.13배(EPS 14.9155 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "META": {
      "ticker": "META",
      "asOf": "2026-12-29",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 729.1099853515625,
      "fairPrice": 778.729822966459,
      "ratio": 0.9362810616063516,
      "bandAggressiveLe": 622.9838583731672,
      "bandDcaHigh": 700.8568406698131,
      "bandFairHigh": 856.602805263105,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±28% / 사업 위험으로 신뢰도 1단계 하향(보통→낮음): EPS 하향 수정이 상향보다 많음(방향은 보합)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 하향 수정이 상향보다 많음(방향은 보합)"
      ],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 24.426289477379495,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 23.13485,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 29.7075,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 23.13485,
        "peers": [
          {
            "ticker": "AAPL",
            "per": 35.75579
          },
          {
            "ticker": "MSFT",
            "per": 24.5902
          },
          {
            "ticker": "GOOGL",
            "per": 17.65699
          },
          {
            "ticker": "AMZN",
            "per": 21.6795
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 33.66046561643836,
      "ttmEps": 29.33,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 29.126534918668234,
        "peTTM": 25.0325,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 29.33,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-30)",
          "역산 주식수 일관(±0.4%)"
        ],
        "gapPct": -0.6937097897434796,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 716.4230703715406,
        "fairHistProxy": 667.7336899821794,
        "proxyPer": 19.83732778955043,
        "trailingPer": 24.426289477379495,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-22",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.8713486121735778,
        "candSpread": 1.39577900776109,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 23.13485,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 716.4230703715406,
          "per": 24.426289477379495,
          "eps": 29.33,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 778.729822966459,
          "per": 23.13485,
          "eps": 33.66046561643836,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 999.9682823003425,
          "per": 29.7075,
          "eps": 33.66046561643836,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 하향 수정이 상향보다 많음(방향은 보합)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 777.4674663901355,
          "newFairPrice": 777.2443120638561,
          "changePct": -0.028702722097884933,
          "epsEffect": -0.22315432627940235,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 33.6059->33.5963(적정PER 23.13배 유지 가정 시 -0.22) + 적정PER 23.13->23.13배(EPS 33.5963 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 777.2443120638561,
          "newFairPrice": 777.5414142443766,
          "changePct": 0.038225069763659296,
          "epsEffect": 0.2971021805204964,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 33.5963->33.6091(적정PER 23.13배 유지 가정 시 +0.30) + 적정PER 23.13->23.13배(EPS 33.6091 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 777.5414142443766,
          "newFairPrice": 778.729822966459,
          "changePct": 0.15284185514893692,
          "epsEffect": 1.1884087220823143,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 33.6091->33.6605(적정PER 23.13배 유지 가정 시 +1.19) + 적정PER 23.13->23.13배(EPS 33.6605 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AMZN": {
      "ticker": "AMZN",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-21",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-21, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "분할매수",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 434.0270727737066,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 274.0400085449219,
      "fairPrice": 320.88480000000004,
      "ratio": 0.8540136788807754,
      "bandAggressiveLe": 256.70784000000003,
      "bandDcaHigh": 288.79632000000004,
      "bandFairHigh": 352.9732800000001,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: 다음회계연도 대안 기준 사용",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 78.5% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 51.45586272816599,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 21.6475,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 21.6475,
        "peers": [
          {
            "ticker": "AAPL",
            "per": 35.75579
          },
          {
            "ticker": "MSFT",
            "per": 24.5902
          },
          {
            "ticker": "GOOGL",
            "per": 17.65699
          },
          {
            "ticker": "META",
            "per": 18.7048
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 10.69616,
      "ttmEps": 12.37,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.456647130385775,
        "peTTM": 21.9995,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 12.37,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.7%)",
          "공시 주식수 대조 +1.2%"
        ],
        "gapPct": 0.7004618462876033,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 636.5090219474132,
        "fairHistProxy": 327.2845935664689,
        "proxyPer": 30.598326274706896,
        "trailingPer": 51.45586272816599,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-30",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 1.1564898056872746,
        "candSpread": 2.7489631914986834,
        "fairAltExCappedGrowth": 434.0270727737066,
        "fairAltGapPct": 35.25946781327958,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 30,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 636.5090219474132,
          "per": 51.45586272816599,
          "eps": 12.37,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 231.54512360000004,
          "per": 21.6475,
          "eps": 10.69616,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 320.88480000000004,
          "per": 30,
          "eps": 10.69616,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.38배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "다음회계연도 대안 기준 사용"
      ],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 320.7498,
          "newFairPrice": 320.7627,
          "changePct": 0.004021826358115238,
          "epsEffect": 0.01289999999999125,
          "perEffect": 3.798593439796605e-14,
          "otherEffect": 0,
          "note": "EPS 10.6917->10.6921(적정PER 30.00배 유지 가정 시 +0.01) + 적정PER 30.00->30.00배(EPS 10.6921 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 320.7627,
          "newFairPrice": 320.71709999999996,
          "changePct": -0.014216116774187222,
          "epsEffect": -0.04560000000003228,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.6921->10.6906(적정PER 30.00배 유지 가정 시 -0.05) + 적정PER 30.00->30.00배(EPS 10.6906 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-22",
          "prevFairPrice": 320.71709999999996,
          "newFairPrice": 320.88480000000004,
          "changePct": 0.05228907345448113,
          "epsEffect": 0.16770000000004615,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.6906->10.6962(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 10.6962 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01",
      "engineBizRiskBadge": false,
      "engineBizRiskDetail": [],
      "priceAction": "분할매수",
      "finalOpinion": "",
      "sizeCap": null,
      "sizeCapReason": null,
      "sizeCapBasis": null,
      "severeAccountingEvent": false,
      "disclosureRiskBadge": true,
      "disclosureRiskEvents": [
        {
          "eventId": "AMZN-E01",
          "type": "LITIGATION",
          "status": "열림",
          "firstDisclosed": "2026-10-30",
          "lastUpdated": "2026-10-30",
          "firstAccession": "0001018724-26-000040",
          "lastAccession": "0001018724-26-000040",
          "title": "규제·소송(경쟁·소비자보호 조사, FTC·주 검찰 독점·가격담합 소송, 이탈리아 세무)",
          "resolutionCheck": "검토 세션 해소 근거 레코드 없음 → 열림",
          "resolutionClass": "근거 없음",
          "effectiveStatus": "열림"
        },
        {
          "eventId": "AMZN-I01",
          "type": "CONTROLS_EFFECTIVE_INFO",
          "status": "참고",
          "firstDisclosed": "2026-10-30",
          "lastUpdated": "2026-10-30",
          "firstAccession": "0001018724-26-000040",
          "lastAccession": "0001018724-26-000040",
          "title": "공시통제 효과적·ICFR 변화 없음(2026-09-30)",
          "effectiveStatus": "참고"
        },
        {
          "eventId": "AMZN-I02",
          "type": "FINANCING_CONVERTIBLE",
          "status": "참고",
          "firstDisclosed": "2026-12-04",
          "lastUpdated": "2026-12-04",
          "firstAccession": "0001104659-26-134848",
          "lastAccession": "0001104659-26-134848",
          "title": "0.75% 전환사채(2030) $13B 발행",
          "effectiveStatus": "참고"
        }
      ],
      "disclosureRiskDetail": [
        "AMZN-E01 · LITIGATION · 최초 공시 2026-10-30 · 최근 갱신 2026-10-30 · 0001018724-26-000040",
        "AMZN-I02 · FINANCING_CONVERTIBLE · 최초 공시 2026-12-04 · 최근 갱신 2026-12-04 · 0001104659-26-134848"
      ],
      "riskScanIssues": [],
      "displayRiskBadge": true,
      "riskScan": "점검"
    },
    "ORCL": {
      "ticker": "ORCL",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "cashflow_veto_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "분할매수",
        "lastQuarter": "2026-11-30",
        "approvedThrough": "2026-08-31",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": true,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 117.70999908447266,
      "fairPrice": 202.2177245298504,
      "ratio": 0.5820953596335068,
      "bandAggressiveLe": 161.77417962388031,
      "bandDcaHigh": 181.99595207686536,
      "bandFairHigh": 222.43949698283544,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±45% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(3/3: FCF 2년 연속 악화(11.8B→-0.4B→-23.7B), 부채/자본 1.65, 발행주식수 +9.0%(3개분기))",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "현금흐름 거부권(3/3: FCF 2년 연속 악화(11.8B→-0.4B→-23.7B), 부채/자본 1.65, 발행주식수 +9.0%(3개분기))"
      ],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 34.508144117721905,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 17.23783022613503,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 17.23783022613503,
        "peers": [
          {
            "ticker": "CRM",
            "per": 14.14829
          },
          {
            "ticker": "SAP",
            "per": 23.11607
          },
          {
            "ticker": "NOW",
            "per": 20.327370452270063
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.750719369863015,
      "ttmEps": 5.86,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 5.516630458608758,
        "peTTM": 21.3373,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-02-28",
          "2026-05-31",
          "2026-08-31",
          "2026-11-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 5.86,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-08-31)",
          "역산 주식수 일관(±6.0%)",
          "공시 주식수 대조 -1.7%"
        ],
        "gapPct": -5.859548487905153,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 202.2177245298504,
        "fairHistProxy": 276.8501827428287,
        "proxyPer": 28.39279567397888,
        "trailingPer": 34.508144117721905,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-11-30",
        "latestOfficialSource": "10-Q 2026-12-15",
        "valuationActualPeriodEnd": "2026-11-30",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-12-14",
        "earningsReleaseAtUtc": "2026-12-15T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-11-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6009812997092056,
        "candSpread": 1.7403582473225476,
        "fairAltExCappedGrowth": 185.1494848051177,
        "fairAltGapPct": -8.440526053992436,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.738749302421088,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 202.2177245298504,
          "per": 34.508144117721905,
          "eps": 5.86,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 168.081245080385,
          "per": 17.23783022613503,
          "eps": 9.750719369863015,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 292.52158109589044,
          "per": 30,
          "eps": 9.750719369863015,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.00배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "⚠ 사업 경고(현금흐름/EPS 하향): 현금흐름 거부권 발동(3/3: FCF 2년 연속 악화(11.8B→-0.4B→-23.7B), 부채/자본 1.65, 발행주식수 +9.0%(3개분기))"
      ],
      "recentChanges": [
        {
          "date": "2026-10-27",
          "prevFairPrice": 215.2919446663169,
          "newFairPrice": 220.16195947106576,
          "changePct": 2.2620515655134854,
          "epsEffect": 0.5432642675972188,
          "perEffect": 4.326750537151603,
          "otherEffect": 0,
          "note": "EPS 9.2804->9.3038(적정PER 23.20배 유지 가정 시 +0.54) + 적정PER 23.20->23.66배(EPS 9.3038 유지 가정 시 +4.33)",
          "ruleChange": null
        },
        {
          "date": "2026-12-17",
          "prevFairPrice": 220.16195947106576,
          "newFairPrice": 239.36456852416518,
          "changePct": 8.72203767591516,
          "epsEffect": 8.640702296597395,
          "perEffect": 10.561906756502054,
          "otherEffect": 0,
          "note": "EPS 9.3038->9.6689(적정PER 23.66배 유지 가정 시 +8.64) + 적정PER 23.66->24.76배(EPS 9.6689 유지 가정 시 +10.56)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 239.36456852416518,
          "newFairPrice": 202.2177245298504,
          "changePct": -15.518940093493667,
          "epsEffect": -0.18183704107246185,
          "perEffect": -36.965006953242344,
          "otherEffect": 0,
          "note": "EPS 9.6689->9.6616(적정PER 24.76배 유지 가정 시 -0.18) + 적정PER 24.76->20.93배(EPS 9.6616 유지 가정 시 -36.97)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "CRM": {
      "ticker": "CRM",
      "asOf": "2026-12-29",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.41배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
        "lastQuarter": "2026-10-31",
        "approvedThrough": "2026-07-31",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 156.02999877929688,
      "fairPrice": 379.8162356095891,
      "ratio": 0.4108039208194333,
      "bandAggressiveLe": 303.8529884876713,
      "bandDcaHigh": 341.8346120486302,
      "bandFairHigh": 417.79785917054807,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 38.1% · 2027-01-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 52.61206667563132,
        "historicalPerYearsUsed": 4,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 17.167300226135033,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 23.43,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 17.167300226135033,
        "peers": [
          {
            "ticker": "ORCL",
            "per": 14.00723
          },
          {
            "ticker": "SAP",
            "per": 23.11607
          },
          {
            "ticker": "NOW",
            "per": 20.327370452270063
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.210680136986305,
      "ttmEps": 11.25,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.023580086252359,
        "peTTM": 12.977,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-01-31",
          "2026-04-30",
          "2026-07-31",
          "2026-10-31"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 11.25,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-07-31)",
          "역산 주식수 흔들림 14.2% - SEC 대조 확인(SEC 자동 대조): SEC XBRL EarningsPerShareDiluted 4개 분기 자동 일치",
          "공시 주식수 대조 +3.5%"
        ],
        "gapPct": 6.8762674333542995,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 591.8857501008523,
        "fairHistProxy": 692.4471532808024,
        "proxyPer": 42.71549049326525,
        "trailingPer": 52.61206667563132,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-31",
        "latestOfficialSource": "10-Q 2026-12-03",
        "valuationActualPeriodEnd": "2026-10-31",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-12-02",
        "earningsReleaseAtUtc": "2026-12-03T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-10-31",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6939869212724756,
        "candSpread": 2.1268391472771344,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 23.43,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 591.8857501008523,
          "per": 52.61206667563132,
          "eps": 11.25,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 278.2936127814877,
          "per": 17.167300226135033,
          "eps": 16.210680136986305,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 379.8162356095891,
          "per": 23.43,
          "eps": 16.210680136986305,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 3.06배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 380.2737175931507,
          "newFairPrice": 380.1974705958905,
          "changePct": -0.020050556673444124,
          "epsEffect": -0.07624699726025294,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.2302->16.2270(적정PER 23.43배 유지 가정 시 -0.08) + 적정PER 23.43->23.43배(EPS 16.2270 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 380.1974705958905,
          "newFairPrice": 380.12122359863014,
          "changePct": -0.02005457772794698,
          "epsEffect": -0.07624699726033618,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.2270->16.2237(적정PER 23.43배 유지 가정 시 -0.08) + 적정PER 23.43->23.43배(EPS 16.2237 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 380.12122359863014,
          "newFairPrice": 379.8162356095891,
          "changePct": -0.08023440158212806,
          "epsEffect": -0.30498798904101176,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.2237->16.2107(적정PER 23.43배 유지 가정 시 -0.30) + 적정PER 23.43->23.43배(EPS 16.2107 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PLTR": {
      "ticker": "PLTR",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.69배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.69배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-28",
        "baseSession": "2026-12-24",
        "baseAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.72배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.72배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-24",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.72배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-24, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.69배)",
        "chosenAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.69배)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-24, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 206.82000732421875,
      "fairPrice": 76.88051671232877,
      "ratio": 2.690148507951593,
      "bandAggressiveLe": 61.504413369863016,
      "bandDcaHigh": 69.1924650410959,
      "bandFairHigh": 84.56856838356165,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "NTM PER 83.7배(기준 40 초과); 당해 회계연도 예상 EPS 성장률 127.6% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": null,
        "historicalPerYearsUsed": 0,
        "historicalPerEpsBasis": null,
        "sectorPer": null,
        "sectorPerValidPeers": 1,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [
          {
            "ticker": "NOW",
            "per": 20.327370452270063
          }
        ],
        "excluded": [
          {
            "ticker": "SNOW",
            "reason": "NTM PER 134.3배 >80배 제외"
          },
          {
            "ticker": "DDOG",
            "reason": "NTM PER 80.2배 >80배 제외"
          }
        ],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 2.562683890410959,
      "ttmEps": 1.43,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.5129647166883233,
        "peTTM": 136.6985,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 1.43,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±2.1%)"
        ],
        "gapPct": 5.8017284397428925,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": null,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": null,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-11-03",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.5580087366025784,
        "candSpread": null,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 30,
      "fairPriceBasis": "적정가 후보 1개(growth_per_peg)만 사용",
      "fairPriceCandidates": [
        {
          "candidate": "growth_per_peg",
          "fairPrice": 76.88051671232877,
          "per": 30,
          "eps": 2.562683890410959,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(0년치)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 76.41922684931507,
          "newFairPrice": 76.52680849315068,
          "changePct": 0.14077824164296668,
          "epsEffect": 0.10758164383562363,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.5473->2.5509(적정PER 30.00배 유지 가정 시 +0.11) + 적정PER 30.00->30.00배(EPS 2.5509 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 76.52680849315068,
          "newFairPrice": 76.5975501369863,
          "changePct": 0.09244034244803138,
          "epsEffect": 0.07074164383561676,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.5509->2.5533(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.5533 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 76.5975501369863,
          "newFairPrice": 76.88051671232877,
          "changePct": 0.369419876792947,
          "epsEffect": 0.28296657534246705,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.5533->2.5627(적정PER 30.00배 유지 가정 시 +0.28) + 적정PER 30.00->30.00배(EPS 2.5627 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSLA": {
      "ticker": "TSLA",
      "asOf": "2026-12-29",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 8.68배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 8.68배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 385.8299865722656,
      "fairPrice": 44.45230096723891,
      "ratio": 8.679640382544429,
      "bandAggressiveLe": 35.56184077379113,
      "bandDcaHigh": 40.00707087051502,
      "bandFairHigh": 48.89753106396281,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 45.90683495586366,
        "historicalPerYearsUsed": 2,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": null,
        "sectorPerValidPeers": 0,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 21.8400003,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [],
        "excluded": [],
        "note": "비교군 없음(peer_groups.json에 비교군 정의 자체가 없음)"
      },
      "epsUsedForCandidates": 2.157938712328767,
      "ttmEps": 0.91,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 0.7987021096936966,
        "peTTM": 483.0712,
        "finnhubUpdated": "2026-12-28 23:26",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "manual",
        "quarterly": 0.91,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-30)",
          "역산 주식수 일관(±5.2%)",
          "공시 주식수 대조 -9.5%"
        ],
        "gapPct": -12.23053739629708,
        "gapPrevPct": -26.046100954287354,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 41.77521980983593,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": 45.90683495586366,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.1281659878554444,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-10-22",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-28T04:05:27.963291+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-30",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.42169872332377867,
        "candSpread": 1.1281659878554444,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.59942699636156,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 41.77521980983593,
          "per": 45.90683495586366,
          "eps": 0.91,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 47.129382124641886,
          "per": 21.8400003,
          "eps": 2.157938712328767,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 2.10배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "과거 PER 이력 부족(2년치)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-24",
          "prevFairPrice": 44.02685063365084,
          "newFairPrice": 44.387564812925014,
          "changePct": 0.8193049788541376,
          "epsEffect": 0.1489094013240229,
          "perEffect": 0.2118047779501492,
          "otherEffect": 0,
          "note": "EPS 2.1448->2.1520(적정PER 20.53배 유지 가정 시 +0.15) + 적정PER 20.53->20.63배(EPS 2.1520 유지 가정 시 +0.21)",
          "ruleChange": null
        },
        {
          "date": "2026-12-25",
          "prevFairPrice": 44.387564812925014,
          "newFairPrice": 44.40051204378779,
          "changePct": 0.02916859917264086,
          "epsEffect": 0.024455197949065727,
          "perEffect": -0.011507967086286602,
          "otherEffect": 0,
          "note": "EPS 2.1520->2.1532(적정PER 20.63배 유지 가정 시 +0.02) + 적정PER 20.63->20.62배(EPS 2.1532 유지 가정 시 -0.01)",
          "ruleChange": null
        },
        {
          "date": "2026-12-29",
          "prevFairPrice": 44.40051204378779,
          "newFairPrice": 44.45230096723891,
          "changePct": 0.11664037432731841,
          "epsEffect": 0.09779544463909111,
          "perEffect": -0.04600652118797055,
          "otherEffect": 0,
          "note": "EPS 2.1532->2.1579(적정PER 20.62배 유지 가정 시 +0.10) + 적정PER 20.62->20.60배(EPS 2.1579 유지 가정 시 -0.05)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    }
  }
};
if (typeof window !== 'undefined') { window.PRICE_MAP_DATA = PRICE_MAP_DATA; }
