const PRICE_MAP_DATA = {
  "_meta": {
    "title": "WO17 가격지도(price_map) - 화면용 production 데이터",
    "as_of": "2026-12-24",
    "input_snapshot_hash": "0f24f2766704ee73419aefdf6e434e8c152386454e6497610edba86742eca56b",
    "generated_by": "price_map_engine.py write_price_map_data_js()",
    "session_date": "2026-12-23",
    "session_date_source": "daily_run_arg(확정 종가 거래일)",
    "fxRates": {
      "EURUSD": {
        "rate": 1.0679,
        "asOf": "2026-12-23",
        "source": "Yahoo Finance chart API(query1.finance.yahoo.com)"
      },
      "TWDUSD": {
        "rate": 0.0303,
        "asOf": "2026-12-23",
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
      "computedAt": "2026-12-24T06:41:06"
    },
    "note": "142 엔진(computePriceValidity/pvIntegratedAction)과 완전히 독립된 산출물 - 기존 판정 로직을 전혀 안 건드림.",
    "riskOverlay": {
      "version": "v4(P0-29)",
      "resolutionsFrom": "final_opinion_current.json",
      "resolutionsMd5": "49cf6e792911",
      "source": "risk_events_by_id_v2.json",
      "sourceMd5": "90c06bfc1793",
      "registry": "sec_filings_cache.json",
      "registryMd5": "3c2d67430710",
      "fields": "bizRiskBadge·bizRiskDetail = 엔진 재무 위험(그대로) / disclosureRisk* = 공시 위험(매 실행 재구성) / displayRiskBadge = 둘 중 하나",
      "isolation": "격리 후보 - 운영 미반영"
    },
    "opinionPipeline": {
      "runId": "20261224T064106-cfb499",
      "engineMd5": "bd0c39cadb0c",
      "sessionDate": "2026-12-23",
      "opinionMd5": "49cf6e792911",
      "opinionContentSha256": "02a6df4bc6209b22567ff3bb1f6b67149aa6da3fb13d13483ce29e48f947a826",
      "mode": "A",
      "formsExt": "ok",
      "overlay": "ok",
      "watch": "ok",
      "finalOpinion": "ok 49cf6e792911",
      "at": "2026-12-24T06:41:08+09:00"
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
          "sourceMd5": "3c2d67430710",
          "generatedAt": "2026-12-24T06:41:08+09:00",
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
              "accessionNumber": "0001045810-26-000082",
              "filingDate": "2026-11-12",
              "reportDate": "2026-11-11",
              "items": [
                "5.02",
                "9.01"
              ]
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
              "accessionNumber": "0001193125-26-458525",
              "filingDate": "2026-11-12",
              "reportDate": "2026-11-12",
              "items": [
                "8.01",
                "9.01"
              ]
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
            },
            {
              "form": "8-K",
              "accessionNumber": "0001140361-26-042798",
              "filingDate": "2026-11-09",
              "reportDate": "2026-11-05",
              "items": [
                "8.01",
                "9.01"
              ]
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
              "accessionNumber": "0001104659-26-127163",
              "filingDate": "2026-11-13",
              "reportDate": "2026-11-09",
              "items": [
                "1.01",
                "8.01",
                "9.01"
              ]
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
              "accessionNumber": "0001835632-26-000026",
              "filingDate": "2026-11-12",
              "reportDate": "2026-11-11",
              "items": [
                "5.02",
                "9.01"
              ]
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
              "form": "10-Q",
              "accessionNumber": "0001628280-26-058235",
              "filingDate": "2026-08-20",
              "reportDate": "2026-07-26"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-073360",
              "filingDate": "2026-11-12",
              "reportDate": "2026-11-12",
              "items": [
                "2.02",
                "9.01"
              ]
            },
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
              "form": "10-K",
              "accessionNumber": "0001628280-26-057406",
              "filingDate": "2026-08-17",
              "reportDate": "2026-07-03"
            },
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
              "form": "10-K",
              "accessionNumber": "0001628280-26-057358",
              "filingDate": "2026-08-17",
              "reportDate": "2026-06-27"
            },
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
              "form": "8-K",
              "accessionNumber": "0001868275-26-000116",
              "filingDate": "2026-11-09",
              "reportDate": "2026-11-09",
              "items": [
                "2.02",
                "7.01",
                "9.01"
              ]
            },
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
              "form": "8-K",
              "accessionNumber": "0001140361-26-042795",
              "filingDate": "2026-11-09",
              "reportDate": "2026-11-09",
              "items": [
                "8.01",
                "9.01"
              ]
            },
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
            },
            {
              "form": "8-K",
              "accessionNumber": "0001628280-26-073564",
              "filingDate": "2026-11-13",
              "reportDate": "2026-11-13",
              "items": [
                "7.01",
                "9.01"
              ]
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
          "generatedAt": "2026-12-24T06:41:08+09:00",
          "runId": "20261224T064106-cfb499",
          "opinion": "final_opinion_current.json",
          "opinionMd5": "49cf6e792911",
          "analysisDate": "2026-12-16",
          "inputs": {
            "opinionMd5": "49cf6e792911",
            "priceMapEngineMd5": "bd0c39cadb0c",
            "priceMapMd5": "edfca9dbc513",
            "sessionDate": "2026-12-23",
            "overlayStatus": "ok"
          },
          "ntAmendMonitoring": "NT·정정 공시 감시 연결됨(SEC 실조회, 2026-12-24 06:41)",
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
            "runId": "20261224T064106-cfb499",
            "status": "ok",
            "items": [],
            "failures": [],
            "analysisDate": "2026-12-16",
            "checkedAt": "2026-12-24T06:41:08+09:00",
            "lastOkCheckAt": "2026-12-24T06:41:08+09:00",
            "split": null,
            "splitUnknown": [],
            "priceBasis": {
              "close": 273.24,
              "sessionDate": "2026-12-23",
              "source": "price_map_data.js currentPrice + _meta.session_date(정기 실행 확정 종가)",
              "prevSessionDate": "2026-12-21",
              "prevCloseRaw": 269.62,
              "prevClose": 269.62,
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
                "lastOkAt": "2026-12-24T06:41:07+09:00",
                "mode": "fetch"
              }
            }
          },
          "NVDA": {
            "runId": "20261224T064106-cfb499",
            "status": "ok",
            "items": [],
            "failures": [],
            "analysisDate": "2026-12-16",
            "checkedAt": "2026-12-24T06:41:08+09:00",
            "lastOkCheckAt": "2026-12-24T06:41:08+09:00",
            "split": null,
            "splitUnknown": [],
            "priceBasis": {
              "close": 140.81,
              "sessionDate": "2026-12-23",
              "source": "price_map_data.js currentPrice + _meta.session_date(정기 실행 확정 종가)",
              "prevSessionDate": "2026-12-21",
              "prevCloseRaw": 141.44,
              "prevClose": 141.44,
              "prevUnit": "같은 단위(사이에 분할 없음)"
            },
            "detail": {
              "baselineCount": 7,
              "baselineFrom": "의견 파일 baselineAccessions (검토 기준 2026-12-09까지)",
              "eps": [
                {
                  "fy": "FY2027",
                  "snapshot": 9.65,
                  "current": 9.64922,
                  "chgPct": -0.008,
                  "endDate": "2027-01-31",
                  "exactDateBaseline": false
                },
                {
                  "fy": "FY2028",
                  "snapshot": 16.62,
                  "current": 16.62243,
                  "chgPct": 0.015,
                  "endDate": "2028-01-31",
                  "exactDateBaseline": false
                }
              ],
              "plannedEvents": [],
              "formsExtFetch": {
                "status": "ok",
                "reason": null,
                "lastOkAt": "2026-12-24T06:41:07+09:00",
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
          "runId": "20261224T064106-cfb499",
          "sessionDate": "2026-12-23",
          "opinionMd5": "49cf6e792911",
          "opinionDate": "2026-12-16",
          "bundleWhy": null,
          "htmlMd5": "c76be6bc4e07",
          "screenContract": "P0-34c-GPT-20261222-1",
          "riskLedger": {
            "schema": 1,
            "initialized": true,
            "runId": "20261224T064106-cfb499",
            "sessionDate": "2026-12-23",
            "tickers": {
              "AMZN": {
                "open": {},
                "resolved": {},
                "lastConfirmedSession": "2026-12-23",
                "lastConfirmedAt": "2026-12-24T06:41:08+09:00",
                "lastKnownCap": "없음"
              },
              "NVDA": {
                "open": {
                  "NVDA-E01": {
                    "eventId": "NVDA-E01",
                    "type": "INVESTIGATION",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-23",
                    "lastConfirmedAt": "2026-12-24T06:41:08+09:00",
                    "runId": "20261224T064106-cfb499",
                    "sourceMd5": "90c06bfc1793",
                    "accession": "0001045810-26-000101"
                  },
                  "NVDA-E02": {
                    "eventId": "NVDA-E02",
                    "type": "DC_NOT_EFFECTIVE",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-23",
                    "lastConfirmedAt": "2026-12-24T06:41:08+09:00",
                    "runId": "20261224T064106-cfb499",
                    "sourceMd5": "90c06bfc1793",
                    "accession": "0001045810-26-000101"
                  },
                  "NVDA-E03": {
                    "eventId": "NVDA-E03",
                    "type": "MATERIAL_WEAKNESS",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-23",
                    "lastConfirmedAt": "2026-12-24T06:41:08+09:00",
                    "runId": "20261224T064106-cfb499",
                    "sourceMd5": "90c06bfc1793",
                    "accession": "0001045810-26-000101"
                  },
                  "NVDA-E04": {
                    "eventId": "NVDA-E04",
                    "type": "NON_RELIANCE",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-23",
                    "lastConfirmedAt": "2026-12-24T06:41:08+09:00",
                    "runId": "20261224T064106-cfb499",
                    "sourceMd5": "90c06bfc1793",
                    "accession": "0001045810-26-000101"
                  }
                },
                "resolved": {
                  "NVDA-E07": {
                    "eventId": "NVDA-E07",
                    "type": "NT_UNRESOLVED",
                    "lastUpdated": "2026-12-09",
                    "lastConfirmedSession": "2026-12-23",
                    "lastConfirmedAt": "2026-12-24T06:41:08+09:00",
                    "runId": "20261224T064106-cfb499",
                    "sourceMd5": "90c06bfc1793",
                    "resolutionCheck": "같은 회사·같은 보고기간(2026-10-25) 10-Q 접수 확인(0001045810-26-000101, 2026-12-09 > 2026-12-04 사건 공시 중 해소 문서 제외 최근일) - NT는 해당 공시 접수 자체가 해소 근거",
                    "accession": "0001045810-26-000101",
                    "wasOpen": false
                  }
                },
                "lastConfirmedSession": "2026-12-23",
                "lastConfirmedAt": "2026-12-24T06:41:08+09:00",
                "lastKnownCap": "1/3"
              }
            }
          },
          "riskAssessment": {
            "AMZN": {
              "runId": "20261224T064106-cfb499",
              "sessionDate": "2026-12-23",
              "cap": "",
              "effectiveCap": null,
              "openIds": [],
              "lastConfirmedSession": "2026-12-23",
              "lastConfirmedAt": "2026-12-24T06:41:08+09:00",
              "why": null,
              "status": "none"
            },
            "NVDA": {
              "runId": "20261224T064106-cfb499",
              "sessionDate": "2026-12-23",
              "cap": "1/3(회계 위험: NVDA-E01,NVDA-E02,NVDA-E03,NVDA-E04)",
              "effectiveCap": "1/3",
              "openIds": [
                "NVDA-E01",
                "NVDA-E02",
                "NVDA-E03",
                "NVDA-E04"
              ],
              "lastConfirmedSession": "2026-12-23",
              "lastConfirmedAt": "2026-12-24T06:41:08+09:00",
              "why": null,
              "status": "open"
            }
          }
        },
        "tickers": {
          "AMZN": {
            "ticker": "AMZN",
            "sessionDate": "2026-12-23",
            "runId": "20261224T064106-cfb499",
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
            "close": 273.24,
            "splitRatio": 1,
            "why": null,
            "prevSessionDate": "2026-12-21",
            "prevCloseRaw": 269.62,
            "prevClose": 269.62,
            "prevUnit": "같은 단위(사이에 분할 없음)",
            "unitChangedSincePrev": false,
            "watchStatus": "ok",
            "watchFailures": [],
            "watchItems": []
          },
          "NVDA": {
            "ticker": "NVDA",
            "sessionDate": "2026-12-23",
            "runId": "20261224T064106-cfb499",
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
            "close": 140.81,
            "splitRatio": 1,
            "why": null,
            "prevSessionDate": "2026-12-21",
            "prevCloseRaw": 141.44,
            "prevClose": 141.44,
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
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 302.1199951171875,
      "fairPrice": 516.5774792800438,
      "ratio": 0.5848493347759824,
      "bandAggressiveLe": 413.26198342403507,
      "bandDcaHigh": 464.91973135203943,
      "bandFairHigh": 568.2352272080483,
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
      "epsUsedForCandidates": 20.182623561643833,
      "ttmEps": 12.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.185795679277351,
        "peTTM": 24.7928,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": -3.440604760084376,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 273.3893674702041,
        "fairHistProxy": 365.830042767514,
        "proxyPer": 18.125990491283677,
        "trailingPer": 21.66318284232996,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-31",
        "latestOfficialSource": "8-K(실적) 2026-11-12 · 보고 분기 = 분기말 2026-10-31(분기말 뒤 12일 발표)",
        "valuationActualPeriodEnd": "2026-10-31",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-11-12",
        "earningsReleaseAtUtc": "2026-11-13T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.6252903623483194,
        "candSpread": 2.214711978201948,
        "fairAltExCappedGrowth": 394.98342337512395,
        "fairAltGapPct": -23.538396616590017,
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
          "fairPrice": 516.5774792800438,
          "per": 25.59516,
          "eps": 20.182623561643833,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 605.478706849315,
          "per": 30,
          "eps": 20.182623561643833,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 514.6793527330028,
          "newFairPrice": 515.8182286612273,
          "changePct": 0.22127872862529366,
          "epsEffect": 1.1388759282245147,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 20.1085->20.1530(적정PER 25.60배 유지 가정 시 +1.14) + 적정PER 25.60->25.60배(EPS 20.1530 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 515.8182286612273,
          "newFairPrice": 516.1978539706356,
          "changePct": 0.0735967223170077,
          "epsEffect": 0.3796253094083231,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 20.1530->20.1678(적정PER 25.60배 유지 가정 시 +0.38) + 적정PER 25.60->25.60배(EPS 20.1678 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LRCX": {
      "ticker": "LRCX",
      "asOf": "2026-12-24",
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
      "currentPrice": 181.27999877929688,
      "fairPrice": 278.7402191503233,
      "ratio": 0.6503546539924812,
      "bandAggressiveLe": 222.99217532025864,
      "bandDcaHigh": 250.86619723529097,
      "bandFairHigh": 306.61424106535566,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±44% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 66.5% · 2027-06-30 결산(기준 30% 초과)",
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
      "epsUsedForCandidates": 10.890348767123287,
      "ttmEps": 6.71,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 6.41578743737624,
        "peTTM": 28.2553,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": -4.3846879675672135,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 157.15951313800122,
        "fairHistProxy": 209.64004082929574,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.6161418833762901,
        "candSpread": 2.078846240296095,
        "fairAltExCappedGrowth": 217.94986614416226,
        "fairAltGapPct": -21.808963626227573,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.595160000000003,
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
          "fairPrice": 278.7402191503233,
          "per": 25.59516,
          "eps": 10.890348767123287,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 326.7104630136986,
          "per": 30,
          "eps": 10.890348767123287,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 277.34277530588054,
          "newFairPrice": 277.87035887225755,
          "changePct": 0.19022798260929918,
          "epsEffect": 0.5275835663769786,
          "perEffect": 3.856955084081027e-14,
          "otherEffect": 0,
          "note": "EPS 10.8358->10.8564(적정PER 25.60배 유지 가정 시 +0.53) + 적정PER 25.60->25.60배(EPS 10.8564 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 277.87035887225755,
          "newFairPrice": 278.04622006104984,
          "changePct": 0.0632889342735291,
          "epsEffect": 0.1758611887923262,
          "perEffect": -3.8593961098491514e-14,
          "otherEffect": 0,
          "note": "EPS 10.8564->10.8632(적정PER 25.60배 유지 가정 시 +0.18) + 적정PER 25.60->25.60배(EPS 10.8632 유지 가정 시 -0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "KLAC": {
      "ticker": "KLAC",
      "asOf": "2026-12-24",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 140.57000732421875,
      "fairPrice": 144.4483629481907,
      "ratio": 0.973150574054183,
      "bandAggressiveLe": 115.55869035855255,
      "bandDcaHigh": 130.00352665337164,
      "bandFairHigh": 158.89319924300978,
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
      "epsUsedForCandidates": 6.3900728219178085,
      "ttmEps": 4,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 3.8580930839827188,
        "peTTM": 36.4351,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": -3.5476729004320307,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 96.99626457539618,
        "fairHistProxy": 152.6755196986768,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.6259709570570289,
        "candSpread": 1.9763872917860892,
        "fairAltExCappedGrowth": 120.72231376179343,
        "fairAltGapPct": -16.425280773107197,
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
          "fairPrice": 144.4483629481907,
          "per": 22.60512,
          "eps": 6.3900728219178085,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 191.70218465753425,
          "per": 30,
          "eps": 6.3900728219178085,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 144.05242033672766,
          "newFairPrice": 144.28998590360547,
          "changePct": 0.16491605369940138,
          "epsEffect": 0.23756556687781216,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.3726->6.3831(적정PER 22.61배 유지 가정 시 +0.24) + 적정PER 22.61->22.61배(EPS 6.3831 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 144.28998590360547,
          "newFairPrice": 144.36917442589808,
          "changePct": 0.05488150948016169,
          "epsEffect": 0.07918852229259736,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.3831->6.3866(적정PER 22.61배 유지 가정 시 +0.08) + 적정PER 22.61->22.61배(EPS 6.3866 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ASML": {
      "ticker": "ASML",
      "asOf": "2026-12-24",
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
      "currentPrice": 1365.010009765625,
      "fairPrice": 1282.3481957136655,
      "ratio": 1.0644612862000056,
      "bandAggressiveLe": 1025.8785565709325,
      "bandDcaHigh": 1154.113376142299,
      "bandFairHigh": 1410.5830152850322,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: ADR 통화환산 적용(EUR->USD); WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": 34.07828626589686,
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
      "epsUsedForCandidates": 56.72821890410958,
      "ttmEps": 37.3765,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 28.737536837791477,
        "peTTM": 47.4992,
        "finnhubUpdated": "2026-12-23 21:46",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": 37.3765,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-30)",
          "역산 주식수 일관(±0.8%)",
          "EUR35.00(보통주1주) x ADR비율1 x EURUSD=X(1.0679) = $37.38(ADR 1주)"
        ],
        "gapPct": -23.11335508195931,
        "gapPrevPct": -2.3218667102931523,
        "gapCause": "period",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1273.7270666172938,
        "fairHistProxy": 1489.9757280923423,
        "proxyPer": 26.265159683770776,
        "trailingPer": 34.07828626589686,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.6588696194248453,
        "candSpread": 1.3361155711662578,
        "fairAltExCappedGrowth": 1278.0376311654795,
        "fairAltGapPct": -0.3361461857703141,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 22.60512,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 1273.7270666172938,
          "per": 34.07828626589686,
          "eps": 37.3765,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 1282.3481957136655,
          "per": 22.60512,
          "eps": 56.72821890410958,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1701.8465671232875,
          "per": 30,
          "eps": 56.72821890410958,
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
          "date": "2026-12-22",
          "prevFairPrice": 1277.5273132485697,
          "newFairPrice": 1280.4198427276272,
          "changePct": 0.22641625341865607,
          "epsEffect": 2.892529479057403,
          "perEffect": 2.012360513842009e-13,
          "otherEffect": 0,
          "note": "EPS 56.5150->56.6429(적정PER 22.61배 유지 가정 시 +2.89) + 적정PER 22.61->22.61배(EPS 56.6429 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 1280.4198427276272,
          "newFairPrice": 1281.3840192206465,
          "changePct": 0.07530158943533305,
          "epsEffect": 0.9641764930192416,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 56.6429->56.6856(적정PER 22.61배 유지 가정 시 +0.96) + 적정PER 22.61->22.61배(EPS 56.6856 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MU": {
      "ticker": "MU",
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "관망(모델 민감도 높음)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(모델 민감도 높음)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-18",
            "action": "관망(모델 민감도 높음)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-18, applied=on)"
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
        "cause": "EPS 선택만으로 설명 안 됨(다른 쪽 결과도 직전보다 높음)",
        "ceilingRank": 2,
        "ceilingFrom": "alt",
        "ceiling": null,
        "ceilingText": "Finnhub 쪽 결과 분할매수 · 직전 확정 세션(2026-12-22) 관망(모델 민감도 높음)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 771.030029296875,
      "fairPrice": 1193.1717586743248,
      "ratio": 0.6462020439987023,
      "bandAggressiveLe": 954.5374069394599,
      "bandDcaHigh": 1073.8545828068923,
      "bandFairHigh": 1312.4889345417573,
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
            "per": 51.9427863492015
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
      "epsUsedForCandidates": 53.7526,
      "ttmEps": 110.8,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 72.42914988745032,
        "peTTM": 10.6453,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": -34.63073114851054,
        "gapPrevPct": -2.3997441214791415,
        "gapCause": "period",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 188.58008616438357,
        "normalized_eps": 53.7526,
        "change_pct": -71.49614198757746,
        "fair_without_normalization": 3626.181035977978,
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
            "fairPrice": 5657.402584931508,
            "per": 30,
            "eps": 188.58008616438357,
            "epsBasis": "NTM EPS"
          }
        ],
        "note": "표시 전용 참고값 - 정상화 EPS 대신 NTM EPS, 정상화 기준 업종PER 대신 forwardPE 기준 업종PER, 과거PER 후보는 TTM EPS. 판정·행동에 쓰지 않음."
      },
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 773.7655173486495,
        "fairHistProxy": 595.0053836158356,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 2.0612956396527795,
        "candSpread": 2.0840654744160583,
        "fairAltExCappedGrowth": 773.7655173486495,
        "fairAltGapPct": -35.150533716257016,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "경기순환형(WO8-B 최종본: (A) EPS 30%+·매출 5%+ 동반 감소 2회(2019→2020 EPS -57%·매출 -8%, 2022→2023 EPS -169%·매출 -49%, 기준 2회 이상)) - NTM EPS(188.5801) 대신 정상화 EPS 53.7526(순이익률 사이클 중앙값 22% x NTM매출/주식수 244.33, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
      "convertedFairPer": 22.197470609316102,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 773.7655173486495,
          "per": 14.394941218632205,
          "eps": 53.7526,
          "epsBasis": "정상화 EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1612.578,
          "per": 30,
          "eps": 53.7526,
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
          "date": "2026-12-07",
          "prevFairPrice": 1189.1185005410634,
          "newFairPrice": 1185.993096679272,
          "changePct": -0.2628336755646629,
          "epsEffect": -3.125403861791678,
          "perEffect": 1.8981864968736773e-13,
          "otherEffect": 0,
          "note": "EPS 53.5700->53.4292(적정PER 22.20배 유지 가정 시 -3.13) + 적정PER 22.20->22.20배(EPS 53.4292 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "SNDK": {
      "ticker": "SNDK",
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.13배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 87.31500244140625,
      "fairPrice": 659.7646076697099,
      "ratio": 0.13234265892164637,
      "bandAggressiveLe": 527.8116861357679,
      "bandDcaHigh": 593.788146902739,
      "bandFairHigh": 725.741068436681,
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
      "epsUsedForCandidates": 31.68717515068493,
      "ttmEps": 15.59375,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 16.21960552846883,
        "peTTM": 5.3833,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": 4.013502386974466,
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
        "modelSplitRatio": 2.576793928889228,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.4921154986471849,
        "candSpread": 2.576793928889228,
        "fairAltExCappedGrowth": 368.913960818872,
        "fairAltGapPct": -44.08400260785783,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 20.821187263688568,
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
          "fairPrice": 950.6152545205479,
          "per": 30,
          "eps": 31.68717515068493,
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
          "date": "2026-12-22",
          "prevFairPrice": 658.3163597245044,
          "newFairPrice": 659.1853084916278,
          "changePct": 0.1319956209939851,
          "epsEffect": 1.2072003090591847,
          "perEffect": -0.338251541935797,
          "otherEffect": 0,
          "note": "EPS 31.5906->31.6486(적정PER 20.84배 유지 가정 시 +1.21) + 적정PER 20.84->20.83배(EPS 31.6486 유지 가정 시 -0.34)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 659.1853084916278,
          "newFairPrice": 659.4749580806689,
          "changePct": 0.04394054074170824,
          "epsEffect": 0.40219372304542766,
          "perEffect": -0.11254413400433438,
          "otherEffect": 0,
          "note": "EPS 31.6486->31.6679(적정PER 20.83배 유지 가정 시 +0.40) + 적정PER 20.83->20.82배(EPS 31.6679 유지 가정 시 -0.11)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "WDC": {
      "ticker": "WDC",
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.47배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.47배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.46배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.46배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.46배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.45배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.47배)",
        "lastQuarter": "2026-10-02",
        "approvedThrough": "2026-07-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 362.6199951171875,
      "fairPrice": 765.520342066304,
      "ratio": 0.4736908677546023,
      "bandAggressiveLe": 612.4162736530433,
      "bandDcaHigh": 688.9683078596736,
      "bandFairHigh": 842.0723762729344,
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
      "epsUsedForCandidates": 31.962963287671236,
      "ttmEps": 25.773367999999998,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 29.657072823252243,
        "peTTM": 12.2271,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": 15.068674079585742,
        "gapPrevPct": 22.482228921033396,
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
        "modelSplitRatio": 1.6759344686620676,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.8063510184595841,
        "candSpread": 1.6759344686620676,
        "fairAltExCappedGrowth": 572.1517855024711,
        "fairAltGapPct": -25.25975417477342,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 1개년 <5년) - corporate_events.json 기업분할/분리상장(2025-02-21) 이전 회계연도 7개 제외 - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 23.95023062087553,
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
          "fairPrice": 958.8888986301371,
          "per": 30,
          "eps": 31.962963287671236,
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
          "date": "2026-12-22",
          "prevFairPrice": 762.4357050800027,
          "newFairPrice": 764.2864872717835,
          "changePct": 0.2427460019840762,
          "epsEffect": 2.962261695505958,
          "perEffect": -1.1114795037251946,
          "otherEffect": 0,
          "note": "EPS 31.7573->31.8807(적정PER 24.01배 유지 가정 시 +2.96) + 적정PER 24.01->23.97배(EPS 31.8807 유지 가정 시 -1.11)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 764.2864872717835,
          "newFairPrice": 764.9034146690437,
          "changePct": 0.08071939090045531,
          "epsEffect": 0.9859866735627971,
          "perEffect": -0.36905927630245766,
          "otherEffect": 0,
          "note": "EPS 31.8807->31.9218(적정PER 23.97배 유지 가정 시 +0.99) + 적정PER 23.97->23.96배(EPS 31.9218 유지 가정 시 -0.37)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "STX": {
      "ticker": "STX",
      "asOf": "2026-12-24",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.04배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.04배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 606.1099853515625,
      "fairPrice": 296.9252865944078,
      "ratio": 2.0412878684175286,
      "bandAggressiveLe": 237.54022927552626,
      "bandDcaHigh": 267.232757934967,
      "bandFairHigh": 326.6178152538486,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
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
            "per": 14.344050879341186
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
        "finnhub": 18.97521101713603,
        "peTTM": 31.9422,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": -0.34159204552486333,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 52.09774706849315,
        "normalized_eps": 11.668800000000001,
        "change_pct": -77.60210247737014,
        "fair_without_normalization": 980.3623026245159,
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
            "fairPrice": 1562.9324120547944,
            "per": 30,
            "eps": 52.09774706849315,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2022→2023 EPS -135%·매출 -37%) + 이익 정점 의심(당해 회계연도 예상 EPS $40.24 · 2027-06-30 결산이 과거 8년 EPS 중앙값 $6.06의 3배 초과)) - NTM EPS(52.0977) 대신 정상화 EPS 11.6688(순이익률 사이클 중앙값 13.2% x NTM매출/주식수 88.4, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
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
        "경기순환형(item2)인데 비교군 정상화 EPS 유효 비교군 부족 - 업종PER 후보를 비움(forwardPE 기준으로 섞어 쓰지 않음, 원래 forwardPE 기준 업종PER None는 참고용으로만 보관) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)"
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
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 140.80999755859375,
      "fairPrice": 256.52166578506336,
      "ratio": 0.548920486414496,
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
            "per": 37.31315356573187
          }
        ],
        "excluded": [
          {
            "ticker": "AMD",
            "reason": "정상화기준 PER 255.1배 >80배 제외"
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
        "finnhub": 9.385330966633369,
        "peTTM": 15.0032,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": 0.8091403505195327,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 15.89645197260274,
        "normalized_eps": 6.311539999999999,
        "change_pct": -60.29592005261408,
        "fair_without_normalization": 477.4778096816119,
        "basis_without_normalization": "세 적정가 후보 중앙값",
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
            "fairPrice": 477.94685808578686,
            "per": 30.06626,
            "eps": 15.89645197260274,
            "epsBasis": "NTM EPS"
          },
          {
            "candidate": "growth_per_peg",
            "fairPrice": 476.8935591780822,
            "per": 30,
            "eps": 15.89645197260274,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2019→2020 EPS -32%·매출 -7%) + 이익 정점 의심(당해 회계연도 예상 EPS $9.65 · 2027-01-31 결산이 과거 8년 EPS 중앙값 $0.28의 3배 초과)) - NTM EPS(15.8965) 대신 정상화 EPS 6.3115(순이익률 사이클 중앙값 35.8% x NTM매출/주식수 17.63, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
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
      "asOf": "2026-12-24",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 487.6199951171875,
      "fairPrice": 296.80890795016325,
      "ratio": 1.6428752037289363,
      "bandAggressiveLe": 237.4471263601306,
      "bandDcaHigh": 267.12801715514695,
      "bandFairHigh": 326.4897987451796,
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
      "epsUsedForCandidates": 17.46956208219178,
      "ttmEps": 4.6,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.486139126408876,
        "peTTM": 108.6948,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": -2.4752363824157353,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 261.5735397635731,
        "fairHistProxy": 724.6832474698474,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.2633151293866246,
        "candSpread": 2.003592805829889,
        "fairAltExCappedGrowth": 279.1912238568682,
        "fairAltGapPct": -5.935699239947745,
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
          "fairPrice": 296.80890795016325,
          "per": 16.99006,
          "eps": 17.46956208219178,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 524.0868624657534,
          "per": 30,
          "eps": 17.46956208219178,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 3.35배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 294.3779347888,
          "newFairPrice": 295.7123341012,
          "changePct": 0.45329461033053475,
          "epsEffect": 1.3343993124000046,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 17.3265->17.4050(적정PER 16.99배 유지 가정 시 +1.33) + 적정PER 16.99->16.99배(EPS 17.4050 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 295.7123341012,
          "newFairPrice": 296.15713387200003,
          "changePct": 0.1504163741265606,
          "epsEffect": 0.44479977080000155,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 17.4050->17.4312(적정PER 16.99배 유지 가정 시 +0.44) + 적정PER 16.99->16.99배(EPS 17.4312 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AVGO": {
      "ticker": "AVGO",
      "asOf": "2026-12-24",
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
      "fairPriceB": 631.5195898766676,
      "fairBasisMode": "ex_capped_growth_floor_b",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 399.6499938964844,
      "fairPrice": 631.5195898766676,
      "ratio": 0.6328386328831602,
      "bandAggressiveLe": 505.21567190133413,
      "bandDcaHigh": 568.3676308890009,
      "bandFairHigh": 694.6715488643345,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±47% (±40% 밖)",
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
      "ttmEps": 9.500478860667194,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.500478860667194,
        "peTTM": 42.0663,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "fairHistTrailing": 336.74130523033534,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.3083715027376229,
        "candSpread": 2.7507699831756622,
        "fairAltExCappedGrowth": 631.5195898766676,
        "fairAltGapPct": 0,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.49819254319556,
      "fairPriceBasis": "B안: 성장 PER 상한 후보 제외, 나머지 두 후보의 평균 (A안 상한 포함 $924.26, 낮은 쪽 적용)",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 336.74130523033534,
          "per": 35.44466654459635,
          "eps": 9.500478860667194,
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
          "date": "2026-12-22",
          "prevFairPrice": 633.57071276059,
          "newFairPrice": 633.5164872144528,
          "changePct": -0.008558720446680162,
          "epsEffect": 0,
          "perEffect": -0.054225546137116595,
          "otherEffect": 0,
          "note": "EPS 30.6871->30.6871(적정PER 20.65배 유지 가정 시 +0.00) + 적정PER 20.65->20.64배(EPS 30.6871 유지 가정 시 -0.05)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 633.5164872144528,
          "newFairPrice": 630.0082381100897,
          "changePct": -0.5537739230416503,
          "epsEffect": 2.508090316624818,
          "perEffect": -6.016339420987993,
          "otherEffect": 0,
          "note": "EPS 30.6871->30.8086(적정PER 20.64배 유지 가정 시 +2.51) + 적정PER 20.64->20.45배(EPS 30.8086 유지 가정 시 -6.02)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MRVL": {
      "ticker": "MRVL",
      "asOf": "2026-12-24",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 164.5800018310547,
      "fairPrice": 139.58892115583615,
      "ratio": 1.179033410877348,
      "bandAggressiveLe": 111.67113692466893,
      "bandDcaHigh": 125.63002904025254,
      "bandFairHigh": 153.54781327141978,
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
      "epsUsedForCandidates": 8.215916904109589,
      "ttmEps": 1.58,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.534072019088325,
        "peTTM": 107.2831,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": -2.9068342349161447,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.19230963731019315,
        "candSpread": 15.184538024799245,
        "fairAltExCappedGrowth": 77.91052926307474,
        "fairAltGapPct": -44.18573578909179,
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
          "fairPrice": 139.58892115583615,
          "per": 16.99006,
          "eps": 8.215916904109589,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 246.47750712328767,
          "per": 30,
          "eps": 8.215916904109589,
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
          "date": "2026-12-22",
          "prevFairPrice": 138.5829909061567,
          "newFairPrice": 139.18654905596438,
          "changePct": 0.43552108802181605,
          "epsEffect": 0.6035581498076575,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 8.1567->8.1922(적정PER 16.99배 유지 가정 시 +0.60) + 적정PER 16.99->16.99배(EPS 8.1922 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 139.18654905596438,
          "newFairPrice": 139.38773510590025,
          "changePct": 0.14454417564083522,
          "epsEffect": 0.2011860499358758,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 8.1922->8.2041(적정PER 16.99배 유지 가정 시 +0.20) + 적정PER 16.99->16.99배(EPS 8.2041 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSM": {
      "ticker": "TSM",
      "asOf": "2026-12-24",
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
      "currentPrice": 349.8500061035156,
      "fairPrice": 549.504153084904,
      "ratio": 0.6366648989629387,
      "bandAggressiveLe": 439.60332246792325,
      "bandDcaHigh": 494.55373777641364,
      "bandFairHigh": 604.4545683933945,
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
      "epsUsedForCandidates": 23.310990575342466,
      "ttmEps": 14.88639,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 15.659549980015022,
        "peTTM": 22.341,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": 5.1937372325662645,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 372.4177708435523,
        "fairHistProxy": 354.4100610386778,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.638599631872628,
        "candSpread": 1.8778097395197957,
        "fairAltExCappedGrowth": 460.9609619642282,
        "fairAltGapPct": -16.113288793832826,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 23.572749999999996,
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
          "fairPrice": 549.504153084904,
          "per": 23.57275,
          "eps": 23.310990575342466,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 699.3297172602739,
          "per": 30,
          "eps": 23.310990575342466,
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
          "date": "2026-12-22",
          "prevFairPrice": 547.5924127473356,
          "newFairPrice": 548.7394569498767,
          "changePct": 0.20947043381887898,
          "epsEffect": 1.1470442025411174,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 23.2299->23.2786(적정PER 23.57배 유지 가정 시 +1.15) + 적정PER 23.57->23.57배(EPS 23.2786 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 548.7394569498767,
          "newFairPrice": 549.1218050173904,
          "changePct": 0.06967752412756206,
          "epsEffect": 0.3823480675136779,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 23.2786->23.2948(적정PER 23.57배 유지 가정 시 +0.38) + 적정PER 23.57->23.57배(EPS 23.2948 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "INTC": {
      "ticker": "INTC",
      "asOf": "2026-12-24",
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
      "currentPrice": 58,
      "fairPrice": 44.850468753203,
      "ratio": 1.293186038236399,
      "bandAggressiveLe": 35.8803750025624,
      "bandDcaHigh": 40.3654218778827,
      "bandFairHigh": 49.33551562852331,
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
      "epsUsedForCandidates": 1.8350838904109588,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "fairHistProxy": 22.318186942516064,
        "proxyPer": 12.1619436904969,
        "trailingPer": 11.656726240621182,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.5888896362554956,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "candSpread": 1.5888896362554956,
        "fairAltExCappedGrowth": 34.64842079407725,
        "fairAltGapPct": -22.746803417516503,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 24.440554999999996,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "sector_per",
          "fairPrice": 34.64842079407725,
          "per": 18.88111,
          "eps": 1.8350838904109588,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 55.05251671232876,
          "per": 30,
          "eps": 1.8350838904109588,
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
          "date": "2026-12-22",
          "prevFairPrice": 45.56751780866945,
          "newFairPrice": 45.13728837538959,
          "changePct": -0.9441581502997934,
          "epsEffect": -0.4302294332798689,
          "perEffect": 6.561220145582186e-15,
          "otherEffect": 0,
          "note": "EPS 1.8644->1.8468(적정PER 24.44배 유지 가정 시 -0.43) + 적정PER 24.44->24.44배(EPS 1.8468 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 45.13728837538959,
          "newFairPrice": 44.993878564296296,
          "changePct": -0.3177191547277,
          "epsEffect": -0.14340981109328604,
          "perEffect": -6.54037389239582e-15,
          "otherEffect": 0,
          "note": "EPS 1.8468->1.8410(적정PER 24.44배 유지 가정 시 -0.14) + 적정PER 24.44->24.44배(EPS 1.8410 유지 가정 시 -0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "QCOM": {
      "ticker": "QCOM",
      "asOf": "2026-12-24",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 164.19000244140625,
      "fairPrice": 174.70357746253424,
      "ratio": 0.9398204938111089,
      "bandAggressiveLe": 139.7628619700274,
      "bandDcaHigh": 157.23321971628081,
      "bandFairHigh": 192.17393520878767,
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
      "epsUsedForCandidates": 10.256921369863013,
      "ttmEps": 12.7,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.661459043732215,
        "peTTM": 12.9677,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": -0.30347209659672414,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 213.01183860992714,
        "fairHistProxy": 136.65126491962062,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 1.2381882966671913,
        "candSpread": 1.5409103915638982,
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
          "fairPrice": 174.70357746253424,
          "per": 17.03275,
          "eps": 10.256921369863013,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 138.23765468525235,
          "per": 13.4774997,
          "eps": 10.256921369863013,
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
          "date": "2026-12-22",
          "prevFairPrice": 173.31766692684928,
          "newFairPrice": 173.67041984585617,
          "changePct": 0.20352969507475105,
          "epsEffect": 0.35275291900686984,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.1756->10.1963(적정PER 17.03배 유지 가정 시 +0.35) + 적정PER 17.03->17.03배(EPS 10.1963 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 173.67041984585617,
          "newFairPrice": 173.78800415219177,
          "changePct": 0.06770543103423426,
          "epsEffect": 0.1175843063356031,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.1963->10.2032(적정PER 17.03배 유지 가정 시 +0.12) + 적정PER 17.03->17.03배(EPS 10.2032 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ARM": {
      "ticker": "ARM",
      "asOf": "2026-12-24",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.18배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.18배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.17배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.17배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.17배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.18배)",
        "chosenAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.18배)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 187.60000610351562,
      "fairPrice": 86.17755041095889,
      "ratio": 2.1769011211028717,
      "bandAggressiveLe": 68.9420403287671,
      "bandDcaHigh": 77.559795369863,
      "bandFairHigh": 94.79530545205478,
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
      "epsUsedForCandidates": 2.8725850136986297,
      "ttmEps": 0.87,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 0.8404924053427522,
        "peTTM": 223.2025,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": -3.3916775468101013,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.3028630992124482,
        "candSpread": null,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 29.999999999999996,
      "fairPriceBasis": "적정가 후보 1개(growth_per_peg)만 사용",
      "fairPriceCandidates": [
        {
          "candidate": "growth_per_peg",
          "fairPrice": 86.17755041095889,
          "per": 30,
          "eps": 2.8725850136986297,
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
          "date": "2026-12-22",
          "prevFairPrice": 85.79850493150686,
          "newFairPrice": 86.04116794520547,
          "changePct": 0.2828289535957953,
          "epsEffect": 0.24266301369862298,
          "perEffect": -1.0189321143296756e-14,
          "otherEffect": 0,
          "note": "EPS 2.8600->2.8680(적정PER 30.00배 유지 가정 시 +0.24) + 적정PER 30.00->30.00배(EPS 2.8680 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 86.04116794520547,
          "newFairPrice": 86.10935917808219,
          "changePct": 0.07925419250484952,
          "epsEffect": 0.06819123287671312,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.8680->2.8703(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8703 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ANET": {
      "ticker": "ANET",
      "asOf": "2026-12-24",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 231.8300018310547,
      "fairPrice": 179.12389617311544,
      "ratio": 1.2942438545832047,
      "bandAggressiveLe": 143.29911693849235,
      "bandDcaHigh": 161.2115065558039,
      "bandFairHigh": 197.036285790427,
      "modelCheckNeeded": false,
      "confidence": "높음",
      "confidenceNote": "적정가 후보 모두 중앙값 ±1% 안",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "NTM PER 51.8배(기준 40 초과); 당해 회계연도 예상 EPS 성장률 46.9% · 2026-12-31 결산(기준 30% 초과)",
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
            "per": 21.305396596792704
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 6.033331315068493,
      "ttmEps": 3.7199999999999998,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 3.7801841880757747,
        "peTTM": 61.3277,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": 1.6178545181659842,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 177.2478528941761,
        "fairHistProxy": 166.64497380312645,
        "proxyPer": 27.620723129678588,
        "trailingPer": 47.64727228338068,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.0211685867930869,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.6165747918913631,
        "candSpread": 1.0211685867930869,
        "fairAltExCappedGrowth": 177.2478528941761,
        "fairAltGapPct": -1.0473439440632837,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 29.689053496158277,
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
          "fairPrice": 180.99993945205478,
          "per": 30,
          "eps": 6.033331315068493,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.59배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 178.7767674059922,
          "newFairPrice": 178.98504466626616,
          "changePct": 0.11650130120150767,
          "epsEffect": 0.4130223176541977,
          "perEffect": -0.20474505738022,
          "otherEffect": 0,
          "note": "EPS 6.0102->6.0241(적정PER 29.75배 유지 가정 시 +0.41) + 적정PER 29.75->29.71배(EPS 6.0241 유지 가정 시 -0.20)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 178.98504466626616,
          "newFairPrice": 179.0544704196908,
          "changePct": 0.03878857786922342,
          "epsEffect": 0.1375167972972524,
          "perEffect": -0.06809104387261364,
          "otherEffect": 0,
          "note": "EPS 6.0241->6.0287(적정PER 29.71배 유지 가정 시 +0.14) + 적정PER 29.71->29.70배(EPS 6.0287 유지 가정 시 -0.07)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ETN": {
      "ticker": "ETN",
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 335.8900146484375,
      "fairPrice": 402.34331503315076,
      "ratio": 0.8348343369909405,
      "bandAggressiveLe": 321.8746520265206,
      "bandDcaHigh": 362.1089835298357,
      "bandFairHigh": 442.57764653646586,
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
            "per": 49.28127422459415
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.310664438356167,
      "ttmEps": 10.01,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 10.001787054415553,
        "peTTM": 33.583,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": -0.08204740843602565,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 305.09906198601976,
        "fairHistProxy": 413.4667715271375,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.6137089042467503,
        "candSpread": 1.4380388825982935,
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
          "fairPrice": 438.7443141801633,
          "per": 26.89923,
          "eps": 16.310664438356167,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 402.34331503315076,
          "per": 24.6675,
          "eps": 16.310664438356167,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 394.3572293001225,
          "newFairPrice": 401.99447738547946,
          "changePct": 1.936631946347473,
          "epsEffect": 2.0149599247352734,
          "perEffect": 5.622288160621632,
          "otherEffect": 0,
          "note": "EPS 16.2137->16.2965(적정PER 24.32배 유지 가정 시 +2.01) + 적정PER 24.32->24.67배(EPS 16.2965 유지 가정 시 +5.62)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 401.99447738547946,
          "newFairPrice": 402.16889620931505,
          "changePct": 0.04338836318598013,
          "epsEffect": 0.17441882383561058,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.2965->16.3036(적정PER 24.67배 유지 가정 시 +0.17) + 적정PER 24.67->24.67배(EPS 16.3036 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "HUBB": {
      "ticker": "HUBB",
      "asOf": "2026-12-24",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 443.0299987792969,
      "fairPrice": 458.0723307193263,
      "ratio": 0.9671616665507651,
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
            "per": 49.28127422459415
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 23.01451515068493,
      "ttmEps": 17.060000000000002,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 17.316749939582976,
        "peTTM": 25.5839,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": 1.504982060861515,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 458.0723307193263,
        "fairHistProxy": 495.6656148296005,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.7412713189177172,
        "candSpread": 1.430049384766771,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 19.903627242205612,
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
          "fairPrice": 619.0727363767586,
          "per": 26.89923,
          "eps": 23.01451515068493,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 432.9030472452699,
          "per": 18.81000075,
          "eps": 23.01451515068493,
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
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "적극 모아가기",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "적극 모아가기",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 적극 모아가기 · Finnhub 쪽 결과 적극 모아가기"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 186.97000122070312,
      "fairPrice": 254.17990340515314,
      "ratio": 0.7355813686130804,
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
            "per": 49.28127422459415
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.8760338630137,
      "ttmEps": 5.35,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 5.832987599658797,
        "peTTM": 32.0539,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": 9.027805601099015,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 254.17990340515314,
        "fairHistProxy": 349.8098713290995,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.5417154370071623,
        "candSpread": 1.2727028985384279,
        "fairAltExCappedGrowth": 243.48829425002424,
        "fairAltGapPct": -4.206315688965734,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.73704251431044,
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
          "fairPrice": 232.79668509489537,
          "per": 23.57188,
          "eps": 9.8760338630137,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 296.28101589041097,
          "per": 30,
          "eps": 9.8760338630137,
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
      "asOf": "2026-12-24",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 253.64999389648438,
      "fairPrice": 247.6045656709945,
      "ratio": 1.0244156573167666,
      "bandAggressiveLe": 198.08365253679563,
      "bandDcaHigh": 222.84410910389505,
      "bandFairHigh": 272.36502223809396,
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
      "epsUsedForCandidates": 9.243825890410958,
      "ttmEps": 2.39,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 2.4518332337374233,
        "peTTM": 103.4532,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": 2.587164591523994,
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
        "modelSplitRatio": 1.272702898538428,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.2585509537213651,
        "candSpread": 1.272702898538428,
        "fairAltExCappedGrowth": 217.89435462966026,
        "fairAltGapPct": -11.999056221286242,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 0개년 <5년) - corporate_events.json 기업분할/분리상장(2026-10-01) 이전 회계연도 8개 제외 - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 26.78594,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "sector_per",
          "fairPrice": 217.89435462966026,
          "per": 23.57188,
          "eps": 9.243825890410958,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 277.31477671232875,
          "per": 30,
          "eps": 9.243825890410958,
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
          "date": "2026-12-22",
          "prevFairPrice": 245.74459402907672,
          "newFairPrice": 246.86057701422743,
          "changePct": 0.45412310678080037,
          "epsEffect": 1.1159829851507173,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.1744->9.2161(적정PER 26.79배 유지 가정 시 +1.12) + 적정PER 26.79->26.79배(EPS 9.2161 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 246.86057701422743,
          "newFairPrice": 247.23257134261098,
          "changePct": 0.1506900505875878,
          "epsEffect": 0.37199432838354074,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.2161->9.2299(적정PER 26.79배 유지 가정 시 +0.37) + 적정PER 26.79->26.79배(EPS 9.2299 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PWR": {
      "ticker": "PWR",
      "asOf": "2026-12-24",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 664.8499755859375,
      "fairPrice": 476.4864067382812,
      "ratio": 1.3953178226784515,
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
            "per": 20.082606123695673
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 21.734674575342463,
      "ttmEps": 11.04,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 11.202265484281908,
        "peTTM": 59.3496,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": 1.4697960532781496,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 476.4864067382812,
        "fairHistProxy": 750.6318874709406,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.5079441130682789,
        "candSpread": 1.5460148118525738,
        "fairAltExCappedGrowth": 449.1209492553332,
        "fairAltGapPct": -5.7431769502669034,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.9228682300514,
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
          "fairPrice": 421.7554917723852,
          "per": 19.40473,
          "eps": 21.734674575342463,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 652.0402372602739,
          "per": 30,
          "eps": 21.734674575342463,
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
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 691.9400024414062,
      "fairPrice": 822.2852227387533,
      "ratio": 0.8414841752072215,
      "bandAggressiveLe": 657.8281781910027,
      "bandDcaHigh": 740.056700464878,
      "bandFairHigh": 904.5137450126288,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±49% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 35.0% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 18.28518526053723,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 20.082606123695673,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 20.082606123695673,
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
            "per": 20.082606123695673
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 40.94514515068493,
      "ttmEps": 34.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 35.34291228586346,
        "peTTM": 19.5779,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": 2.088134852291934,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 633.0331137197988,
        "fairHistProxy": 530.431011047485,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.8455214866766902,
        "candSpread": 1.9404266979061349,
        "fairAltExCappedGrowth": 727.659168229276,
        "fairAltGapPct": -11.507692451812524,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.082606123695673,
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
          "fairPrice": 822.2852227387533,
          "per": 20.082606123695673,
          "eps": 40.94514515068493,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1228.354354520548,
          "per": 30,
          "eps": 40.94514515068493,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.64배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 838.804989685094,
          "newFairPrice": 833.4620397545476,
          "changePct": -0.6369716437371543,
          "epsEffect": 1.0338696530780398,
          "perEffect": -6.3768195836245045,
          "otherEffect": 0,
          "note": "EPS 40.8612->40.9116(적정PER 20.53배 유지 가정 시 +1.03) + 적정PER 20.53->20.37배(EPS 40.9116 유지 가정 시 -6.38)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 833.4620397545476,
          "newFairPrice": 859.0784655464129,
          "changePct": 3.0734964005570338,
          "epsEffect": 0.34200652514615304,
          "perEffect": 25.274419266719097,
          "otherEffect": 0,
          "note": "EPS 40.9116->40.9284(적정PER 20.37배 유지 가정 시 +0.34) + 적정PER 20.37->20.99배(EPS 40.9284 유지 가정 시 +25.27)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "FIX": {
      "ticker": "FIX",
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 1207.8800048828125,
      "fairPrice": 1345.4981287205135,
      "ratio": 0.8977195724764274,
      "bandAggressiveLe": 1076.3985029764108,
      "bandDcaHigh": 1210.9483158484622,
      "bandFairHigh": 1480.047941592565,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±49% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 76.3% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 25.175573140306934,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 20.082606123695673,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 20.082606123695673,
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
            "per": 20.082606123695673
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 66.99818342465754,
      "ttmEps": 46.32,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 46.27733162009021,
        "peTTM": 26.1009,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": -0.09211653693823596,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1166.1325478590172,
        "fairHistProxy": 943.8024837172588,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.6913620285255782,
        "candSpread": 1.7235995225670728,
        "fairAltExCappedGrowth": 1255.8153382897654,
        "fairAltGapPct": -6.665396890297492,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.082606123695673,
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
          "fairPrice": 1345.4981287205135,
          "per": 20.082606123695673,
          "eps": 66.99818342465754,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 2009.9455027397262,
          "per": 30,
          "eps": 66.99818342465754,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 1370.7352939092912,
          "newFairPrice": 1363.074511341823,
          "changePct": -0.5588812516543539,
          "epsEffect": 2.768103000522048,
          "perEffect": -10.428885567990275,
          "otherEffect": 0,
          "note": "EPS 66.7734->66.9083(적정PER 20.53배 유지 가정 시 +2.77) + 적정PER 20.53->20.37배(EPS 66.9083 유지 가정 시 -10.43)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 1363.074511341823,
          "newFairPrice": 1405.3357245343693,
          "changePct": 3.100433090113619,
          "epsEffect": 0.9156950159402641,
          "perEffect": 41.34551817660612,
          "otherEffect": 0,
          "note": "EPS 66.9083->66.9532(적정PER 20.37배 유지 가정 시 +0.92) + 적정PER 20.37->20.99배(EPS 66.9532 유지 가정 시 +41.35)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "COHR": {
      "ticker": "COHR",
      "asOf": "2026-12-24",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 261.7300109863281,
      "fairPrice": 274.10310320691474,
      "ratio": 0.9548597149181255,
      "bandAggressiveLe": 219.2824825655318,
      "bandDcaHigh": 246.69279288622326,
      "bandFairHigh": 301.51341352760625,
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
      "epsUsedForCandidates": 12.990288246575343,
      "ttmEps": 4.82,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.498903524218208,
        "peTTM": 58.1764,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": -6.661752609580751,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 158.4975590165692,
        "fairHistProxy": 281.27757344272385,
        "proxyPer": 21.652912399143847,
        "trailingPer": 32.88331099928821,
        "modelSplitEligible": true,
        "modelSplitRatio": 2.4587675028895584,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.3710464239521942,
        "candSpread": 2.4587675028895584,
        "fairAltExCappedGrowth": 158.4975590165692,
        "fairAltGapPct": -42.17593410574316,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.100617476996874,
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
          "fairPrice": 389.7086473972603,
          "per": 30,
          "eps": 12.990288246575343,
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
          "date": "2026-12-22",
          "prevFairPrice": 272.98694293294216,
          "newFairPrice": 273.6566390973257,
          "changePct": 0.2453216835898431,
          "epsEffect": 0.9436360156272605,
          "perEffect": -0.2739398512437213,
          "otherEffect": 0,
          "note": "EPS 12.9159->12.9605(적정PER 21.14배 유지 가정 시 +0.94) + 적정PER 21.14->21.11배(EPS 12.9605 유지 가정 시 -0.27)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 273.6566390973257,
          "newFairPrice": 273.87987115212024,
          "changePct": 0.0815737763684068,
          "epsEffect": 0.31423078255681075,
          "perEffect": -0.0909987277622392,
          "otherEffect": 0,
          "note": "EPS 12.9605->12.9754(적정PER 21.11배 유지 가정 시 +0.31) + 적정PER 21.11->21.11배(EPS 12.9754 유지 가정 시 -0.09)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LITE": {
      "ticker": "LITE",
      "asOf": "2026-12-24",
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
      "currentPrice": 643.989990234375,
      "fairPrice": 971.6219934246577,
      "ratio": 0.6627989018285966,
      "bandAggressiveLe": 777.2975947397263,
      "bandDcaHigh": 874.4597940821919,
      "bandFairHigh": 1068.7841927671236,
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
            "per": 23.936236784189738
          },
          {
            "ticker": "AAOI",
            "per": 17.8492
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 32.38739978082192,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "fairHistProxy": 988.4634384867279,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
          "fairPrice": 971.6219934246577,
          "per": 30,
          "eps": 32.38739978082192,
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
          "date": "2026-12-22",
          "prevFairPrice": 965.4190783561644,
          "newFairPrice": 969.1408273972603,
          "changePct": 0.3855060589265535,
          "epsEffect": 3.7217490410959186,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 32.1806->32.3047(적정PER 30.00배 유지 가정 시 +3.72) + 적정PER 30.00->30.00배(EPS 32.3047 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 969.1408273972603,
          "newFairPrice": 970.3814104109589,
          "changePct": 0.12800853896851358,
          "epsEffect": 1.2405830136985685,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 32.3047->32.3460(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 32.3460 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "CEG": {
      "ticker": "CEG",
      "asOf": "2026-12-24",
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
      "currentPrice": 281.6600036621094,
      "fairPrice": 290.93674004914675,
      "ratio": 0.9681142492162719,
      "bandAggressiveLe": 232.7493920393174,
      "bandDcaHigh": 261.8430660442321,
      "bandFairHigh": 320.03041405406145,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±45% (±40% 밖)",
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
      "epsUsedForCandidates": 13.368177890410958,
      "ttmEps": 12.469784201019568,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.469784201019568,
        "peTTM": 22.5874,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "fairHistTrailing": 290.93674004914675,
        "fairHistProxy": 230.03405263341244,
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
        "earningsReleaseDate": "2026-11-09",
        "earningsReleaseAtUtc": "2026-11-10T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.9327961000552056,
        "candSpread": 2.521559332291089,
        "fairAltExCappedGrowth": 224.99164984126105,
        "fairAltGapPct": -22.66647044878067,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.76338035251885,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 290.93674004914675,
          "per": 23.331337203522644,
          "eps": 12.469784201019568,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 159.04655963337532,
          "per": 11.8974,
          "eps": 13.368177890410958,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 401.0453367123288,
          "per": 30,
          "eps": 13.368177890410958,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.52배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 314.9117354568027,
          "newFairPrice": 297.45617725599413,
          "changePct": -5.543000223693793,
          "epsEffect": 0.1631846110917233,
          "perEffect": -17.618742811900283,
          "otherEffect": 0,
          "note": "EPS 13.3475->13.3544(적정PER 23.59배 유지 가정 시 +0.16) + 적정PER 23.59->22.27배(EPS 13.3544 유지 가정 시 -17.62)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 297.45617725599413,
          "newFairPrice": 296.48134853612714,
          "changePct": -0.32772179379823163,
          "epsEffect": 0.26213186986919634,
          "perEffect": -1.2369605897361864,
          "otherEffect": 0,
          "note": "EPS 13.3544->13.3662(적정PER 22.27배 유지 가정 시 +0.26) + 적정PER 22.27->22.18배(EPS 13.3662 유지 가정 시 -1.24)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "VST": {
      "ticker": "VST",
      "asOf": "2026-12-24",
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
      "currentPrice": 147.9199981689453,
      "fairPrice": 129.23944152800297,
      "ratio": 1.1445422265840937,
      "bandAggressiveLe": 103.39155322240238,
      "bandDcaHigh": 116.31549737520268,
      "bandFairHigh": 142.1633856808033,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±135% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(2/3: FCF 2년 연속 악화(3.8B→2.5B→1.3B), 부채/자본 3.45)",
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
      "epsUsedForCandidates": 10.137360356164383,
      "ttmEps": 8.545843097171721,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 8.545843097171721,
        "peTTM": 17.309,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "fairHistTrailing": 129.23944152800297,
        "fairHistProxy": 124.75493137916611,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.843004766223499,
        "candSpread": 2.5215593322910888,
        "fairAltExCappedGrowth": 124.92383631471654,
        "fairAltGapPct": -3.3392323289723858,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 12.748825827170515,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 129.23944152800297,
          "per": 15.123076805701622,
          "eps": 8.545843097171721,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 120.60823110143012,
          "per": 11.8974,
          "eps": 10.137360356164383,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 304.1208106849315,
          "per": 30,
          "eps": 10.137360356164383,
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
          "date": "2026-12-22",
          "prevFairPrice": 132.01307772286995,
          "newFairPrice": 137.57070251183896,
          "changePct": 4.209904719164202,
          "epsEffect": 0.1223917416626349,
          "perEffect": 5.435233047306372,
          "otherEffect": 0,
          "note": "EPS 10.3038->10.3133(적정PER 12.81배 유지 가정 시 +0.12) + 적정PER 12.81->13.34배(EPS 10.3133 유지 가정 시 +5.44)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 137.57070251183896,
          "newFairPrice": 128.87538521608462,
          "changePct": -6.3206170623472975,
          "epsEffect": -2.3924994228028518,
          "perEffect": -6.302817872951482,
          "otherEffect": 0,
          "note": "EPS 10.3133->10.1340(적정PER 13.34배 유지 가정 시 -2.39) + 적정PER 13.34->12.72배(EPS 10.1340 유지 가정 시 -6.30)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GEV": {
      "ticker": "GEV",
      "asOf": "2026-12-24",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 1216.3863415341004,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 814.77001953125,
      "fairPrice": 787.4139,
      "ratio": 1.0347417279924191,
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
        "finnhub": 38.815947115911406,
        "peTTM": 20.9906,
        "finnhubUpdated": "2026-12-23 21:47",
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
        "gapPct": 1.8523933768339162,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
      "asOf": "2026-12-24",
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
      "currentPrice": 217.50999450683594,
      "fairPrice": 160.3273315068493,
      "ratio": 1.3566619768604067,
      "bandAggressiveLe": 128.26186520547944,
      "bandDcaHigh": 144.29459835616439,
      "bandFairHigh": 176.36006465753425,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 부족(2개 미만) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(2/3: 부채/자본 1.38, 발행주식수 +3.9%(3개분기))",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "현금흐름 거부권(2/3: 부채/자본 1.38, 발행주식수 +3.9%(3개분기))"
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
      "epsUsedForCandidates": 5.3442443835616436,
      "ttmEps": 1.8095552983577141,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.8095552983577141,
        "peTTM": 120.2008,
        "finnhubUpdated": "2026-12-23 21:48",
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.33859890538009896,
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
          "fairPrice": 160.3273315068493,
          "per": 30,
          "eps": 5.3442443835616436,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(0년치)",
        "⚠ 사업 경고(현금흐름/EPS 하향): 현금흐름 거부권 발동(2/3: 부채/자본 1.38, 발행주식수 +3.9%(3개분기))"
      ],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 159.45763972602742,
          "newFairPrice": 159.97945479452056,
          "changePct": 0.32724369267580916,
          "epsEffect": 0.5218150684931545,
          "perEffect": -1.894537324585132e-14,
          "otherEffect": 0,
          "note": "EPS 5.3153->5.3326(적정PER 30.00배 유지 가정 시 +0.52) + 적정PER 30.00->30.00배(EPS 5.3326 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 159.97945479452056,
          "newFairPrice": 160.15339315068496,
          "changePct": 0.10872543376760936,
          "epsEffect": 0.1739383561643848,
          "perEffect": 1.8965971685091762e-14,
          "otherEffect": 0,
          "note": "EPS 5.3326->5.3384(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.3384 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AAPL": {
      "ticker": "AAPL",
      "asOf": "2026-12-24",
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
      "currentPrice": 342.42999267578125,
      "fairPrice": 195.96809075076712,
      "ratio": 1.7473762762289953,
      "bandAggressiveLe": 156.7744726006137,
      "bandDcaHigh": 176.3712816756904,
      "bandFairHigh": 215.56489982584384,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±59% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 수정 방향 하향(하향)",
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
      "epsUsedForCandidates": 9.705162191780822,
      "ttmEps": 9.106502512466658,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.106502512466658,
        "peTTM": 37.6028,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "fairHistTrailing": 311.84278726200813,
        "fairHistProxy": 273.2929085549284,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.9383153349233915,
        "candSpread": 2.4607804134222526,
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
          "fairPrice": 311.84278726200813,
          "per": 34.243968728400425,
          "eps": 9.106502512466658,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 195.96809075076712,
          "per": 20.192149999999998,
          "eps": 9.705162191780822,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 126.72515823072675,
          "per": 13.057500300000001,
          "eps": 9.705162191780822,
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
          "date": "2026-12-22",
          "prevFairPrice": 195.64594021078076,
          "newFairPrice": 195.8392305347726,
          "changePct": 0.0987959800155337,
          "epsEffect": 0.1932903239918274,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.6892->9.6988(적정PER 20.19배 유지 가정 시 +0.19) + 적정PER 20.19->20.19배(EPS 9.6988 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 195.8392305347726,
          "newFairPrice": 195.90366064276986,
          "changePct": 0.03289948996496571,
          "epsEffect": 0.06443010799725189,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.6988->9.7020(적정PER 20.19배 유지 가정 시 +0.06) + 적정PER 20.19->20.19배(EPS 9.7020 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MSFT": {
      "ticker": "MSFT",
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "적극 모아가기",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "적극 모아가기",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "적극 모아가기",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 적극 모아가기 · Finnhub 쪽 결과 적극 모아가기"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 460.2099914550781,
      "fairPrice": 615.3759622589686,
      "ratio": 0.7478517519041604,
      "bandAggressiveLe": 492.3007698071749,
      "bandDcaHigh": 553.8383660330717,
      "bandFairHigh": 676.9135584848655,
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
      "epsUsedForCandidates": 22.115938739726026,
      "ttmEps": 19.16,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 19.267176237459154,
        "peTTM": 23.8857,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": 0.5593749345467414,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 674.0440665000726,
        "fairHistProxy": 620.8505357105495,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.866343510238777,
        "candSpread": 1.5093861059394122,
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
          "fairPrice": 446.5683524233588,
          "per": 20.192149999999998,
          "eps": 22.115938739726026,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 615.3759622589686,
          "per": 27.8249985,
          "eps": 22.115938739726026,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 1.74배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 612.6454015745875,
          "newFairPrice": 614.7366322235707,
          "changePct": 0.34134438022524544,
          "epsEffect": 1.0970473626820105,
          "perEffect": 0.994183286301172,
          "otherEffect": 0,
          "note": "EPS 22.0535->22.0930(적정PER 27.78배 유지 가정 시 +1.10) + 적정PER 27.78->27.82배(EPS 22.0930 유지 가정 시 +0.99)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 614.7366322235707,
          "newFairPrice": 615.0562972412697,
          "changePct": 0.0520003202904497,
          "epsEffect": 0.3196650176988924,
          "perEffect": 1.5706156609075437e-13,
          "otherEffect": 0,
          "note": "EPS 22.0930->22.1045(적정PER 27.82배 유지 가정 시 +0.32) + 적정PER 27.82->27.82배(EPS 22.1045 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 289.4200134277344,
      "fairPrice": 345.067855175,
      "ratio": 0.8387336261181326,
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
        "finnhub": 19.289395127180864,
        "peTTM": 15.0041,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": 0.675339912217443,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
      "asOf": "2026-12-24",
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
      "currentPrice": 730.219970703125,
      "fairPrice": 777.2443120638561,
      "ratio": 0.93949863558877,
      "bandAggressiveLe": 621.7954496510849,
      "bandDcaHigh": 699.5198808574705,
      "bandFairHigh": 854.9687432702418,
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
      "epsUsedForCandidates": 33.596254657534246,
      "ttmEps": 29.33,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 29.75231410214295,
        "peTTM": 24.5433,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": 1.4398707880768802,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 716.4230703715406,
        "fairHistProxy": 666.4599161427171,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.8730139802480184,
        "candSpread": 1.3931164091646286,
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
          "fairPrice": 777.2443120638561,
          "per": 23.13485,
          "eps": 33.596254657534246,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 998.0607352386986,
          "per": 29.7075,
          "eps": 33.596254657534246,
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
          "date": "2026-12-22",
          "prevFairPrice": 776.2712843584535,
          "newFairPrice": 777.1684208822151,
          "changePct": 0.11556997429101029,
          "epsEffect": 0.8971365237615644,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 33.5542->33.5930(적정PER 23.13배 유지 가정 시 +0.90) + 적정PER 23.13->23.13배(EPS 33.5930 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 777.1684208822151,
          "newFairPrice": 777.4674663901355,
          "changePct": 0.03847885476111032,
          "epsEffect": 0.2990455079205215,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 33.5930->33.6059(적정PER 23.13배 유지 가정 시 +0.30) + 적정PER 23.13->23.13배(EPS 33.6059 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AMZN": {
      "ticker": "AMZN",
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 434.0270727737066,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 273.239990234375,
      "fairPrice": 320.88480000000004,
      "ratio": 0.8515205152577341,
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
        "finnhub": 12.631753681458958,
        "peTTM": 21.6312,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": 2.1160362284475376,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "cashflow_veto_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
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
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": true,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 117.81999969482422,
      "fairPrice": 202.2177245298504,
      "ratio": 0.5826393307943301,
      "bandAggressiveLe": 161.77417962388031,
      "bandDcaHigh": 181.99595207686536,
      "bandFairHigh": 222.43949698283544,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±44% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(3/3: FCF 2년 연속 악화(11.8B→-0.4B→-23.7B), 부채/자본 1.65, 발행주식수 +9.0%(3개분기))",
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
        "sectorPer": 17.06560730179484,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 17.06560730179484,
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
            "per": 19.982924603589684
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.714193205479452,
      "ttmEps": 5.86,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 5.4788787269035275,
        "peTTM": 21.5044,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": -6.50377599140739,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 202.2177245298504,
        "fairHistProxy": 275.813102820732,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.6032410387611572,
        "candSpread": 1.7579216179927455,
        "fairAltExCappedGrowth": 183.9981655141632,
        "fairAltGapPct": -9.009872432323663,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.81672870329428,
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
          "fairPrice": 165.77860649847597,
          "per": 17.06560730179484,
          "eps": 9.714193205479452,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 291.42579616438354,
          "per": 30,
          "eps": 9.714193205479452,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.02배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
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
      "asOf": "2026-12-24",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.40배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.40배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.40배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.40배)",
        "lastQuarter": "2026-10-31",
        "approvedThrough": "2026-07-31",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 153.8000030517578,
      "fairPrice": 380.1974705958905,
      "ratio": 0.40452663404284156,
      "bandAggressiveLe": 304.1579764767124,
      "bandDcaHigh": 342.1777235363014,
      "bandFairHigh": 418.21721765547954,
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
        "sectorPer": 16.995077301794844,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 23.43,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 16.995077301794844,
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
            "per": 19.982924603589684
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.226951369863016,
      "ttmEps": 11.25,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 11.952408204399996,
        "peTTM": 12.8677,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": 6.243628483555508,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 591.8857501008523,
        "fairHistProxy": 693.1421869740612,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.6932910405397344,
        "candSpread": 2.14623763121349,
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
          "fairPrice": 275.7782929032877,
          "per": 16.995077301794844,
          "eps": 16.226951369863016,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 380.1974705958905,
          "per": 23.43,
          "eps": 16.226951369863016,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 3.10배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-22",
          "prevFairPrice": 380.57870558219184,
          "newFairPrice": 380.349964590411,
          "changePct": -0.0601034657025636,
          "epsEffect": -0.2287409917808421,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.2432->16.2335(적정PER 23.43배 유지 가정 시 -0.23) + 적정PER 23.43->23.43배(EPS 16.2335 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 380.349964590411,
          "newFairPrice": 380.2737175931507,
          "changePct": -0.020046537231150473,
          "epsEffect": -0.07624699726025294,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.2335->16.2302(적정PER 23.43배 유지 가정 시 -0.08) + 적정PER 23.43->23.43배(EPS 16.2302 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PLTR": {
      "ticker": "PLTR",
      "asOf": "2026-12-24",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.72배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.72배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-23",
        "baseSession": "2026-12-22",
        "baseAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.69배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.69배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-22",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.69배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-22, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.72배)",
        "chosenAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.72배)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-22, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 207.8300018310547,
      "fairPrice": 76.52680849315068,
      "ratio": 2.715780337940735,
      "bandAggressiveLe": 61.221446794520546,
      "bandDcaHigh": 68.87412764383562,
      "bandFairHigh": 84.17948934246576,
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
            "per": 19.982924603589684
          }
        ],
        "excluded": [
          {
            "ticker": "SNOW",
            "reason": "NTM PER 132.6배 >80배 제외"
          },
          {
            "ticker": "DDOG",
            "reason": "NTM PER 80.2배 >80배 제외"
          }
        ],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 2.550893616438356,
      "ttmEps": 1.43,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.5285787654650989,
        "peTTM": 135.9629,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": 6.893619962594322,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.5605878625376053,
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
          "fairPrice": 76.52680849315068,
          "per": 30,
          "eps": 2.550893616438356,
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
          "date": "2026-12-22",
          "prevFairPrice": 76.13692191780821,
          "newFairPrice": 76.34860520547944,
          "changePct": 0.2780297421266291,
          "epsEffect": 0.21168328767124045,
          "perEffect": -9.041491135694866e-15,
          "otherEffect": 0,
          "note": "EPS 2.5379->2.5450(적정PER 30.00배 유지 가정 시 +0.21) + 적정PER 30.00->30.00배(EPS 2.5450 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 76.34860520547944,
          "newFairPrice": 76.41922684931507,
          "changePct": 0.09249893124511693,
          "epsEffect": 0.0706216438356133,
          "perEffect": 9.049854418364004e-15,
          "otherEffect": 0,
          "note": "EPS 2.5450->2.5473(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.5473 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSLA": {
      "ticker": "TSLA",
      "asOf": "2026-12-24",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 8.88배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 8.88배)",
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
      "currentPrice": 394.0199890136719,
      "fairPrice": 44.387564812925014,
      "ratio": 8.876810220932395,
      "bandAggressiveLe": 35.51005185034001,
      "bandDcaHigh": 39.94880833163251,
      "bandFairHigh": 48.82632129421752,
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
      "epsUsedForCandidates": 2.1520104931506845,
      "ttmEps": 0.91,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 0.8197807406107553,
        "peTTM": 480.6407,
        "finnhubUpdated": "2026-12-23 21:46",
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
        "gapPct": -9.91420432848843,
        "gapCause": null,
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
        "modelSplitRatio": 1.1250667268768748,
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
        "consensusUpdatedAtUtc": "2026-12-23T02:54:01.745168+00:00",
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
        "epsTtmNtmRatio": 0.4228603916645873,
        "candSpread": 1.1250667268768748,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.626091254759036,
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
          "fairPrice": 46.999909816014096,
          "per": 21.8400003,
          "eps": 2.1520104931506845,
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
          "date": "2026-12-22",
          "prevFairPrice": 44.75590136467824,
          "newFairPrice": 44.031468914507,
          "changePct": -1.618630008741069,
          "epsEffect": -0.21278780430968686,
          "perEffect": -0.511644645861548,
          "otherEffect": 0,
          "note": "EPS 2.1539->2.1437(적정PER 20.78배 유지 가정 시 -0.21) + 적정PER 20.78->20.54배(EPS 2.1437 유지 가정 시 -0.51)",
          "ruleChange": null
        },
        {
          "date": "2026-12-23",
          "prevFairPrice": 44.031468914507,
          "newFairPrice": 44.02685063365084,
          "changePct": -0.010488591387062065,
          "epsEffect": 0.021816851032558416,
          "perEffect": -0.02643513188872214,
          "otherEffect": 0,
          "note": "EPS 2.1437->2.1448(적정PER 20.54배 유지 가정 시 +0.02) + 적정PER 20.54->20.53배(EPS 2.1448 유지 가정 시 -0.03)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    }
  }
};
if (typeof window !== 'undefined') { window.PRICE_MAP_DATA = PRICE_MAP_DATA; }
