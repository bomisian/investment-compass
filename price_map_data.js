const PRICE_MAP_DATA = {
  "_meta": {
    "title": "WO17 가격지도(price_map) - 화면용 production 데이터",
    "as_of": "2026-12-19",
    "input_snapshot_hash": "91c3e5b2c06441fea740940ca239c8cba0f8d5b6868ca1be85708b91785a77db",
    "generated_by": "price_map_engine.py write_price_map_data_js()",
    "session_date": "2026-12-18",
    "session_date_source": "daily_run_arg(확정 종가 거래일)",
    "fxRates": {
      "EURUSD": {
        "rate": 1.0668,
        "asOf": "2026-12-18",
        "source": "Yahoo Finance chart API(query1.finance.yahoo.com)"
      },
      "TWDUSD": {
        "rate": 0.0302,
        "asOf": "2026-12-18",
        "source": "Yahoo Finance chart API(query1.finance.yahoo.com)"
      }
    },
    "ttmEpsRule": {
      "mode": "verified_quarterly_sum",
      "status": "applied_with_ticker_fallback",
      "changed": [
        "LRCX"
      ],
      "changed_approved": [],
      "pending_approval": [
        "LRCX"
      ],
      "auto_reverted": [],
      "quarterly_sum_count": 30,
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
    "pendingEpsHold": [
      "LRCX(적극 모아가기→분할매수, 직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · 분기 합 쪽 결과 분할매수)"
    ],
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
      "computedAt": "2026-12-19T06:51:22"
    },
    "note": "142 엔진(computePriceValidity/pvIntegratedAction)과 완전히 독립된 산출물 - 기존 판정 로직을 전혀 안 건드림.",
    "riskOverlay": {
      "version": "v4(P0-29)",
      "resolutionsFrom": "D:\\claude\\stock\\files\\opinion_inputs\\final_opinion_current.json",
      "resolutionsMd5": "49cf6e792911",
      "source": "D:\\claude\\stock\\files\\opinion_inputs\\risk_events_by_id_v2.json",
      "sourceMd5": "90c06bfc1793",
      "registry": "D:\\claude\\stock\\files\\sec_filings_cache.json",
      "registryMd5": "df8704c97f1b",
      "fields": "bizRiskBadge·bizRiskDetail = 엔진 재무 위험(그대로) / disclosureRisk* = 공시 위험(매 실행 재구성) / displayRiskBadge = 둘 중 하나",
      "isolation": "격리 후보 - 운영 미반영"
    },
    "opinionPipeline": {
      "runId": "20261219T065122-891a33",
      "engineMd5": "2694c47508b4",
      "sessionDate": "2026-12-18",
      "opinionMd5": "49cf6e792911",
      "mode": "A",
      "formsExt": "ok",
      "overlay": "ok",
      "watch": "ok",
      "finalOpinion": "ok 49cf6e792911",
      "at": "2026-12-19T06:51:23+09:00"
    },
    "opinionBundle": {
      "bundleVersion": "P0-32",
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
          "sourceMd5": "df8704c97f1b",
          "generatedAt": "2026-12-19T06:51:23+09:00",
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
          "MSFT": [
            {
              "form": "10-Q",
              "accessionNumber": "0001193125-26-436133",
              "filingDate": "2026-10-28",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-447173",
              "filingDate": "2026-11-04",
              "reportDate": "2026-10-29",
              "items": [
                "8.01",
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-448357",
              "filingDate": "2026-11-05",
              "reportDate": "2026-11-04",
              "items": [
                "5.02"
              ]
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
              "accessionNumber": "0001193125-26-449835",
              "filingDate": "2026-11-05",
              "reportDate": "2026-11-05",
              "items": [
                "8.01",
                "9.01"
              ]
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
          "META": [
            {
              "form": "10-Q",
              "accessionNumber": "0001628280-26-066773",
              "filingDate": "2026-10-22",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-450074",
              "filingDate": "2026-11-05",
              "reportDate": "2026-11-03",
              "items": [
                "8.01",
                "9.01"
              ]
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
              "accessionNumber": "0001193125-26-447507",
              "filingDate": "2026-11-04",
              "reportDate": "2026-11-02",
              "items": [
                "8.01",
                "9.01"
              ]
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
              "form": "8-K",
              "accessionNumber": "0000804328-26-000127",
              "filingDate": "2026-11-04",
              "reportDate": "2026-11-04",
              "items": [
                "2.02",
                "9.01"
              ]
            },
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
            },
            {
              "form": "8-K",
              "accessionNumber": "0000707549-26-000057",
              "filingDate": "2026-11-05",
              "reportDate": "2026-11-03",
              "items": [
                "8.01",
                "9.01"
              ]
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
              "accessionNumber": "0001193125-26-451824",
              "filingDate": "2026-11-06",
              "reportDate": "2026-11-04",
              "items": [
                "8.01",
                "9.01"
              ]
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
              "accessionNumber": "0001104659-26-123389",
              "filingDate": "2026-11-05",
              "reportDate": "2026-11-02",
              "items": [
                "5.02",
                "9.01"
              ]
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
              "form": "10-K",
              "accessionNumber": "0001628280-26-057139",
              "filingDate": "2026-08-14",
              "reportDate": "2026-07-03"
            },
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
              "form": "10-K",
              "accessionNumber": "0000820318-26-000020",
              "filingDate": "2026-08-14",
              "reportDate": "2026-06-30"
            },
            {
              "form": "10-Q",
              "accessionNumber": "0000820318-26-000023",
              "filingDate": "2026-11-04",
              "reportDate": "2026-09-30"
            },
            {
              "form": "8-K",
              "accessionNumber": "0001193125-26-447200",
              "filingDate": "2026-11-04",
              "reportDate": "2026-11-04",
              "items": [
                "2.02",
                "9.01",
                "7.01"
              ]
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
            }
          ],
          "VST": [
            {
              "form": "8-K",
              "accessionNumber": "0001140361-26-042013",
              "filingDate": "2026-11-05",
              "reportDate": "2026-10-30",
              "items": [
                "3.02",
                "7.01",
                "9.01"
              ]
            },
            {
              "form": "8-K",
              "accessionNumber": "0001692819-26-000023",
              "filingDate": "2026-11-06",
              "reportDate": "2026-11-06",
              "items": [
                "2.02",
                "9.01"
              ]
            },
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
              "accessionNumber": "0001104659-26-122938",
              "filingDate": "2026-11-05",
              "reportDate": "2026-11-04",
              "items": [
                "8.01"
              ]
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
          "generatedAt": "2026-12-19T06:51:23+09:00",
          "runId": "20261219T065122-891a33",
          "opinion": "final_opinion_current.json",
          "opinionMd5": "49cf6e792911",
          "analysisDate": "2026-12-16",
          "inputs": {
            "opinionMd5": "49cf6e792911",
            "priceMapEngineMd5": "2694c47508b4",
            "priceMapMd5": "949023929754",
            "sessionDate": "2026-12-18",
            "overlayStatus": "ok"
          },
          "ntAmendMonitoring": "NT·정정 공시 감시 연결됨(SEC 실조회, 2026-12-19 06:51)",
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
            "runId": "20261219T065122-891a33",
            "status": "ok",
            "items": [],
            "failures": [],
            "analysisDate": "2026-12-16",
            "checkedAt": "2026-12-19T06:51:23+09:00",
            "lastOkCheckAt": "2026-12-19T06:51:23+09:00",
            "split": null,
            "splitUnknown": [],
            "priceBasis": {
              "close": 264.38,
              "sessionDate": "2026-12-18",
              "source": "price_map_data.js currentPrice + _meta.session_date(정기 실행 확정 종가)",
              "prevSessionDate": "2026-12-17",
              "prevCloseRaw": 259.43,
              "prevClose": 259.43,
              "prevUnit": "같은 단위(사이에 분할 없음)"
            },
            "detail": {
              "baselineCount": 2,
              "baselineFrom": "의견 파일 baselineAccessions (검토 기준 2026-12-04까지)",
              "eps": [
                {
                  "fy": "FY2026",
                  "snapshot": 12.8,
                  "current": 12.79585,
                  "chgPct": -0.032
                },
                {
                  "fy": "FY2027",
                  "snapshot": 10.69,
                  "current": 10.69057,
                  "chgPct": 0.005
                }
              ],
              "plannedEvents": [],
              "formsExtFetch": {
                "status": "ok",
                "reason": null,
                "lastOkAt": "2026-12-19T06:51:22+09:00",
                "mode": "fetch"
              }
            }
          },
          "NVDA": {
            "runId": "20261219T065122-891a33",
            "status": "ok",
            "items": [],
            "failures": [],
            "analysisDate": "2026-12-16",
            "checkedAt": "2026-12-19T06:51:23+09:00",
            "lastOkCheckAt": "2026-12-19T06:51:23+09:00",
            "split": null,
            "splitUnknown": [],
            "priceBasis": {
              "close": 141.22,
              "sessionDate": "2026-12-18",
              "source": "price_map_data.js currentPrice + _meta.session_date(정기 실행 확정 종가)",
              "prevSessionDate": "2026-12-17",
              "prevCloseRaw": 137.77,
              "prevClose": 137.77,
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
                  "chgPct": -0.008
                },
                {
                  "fy": "FY2028",
                  "snapshot": 16.62,
                  "current": 16.62243,
                  "chgPct": 0.015
                }
              ],
              "plannedEvents": [],
              "formsExtFetch": {
                "status": "ok",
                "reason": null,
                "lastOkAt": "2026-12-19T06:51:22+09:00",
                "mode": "fetch"
              }
            }
          }
        }
      }
    }
  },
  "tickers": {
    "AMAT": {
      "ticker": "AMAT",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "보류 적용 기록(pending_eps_hold)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "보류 적용 기록(pending_eps_hold)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "보류 적용 기록(pending_eps_hold)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 328.260009765625,
      "fairPrice": 514.6793527330028,
      "ratio": 0.637795178731241,
      "bandAggressiveLe": 411.7434821864023,
      "bandDcaHigh": 463.21141745970255,
      "bandFairHigh": 566.1472880063031,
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
      "epsUsedForCandidates": 20.108463972602742,
      "ttmEps": 12.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 13.798118963507033,
        "peTTM": 23.7902,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 9.335332515903595,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 273.3893674702041,
        "fairHistProxy": 364.4858267617177,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.6275964199550209,
        "candSpread": 2.2065741793847526,
        "fairAltExCappedGrowth": 394.03436010160345,
        "fairAltGapPct": -23.440806784022218,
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
          "fairPrice": 514.6793527330028,
          "per": 25.59516,
          "eps": 20.108463972602742,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 603.2539191780822,
          "per": 30,
          "eps": 20.108463972602742,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 514.3166987677677,
          "newFairPrice": 514.7019143406147,
          "changePct": 0.07489851559749025,
          "epsEffect": 0.3852155728470557,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 20.0943->20.1093(적정PER 25.60배 유지 가정 시 +0.39) + 적정PER 25.60->25.60배(EPS 20.1093 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 514.7019143406147,
          "newFairPrice": 515.0871299134619,
          "changePct": 0.0748424597061558,
          "epsEffect": 0.38521557284714664,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 20.1093->20.1244(적정PER 25.60배 유지 가정 시 +0.39) + 적정PER 25.60->25.60배(EPS 20.1244 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 515.0871299134619,
          "newFairPrice": 514.6793527330028,
          "changePct": -0.07916664128797314,
          "epsEffect": -0.4077771804591064,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 20.1244->20.1085(적정PER 25.60배 유지 가정 시 -0.41) + 적정PER 25.60->25.60배(EPS 20.1085 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LRCX": {
      "ticker": "LRCX",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "pending_eps_hold",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": "분할매수",
      "pendingEpsHold": {
        "kind": "guard_off",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "보류 적용 기록(pending_eps_hold)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "보류 적용 기록(pending_eps_hold)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "보류 적용 기록(pending_eps_hold)"
          },
          "unconfirmed": null
        },
        "altLabel": "분기 합 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "적극 모아가기",
        "lastQuarter": null,
        "approvedThrough": null,
        "note": null,
        "failReason": null,
        "cause": "승인 대기 EPS 선택 때문에만 상향",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": "분할매수",
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · 분기 합 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 197.17999267578125,
      "fairPrice": 277.34277530588054,
      "ratio": 0.7109613454264746,
      "bandAggressiveLe": 221.87422024470445,
      "bandDcaHigh": 249.60849777529248,
      "bandFairHigh": 305.0770528364686,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±39%",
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
      "epsUsedForCandidates": 10.835750794520548,
      "ttmEps": 7.21480842139127,
      "ttmEpsSelection": {
        "rule": "finnhub_peTTM",
        "finnhub": 7.21480842139127,
        "peTTM": 27.3299,
        "finnhubUpdated": "2026-12-18 19:41",
        "source": "finnhub_peTTM(SEC 검증 분기 합이 판정을 바꿈 - 승인 기록 없음/분기 바뀜, 승인 대기)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 168.98297747985143,
        "fairHistProxy": 208.58902571027687,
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
        "valuationActualPeriodEnd": null,
        "valuationPeriods": null,
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": null
      },
      "diag": {
        "epsTtmNtmRatio": 0.6658337348473974,
        "candSpread": 1.9236998228083433,
        "fairAltExCappedGrowth": 223.162876392866,
        "fairAltGapPct": -19.535356150258355,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.59516,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 168.98297747985143,
          "per": 23.421686011624622,
          "eps": 7.21480842139127,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 277.34277530588054,
          "per": 25.59516,
          "eps": 10.835750794520548,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 325.07252383561644,
          "per": 30,
          "eps": 10.835750794520548,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 277.4472133760022,
          "newFairPrice": 277.6264720593206,
          "changePct": 0.06461001396883571,
          "epsEffect": 0.17925868331834077,
          "perEffect": 7.707139669236475e-14,
          "otherEffect": 0,
          "note": "EPS 10.8398->10.8468(적정PER 25.60배 유지 가정 시 +0.18) + 적정PER 25.60->25.60배(EPS 10.8468 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 277.6264720593206,
          "newFairPrice": 277.8057307426389,
          "changePct": 0.06456829638350241,
          "epsEffect": 0.17925868331834083,
          "perEffect": -3.856058019010399e-14,
          "otherEffect": 0,
          "note": "EPS 10.8468->10.8538(적정PER 25.60배 유지 가정 시 +0.18) + 적정PER 25.60->25.60배(EPS 10.8538 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 277.8057307426389,
          "newFairPrice": 277.34277530588054,
          "changePct": -0.16664718741430454,
          "epsEffect": -0.4629554367583489,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.8538->10.8358(적정PER 25.60배 유지 가정 시 -0.46) + 적정PER 25.60->25.60배(EPS 10.8358 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "KLAC": {
      "ticker": "KLAC",
      "asOf": "2026-12-19",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 152.82000732421875,
      "fairPrice": 144.05242033672766,
      "ratio": 1.0608638644668138,
      "bandAggressiveLe": 115.24193626938214,
      "bandDcaHigh": 129.64717830305491,
      "bandFairHigh": 158.45766237040044,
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
      "epsUsedForCandidates": 6.372557205479452,
      "ttmEps": 4,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.130817522434559,
        "peTTM": 36.9951,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 3.2704380608639783,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 96.99626457539618,
        "fairHistProxy": 152.25702590101673,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.6276915013898337,
        "candSpread": 1.970969882203865,
        "fairAltExCappedGrowth": 120.52434245606193,
        "fairAltGapPct": -16.332997269791104,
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
          "fairPrice": 144.05242033672766,
          "per": 22.60512,
          "eps": 6.372557205479452,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 191.17671616438355,
          "per": 30,
          "eps": 6.372557205479452,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 144.09242582526247,
          "newFairPrice": 144.1732567798356,
          "changePct": 0.056096601962386645,
          "epsEffect": 0.08083095457313258,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.3743->6.3779(적정PER 22.61배 유지 가정 시 +0.08) + 적정PER 22.61->22.61배(EPS 6.3779 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 144.1732567798356,
          "newFairPrice": 144.25408773440876,
          "changePct": 0.0560651513176124,
          "epsEffect": 0.08083095457315266,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.3779->6.3815(적정PER 22.61배 유지 가정 시 +0.08) + 적정PER 22.61->22.61배(EPS 6.3815 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 144.25408773440876,
          "newFairPrice": 144.05242033672766,
          "changePct": -0.13980012687916962,
          "epsEffect": -0.20166739768109315,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 6.3815->6.3726(적정PER 22.61배 유지 가정 시 -0.20) + 적정PER 22.61->22.61배(EPS 6.3726 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ASML": {
      "ticker": "ASML",
      "asOf": "2026-12-19",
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
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 1434.4300537109375,
      "fairPrice": 1277.5273132485697,
      "ratio": 1.1228175232225655,
      "bandAggressiveLe": 1022.0218505988558,
      "bandDcaHigh": 1149.7745819237127,
      "bandFairHigh": 1405.2800445734267,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: ADR 통화환산 적용(EUR->USD); WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": 34.113425106253516,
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
      "epsUsedForCandidates": 56.51495383561644,
      "ttmEps": 37.338,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 31.90848644097782,
        "peTTM": 44.9545,
        "finnhubUpdated": "2026-12-18 19:41",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": 37.338,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-30)",
          "역산 주식수 일관(±0.8%)",
          "EUR35.00(보통주1주) x ADR비율1 x EURUSD=X(1.0668) = $37.34(ADR 1주)"
        ],
        "gapPct": -14.541522199962987,
        "gapPrevPct": 8.567939128903657,
        "gapCause": "period",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1273.7270666172938,
        "fairHistProxy": 1485.9048566756744,
        "proxyPer": 26.29224224437459,
        "trailingPer": 34.113425106253516,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.660674696976734,
        "candSpread": 1.3310925546798564,
        "fairAltExCappedGrowth": 1275.6271899329317,
        "fairAltGapPct": -0.14873445725447354,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 22.605119999999996,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 1273.7270666172938,
          "per": 34.113425106253516,
          "eps": 37.338,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 1277.5273132485697,
          "per": 22.60512,
          "eps": 56.51495383561644,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1695.4486150684932,
          "per": 30,
          "eps": 56.51495383561644,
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
          "date": "2026-12-17",
          "prevFairPrice": 1276.3127339577861,
          "newFairPrice": 1277.2817045942006,
          "changePct": 0.07591953058477792,
          "epsEffect": 0.9689706364142897,
          "perEffect": 2.0074284868177815e-13,
          "otherEffect": 0,
          "note": "EPS 56.4612->56.5041(적정PER 22.61배 유지 가정 시 +0.97) + 적정PER 22.61->22.61배(EPS 56.5041 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 1277.2817045942006,
          "newFairPrice": 1278.2506752306147,
          "changePct": 0.07586193655861448,
          "epsEffect": 0.9689706364141293,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 56.5041->56.5470(적정PER 22.61배 유지 가정 시 +0.97) + 적정PER 22.61->22.61배(EPS 56.5470 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 1278.2506752306147,
          "newFairPrice": 1277.5273132485697,
          "changePct": -0.056589994127281024,
          "epsEffect": -0.7233619820448192,
          "perEffect": -2.0078144954857336e-13,
          "otherEffect": 0,
          "note": "EPS 56.5470->56.5150(적정PER 22.61배 유지 가정 시 -0.72) + 적정PER 22.61->22.61배(EPS 56.5150 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MU": {
      "ticker": "MU",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "관망(모델 민감도 높음)",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "model_split",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "관망(모델 민감도 높음)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(모델 민감도 높음)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-15",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-15, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "관망(모델 민감도 높음)",
        "chosenAction": "관망(모델 민감도 높음)",
        "lastQuarter": "2026-12-03",
        "approvedThrough": "2026-09-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 1,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(모델 민감도 높음)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 806.3699951171875,
      "fairPrice": 1193.1717586743248,
      "ratio": 0.6758205507756118,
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
            "per": 52.58209990095114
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
        "finnhub": 64.83793893212729,
        "peTTM": 12.4367,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": -41.48200457389234,
        "gapPrevPct": -12.629108028396052,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 183.70432493150685,
        "normalized_eps": 53.7526,
        "change_pct": -70.73961104615182,
        "fair_without_normalization": 3553.0446174848266,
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
            "fairPrice": 5511.129747945205,
            "per": 30,
            "eps": 183.70432493150685,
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
        "modelSplitEligible": true,
        "modelSplitRatio": 2.0840654744160583,
        "actionBeforeModelSplit": "분할매수",
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-12-03",
        "latestOfficialSource": "10-Q 2026-12-18",
        "valuationActualPeriodEnd": "2026-12-03",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-12-17",
        "earningsReleaseAtUtc": "2026-12-18T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": true,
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
      "epsBasisNote": "경기순환형(WO8-B 최종본: (A) EPS 30%+·매출 5%+ 동반 감소 2회(2019→2020 EPS -57%·매출 -8%, 2022→2023 EPS -169%·매출 -49%, 기준 2회 이상)) - NTM EPS(183.7043) 대신 정상화 EPS 53.7526(순이익률 사이클 중앙값 22% x NTM매출/주식수 244.33, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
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
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.14배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.14배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.15배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.15배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.15배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.14배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.14배)",
        "lastQuarter": "2026-10-02",
        "approvedThrough": "2026-07-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 92.31999969482422,
      "fairPrice": 658.3163597245044,
      "ratio": 0.14023652660471442,
      "bandAggressiveLe": 526.6530877796035,
      "bandDcaHigh": 592.484723752054,
      "bandFairHigh": 724.1479956969549,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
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
      "epsUsedForCandidates": 31.59062528767123,
      "ttmEps": 15.59375,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 17.11943918534764,
        "peTTM": 5.3927,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 9.783978743712328,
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
        "modelSplitRatio": 2.568942515828086,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.4936195424433628,
        "candSpread": 2.568942515828086,
        "fairAltExCappedGrowth": 368.913960818872,
        "fairAltGapPct": -43.96099149453661,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 20.838978454200568,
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
          "fairPrice": 947.7187586301369,
          "per": 30,
          "eps": 31.59062528767123,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(1년치)",
        "WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))"
      ],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 656.9657728751895,
          "newFairPrice": 657.2494660258743,
          "changePct": 0.043182333448400514,
          "epsEffect": 0.3944406812548852,
          "perEffect": -0.110747530570055,
          "otherEffect": 0,
          "note": "EPS 31.5006->31.5195(적정PER 20.86배 유지 가정 시 +0.39) + 적정PER 20.86->20.85배(EPS 31.5195 유지 가정 시 -0.11)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 657.2494660258743,
          "newFairPrice": 657.5331591765593,
          "changePct": 0.04316369435799151,
          "epsEffect": 0.3943742286000021,
          "perEffect": -0.11068107791514946,
          "otherEffect": 0,
          "note": "EPS 31.5195->31.5384(적정PER 20.85배 유지 가정 시 +0.39) + 적정PER 20.85->20.85배(EPS 31.5384 유지 가정 시 -0.11)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 657.5331591765593,
          "newFairPrice": 658.3163597245044,
          "changePct": 0.11911194698165295,
          "epsEffect": 1.088578021200059,
          "perEffect": -0.305377473254897,
          "otherEffect": 0,
          "note": "EPS 31.5384->31.5906(적정PER 20.85배 유지 가정 시 +1.09) + 적정PER 20.85->20.84배(EPS 31.5906 유지 가정 시 -0.31)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "WDC": {
      "ticker": "WDC",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.48배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.48배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.44배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "보류 적용 기록(pending_eps_hold)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.44배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "보류 적용 기록(pending_eps_hold)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.44배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "보류 적용 기록(pending_eps_hold)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.45배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.48배)",
        "lastQuarter": "2026-10-02",
        "approvedThrough": "2026-07-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 365.1000061035156,
      "fairPrice": 762.4357050800027,
      "ratio": 0.47886005819363553,
      "bandAggressiveLe": 609.9485640640022,
      "bandDcaHigh": 686.1921345720024,
      "bandFairHigh": 838.679275588003,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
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
      "epsUsedForCandidates": 31.75732082191781,
      "ttmEps": 25.773367999999998,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 29.886299951991653,
        "peTTM": 12.2163,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 15.958069399356955,
        "gapPrevPct": 23.428925509213162,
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
        "modelSplitRatio": 1.6651518859123084,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.8115724920413345,
        "candSpread": 1.6651518859123084,
        "fairAltExCappedGrowth": 572.1517855024711,
        "fairAltGapPct": -24.957372577083735,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 1개년 <5년) - corporate_events.json 기업분할/분리상장(2025-02-21) 이전 회계연도 7개 제외 - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 24.00818725721333,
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
          "fairPrice": 952.7196246575343,
          "per": 30,
          "eps": 31.75732082191781,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "과거 PER 이력 부족(1년치)",
        "WO8-B 분류 불가(이력 부족 - 유효 1개년 <5년; corporate_events.json 기업분할/분리상장(2025-02-21) 이전 회계연도 7개 제외)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 827.1240273251387,
          "newFairPrice": 843.8498365128668,
          "changePct": 2.0221645890058504,
          "epsEffect": 1.0753756851410132,
          "perEffect": 15.650433502587008,
          "otherEffect": 0,
          "note": "EPS 31.6339->31.6751(적정PER 26.15배 유지 가정 시 +1.08) + 적정PER 26.15->26.64배(EPS 31.6751 유지 가정 시 +15.65)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 843.8498365128668,
          "newFairPrice": 859.2337500285669,
          "changePct": 1.8230629254219846,
          "epsEffect": 1.095696993740545,
          "perEffect": 14.288216521959493,
          "otherEffect": 0,
          "note": "EPS 31.6751->31.7162(적정PER 26.64배 유지 가정 시 +1.10) + 적정PER 26.64->27.09배(EPS 31.7162 유지 가정 시 +14.29)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 859.2337500285669,
          "newFairPrice": 762.4357050800027,
          "changePct": -11.265624161684288,
          "epsEffect": 1.11422547311371,
          "perEffect": -97.91227042167787,
          "otherEffect": 0,
          "note": "EPS 31.7162->31.7573(적정PER 27.09배 유지 가정 시 +1.11) + 적정PER 27.09->24.01배(EPS 31.7573 유지 가정 시 -97.91)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "STX": {
      "ticker": "STX",
      "asOf": "2026-12-19",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.07배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.07배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.12배)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.12배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "altAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.07배)",
        "chosenAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.07배)",
        "lastQuarter": "2026-10-02",
        "approvedThrough": "2026-07-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 613.5700073242188,
      "fairPrice": 296.9252865944078,
      "ratio": 2.0664121077782753,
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
            "per": 15.001506813013464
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
        "finnhub": 20.701999693780955,
        "peTTM": 29.6382,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 8.727556657635226,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 51.52888109589041,
        "normalized_eps": 11.668800000000001,
        "change_pct": -77.35483528492408,
        "fair_without_normalization": 971.829313035475,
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
            "fairPrice": 1545.8664328767125,
            "per": 30,
            "eps": 51.52888109589041,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2022→2023 EPS -135%·매출 -37%) + 이익 정점 의심(당해 회계연도 예상 EPS $40.24 · 2027-06-30 결산이 과거 8년 EPS 중앙값 $6.06의 3배 초과)) - NTM EPS(51.5289) 대신 정상화 EPS 11.6688(순이익률 사이클 중앙값 13.2% x NTM매출/주식수 88.4, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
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
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 141.22000122070312,
      "fairPrice": 256.52166578506336,
      "ratio": 0.5505188062322571,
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
            "per": 36.56880582042698
          }
        ],
        "excluded": [
          {
            "ticker": "AMD",
            "reason": "정상화기준 PER 268.3배 >80배 제외"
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
        "finnhub": 10.799195621340159,
        "peTTM": 13.0769,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 15.99565651278365,
        "gapPrevPct": 36.52586120531174,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 15.800928547945208,
        "normalized_eps": 6.311539999999999,
        "change_pct": -60.05589177339349,
        "fair_without_normalization": 475.0748259639431,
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
            "fairPrice": 475.0748259639431,
            "per": 30.06626,
            "eps": 15.800928547945208,
            "epsBasis": "NTM EPS"
          },
          {
            "candidate": "growth_per_peg",
            "fairPrice": 474.02785643835625,
            "per": 30,
            "eps": 15.800928547945208,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2019→2020 EPS -32%·매출 -7%) + 이익 정점 의심(당해 회계연도 예상 EPS $9.65 · 2027-01-31 결산이 과거 8년 EPS 중앙값 $0.28의 3배 초과)) - NTM EPS(15.8009) 대신 정상화 EPS 6.3115(순이익률 사이클 중앙값 35.8% x NTM매출/주식수 17.63, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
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
      "asOf": "2026-12-19",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 512.8400268554688,
      "fairPrice": 294.3779347888,
      "ratio": 1.7421143579371983,
      "bandAggressiveLe": 235.50234783104003,
      "bandDcaHigh": 264.94014130992,
      "bandFairHigh": 323.8157282676801,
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
      "epsUsedForCandidates": 17.32648,
      "ttmEps": 4.6,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.744003178969173,
        "peTTM": 108.1028,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 3.1305038906342064,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 261.5735397635731,
        "fairHistProxy": 718.7478274810896,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.2654895858824181,
        "candSpread": 1.987182650316326,
        "fairAltExCappedGrowth": 277.9757372761866,
        "fairAltGapPct": -5.571816217944836,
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
          "fairPrice": 294.3779347888,
          "per": 16.99006,
          "eps": 17.32648,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 519.7944,
          "per": 30,
          "eps": 17.32648,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 3.35배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 293.00270580207405,
          "newFairPrice": 293.48833524720004,
          "changePct": 0.1657423073266911,
          "epsEffect": 0.48562944512601125,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 17.2455->17.2741(적정PER 16.99배 유지 가정 시 +0.49) + 적정PER 16.99->16.99배(EPS 17.2741 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 293.48833524720004,
          "newFairPrice": 293.933135018,
          "changePct": 0.15155620083683566,
          "epsEffect": 0.4447997707999412,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 17.2741->17.3003(적정PER 16.99배 유지 가정 시 +0.44) + 적정PER 16.99->16.99배(EPS 17.3003 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 293.933135018,
          "newFairPrice": 294.3779347888,
          "changePct": 0.15132685560367562,
          "epsEffect": 0.44479977080000155,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 17.3003->17.3265(적정PER 16.99배 유지 가정 시 +0.44) + 적정PER 16.99->16.99배(EPS 17.3265 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AVGO": {
      "ticker": "AVGO",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": 920.6118,
      "fairPriceB": 633.57071276059,
      "fairBasisMode": "ex_capped_growth_floor_b",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 391.04998779296875,
      "fairPrice": 633.57071276059,
      "ratio": 0.6172160106471595,
      "bandAggressiveLe": 506.856570208472,
      "bandDcaHigh": 570.2136414845311,
      "bandFairHigh": 696.9277840366491,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±46% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 68.6% · 2026-10-31 결산(기준 30% 초과)",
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
      "epsUsedForCandidates": 30.68706,
      "ttmEps": 9.719270471683972,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.719270471683972,
        "peTTM": 40.2345,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "fairHistTrailing": 344.4963009255801,
        "fairHistProxy": 1086.7207796667328,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.3167221125674461,
        "candSpread": 2.678243923422895,
        "fairAltExCappedGrowth": 633.57071276059,
        "fairAltGapPct": 0,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.646184833626616,
      "fairPriceBasis": "B안: 성장 PER 상한 후보 제외, 나머지 두 후보의 평균 (A안 상한 포함 $920.61, 낮은 쪽 적용)",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 344.4963009255801,
          "per": 35.44466654459635,
          "eps": 9.719270471683972,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 922.6451245956,
          "per": 30.06626,
          "eps": 30.68706,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 920.6118,
          "per": 30,
          "eps": 30.68706,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 600.0825688991947,
          "newFairPrice": 600.0884318198947,
          "changePct": 0.0009770189976942337,
          "epsEffect": 0.007626510203627625,
          "perEffect": -0.0017635895036642783,
          "otherEffect": 0,
          "note": "EPS 30.6867->30.6871(적정PER 19.56배 유지 가정 시 +0.01) + 적정PER 19.56->19.56배(EPS 30.6871 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 600.0884318198947,
          "newFairPrice": 644.567709820172,
          "changePct": 7.41212055452969,
          "epsEffect": null,
          "perEffect": null,
          "otherEffect": 44.479278000277304,
          "note": "기타(종목유형 변경: 기타 -> 고성장형)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 644.567709820172,
          "newFairPrice": 633.57071276059,
          "changePct": -1.706104245068379,
          "epsEffect": 0,
          "perEffect": -10.99699705958209,
          "otherEffect": 0,
          "note": "EPS 30.6871->30.6871(적정PER 21.00배 유지 가정 시 +0.00) + 적정PER 21.00->20.65배(EPS 30.6871 유지 가정 시 -11.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MRVL": {
      "ticker": "MRVL",
      "asOf": "2026-12-19",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 175.1999969482422,
      "fairPrice": 138.5829909061567,
      "ratio": 1.2642243885967301,
      "bandAggressiveLe": 110.86639272492538,
      "bandDcaHigh": 124.72469181554104,
      "bandFairHigh": 152.44128999677238,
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
      "epsUsedForCandidates": 8.15670991780822,
      "ttmEps": 1.58,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.6165642191980123,
        "peTTM": 108.378,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 2.3141910884817873,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.19370555235150008,
        "candSpread": 15.075112534580715,
        "fairAltExCappedGrowth": 77.40756413823502,
        "fairAltGapPct": -44.14353187783877,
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
          "fairPrice": 138.5829909061567,
          "per": 16.99006,
          "eps": 8.15670991780822,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 244.7012975342466,
          "per": 30,
          "eps": 8.15670991780822,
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
          "date": "2026-12-17",
          "prevFairPrice": 137.97943275634904,
          "newFairPrice": 138.1806188062849,
          "changePct": 0.14580872374735354,
          "epsEffect": 0.2011860499358758,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 8.1212->8.1330(적정PER 16.99배 유지 가정 시 +0.20) + 적정PER 16.99->16.99배(EPS 8.1330 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 138.1806188062849,
          "newFairPrice": 138.3818048562208,
          "changePct": 0.14559643144885687,
          "epsEffect": 0.20118604993590597,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 8.1330->8.1449(적정PER 16.99배 유지 가정 시 +0.20) + 적정PER 16.99->16.99배(EPS 8.1449 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 138.3818048562208,
          "newFairPrice": 138.5829909061567,
          "changePct": 0.14538475643162183,
          "epsEffect": 0.20118604993590597,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 8.1449->8.1567(적정PER 16.99배 유지 가정 시 +0.20) + 적정PER 16.99->16.99배(EPS 8.1567 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSM": {
      "ticker": "TSM",
      "asOf": "2026-12-19",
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
      "currentPrice": 355.05999755859375,
      "fairPrice": 547.5924127473356,
      "ratio": 0.6484019670345977,
      "bandAggressiveLe": 438.07393019786855,
      "bandDcaHigh": 492.8331714726021,
      "bandFairHigh": 602.3516540220693,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: ADR 통화환산 적용(TWD->USD); WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": 25.10017151708282,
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
      "epsUsedForCandidates": 23.22989098630137,
      "ttmEps": 14.83726,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 17.269623126615713,
        "peTTM": 20.5598,
        "finnhubUpdated": "2026-12-18 19:41",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": 14.83726,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-30)",
          "역산 주식수 일관(±4.2%)",
          "TWD491.30(원천값이 이미 ADR 1주 기준, ADR비율 미적용) x TWDUSD=X(0.0302) = $14.84(ADR 1주)"
        ],
        "gapPct": 16.393613959826215,
        "gapPrevPct": 32.57026205740725,
        "gapCause": "fx_adr",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 372.41777084355226,
        "fairHistProxy": 354.34651896963726,
        "proxyPer": 15.253903652780584,
        "trailingPer": 25.10017151708282,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.6387141467323075,
        "candSpread": 1.871276786847527,
        "fairAltExCappedGrowth": 460.00509179544395,
        "fairAltGapPct": -15.994984392215327,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 23.57275,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 372.41777084355226,
          "per": 25.10017151708282,
          "eps": 14.83726,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 547.5924127473356,
          "per": 23.57275,
          "eps": 23.22989098630137,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 696.8967295890411,
          "per": 30,
          "eps": 23.22989098630137,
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
          "date": "2026-12-17",
          "prevFairPrice": 546.2365075215068,
          "newFairPrice": 546.6182588432398,
          "changePct": 0.06988755172464058,
          "epsEffect": 0.38175132173290105,
          "perEffect": 8.238233406261428e-14,
          "otherEffect": 0,
          "note": "EPS 23.1724->23.1886(적정PER 23.57배 유지 가정 시 +0.38) + 적정PER 23.57->23.57배(EPS 23.1886 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 546.6182588432398,
          "newFairPrice": 547.2100646798219,
          "changePct": 0.10826675234642033,
          "epsEffect": 0.5918058365821773,
          "perEffect": -8.247152674021106e-14,
          "otherEffect": 0,
          "note": "EPS 23.1886->23.2137(적정PER 23.57배 유지 가정 시 +0.59) + 적정PER 23.57->23.57배(EPS 23.2137 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 547.2100646798219,
          "newFairPrice": 547.5924127473356,
          "changePct": 0.0698722651852939,
          "epsEffect": 0.3823480675136779,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 23.2137->23.2299(적정PER 23.57배 유지 가정 시 +0.38) + 적정PER 23.57->23.57배(EPS 23.2299 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "INTC": {
      "ticker": "INTC",
      "asOf": "2026-12-19",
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
      "currentPrice": 58.79999923706055,
      "fairPrice": 45.56751780866945,
      "ratio": 1.2903928514156098,
      "bandAggressiveLe": 36.454014246935564,
      "bandDcaHigh": 41.010766027802504,
      "bandFairHigh": 50.1242695895364,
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
      "epsUsedForCandidates": 1.864422383561644,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "fairHistProxy": 22.675000044178727,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "fairAltExCappedGrowth": 35.20236411048959,
        "fairAltGapPct": -22.746803417516492,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 24.440554999999996,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "sector_per",
          "fairPrice": 35.20236411048959,
          "per": 18.88111,
          "eps": 1.864422383561644,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 55.93267150684932,
          "per": 30,
          "eps": 1.864422383561644,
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
          "date": "2026-12-17",
          "prevFairPrice": 45.99774724194932,
          "newFairPrice": 45.854337430856035,
          "changePct": -0.3117757274914918,
          "epsEffect": -0.14340981109328604,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 1.8820->1.8762(적정PER 24.44배 유지 가정 시 -0.14) + 적정PER 24.44->24.44배(EPS 1.8762 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 45.854337430856035,
          "newFairPrice": 45.71092761976275,
          "changePct": -0.31275080860024074,
          "epsEffect": -0.14340981109328604,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 1.8762->1.8703(적정PER 24.44배 유지 가정 시 -0.14) + 적정PER 24.44->24.44배(EPS 1.8703 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 45.71092761976275,
          "newFairPrice": 45.56751780866945,
          "changePct": -0.31373200799210477,
          "epsEffect": -0.14340981109329146,
          "perEffect": -6.623758905141287e-15,
          "otherEffect": 0,
          "note": "EPS 1.8703->1.8644(적정PER 24.44배 유지 가정 시 -0.14) + 적정PER 24.44->24.44배(EPS 1.8644 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "QCOM": {
      "ticker": "QCOM",
      "asOf": "2026-12-19",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 168.85000610351562,
      "fairPrice": 173.31766692684928,
      "ratio": 0.9742227038792342,
      "bandAggressiveLe": 138.65413354147944,
      "bandDcaHigh": 155.98590023416435,
      "bandFairHigh": 190.64943361953422,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±23% / 사업 위험으로 신뢰도 1단계 하향(보통→낮음): EPS 수정 방향 하향(하향)",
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
        "growthPerPeg": 13.109999999999998,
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
      "epsUsedForCandidates": 10.175553972602739,
      "ttmEps": 12.7,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 13.022420473659436,
        "peTTM": 12.9661,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 2.5387438870821732,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 213.01183860992714,
        "fairHistProxy": 135.56722055992574,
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
        "earningsReleaseDate": "2026-11-04",
        "earningsReleaseAtUtc": "2026-11-05T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 1.2480892965822037,
        "candSpread": 1.5967722890763552,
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
          "fairPrice": 173.31766692684928,
          "per": 17.03275,
          "eps": 10.175553972602739,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 133.40151258082187,
          "per": 13.109999999999998,
          "eps": 10.175553972602739,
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
          "date": "2026-12-17",
          "prevFairPrice": 172.96491400784245,
          "newFairPrice": 173.08249831417808,
          "changePct": 0.0679815944234206,
          "epsEffect": 0.11758430633563335,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.1548->10.1617(적정PER 17.03배 유지 가정 시 +0.12) + 적정PER 17.03->17.03배(EPS 10.1617 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 173.08249831417808,
          "newFairPrice": 173.20008262051368,
          "changePct": 0.06793541084793164,
          "epsEffect": 0.1175843063356031,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.1617->10.1687(적정PER 17.03배 유지 가정 시 +0.12) + 적정PER 17.03->17.03배(EPS 10.1687 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 173.20008262051368,
          "newFairPrice": 173.31766692684928,
          "changePct": 0.06788928997986207,
          "epsEffect": 0.1175843063356031,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 10.1687->10.1756(적정PER 17.03배 유지 가정 시 +0.12) + 적정PER 17.03->17.03배(EPS 10.1756 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ARM": {
      "ticker": "ARM",
      "asOf": "2026-12-19",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.28배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.28배)",
      "actionCapReason": null,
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
      "currentPrice": 195.25,
      "fairPrice": 85.79850493150686,
      "ratio": 2.2756806794695144,
      "bandAggressiveLe": 68.63880394520548,
      "bandDcaHigh": 77.21865443835617,
      "bandFairHigh": 94.37835542465754,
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
      "epsUsedForCandidates": 2.859950164383562,
      "ttmEps": 1.0917805836958157,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.0917805836958157,
        "peTTM": 178.8363,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 25.49202111446156,
        "gapPrevPct": 12.554699350084086,
        "gapCause": "definition_unexplained",
        "source": "finnhub_peTTM(차이 원인 미확인 - 검증 전 유지)"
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.38174811480714727,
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
          "fairPrice": 85.79850493150686,
          "per": 30,
          "eps": 2.859950164383562,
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
          "date": "2026-12-17",
          "prevFairPrice": 85.5943109589041,
          "newFairPrice": 85.66237561643837,
          "changePct": 0.07952007180353893,
          "epsEffect": 0.06806465753426583,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.8531->2.8554(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8554 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 85.66237561643837,
          "newFairPrice": 85.73044027397259,
          "changePct": 0.07945688762939337,
          "epsEffect": 0.06806465753422586,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.8554->2.8577(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8577 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 85.73044027397259,
          "newFairPrice": 85.79850493150686,
          "changePct": 0.07939380378398579,
          "epsEffect": 0.06806465753426583,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.8577->2.8600(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8600 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ANET": {
      "ticker": "ANET",
      "asOf": "2026-12-19",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 226.1999969482422,
      "fairPrice": 178.7767674059922,
      "ratio": 1.2652650578167937,
      "bandAggressiveLe": 143.02141392479376,
      "bandDcaHigh": 160.89909066539298,
      "bandFairHigh": 196.65444414659143,
      "modelCheckNeeded": false,
      "confidence": "높음",
      "confidenceNote": "적정가 후보 모두 중앙값 ±1% 안",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "NTM PER 50.2배(기준 40 초과); 당해 회계연도 예상 EPS 성장률 46.9% · 2026-12-31 결산(기준 30% 초과)",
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
            "per": 23.339891190184037
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 6.010189397260275,
      "ttmEps": 3.7199999999999998,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.1683404577479575,
        "peTTM": 54.2662,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 12.052162842687043,
        "gapPrevPct": 31.493389834320418,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 177.2478528941761,
        "fairHistProxy": 166.0057772986559,
        "proxyPer": 27.620723129678588,
        "trailingPer": 47.64727228338068,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.0172517126368679,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.6189488806618556,
        "candSpread": 1.0172517126368679,
        "fairAltExCappedGrowth": 177.2478528941761,
        "fairAltGapPct": -0.8552087242656103,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 29.745612923194564,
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
          "fairPrice": 180.30568191780824,
          "per": 30,
          "eps": 6.010189397260275,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.59배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 178.156470967636,
          "newFairPrice": 178.22469466626615,
          "changePct": 0.038294257996684455,
          "epsEffect": 0.13575503130614996,
          "perEffect": -0.06753133267601602,
          "otherEffect": 0,
          "note": "EPS 5.9688->5.9734(적정PER 29.85배 유지 가정 시 +0.14) + 적정PER 29.85->29.84배(EPS 5.9734 유지 가정 시 -0.07)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 178.22469466626615,
          "newFairPrice": 178.7073416525675,
          "changePct": 0.2708081431729344,
          "epsEffect": 0.960032078684115,
          "perEffect": -0.47738509238276733,
          "otherEffect": 0,
          "note": "EPS 5.9734->6.0056(적정PER 29.84배 유지 가정 시 +0.96) + 적정PER 29.84->29.76배(EPS 6.0056 유지 가정 시 -0.48)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 178.7073416525675,
          "newFairPrice": 178.7767674059922,
          "changePct": 0.038848853540482606,
          "epsEffect": 0.1377267037273199,
          "perEffect": -0.0683009503026323,
          "otherEffect": 0,
          "note": "EPS 6.0056->6.0102(적정PER 29.76배 유지 가정 시 +0.14) + 적정PER 29.76->29.75배(EPS 6.0102 유지 가정 시 -0.07)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ETN": {
      "ticker": "ETN",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 335.3399963378906,
      "fairPrice": 394.3572293001225,
      "ratio": 0.8503457561384851,
      "bandAggressiveLe": 315.48578344009803,
      "bandDcaHigh": 354.9215063701103,
      "bandFairHigh": 433.7929522301348,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±23%",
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
        "growthPerPeg": 24.322500749999996,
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
            "per": 49.25598581514756
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.213679397260275,
      "ttmEps": 10.01,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 10.14877842825856,
        "peTTM": 33.0424,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 1.3863978847008962,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 305.09906198601976,
        "fairHistProxy": 411.00825170534256,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.617379914499324,
        "candSpread": 1.4294881420289325,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 24.322500749999996,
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
          "fairPrice": 436.1354912531655,
          "per": 26.89923,
          "eps": 16.213679397260275,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 394.3572293001225,
          "per": 24.322500749999996,
          "eps": 16.213679397260275,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 413.0281295626611,
          "newFairPrice": 406.985495954178,
          "changePct": -1.4630077653261473,
          "epsEffect": -1.1494862579370921,
          "perEffect": -4.89314735054594,
          "otherEffect": 0,
          "note": "EPS 16.3559->16.3104(적정PER 25.25배 유지 가정 시 -1.15) + 적정PER 25.25->24.95배(EPS 16.3104 유지 가정 시 -4.89)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 406.985495954178,
          "newFairPrice": 403.2766483947945,
          "changePct": -0.9112972320274255,
          "epsEffect": -0.6555719052739651,
          "perEffect": -3.053275654109589,
          "otherEffect": 0,
          "note": "EPS 16.3104->16.2841(적정PER 24.95배 유지 가정 시 -0.66) + 적정PER 24.95->24.76배(EPS 16.2841 유지 가정 시 -3.05)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 403.2766483947945,
          "newFairPrice": 394.3572293001225,
          "changePct": -2.211737061933763,
          "epsEffect": -1.7448781216438132,
          "perEffect": -7.174540973028138,
          "otherEffect": 0,
          "note": "EPS 16.2841->16.2137(적정PER 24.76배 유지 가정 시 -1.74) + 적정PER 24.76->24.32배(EPS 16.2137 유지 가정 시 -7.17)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "HUBB": {
      "ticker": "HUBB",
      "asOf": "2026-12-19",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 435.3999938964844,
      "fairPrice": 458.0723307193263,
      "ratio": 0.9505048978024087,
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
        "growthPerPeg": 18.7125,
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
            "per": 49.25598581514756
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 22.954732794520552,
      "ttmEps": 17.060000000000002,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 17.648465341335445,
        "peTTM": 24.6707,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 3.4493865259990875,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 458.0723307193263,
        "fairHistProxy": 494.3780770244299,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.7432018552649996,
        "candSpread": 1.4375006012024047,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 19.955463425332105,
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
          "fairPrice": 617.464637028351,
          "per": 26.89923,
          "eps": 22.954732794520552,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 429.5404374174658,
          "per": 18.7125,
          "eps": 22.954732794520552,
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
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "적극 모아가기",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "적극 모아가기",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 적극 모아가기 · Finnhub 쪽 결과 적극 모아가기"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 191.80999755859375,
      "fairPrice": 254.17990340515314,
      "ratio": 0.7546229854877861,
      "bandAggressiveLe": 203.34392272412254,
      "bandDcaHigh": 228.76191306463784,
      "bandFairHigh": 279.5978937456685,
      "modelCheckNeeded": false,
      "confidence": "높음",
      "confidenceNote": "적정가 후보 모두 중앙값 ±16% 안",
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
            "per": 49.25598581514756
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.823814328767122,
      "ttmEps": 5.35,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 5.7300845892835,
        "peTTM": 33.4742,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 7.104384846420575,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 254.17990340515314,
        "fairHistProxy": 347.960251450408,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.5445949832677078,
        "candSpread": 1.272702898538428,
        "fairAltExCappedGrowth": 242.87283795256616,
        "fairAltGapPct": -4.448449818852884,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.873850512507847,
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
          "fairPrice": 231.56577249997915,
          "per": 23.57188,
          "eps": 9.823814328767122,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 294.71442986301366,
          "per": 30,
          "eps": 9.823814328767122,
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
      "asOf": "2026-12-19",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 252,
      "fairPrice": 245.74459402907672,
      "ratio": 1.0254549077493975,
      "bandAggressiveLe": 196.5956752232614,
      "bandDcaHigh": 221.17013462616904,
      "bandFairHigh": 270.3190534319844,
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
      "epsUsedForCandidates": 9.174387534246575,
      "ttmEps": 2.39,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 2.4262730712573295,
        "peTTM": 103.863,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 1.5177017262480996,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.26050785309411645,
        "candSpread": 1.272702898538428,
        "fairAltExCappedGrowth": 216.25756203075616,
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
          "fairPrice": 216.25756203075616,
          "per": 23.57188,
          "eps": 9.174387534246575,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 275.2316260273973,
          "per": 30,
          "eps": 9.174387534246575,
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
          "date": "2026-12-17",
          "prevFairPrice": 244.628611043926,
          "newFairPrice": 245.00060537230962,
          "changePct": 0.15206493091554663,
          "epsEffect": 0.37199432838358826,
          "perEffect": 3.249529424842316e-14,
          "otherEffect": 0,
          "note": "EPS 9.1327->9.1466(적정PER 26.79배 유지 가정 시 +0.37) + 적정PER 26.79->26.79배(EPS 9.1466 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 245.00060537230962,
          "newFairPrice": 245.37259970069314,
          "changePct": 0.15183404458051414,
          "epsEffect": 0.3719943283834931,
          "perEffect": 3.254463316797888e-14,
          "otherEffect": 0,
          "note": "EPS 9.1466->9.1605(적정PER 26.79배 유지 가정 시 +0.37) + 적정PER 26.79->26.79배(EPS 9.1605 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 245.37259970069314,
          "newFairPrice": 245.74459402907672,
          "changePct": 0.15160385831072404,
          "epsEffect": 0.37199432838358837,
          "perEffect": -3.259397208753461e-14,
          "otherEffect": 0,
          "note": "EPS 9.1605->9.1744(적정PER 26.79배 유지 가정 시 +0.37) + 적정PER 26.79->26.79배(EPS 9.1744 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PWR": {
      "ticker": "PWR",
      "asOf": "2026-12-19",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 658.010009765625,
      "fairPrice": 476.4864067382812,
      "ratio": 1.3809628154346258,
      "bandAggressiveLe": 381.18912539062495,
      "bandDcaHigh": 428.8377660644531,
      "bandFairHigh": 524.1350474121093,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±36%",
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
            "per": 20.528150594662065
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 21.61507893150685,
      "ttmEps": 11.04,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.123071434123254,
        "peTTM": 54.2775,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 9.810429656913545,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 476.4864067382812,
        "fairHistProxy": 746.501514892578,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.5107545540306925,
        "candSpread": 1.546014811852574,
        "fairAltExCappedGrowth": 447.96058866643006,
        "fairAltGapPct": -5.986701334697142,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 22.044166863704525,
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
          "fairPrice": 419.43477059457894,
          "per": 19.40473,
          "eps": 21.61507893150685,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 648.4523679452055,
          "per": 30,
          "eps": 21.61507893150685,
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
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 687.219970703125,
      "fairPrice": 838.804989685094,
      "ratio": 0.8192845526123094,
      "bandAggressiveLe": 671.0439917480753,
      "bandDcaHigh": 754.9244907165846,
      "bandFairHigh": 922.6854886536036,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±46% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 35.0% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 18.28518526053723,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 20.528150594662065,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 20.528150594662065,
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
            "per": 20.528150594662065
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 40.86120597260274,
      "ttmEps": 34.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 35.84516770393779,
        "peTTM": 19.1719,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 3.5389015133962864,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 633.0331137197988,
        "fairHistProxy": 529.3436063519399,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.8472584001366126,
        "candSpread": 1.9364487459034843,
        "fairAltExCappedGrowth": 735.9190517024465,
        "fairAltGapPct": -12.265775626975373,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.528150594662065,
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
          "fairPrice": 838.804989685094,
          "per": 20.528150594662065,
          "eps": 40.86120597260274,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1225.8361791780821,
          "per": 30,
          "eps": 40.86120597260274,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.64배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 791.9233791204796,
          "newFairPrice": 792.249142537901,
          "changePct": 0.04113572423928134,
          "epsEffect": 0.3257634174214176,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 40.8108->40.8276(적정PER 19.40배 유지 가정 시 +0.33) + 적정PER 19.40->19.40배(EPS 40.8276 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 792.249142537901,
          "newFairPrice": 792.5749059553222,
          "changePct": 0.04111880971907612,
          "epsEffect": 0.32576341742114184,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 40.8276->40.8444(적정PER 19.40배 유지 가정 시 +0.33) + 적정PER 19.40->19.40배(EPS 40.8444 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 792.5749059553222,
          "newFairPrice": 838.804989685094,
          "changePct": 5.832897734006467,
          "epsEffect": 0.3257634174214176,
          "perEffect": 45.904320312350485,
          "otherEffect": 0,
          "note": "EPS 40.8444->40.8612(적정PER 19.40배 유지 가정 시 +0.33) + 적정PER 19.40->20.53배(EPS 40.8612 유지 가정 시 +45.90)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "FIX": {
      "ticker": "FIX",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "cause": "EPS 선택만으로 설명 안 됨(다른 쪽 결과도 직전보다 높음)",
        "ceilingRank": 2,
        "ceilingFrom": "alt",
        "ceiling": null,
        "ceilingText": "Finnhub 쪽 결과 분할매수 · 직전 확정 세션(2026-12-17) 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 1217.3800048828125,
      "fairPrice": 1370.7352939092912,
      "ratio": 0.8881218790324465,
      "bandAggressiveLe": 1096.5882351274329,
      "bandDcaHigh": 1233.6617645183621,
      "bandFairHigh": 1507.8088233002204,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±46% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 76.3% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 25.175573140306934,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 20.528150594662065,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 20.528150594662065,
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
            "per": 20.528150594662065
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 66.77344301369864,
      "ttmEps": 46.32,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 46.77768916121594,
        "peTTM": 26.0248,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 0.9881026796544345,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1166.1325478590172,
        "fairHistProxy": 940.6365686549024,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.6936889564088736,
        "candSpread": 1.7178178364790329,
        "fairAltExCappedGrowth": 1268.4339208841543,
        "fairAltGapPct": -7.463247899116743,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.528150594662065,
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
          "fairPrice": 1370.7352939092912,
          "per": 20.528150594662065,
          "eps": 66.77344301369864,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 2003.2032904109592,
          "per": 30,
          "eps": 66.77344301369864,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 1225.9929544663946,
          "newFairPrice": 1209.6976874338602,
          "changePct": -1.3291485055578331,
          "epsEffect": 0.8242478512608892,
          "perEffect": -17.119514883795336,
          "otherEffect": 0,
          "note": "EPS 66.5130->66.5577(적정PER 18.43배 유지 가정 시 +0.82) + 적정PER 18.43->18.18배(EPS 66.5577 유지 가정 시 -17.12)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 1209.6976874338602,
          "newFairPrice": 1256.1193930484321,
          "changePct": 3.837463367649036,
          "epsEffect": 3.104285275086602,
          "perEffect": 43.31742033948531,
          "otherEffect": 0,
          "note": "EPS 66.5577->66.7285(적정PER 18.18배 유지 가정 시 +3.10) + 적정PER 18.18->18.82배(EPS 66.7285 유지 가정 시 +43.32)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 1256.1193930484321,
          "newFairPrice": 1370.7352939092912,
          "changePct": 9.124602445847263,
          "epsEffect": 0.846117656023612,
          "perEffect": 113.76978320483556,
          "otherEffect": 0,
          "note": "EPS 66.7285->66.7734(적정PER 18.82배 유지 가정 시 +0.85) + 적정PER 18.82->20.53배(EPS 66.7734 유지 가정 시 +113.77)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "COHR": {
      "ticker": "COHR",
      "asOf": "2026-12-19",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 293.3399963378906,
      "fairPrice": 272.98694293294216,
      "ratio": 1.0745568750881542,
      "bandAggressiveLe": 218.38955434635375,
      "bandDcaHigh": 245.68824863964795,
      "bandFairHigh": 300.2856372262364,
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
      "epsUsedForCandidates": 12.915877561643835,
      "ttmEps": 4.82,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 5.539890961140888,
        "peTTM": 52.9505,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 14.935497119105555,
        "gapPrevPct": 34.79053433432819,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 158.4975590165692,
        "fairHistProxy": 279.6663654003416,
        "proxyPer": 21.652912399143847,
        "trailingPer": 32.88331099928821,
        "modelSplitEligible": true,
        "modelSplitRatio": 2.444683244672611,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-11-04",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": "2026-11-04",
        "earningsReleaseAtUtc": "2026-11-05T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.3731840888855985,
        "candSpread": 2.444683244672611,
        "fairAltExCappedGrowth": 158.4975590165692,
        "fairAltGapPct": -41.93950915245668,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.135764227405577,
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
          "fairPrice": 387.47632684931506,
          "per": 30,
          "eps": 12.915877561643835,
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
          "date": "2026-12-17",
          "prevFairPrice": 272.5179821110243,
          "newFairPrice": 272.54047882335306,
          "changePct": 0.008255129498052871,
          "epsEffect": 0.031721342901025205,
          "perEffect": -0.009224630572290735,
          "otherEffect": 0,
          "note": "EPS 12.8846->12.8861(적정PER 21.15배 유지 가정 시 +0.03) + 적정PER 21.15->21.15배(EPS 12.8861 유지 가정 시 -0.01)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 272.54047882335306,
          "newFairPrice": 272.7637108781476,
          "changePct": 0.0819078530126302,
          "epsEffect": 0.3147562534656507,
          "perEffect": -0.09152419867109933,
          "otherEffect": 0,
          "note": "EPS 12.8861->12.9010(적정PER 21.15배 유지 가정 시 +0.31) + 적정PER 21.15->21.14배(EPS 12.9010 유지 가정 시 -0.09)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 272.7637108781476,
          "newFairPrice": 272.98694293294216,
          "changePct": 0.08184081895493626,
          "epsEffect": 0.3146506743519971,
          "perEffect": -0.09141861955743459,
          "otherEffect": 0,
          "note": "EPS 12.9010->12.9159(적정PER 21.14배 유지 가정 시 +0.31) + 적정PER 21.14->21.14배(EPS 12.9159 유지 가정 시 -0.09)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LITE": {
      "ticker": "LITE",
      "asOf": "2026-12-19",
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
      "currentPrice": 691.1900024414062,
      "fairPrice": 965.4190783561644,
      "ratio": 0.7159481492931622,
      "bandAggressiveLe": 772.3352626849315,
      "bandDcaHigh": 868.877170520548,
      "bandFairHigh": 1061.9609861917809,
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
            "per": 27.665429390338154
          },
          {
            "ticker": "AAOI",
            "per": 17.8492
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 32.18063594520548,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "fairHistProxy": 982.1530062417426,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
          "fairPrice": 965.4190783561644,
          "per": 30,
          "eps": 32.18063594520548,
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
          "date": "2026-12-17",
          "prevFairPrice": 961.6973293150685,
          "newFairPrice": 962.9379123287673,
          "changePct": 0.1289993198361465,
          "epsEffect": 1.2405830136987817,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 32.0566->32.0979(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 32.0979 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 962.9379123287673,
          "newFairPrice": 964.1784953424658,
          "changePct": 0.12883312597987334,
          "epsEffect": 1.2405830136985685,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 32.0979->32.1393(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 32.1393 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 964.1784953424658,
          "newFairPrice": 965.4190783561644,
          "changePct": 0.12866735979814145,
          "epsEffect": 1.2405830136985685,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 32.1393->32.1806(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 32.1806 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "CEG": {
      "ticker": "CEG",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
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
      "currentPrice": 273.6700134277344,
      "fairPrice": 314.9117354568027,
      "ratio": 0.8690372019027993,
      "bandAggressiveLe": 251.92938836544218,
      "bandDcaHigh": 283.42056191112243,
      "bandFairHigh": 346.402909002483,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±50% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 34.6% · 2026-12-31 결산(기준 30% 초과)",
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
      "epsUsedForCandidates": 13.347472547945207,
      "ttmEps": 13.497371912710442,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 13.497371912710442,
        "peTTM": 20.2758,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "fairHistTrailing": 314.9117354568027,
        "fairHistProxy": 229.6777637002755,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 1.0112305430280364,
        "candSpread": 2.5215593322910888,
        "fairAltExCappedGrowth": 236.855977674363,
        "fairAltGapPct": -24.78655095822773,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 23.593360789888433,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 314.9117354568027,
          "per": 23.331337203522644,
          "eps": 13.497371912710442,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 158.8002198919233,
          "per": 11.8974,
          "eps": 13.347472547945207,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 400.4241764383562,
          "per": 30,
          "eps": 13.347472547945207,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.52배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 298.07144736103254,
          "newFairPrice": 310.0297387874957,
          "changePct": 4.01188759686162,
          "epsEffect": 0.054427609411733816,
          "perEffect": 11.90386381705142,
          "otherEffect": 0,
          "note": "EPS 13.3497->13.3521(적정PER 22.33배 유지 가정 시 +0.05) + 적정PER 22.33->23.22배(EPS 13.3521 유지 가정 시 +11.90)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 310.0297387874957,
          "newFairPrice": 320.79421570856056,
          "changePct": 3.4720788280388666,
          "epsEffect": 0.0468645662712556,
          "perEffect": 10.71761235479358,
          "otherEffect": 0,
          "note": "EPS 13.3521->13.3542(적정PER 23.22배 유지 가정 시 +0.05) + 적정PER 23.22->24.02배(EPS 13.3542 유지 가정 시 +10.72)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 320.79421570856056,
          "newFairPrice": 314.9117354568027,
          "changePct": -1.8337239151163607,
          "epsEffect": -0.1604476074866062,
          "perEffect": -5.722032644271239,
          "otherEffect": 0,
          "note": "EPS 13.3542->13.3475(적정PER 24.02배 유지 가정 시 -0.16) + 적정PER 24.02->23.59배(EPS 13.3475 유지 가정 시 -5.72)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "VST": {
      "ticker": "VST",
      "asOf": "2026-12-19",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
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
      "currentPrice": 139.86000061035156,
      "fairPrice": 132.01307772286995,
      "ratio": 1.059440496523794,
      "bandAggressiveLe": 105.61046217829596,
      "bandDcaHigh": 118.81176995058296,
      "bandFairHigh": 145.21438549515696,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±134% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(2/3: FCF 2년 연속 악화(3.8B→2.5B→1.3B), 부채/자본 3.45)",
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
      "epsUsedForCandidates": 10.303778712328766,
      "ttmEps": 8.729247323077741,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 8.729247323077741,
        "peTTM": 16.022,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "fairHistTrailing": 132.01307772286995,
        "fairHistProxy": 126.80295077219247,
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
        "earningsReleaseDate": "2026-11-06",
        "earningsReleaseAtUtc": "2026-11-07T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.8471889359029952,
        "candSpread": 2.5215593322910888,
        "fairAltExCappedGrowth": 127.3006272874651,
        "fairAltGapPct": -3.5696845469336824,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 12.812103346601624,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 132.01307772286995,
          "per": 15.123076805701622,
          "eps": 8.729247323077741,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 122.58817685206026,
          "per": 11.8974,
          "eps": 10.303778712328766,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 309.11336136986296,
          "per": 30,
          "eps": 10.303778712328766,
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
          "date": "2026-12-17",
          "prevFairPrice": 131.9580758419333,
          "newFairPrice": 129.01320725662097,
          "changePct": -2.231669844019132,
          "epsEffect": -0.06198202249402386,
          "perEffect": -2.8828865628182947,
          "otherEffect": 0,
          "note": "EPS 10.2211->10.2163(적정PER 12.91배 유지 가정 시 -0.06) + 적정PER 12.91->12.63배(EPS 10.2163 유지 가정 시 -2.88)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 129.01320725662097,
          "newFairPrice": 134.19274591186672,
          "changePct": 4.014735208421799,
          "epsEffect": 1.0643225721770144,
          "perEffect": 4.115216083068729,
          "otherEffect": 0,
          "note": "EPS 10.2163->10.3006(적정PER 12.63배 유지 가정 시 +1.06) + 적정PER 12.63->13.03배(EPS 10.3006 유지 가정 시 +4.12)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 134.19274591186672,
          "newFairPrice": 132.01307772286995,
          "changePct": -1.62428168093997,
          "epsEffect": 0.04148367074117568,
          "perEffect": -2.2211518597379367,
          "otherEffect": 0,
          "note": "EPS 10.3006->10.3038(적정PER 13.03배 유지 가정 시 +0.04) + 적정PER 13.03->12.81배(EPS 10.3038 유지 가정 시 -2.22)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GEV": {
      "ticker": "GEV",
      "asOf": "2026-12-19",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 1216.3863415341004,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 817.6599731445312,
      "fairPrice": 787.4139,
      "ratio": 1.038411911631902,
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
        "finnhub": 41.751641559879864,
        "peTTM": 19.5839,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "gapPct": 9.555606297244456,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
      "asOf": "2026-12-19",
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
      "currentPrice": 212.8699951171875,
      "fairPrice": 159.45763972602742,
      "ratio": 1.3349626614499666,
      "bandAggressiveLe": 127.56611178082194,
      "bandDcaHigh": 143.51187575342468,
      "bandFairHigh": 175.40340369863017,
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
      "epsUsedForCandidates": 5.315254657534247,
      "ttmEps": 1.751298604499452,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.751298604499452,
        "peTTM": 121.5498,
        "finnhubUpdated": "2026-12-18 19:42",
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.3294853619133804,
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
          "fairPrice": 159.45763972602742,
          "per": 30,
          "eps": 5.315254657534247,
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
          "date": "2026-12-17",
          "prevFairPrice": 158.93582465753425,
          "newFairPrice": 159.10976301369863,
          "changePct": 0.10943936430893597,
          "epsEffect": 0.1739383561643848,
          "perEffect": -1.8842381049649106e-14,
          "otherEffect": 0,
          "note": "EPS 5.2979->5.3037(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.3037 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 159.10976301369863,
          "newFairPrice": 159.28370136986302,
          "changePct": 0.1093197254963064,
          "epsEffect": 0.17393835616438477,
          "perEffect": 1.886297948888955e-14,
          "otherEffect": 0,
          "note": "EPS 5.3037->5.3095(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.3095 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 159.28370136986302,
          "newFairPrice": 159.45763972602742,
          "changePct": 0.1092003479756584,
          "epsEffect": 0.1739383561643848,
          "perEffect": 1.888357792812999e-14,
          "otherEffect": 0,
          "note": "EPS 5.3095->5.3153(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.3153 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AAPL": {
      "ticker": "AAPL",
      "asOf": "2026-12-19",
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
      "currentPrice": 337.760009765625,
      "fairPrice": 195.64594021078076,
      "ratio": 1.7263839433710533,
      "bandAggressiveLe": 156.51675216862463,
      "bandDcaHigh": 176.08134618970269,
      "bandFairHigh": 215.21053423185887,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±63% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 수정 방향 하향(하향)",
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
      "epsUsedForCandidates": 9.689207945205478,
      "ttmEps": 9.333816285144128,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.333816285144128,
        "peTTM": 36.1867,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "fairHistTrailing": 319.62691298511015,
        "fairHistProxy": 272.8436443010995,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.9633208759610522,
        "candSpread": 2.5263587358926256,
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
          "fairPrice": 319.62691298511015,
          "per": 34.243968728400425,
          "eps": 9.333816285144128,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 195.64594021078076,
          "per": 20.192149999999998,
          "eps": 9.689207945205478,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 126.51683565128292,
          "per": 13.057500300000001,
          "eps": 9.689207945205478,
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
          "date": "2026-12-17",
          "prevFairPrice": 195.452649886789,
          "newFairPrice": 195.51707999478626,
          "changePct": 0.03296456099959406,
          "epsEffect": 0.06443010799725189,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.6796->9.6828(적정PER 20.19배 유지 가정 시 +0.06) + 적정PER 20.19->20.19배(EPS 9.6828 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 195.51707999478626,
          "newFairPrice": 195.5815101027835,
          "changePct": 0.032953697957729164,
          "epsEffect": 0.06443010799725189,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.6828->9.6860(적정PER 20.19배 유지 가정 시 +0.06) + 적정PER 20.19->20.19배(EPS 9.6860 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 195.5815101027835,
          "newFairPrice": 195.64594021078076,
          "changePct": 0.032942842073053716,
          "epsEffect": 0.06443010799725189,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 9.6860->9.6892(적정PER 20.19배 유지 가정 시 +0.06) + 적정PER 20.19->20.19배(EPS 9.6892 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MSFT": {
      "ticker": "MSFT",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "적극 모아가기",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "적극 모아가기",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "적극 모아가기",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 적극 모아가기 · Finnhub 쪽 결과 적극 모아가기"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 452.1499938964844,
      "fairPrice": 612.6454015745875,
      "ratio": 0.7380288707536095,
      "bandAggressiveLe": 490.11632125967003,
      "bandDcaHigh": 551.3808614171287,
      "bandFairHigh": 673.9099417320463,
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
        "growthPerPeg": 27.779998500000005,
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
      "epsUsedForCandidates": 22.05347136986301,
      "ttmEps": 19.16,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 20.564517685371033,
        "peTTM": 21.9869,
        "finnhubUpdated": "2026-12-18 19:40",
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
        "gapPct": 7.3304680864876515,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 674.0440665000726,
        "fairHistProxy": 619.0969180820914,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.8687974640664934,
        "candSpread": 1.5136615045179171,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 27.779998500000005,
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
          "fairPrice": 445.30700192097936,
          "per": 20.192149999999998,
          "eps": 22.05347136986301,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 612.6454015745875,
          "per": 27.779998500000005,
          "eps": 22.05347136986301,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 1.74배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 611.6943362012835,
          "newFairPrice": 612.0091939431867,
          "changePct": 0.051473051697441916,
          "epsEffect": 0.31485774190311344,
          "perEffect": 1.5653661283485148e-13,
          "otherEffect": 0,
          "note": "EPS 22.0192->22.0306(적정PER 27.78배 유지 가정 시 +0.31) + 적정PER 27.78->27.78배(EPS 22.0306 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 612.0091939431867,
          "newFairPrice": 612.3272977588871,
          "changePct": 0.051976966824770716,
          "epsEffect": 0.3181038157004857,
          "perEffect": -7.830898790908665e-14,
          "otherEffect": 0,
          "note": "EPS 22.0306->22.0420(적정PER 27.78배 유지 가정 시 +0.32) + 적정PER 27.78->27.78배(EPS 22.0420 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 612.3272977588871,
          "newFairPrice": 612.6454015745875,
          "changePct": 0.051949964808796566,
          "epsEffect": 0.318103815700387,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 22.0420->22.0535(적정PER 27.78배 유지 가정 시 +0.32) + 적정PER 27.78->27.78배(EPS 22.0535 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-16",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-16, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 282.489990234375,
      "fairPrice": 344.44992333150003,
      "ratio": 0.8201191845309411,
      "bandAggressiveLe": 275.55993866520004,
      "bandDcaHigh": 310.00493099835006,
      "bandFairHigh": 378.89491566465006,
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
      "epsUsedForCandidates": 14.88879,
      "ttmEps": 10.950000000000001,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 19.50291623696883,
        "peTTM": 14.4845,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 1.789750714868621,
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
        "fairHistProxy": 258.6834715733315,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.7354526459168275,
        "candSpread": 1.6936716131854925,
        "fairAltExCappedGrowth": 304.0875070738016,
        "fairAltGapPct": -11.717934458314128,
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
          "fairPrice": 344.44992333150003,
          "per": 23.13485,
          "eps": 14.88879,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 446.6637,
          "per": 30,
          "eps": 14.88879,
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
          "date": "2026-12-10",
          "prevFairPrice": 344.5304326095,
          "newFairPrice": 344.4684312115,
          "changePct": -0.017995913316104863,
          "epsEffect": -0.062001397999995225,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 14.8923->14.8896(적정PER 23.13배 유지 가정 시 -0.06) + 적정PER 23.13->23.13배(EPS 14.8896 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-12",
          "prevFairPrice": 344.4684312115,
          "newFairPrice": 344.42794522400004,
          "changePct": -0.011753177891384432,
          "epsEffect": -0.04048598749998784,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 14.8896->14.8878(적정PER 23.13배 유지 가정 시 -0.04) + 적정PER 23.13->23.13배(EPS 14.8878 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-17",
          "prevFairPrice": 344.42794522400004,
          "newFairPrice": 344.44992333150003,
          "changePct": 0.006381046545365686,
          "epsEffect": 0.021978107499989873,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 14.8878->14.8888(적정PER 23.13배 유지 가정 시 +0.02) + 적정PER 23.13->23.13배(EPS 14.8888 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "META": {
      "ticker": "META",
      "asOf": "2026-12-19",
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
      "currentPrice": 712.4600219726562,
      "fairPrice": 776.2712843584535,
      "ratio": 0.9177977291295352,
      "bandAggressiveLe": 621.0170274867628,
      "bandDcaHigh": 698.6441559226082,
      "bandFairHigh": 853.8984127942989,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±29% / 사업 위험으로 신뢰도 1단계 하향(보통→낮음): EPS 하향 수정이 상향보다 많음(방향은 보합)",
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
        "growthPerPeg": 29.767500000000005,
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
      "epsUsedForCandidates": 33.55419569863014,
      "ttmEps": 29.33,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 30.93764886610547,
        "peTTM": 23.0289,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 5.481244003087182,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 716.4230703715406,
        "fairHistProxy": 665.6255787884492,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.8741082713896613,
        "candSpread": 1.3941825183560568,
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
          "fairPrice": 776.2712843584535,
          "per": 23.13485,
          "eps": 33.55419569863014,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 998.8245204589729,
          "per": 29.767500000000005,
          "eps": 33.55419569863014,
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
          "date": "2026-12-17",
          "prevFairPrice": 775.8355644950481,
          "newFairPrice": 776.1357749852781,
          "changePct": 0.03869511839476199,
          "epsEffect": 0.30021049023002,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 33.5354->33.5483(적정PER 23.13배 유지 가정 시 +0.30) + 적정PER 23.13->23.13배(EPS 33.5483 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 776.1357749852781,
          "newFairPrice": 775.9722388505329,
          "changePct": -0.02107055749985088,
          "epsEffect": -0.16353613474513617,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 33.5483->33.5413(적정PER 23.13배 유지 가정 시 -0.16) + 적정PER 23.13->23.13배(EPS 33.5413 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 775.9722388505329,
          "newFairPrice": 776.2712843584535,
          "changePct": 0.0385381709484323,
          "epsEffect": 0.2990455079205215,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 33.5413->33.5542(적정PER 23.13배 유지 가정 시 +0.30) + 적정PER 23.13->23.13배(EPS 33.5542 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AMZN": {
      "ticker": "AMZN",
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 433.9665680112066,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 264.3800048828125,
      "fairPrice": 320.71709999999996,
      "ratio": 0.824340220346257,
      "bandAggressiveLe": 256.57367999999997,
      "bandDcaHigh": 288.64538999999996,
      "bandFairHigh": 352.78881,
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
      "epsUsedForCandidates": 10.69057,
      "ttmEps": 12.37,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 13.166072632159343,
        "peTTM": 20.0804,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 6.435510365071506,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 636.5090219474132,
        "fairHistProxy": 327.1135489225933,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 1.1570945234912637,
        "candSpread": 2.7504005988811224,
        "fairAltExCappedGrowth": 433.9665680112066,
        "fairAltGapPct": 35.31132827379852,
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
          "fairPrice": 231.424114075,
          "per": 21.6475,
          "eps": 10.69057,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 320.71709999999996,
          "per": 30,
          "eps": 10.69057,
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
          "date": "2026-12-10",
          "prevFairPrice": 320.76090000000005,
          "newFairPrice": 320.7498,
          "changePct": -0.0034605215286700594,
          "epsEffect": -0.011100000000006107,
          "perEffect": -7.596881346216833e-14,
          "otherEffect": 0,
          "note": "EPS 10.6920->10.6917(적정PER 30.00배 유지 가정 시 -0.01) + 적정PER 30.00->30.00배(EPS 10.6917 유지 가정 시 -0.00)",
          "ruleChange": null
        },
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
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "cashflow_veto_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": true,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 120.45999908447266,
      "fairPrice": 202.2177245298504,
      "ratio": 0.5956945631968623,
      "bandAggressiveLe": 161.77417962388031,
      "bandDcaHigh": 181.99595207686536,
      "bandFairHigh": 222.43949698283544,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±43% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(3/3: FCF 2년 연속 악화(11.8B→-0.4B→-23.7B), 부채/자본 1.65, 발행주식수 +9.0%(3개분기))",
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
        "sectorPer": 17.095999582560758,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 29.872498500000003,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 17.095999582560758,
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
            "per": 20.043709165121516
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.668848328767123,
      "ttmEps": 5.86,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 6.028184192629293,
        "peTTM": 19.9828,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 2.870037416882143,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 202.2177245298504,
        "fairHistProxy": 274.5256350013771,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.6060701130831794,
        "candSpread": 1.7473385136527648,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.914354807718368,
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
          "fairPrice": 165.298626992446,
          "per": 17.095999582560758,
          "eps": 9.668848328767123,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 288.8326571978234,
          "per": 29.872498500000003,
          "eps": 9.668848328767123,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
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
      "asOf": "2026-12-19",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.41배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.42배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.42배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.42배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 157.66000366210938,
      "fairPrice": 380.57870558219184,
      "ratio": 0.4142638601414347,
      "bandAggressiveLe": 304.4629644657535,
      "bandDcaHigh": 342.52083502397267,
      "bandFairHigh": 418.6365761404111,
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
        "sectorPer": 17.02546958256076,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 23.43,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 17.02546958256076,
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
            "per": 20.043709165121516
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.243222602739728,
      "ttmEps": 11.25,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.141421735509335,
        "peTTM": 12.9853,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 7.9237487600829715,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 591.8857501008523,
        "fairHistProxy": 693.83722066732,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.6925965539684517,
        "candSpread": 2.1402602671250355,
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
          "fairPrice": 276.54849234570867,
          "per": 17.02546958256076,
          "eps": 16.243222602739728,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 380.57870558219184,
          "per": 23.43,
          "eps": 16.243222602739728,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 3.09배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 380.67479409155175,
          "newFairPrice": 380.598611292184,
          "changePct": -0.02001256730158898,
          "epsEffect": -0.07618279936775307,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.2525->16.2493(적정PER 23.42배 유지 가정 시 -0.08) + 적정PER 23.42->23.42배(EPS 16.2493 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 380.598611292184,
          "newFairPrice": 380.6549525794521,
          "changePct": 0.014803334956161958,
          "epsEffect": -0.0655316588169836,
          "perEffect": 0.12187294608508008,
          "otherEffect": 0,
          "note": "EPS 16.2493->16.2465(적정PER 23.42배 유지 가정 시 -0.07) + 적정PER 23.42->23.43배(EPS 16.2465 유지 가정 시 +0.12)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 380.6549525794521,
          "newFairPrice": 380.57870558219184,
          "changePct": -0.020030475564169342,
          "epsEffect": -0.07624699726025294,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 16.2465->16.2432(적정PER 23.43배 유지 가정 시 -0.08) + 적정PER 23.43->23.43배(EPS 16.2432 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PLTR": {
      "ticker": "PLTR",
      "asOf": "2026-12-19",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.68배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.68배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-18",
        "baseSession": "2026-12-17",
        "baseAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.56배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.56배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-17",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.56배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-17, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.68배)",
        "chosenAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.68배)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-17, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 204.25999450683594,
      "fairPrice": 76.13692191780821,
      "ratio": 2.682798166273913,
      "bandAggressiveLe": 60.90953753424657,
      "bandDcaHigh": 68.5232297260274,
      "bandFairHigh": 83.75061410958904,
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
            "per": 20.043709165121516
          }
        ],
        "excluded": [
          {
            "ticker": "SNOW",
            "reason": "NTM PER 128.3배 >80배 제외"
          },
          {
            "ticker": "DDOG",
            "reason": "NTM PER 80.2배 >80배 제외"
          }
        ],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 2.5378973972602736,
      "ttmEps": 1.43,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.5967167833248852,
        "peTTM": 127.925,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": 11.658516316425537,
        "gapPrevPct": 36.47151994229789,
        "gapCause": "definition_unexplained",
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.5634585549217719,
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
          "fairPrice": 76.13692191780821,
          "per": 30,
          "eps": 2.5378973972602736,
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
          "date": "2026-12-17",
          "prevFairPrice": 75.92502739726028,
          "newFairPrice": 75.9956589041096,
          "changePct": 0.0930279635985652,
          "epsEffect": 0.0706315068493124,
          "perEffect": 1.799938779453915e-14,
          "otherEffect": 0,
          "note": "EPS 2.5308->2.5332(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.5332 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 75.9956589041096,
          "newFairPrice": 76.0662904109589,
          "changePct": 0.09294150201186821,
          "epsEffect": 0.0706315068492991,
          "perEffect": -9.008058347954168e-15,
          "otherEffect": 0,
          "note": "EPS 2.5332->2.5355(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.5355 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 76.0662904109589,
          "newFairPrice": 76.13692191780821,
          "changePct": 0.09285520099338752,
          "epsEffect": 0.07063150684931241,
          "perEffect": 0,
          "otherEffect": 0,
          "note": "EPS 2.5355->2.5379(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.5379 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSLA": {
      "ticker": "TSLA",
      "asOf": "2026-12-19",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 8.79배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 8.79배)",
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
      "currentPrice": 393.3299865722656,
      "fairPrice": 44.75590136467824,
      "ratio": 8.788337952739461,
      "bandAggressiveLe": 35.80472109174259,
      "bandDcaHigh": 40.280311228210415,
      "bandFairHigh": 49.23149150114607,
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
        "growthPerPeg": 22.162499999999998,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [],
        "excluded": [],
        "note": "비교군 없음(peer_groups.json에 비교군 정의 자체가 없음)"
      },
      "epsUsedForCandidates": 2.1539349315068494,
      "ttmEps": 0.91,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 0.8813260213399203,
        "peTTM": 446.2934,
        "finnhubUpdated": "2026-12-18 19:41",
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
        "gapPct": -3.150986665942823,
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
        "modelSplitRatio": 1.14270093938036,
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
        "consensusUpdatedAtUtc": "2026-12-18T01:33:45.450237+00:00",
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
        "epsTtmNtmRatio": 0.4224825860284379,
        "candSpread": 1.14270093938036,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.778669174266984,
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
          "fairPrice": 47.736582919520544,
          "per": 22.162499999999998,
          "eps": 2.1539349315068494,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 2.07배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "과거 PER 이력 부족(2년치)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-17",
          "prevFairPrice": 44.550331628310104,
          "newFairPrice": 44.56354323842568,
          "changePct": 0.029655469741061206,
          "epsEffect": 0.024873791733391055,
          "perEffect": -0.011662181617808099,
          "otherEffect": 0,
          "note": "EPS 2.1470->2.1482(적정PER 20.75배 유지 가정 시 +0.02) + 적정PER 20.75->20.74배(EPS 2.1482 유지 가정 시 -0.01)",
          "ruleChange": null
        },
        {
          "date": "2026-12-18",
          "prevFairPrice": 44.56354323842568,
          "newFairPrice": 44.7426084186166,
          "changePct": 0.4018198894842719,
          "epsEffect": 0.09392494913313955,
          "perEffect": 0.08514023105777288,
          "otherEffect": 0,
          "note": "EPS 2.1482->2.1527(적정PER 20.74배 유지 가정 시 +0.09) + 적정PER 20.74->20.78배(EPS 2.1527 유지 가정 시 +0.09)",
          "ruleChange": null
        },
        {
          "date": "2026-12-19",
          "prevFairPrice": 44.7426084186166,
          "newFairPrice": 44.75590136467824,
          "changePct": 0.02970981471904664,
          "epsEffect": 0.02493234615060875,
          "perEffect": -0.011639400088965425,
          "otherEffect": 0,
          "note": "EPS 2.1527->2.1539(적정PER 20.78배 유지 가정 시 +0.02) + 적정PER 20.78->20.78배(EPS 2.1539 유지 가정 시 -0.01)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    }
  }
};
if (typeof window !== 'undefined') { window.PRICE_MAP_DATA = PRICE_MAP_DATA; }
