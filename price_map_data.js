const PRICE_MAP_DATA = {
  "_meta": {
    "title": "WO17 가격지도(price_map) - 화면용 production 데이터",
    "as_of": "2026-12-16",
    "input_snapshot_hash": "5d2fdfc441e20c192a649138f5b0fd2ad61401c2911d51edb2009da2380fce46",
    "generated_by": "price_map_engine.py write_price_map_data_js()",
    "session_date": "2026-12-15",
    "session_date_source": "daily_run_arg(확정 종가 거래일)",
    "fxRates": {
      "EURUSD": {
        "rate": 1.0772,
        "asOf": "2026-12-15",
        "source": "Yahoo Finance chart API(query1.finance.yahoo.com)"
      },
      "TWDUSD": {
        "rate": 0.0302,
        "asOf": "2026-12-15",
        "source": "Yahoo Finance chart API(query1.finance.yahoo.com)"
      }
    },
    "ttmEpsRule": {
      "mode": "verified_quarterly_sum",
      "status": "applied_with_ticker_fallback",
      "changed": [
        "WDC",
        "HUBB"
      ],
      "changed_approved": [],
      "pending_approval": [
        "WDC",
        "HUBB"
      ],
      "auto_reverted": [],
      "quarterly_sum_count": 31,
      "fair_changed": [
        "SNDK",
        "AVGO",
        "ANET",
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
      "WDC(적극 모아가기→분할매수, 직전 확정 세션(2026-12-10, verdict_log) 행동 분할매수 · 분기 합 쪽 결과 분할매수)"
    ],
    "pendingEpsHoldError": null,
    "corpSplits": {
      "SNDK": [
        [
          "2026-11-20",
          8.0
        ]
      ],
      "KLAC": [
        [
          "2026-06-12",
          10.0
        ]
      ]
    },
    "biasFixModes": {
      "fair_basis": "ex_capped_growth_floor",
      "low_conf_cap": "on",
      "sector_per": "trimmed_mean"
    },
    "note": "142 엔진(computePriceValidity/pvIntegratedAction)과 완전히 독립된 산출물 - 기존 판정 로직을 전혀 안 건드림."
  },
  "tickers": {
    "AMAT": {
      "ticker": "AMAT",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "lastQuarter": "2026-10-31",
        "approvedThrough": "2026-07-26",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 290.1300048828125,
      "fairPrice": 514.3166987677677,
      "ratio": 0.5641076900243065,
      "bandAggressiveLe": 411.45335901421413,
      "bandDcaHigh": 462.8850288909909,
      "bandFairHigh": 565.7483686445445,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±47% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 50.5% · 2027-10-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 21.66318284232996,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 25.59516,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 20.094295123287672,
      "ttmEps": 12.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 11.901939347114766,
        "peTTM": 24.3767,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": -5.68986254267222,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 273.3893674702041,
        "fairHistProxy": 364.2290023337603,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.6280389494914124,
        "candSpread": 2.20501938051534,
        "fairAltExCappedGrowth": 393.8530331189859,
        "fairAltGapPct": -23.422079418653187,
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
          "fairPrice": 514.3166987677677,
          "per": 25.59516,
          "eps": 20.094295123287672,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 602.8288536986302,
          "per": 30.0,
          "eps": 20.094295123287672,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 512.5158092854224,
          "newFairPrice": 512.903903437223,
          "changePct": 0.0757233522887232,
          "epsEffect": 0.38809415180057566,
          "perEffect": 7.119317533672746e-14,
          "otherEffect": 0.0,
          "note": "EPS 20.0239->20.0391(적정PER 25.60배 유지 가정 시 +0.39) + 적정PER 25.60->25.60배(EPS 20.0391 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 512.903903437223,
          "newFairPrice": 513.9314831949206,
          "changePct": 0.20034547423236088,
          "epsEffect": 1.027579757697601,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 20.0391->20.0792(적정PER 25.60배 유지 가정 시 +1.03) + 적정PER 25.60->25.60배(EPS 20.0792 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 513.9314831949206,
          "newFairPrice": 514.3166987677677,
          "changePct": 0.07495465552184734,
          "epsEffect": 0.3852155728471467,
          "perEffect": -7.138927715035831e-14,
          "otherEffect": 0.0,
          "note": "EPS 20.0792->20.0943(적정PER 25.60배 유지 가정 시 +0.39) + 적정PER 25.60->25.60배(EPS 20.0943 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LRCX": {
      "ticker": "LRCX",
      "asOf": "2026-12-16",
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
      "currentPrice": 171.27000427246094,
      "fairPrice": 277.4472133760022,
      "ratio": 0.6173066299294644,
      "bandAggressiveLe": 221.95777070080177,
      "bandDcaHigh": 249.70249203840197,
      "bandFairHigh": 305.19193471360245,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±43% (±40% 밖)",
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 10.839831178082193,
      "ttmEps": 6.71,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 6.360341515922613,
        "peTTM": 26.9278,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": -5.211005723955098,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 157.15951313800122,
        "fairHistProxy": 208.66757340372126,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.6190133305366798,
        "candSpread": 2.069202995410868,
        "fairAltExCappedGrowth": 217.3033632570017,
        "fairAltGapPct": -21.67758305703086,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.595159999999996,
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
          "fairPrice": 277.4472133760022,
          "per": 25.59516,
          "eps": 10.839831178082193,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 325.1949353424658,
          "per": 30.0,
          "eps": 10.839831178082193,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 276.6698329690586,
          "newFairPrice": 276.7301786427288,
          "changePct": 0.021811439658100198,
          "epsEffect": 0.06034567367017756,
          "perEffect": 3.841128912657427e-14,
          "otherEffect": 0.0,
          "note": "EPS 10.8095->10.8118(적정PER 25.60배 유지 가정 시 +0.06) + 적정PER 25.60->25.60배(EPS 10.8118 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 276.7301786427288,
          "newFairPrice": 277.2679546926838,
          "changePct": 0.1943322743448668,
          "epsEffect": 0.537776049955068,
          "perEffect": -3.848593465833913e-14,
          "otherEffect": 0.0,
          "note": "EPS 10.8118->10.8328(적정PER 25.60배 유지 가정 시 +0.54) + 적정PER 25.60->25.60배(EPS 10.8328 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 277.2679546926838,
          "newFairPrice": 277.4472133760022,
          "changePct": 0.0646517854964761,
          "epsEffect": 0.17925868331838626,
          "perEffect": -3.8510816502260755e-14,
          "otherEffect": 0.0,
          "note": "EPS 10.8328->10.8398(적정PER 25.60배 유지 가정 시 +0.18) + 적정PER 25.60->25.60배(EPS 10.8398 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "KLAC": {
      "ticker": "KLAC",
      "asOf": "2026-12-16",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 132.7100067138672,
      "fairPrice": 144.09242582526247,
      "ratio": 0.9210061247410848,
      "bandAggressiveLe": 115.27394066020997,
      "bandDcaHigh": 129.68318324273622,
      "bandFairHigh": 158.5016684077887,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 6.37432695890411,
      "ttmEps": 4.0,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 3.8683520580257786,
        "peTTM": 34.3066,
        "finnhubUpdated": "2026-12-15 10:50",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 4.0,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-06-30)",
          "역산 주식수 일관(±0.7%)",
          "공시 주식수 대조 +0.7%"
        ],
        "gapPct": -3.291198549355534,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 96.99626457539618,
        "fairHistProxy": 152.29930992991254,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.627517230570126,
        "candSpread": 1.9715172497027287,
        "fairAltExCappedGrowth": 120.54434520032933,
        "fairAltGapPct": -16.34234449872427,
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
          "eps": 4.0,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 144.09242582526247,
          "per": 22.60512,
          "eps": 6.37432695890411,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 191.2298087671233,
          "per": 30.0,
          "eps": 6.37432695890411,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 143.93751944074518,
          "newFairPrice": 143.9424120557589,
          "changePct": 0.003399124170491516,
          "epsEffect": 0.004892615013705654,
          "perEffect": 2.2622581798726695e-14,
          "otherEffect": 0.0,
          "note": "EPS 6.3675->6.3677(적정PER 22.61배 유지 가정 시 +0.00) + 적정PER 22.61->22.61배(EPS 6.3677 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 143.9424120557589,
          "newFairPrice": 144.0115948706893,
          "changePct": 0.048062842592634075,
          "epsEffect": 0.06918281493039784,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 6.3677->6.3708(적정PER 22.61배 유지 가정 시 +0.07) + 적정PER 22.61->22.61배(EPS 6.3708 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 144.0115948706893,
          "newFairPrice": 144.09242582526247,
          "changePct": 0.056128087912471744,
          "epsEffect": 0.08083095457317273,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 6.3708->6.3743(적정PER 22.61배 유지 가정 시 +0.08) + 적정PER 22.61->22.61배(EPS 6.3743 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ASML": {
      "ticker": "ASML",
      "asOf": "2026-12-16",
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
      "currentPrice": 1271.989990234375,
      "fairPrice": 1276.3127339577861,
      "ratio": 0.9966130999022422,
      "bandAggressiveLe": 1021.050187166229,
      "bandDcaHigh": 1148.6814605620075,
      "bandFairHigh": 1403.9440073535648,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: ADR 통화환산 적용(EUR->USD); WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": 33.78407157756337,
        "historicalPerYearsUsed": 4,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 22.60512,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 56.461223561643834,
      "ttmEps": 37.702,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 29.2740572789728,
        "peTTM": 43.4511,
        "finnhubUpdated": "2026-12-15 10:50",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": 37.702,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-30)",
          "역산 주식수 일관(±0.8%)",
          "EUR35.00(보통주1주) x ADR비율1 x EURUSD=X(1.0772) = $37.70(ADR 1주)"
        ],
        "gapPct": -22.35409983827701,
        "gapPrevPct": -1.3572956203156128,
        "gapCause": "period",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1273.727066617294,
        "fairHistProxy": 1470.1598998068496,
        "proxyPer": 26.03839957881435,
        "trailingPer": 33.78407157756337,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.667750318213301,
        "candSpread": 1.3298270494853572,
        "fairAltExCappedGrowth": 1275.0199002875402,
        "fairAltGapPct": -0.10129442697299762,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 22.605119999999996,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 1273.727066617294,
          "per": 33.78407157756337,
          "eps": 37.702,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 1276.3127339577861,
          "per": 22.60512,
          "eps": 56.461223561643834,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1693.836706849315,
          "per": 30.0,
          "eps": 56.461223561643834,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "ADR 통화환산 적용(EUR->USD)",
        "WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))"
      ],
      "recentChanges": [
        {
          "date": "2026-12-11",
          "prevFairPrice": 1273.7270666172938,
          "newFairPrice": 1273.727066617294,
          "changePct": 1.785105156374518e-14,
          "epsEffect": 0.971318270148632,
          "perEffect": -0.9713182701484082,
          "otherEffect": 0.0,
          "note": "EPS 56.0835->56.1262(적정PER 22.71배 유지 가정 시 +0.97) + 적정PER 22.71->22.69배(EPS 56.1262 유지 가정 시 -0.97)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 1273.727066617294,
          "newFairPrice": 1275.3437633213719,
          "changePct": 0.12692646222643414,
          "epsEffect": 6.629376967877311,
          "perEffect": -5.012680263799391,
          "otherEffect": 0.0,
          "note": "EPS 56.1262->56.4184(적정PER 22.69배 유지 가정 시 +6.63) + 적정PER 22.69->22.61배(EPS 56.4184 유지 가정 시 -5.01)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 1275.3437633213719,
          "newFairPrice": 1276.3127339577861,
          "changePct": 0.07597721212755873,
          "epsEffect": 0.9689706364142898,
          "perEffect": -2.0059056126926519e-13,
          "otherEffect": 0.0,
          "note": "EPS 56.4184->56.4612(적정PER 22.61배 유지 가정 시 +0.97) + 적정PER 22.61->22.61배(EPS 56.4612 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MU": {
      "ticker": "MU",
      "asOf": "2026-12-16",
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
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 743.260009765625,
      "fairPrice": 1192.3415732735364,
      "ratio": 0.6233616494013775,
      "bandAggressiveLe": 953.8732586188291,
      "bandDcaHigh": 1073.1074159461828,
      "bandFairHigh": 1311.5757306008902,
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
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS(또는 정상화 EPS)"
      },
      "sectorPeerDisplay": {
        "basis": "normalized_eps",
        "medianPer": null,
        "peers": [
          {
            "ticker": "STX",
            "per": 43.765425959945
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
      "epsUsedForCandidates": 53.7152,
      "ttmEps": 74.21,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 62.31064022246464,
        "peTTM": 11.9283,
        "finnhubUpdated": "2026-12-15 10:50",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-11-27",
          "2026-02-26",
          "2026-05-28",
          "2026-09-03"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 74.21,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-03)",
          "역산 주식수 일관(±0.7%)",
          "공시 주식수 대조 +1.4%"
        ],
        "gapPct": -16.034712003146957,
        "gapPrevPct": 41.07004804723713,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 183.45504358904108,
        "normalized_eps": 53.7152,
        "change_pct": -70.72023807624075,
        "fair_without_normalization": 3285.9499477529644,
        "basis_without_normalization": "적정가 후보 2개 평균",
        "candidates_without_normalization": [
          {
            "candidate": "historical_per",
            "fairPrice": 1068.2485878346959,
            "per": 14.394941218632205,
            "eps": 74.21,
            "epsBasis": "TTM EPS"
          },
          {
            "candidate": "growth_per_peg",
            "fairPrice": 5503.651307671233,
            "per": 30.0,
            "eps": 183.45504358904108,
            "epsBasis": "NTM EPS"
          }
        ],
        "note": "표시 전용 참고값 - 정상화 EPS 대신 NTM EPS, 정상화 기준 업종PER 대신 forwardPE 기준 업종PER, 과거PER 후보는 TTM EPS. 판정·행동에 쓰지 않음."
      },
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 773.2271465470726,
        "fairHistProxy": 594.5913905932241,
        "proxyPer": 11.069332155390356,
        "trailingPer": 14.394941218632205,
        "modelSplitEligible": false,
        "modelSplitRatio": 2.0840654744160587,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-03",
        "latestOfficialSource": "10-K 2026-10-09",
        "valuationActualPeriodEnd": "2026-09-03",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-09-03",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 1.3815456332658165,
        "candSpread": 2.0840654744160587,
        "fairAltExCappedGrowth": 773.2271465470726,
        "fairAltGapPct": -35.150533716257016,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "경기순환형(WO8-B 최종본: (A) EPS 30%+·매출 5%+ 동반 감소 2회(2019→2020 EPS -57%·매출 -8%, 2022→2023 EPS -169%·매출 -49%, 기준 2회 이상)) - NTM EPS(183.4550) 대신 정상화 EPS 53.7152(순이익률 사이클 중앙값 22% x NTM매출/주식수 244.16, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
      "convertedFairPer": 22.197470609316102,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 773.2271465470726,
          "per": 14.394941218632205,
          "eps": 53.7152,
          "epsBasis": "정상화 EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1611.4560000000001,
          "per": 30.0,
          "eps": 53.7152,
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
          "date": "2026-10-27",
          "prevFairPrice": 1185.700090067229,
          "newFairPrice": 1189.1185005410634,
          "changePct": 0.28830313014825126,
          "epsEffect": 3.418410473834599,
          "perEffect": -1.9031887177334284e-13,
          "otherEffect": 0.0,
          "note": "EPS 53.4160->53.5700(적정PER 22.20배 유지 가정 시 +3.42) + 적정PER 22.20->22.20배(EPS 53.5700 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-07",
          "prevFairPrice": 1189.1185005410634,
          "newFairPrice": 1185.993096679272,
          "changePct": -0.2628336755646629,
          "epsEffect": -3.125403861791678,
          "perEffect": 1.8981864968736773e-13,
          "otherEffect": 0.0,
          "note": "EPS 53.5700->53.4292(적정PER 22.20배 유지 가정 시 -3.13) + 적정PER 22.20->22.20배(EPS 53.4292 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 1185.993096679272,
          "newFairPrice": 1192.3415732735364,
          "changePct": 0.5352878201432929,
          "epsEffect": 6.348476594264436,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "규칙 변경(TTM 출처) - 시장 변화 아님 · EPS 53.4292->53.7152(적정PER 22.20배 유지 가정 시 +6.35) + 적정PER 22.20->22.20배(EPS 53.7152 유지 가정 시 +0.00)",
          "ruleChange": "TTM 출처(Finnhub 역산 66.33 → SEC 검증 분기 합 74.21)"
        }
      ],
      "nextUpdateDate": "2026-12-18"
    },
    "SNDK": {
      "ticker": "SNDK",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.13배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.12배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
        "lastQuarter": "2026-10-02",
        "approvedThrough": "2026-07-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 82.25,
      "fairPrice": 656.9657728751895,
      "ratio": 0.12519678101346973,
      "bandAggressiveLe": 525.5726183001516,
      "bandDcaHigh": 591.2691955876705,
      "bandFairHigh": 722.6623501627085,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 31.500586164383563,
      "ttmEps": 15.59375,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 16.39622039709752,
        "peTTM": 5.0164,
        "finnhubUpdated": "2026-12-15 10:50",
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
          "2026-01-02": 8.0,
          "2026-04-03": 8.0,
          "2026-07-03": 8.0,
          "2026-10-02": 8.0
        },
        "quarterly": 15.59375,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-07-03)",
          "역산 주식수 일관(±1.9%)",
          "공시 주식수 대조 +8.2%"
        ],
        "gapPct": 5.146102746917958,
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
        "modelSplitRatio": 2.561620554651463,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.4950304708180707,
        "candSpread": 2.561620554651463,
        "fairAltExCappedGrowth": 368.913960818872,
        "fairAltGapPct": -43.84578678972392,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 20.855668191279378,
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
          "fairPrice": 945.0175849315069,
          "per": 30.0,
          "eps": 31.500586164383563,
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
          "date": "2026-12-12",
          "prevFairPrice": 658.1504527382031,
          "newFairPrice": 658.4414934231346,
          "changePct": 0.0442209959319612,
          "epsEffect": 0.4043723837089077,
          "perEffect": -0.11333169877741203,
          "otherEffect": 0.0,
          "note": "EPS 31.5796->31.5990(적정PER 20.84배 유지 가정 시 +0.40) + 적정PER 20.84->20.84배(EPS 31.5990 유지 가정 시 -0.11)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 658.4414934231346,
          "newFairPrice": 656.6820797245045,
          "changePct": -0.26720881296273385,
          "epsEffect": -2.4441114666580908,
          "perEffect": 0.6846977680280709,
          "otherEffect": 0.0,
          "note": "EPS 31.5990->31.4817(적정PER 20.84배 유지 가정 시 -2.44) + 적정PER 20.84->20.86배(EPS 31.4817 유지 가정 시 +0.68)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 656.6820797245045,
          "newFairPrice": 656.9657728751895,
          "changePct": 0.04320098864338682,
          "epsEffect": 0.39450721375373693,
          "perEffect": -0.11081406306874653,
          "otherEffect": 0.0,
          "note": "EPS 31.4817->31.5006(적정PER 20.86배 유지 가정 시 +0.39) + 적정PER 20.86->20.86배(EPS 31.5006 유지 가정 시 -0.11)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "WDC": {
      "ticker": "WDC",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.38배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.38배)",
      "actionCapReason": "pending_eps_hold",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": "분할매수",
      "pendingEpsHold": {
        "kind": "guard_off",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-10",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.39배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-10, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-10",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.39배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-10, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-10",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.39배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-10, applied 빈 값 · guard.status=applied·changed 없음·verdict_on=off → on 적용 입증)"
          },
          "unconfirmed": null
        },
        "altLabel": "분기 합 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.41배)",
        "chosenAction": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.38배)",
        "lastQuarter": null,
        "approvedThrough": null,
        "note": null,
        "failReason": null,
        "cause": "승인 대기 EPS 선택 때문에만 상향",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": "분할매수",
        "ceilingText": "직전 확정 세션(2026-12-10, verdict_log) 행동 분할매수 · 분기 합 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 313.1600036621094,
      "fairPrice": 827.1240273251387,
      "ratio": 0.37861311401489195,
      "bandAggressiveLe": 661.699221860111,
      "bandDcaHigh": 744.4116245926249,
      "bandFairHigh": 909.8364300576527,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 31.633935342465755,
      "ttmEps": 31.76805985799014,
      "ttmEpsSelection": {
        "rule": "finnhub_peTTM",
        "finnhub": 31.76805985799014,
        "peTTM": 9.8577,
        "finnhubUpdated": "2026-12-15 10:50",
        "source": "finnhub_peTTM(SEC 검증 분기 합이 판정을 바꿈 - 승인 기록 없음/분기 바뀜, 승인 대기)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 705.229994376305,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": 22.199341021416803,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.345685900829091,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-02",
        "latestOfficialSource": "10-Q 2026-10-23",
        "valuationActualPeriodEnd": null,
        "valuationPeriods": null,
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": null
      },
      "diag": {
        "epsTtmNtmRatio": 1.0042398934584764,
        "candSpread": 1.345685900829091,
        "fairAltExCappedGrowth": 705.229994376305,
        "fairAltGapPct": -14.737092494221283,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 1개년 <5년) - corporate_events.json 기업분할/분리상장(2025-02-21) 이전 회계연도 7개 제외 - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 26.146731931097996,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 705.229994376305,
          "per": 22.199341021416803,
          "eps": 31.76805985799014,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 949.0180602739727,
          "per": 30.0,
          "eps": 31.633935342465755,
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
          "date": "2026-12-12",
          "prevFairPrice": 757.5002859019205,
          "newFairPrice": 820.4459101355097,
          "changePct": 8.309650227873218,
          "epsEffect": 0.9912993188200064,
          "perEffect": 61.954324914769145,
          "otherEffect": 0.0,
          "note": "EPS 31.4283->31.4694(적정PER 24.10배 유지 가정 시 +0.99) + 적정PER 24.10->26.07배(EPS 31.4694 유지 가정 시 +61.95)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 820.4459101355097,
          "newFairPrice": 828.973020529769,
          "changePct": 1.03932633326807,
          "epsEffect": 3.216808812490322,
          "perEffect": 5.310301581768992,
          "otherEffect": 0.0,
          "note": "EPS 31.4694->31.5928(적정PER 26.07배 유지 가정 시 +3.22) + 적정PER 26.07->26.24배(EPS 31.5928 유지 가정 시 +5.31)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 828.973020529769,
          "newFairPrice": 827.1240273251387,
          "changePct": -0.22304624623954625,
          "epsEffect": 1.0791827190151069,
          "perEffect": -2.9281759236453575,
          "otherEffect": 0.0,
          "note": "EPS 31.5928->31.6339(적정PER 26.24배 유지 가정 시 +1.08) + 적정PER 26.24->26.15배(EPS 31.6339 유지 가정 시 -2.93)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "STX": {
      "ticker": "STX",
      "asOf": "2026-12-16",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "altAction": "신규 추격 금지",
        "chosenAction": "신규 추격 금지",
        "lastQuarter": "2026-10-02",
        "approvedThrough": "2026-07-03",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 510.69000244140625,
      "fairPrice": 296.9252865944078,
      "ratio": 1.7199276232037304,
      "bandAggressiveLe": 237.54022927552626,
      "bandDcaHigh": 267.232757934967,
      "bandFairHigh": 326.6178152538486,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: 경기순환형(WO8-B 최종본, 39종목 적용) - 정상화 EPS 사용(과거PER 후보 포함); 경기순환형(item2)인데 비교군 정상화 EPS 유효 비교군 부족 - 업종PER 후보를 비움(forwardPE 기준으로 섞어 쓰지 않음, 원래 forwardPE 기준 업종PER None는 참고용으로만 보관) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)",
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
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS(또는 정상화 EPS)"
      },
      "sectorPeerDisplay": {
        "basis": "normalized_eps",
        "medianPer": null,
        "peers": [
          {
            "ticker": "MU",
            "per": 13.837051891561885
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
        "finnhub": 18.602474153507337,
        "peTTM": 27.4528,
        "finnhubUpdated": "2026-12-15 10:51",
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
        "gapPct": -2.2992178332767788,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 51.33203712328768,
        "normalized_eps": 11.668800000000001,
        "change_pct": -77.26799742629686,
        "fair_without_normalization": 968.8766534464339,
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
            "fairPrice": 1539.9611136986302,
            "per": 30.0,
            "eps": 51.33203712328768,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2022→2023 EPS -135%·매출 -37%) + 이익 정점 의심(당해 회계연도 예상 EPS $40.24 · 2027-06-30 결산이 과거 8년 EPS 중앙값 $6.06의 3배 초과)) - NTM EPS(51.3320) 대신 정상화 EPS 11.6688(순이익률 사이클 중앙값 13.2% x NTM매출/주식수 88.4, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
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
          "per": 30.0,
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
          "otherEffect": 0.0,
          "note": "EPS 11.0484->10.9085(적정PER 25.45배 유지 가정 시 -3.56) + 적정PER 25.45->25.45배(EPS 10.9085 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-09",
          "prevFairPrice": 277.57811859911607,
          "newFairPrice": 296.9252865944078,
          "changePct": 6.969990319457889,
          "epsEffect": 19.34716799529173,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 10.9085->11.6688(적정PER 25.45배 유지 가정 시 +19.35) + 적정PER 25.45->25.45배(EPS 11.6688 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "NVDA": {
      "ticker": "NVDA",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.46배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.46배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.48배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.48배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.48배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.46배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.46배)",
        "lastQuarter": "2026-10-25",
        "approvedThrough": "2026-07-26",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 119.22000122070312,
      "fairPrice": 256.52166578506336,
      "ratio": 0.4647560698463428,
      "bandAggressiveLe": 205.2173326280507,
      "bandDcaHigh": 230.86949920655704,
      "bandFairHigh": 282.1738323635697,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음",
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
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS(또는 정상화 EPS)"
      },
      "sectorPeerDisplay": {
        "basis": "normalized_eps",
        "medianPer": null,
        "peers": [
          {
            "ticker": "AVGO",
            "per": 32.64678338536089
          }
        ],
        "excluded": [
          {
            "ticker": "AMD",
            "reason": "정상화기준 PER 217.5배 >80배 제외"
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
        "finnhub": 8.813028173355644,
        "peTTM": 13.5277,
        "finnhubUpdated": "2026-12-15 10:49",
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
        "gapPct": -5.338043250744972,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 15.743614493150686,
        "normalized_eps": 6.311539999999999,
        "change_pct": -59.91047670313665,
        "fair_without_normalization": 473.3516066908367,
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
            "fairPrice": 473.3516066908367,
            "per": 30.06626,
            "eps": 15.743614493150686,
            "epsBasis": "NTM EPS"
          },
          {
            "candidate": "growth_per_peg",
            "fairPrice": 472.30843479452056,
            "per": 30.0,
            "eps": 15.743614493150686,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2019→2020 EPS -32%·매출 -7%) + 이익 정점 의심(당해 회계연도 예상 EPS $9.65 · 2027-01-31 결산이 과거 8년 EPS 중앙값 $0.28의 3배 초과)) - NTM EPS(15.7436) 대신 정상화 EPS 6.3115(순이익률 사이클 중앙값 35.8% x NTM매출/주식수 17.63, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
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
          "per": 30.0,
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
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 6.1146->6.2936(적정PER 40.64배 유지 가정 시 +7.28) + 적정PER 40.64->40.64배(EPS 6.2936 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 255.79415113451017,
          "newFairPrice": 255.5031452742889,
          "changePct": -0.11376564277587778,
          "epsEffect": -0.291005860221279,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 6.2936->6.2865(적정PER 40.64배 유지 가정 시 -0.29) + 적정PER 40.64->40.64배(EPS 6.2865 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 255.5031452742889,
          "newFairPrice": 256.52166578506336,
          "changePct": 0.3986332574031753,
          "epsEffect": 1.0185205107744946,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 6.2865->6.3115(적정PER 40.64배 유지 가정 시 +1.02) + 적정PER 40.64->40.64배(EPS 6.3115 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AMD": {
      "ticker": "AMD",
      "asOf": "2026-12-16",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 415.7900085449219,
      "fairPrice": 293.00270580207405,
      "ratio": 1.4190654226442254,
      "bandAggressiveLe": 234.40216464165925,
      "bandDcaHigh": 263.70243522186666,
      "bandFairHigh": 322.3029763822815,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 17.245536849315073,
      "ttmEps": 4.6,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.64411578785913,
        "peTTM": 89.5305,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": 0.9590388665028371,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 261.5735397635731,
        "fairHistProxy": 715.3900933248002,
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
        "earningsReleaseDate": "2026-11-03",
        "earningsReleaseAtUtc": "2026-11-04T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.266735680088886,
        "candSpread": 1.9778992399119608,
        "fairAltExCappedGrowth": 277.28812278282356,
        "fairAltGapPct": -5.363289385411285,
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
          "fairPrice": 293.00270580207405,
          "per": 16.99006,
          "eps": 17.245536849315073,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 517.3661054794522,
          "per": 30.0,
          "eps": 17.245536849315073,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 3.35배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 290.59177672218084,
          "newFairPrice": 291.23354342226355,
          "changePct": 0.2208481971932299,
          "epsEffect": 0.6417667000827033,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 17.1036->17.1414(적정PER 16.99배 유지 가정 시 +0.64) + 적정PER 16.99->16.99배(EPS 17.1414 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 291.23354342226355,
          "newFairPrice": 292.5579590961189,
          "changePct": 0.45476069078178505,
          "epsEffect": 1.3244156738553532,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 17.1414->17.2194(적정PER 16.99배 유지 가정 시 +1.32) + 적정PER 16.99->16.99배(EPS 17.2194 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 292.5579590961189,
          "newFairPrice": 293.00270580207405,
          "changePct": 0.15202003299763928,
          "epsEffect": 0.44474670595516186,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 17.2194->17.2455(적정PER 16.99배 유지 가정 시 +0.44) + 적정PER 16.99->16.99배(EPS 17.2455 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AVGO": {
      "ticker": "AVGO",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": null,
      "cashflowVeto": false,
      "fairPriceUpper": 920.6001,
      "fairPriceB": 600.0825688991947,
      "fairBasisMode": "ex_capped_growth_floor_b",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 349.95001220703125,
      "fairPrice": 600.0825688991947,
      "ratio": 0.5831697675354703,
      "bandAggressiveLe": 480.0660551193558,
      "bandDcaHigh": 540.0743120092752,
      "bandFairHigh": 660.0908257891142,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±54% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 35.44466654459635,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 30.06626,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 30.68667,
      "ttmEps": 7.83,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.427304084950292,
        "peTTM": 37.1209,
        "finnhubUpdated": "2026-12-15 10:50",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-11-02",
          "2026-02-01",
          "2026-05-03",
          "2026-08-02"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 7.83,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-08-02)",
          "역산 주식수 일관(±0.5%)",
          "공시 주식수 대조 +2.3%"
        ],
        "gapPct": 20.399796742660172,
        "gapPrevPct": 57.12173474917152,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 277.53173904418946,
        "fairHistProxy": 715.2653877371978,
        "proxyPer": 23.3086675008138,
        "trailingPer": 35.44466654459635,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-12-31",
        "latestOfficialSource": "8-K(실적) 2026-12-09",
        "valuationActualPeriodEnd": "2026-08-02",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": "2026-12-09",
        "earningsReleaseAtUtc": "2026-12-10T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
        "periodCompareMethod": "fallback_45d",
        "pendingReflection": true,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-08-02",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.25515965075389413,
        "candSpread": 3.3244248096874265,
        "fairAltExCappedGrowth": 600.0825688991947,
        "fairAltGapPct": 0.0,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 19.55515436830372,
      "fairPriceBasis": "B안: 성장 PER 상한 후보 제외, 나머지 두 후보의 평균 (A안 상한 포함 $920.60, 낮은 쪽 적용)",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 277.53173904418946,
          "per": 35.44466654459635,
          "eps": 7.83,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 922.6333987542,
          "per": 30.06626,
          "eps": 30.68667,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 920.6001,
          "per": 30.0,
          "eps": 30.68667,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-11",
          "prevFairPrice": 428.6785789216947,
          "newFairPrice": 451.8870388580252,
          "changePct": 5.41395373538596,
          "epsEffect": 34.317121333077196,
          "perEffect": -11.108661396746651,
          "otherEffect": 0.0,
          "note": "EPS 19.2849->20.8287(적정PER 22.23배 유지 가정 시 +34.32) + 적정PER 22.23->21.70배(EPS 20.8287 유지 가정 시 -11.11)",
          "ruleChange": null
        },
        {
          "date": "2026-12-12",
          "prevFairPrice": 451.8870388580252,
          "newFairPrice": 454.6430189230681,
          "changePct": 0.6098825210848228,
          "epsEffect": 3.9773474063898506,
          "perEffect": -1.2213673413469868,
          "otherEffect": 0.0,
          "note": "EPS 20.8287->21.0121(적정PER 21.70배 유지 가정 시 +3.98) + 적정PER 21.70->21.64배(EPS 21.0121 유지 가정 시 -1.22)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 454.6430189230681,
          "newFairPrice": 600.0825688991947,
          "changePct": 31.98983464447235,
          "epsEffect": 209.33162211117144,
          "perEffect": -63.89207213504478,
          "otherEffect": 0.0,
          "note": "EPS 21.0121->30.6867(적정PER 21.64배 유지 가정 시 +209.33) + 적정PER 21.64->19.56배(EPS 30.6867 유지 가정 시 -63.89)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MRVL": {
      "ticker": "MRVL",
      "asOf": "2026-12-16",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "관망(적정가 근처)",
        "chosenAction": "관망(적정가 근처)",
        "lastQuarter": "2026-10-31",
        "approvedThrough": "2026-08-01",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 1,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 149.16000366210938,
      "fairPrice": 137.97943275634904,
      "ratio": 1.0810307064061029,
      "bandAggressiveLe": 110.38354620507924,
      "bandDcaHigh": 124.18148948071413,
      "bandFairHigh": 151.77737603198395,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 8.121185726027397,
      "ttmEps": 1.58,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.648502893523795,
        "peTTM": 90.4821,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": 4.335626172392093,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.19455287113263464,
        "candSpread": 15.009457240449594,
        "fairAltExCappedGrowth": 77.10578506333118,
        "fairAltGapPct": -44.11791415356199,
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
          "fairPrice": 137.97943275634904,
          "per": 16.99006,
          "eps": 8.121185726027397,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 243.63557178082192,
          "per": 30.0,
          "eps": 8.121185726027397,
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
          "date": "2026-12-12",
          "prevFairPrice": 136.93783920702683,
          "newFairPrice": 137.13891167957533,
          "changePct": 0.14683485128205934,
          "epsEffect": 0.20107247254849075,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 8.0599->8.0717(적정PER 16.99배 유지 가정 시 +0.20) + 적정PER 16.99->16.99배(EPS 8.0717 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 137.13891167957533,
          "newFairPrice": 137.7782467064131,
          "changePct": 0.4661952023737718,
          "epsEffect": 0.6393350268378027,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 8.0717->8.1093(적정PER 16.99배 유지 가정 시 +0.64) + 적정PER 16.99->16.99배(EPS 8.1093 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 137.7782467064131,
          "newFairPrice": 137.97943275634904,
          "changePct": 0.14602163603128704,
          "epsEffect": 0.20118604993590597,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 8.1093->8.1212(적정PER 16.99배 유지 가정 시 +0.20) + 적정PER 16.99->16.99배(EPS 8.1212 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSM": {
      "ticker": "TSM",
      "asOf": "2026-12-16",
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
      "currentPrice": 317.4100036621094,
      "fairPrice": 546.2365075215068,
      "ratio": 0.581085297836143,
      "bandAggressiveLe": 436.9892060172055,
      "bandDcaHigh": 491.61285676935614,
      "bandFairHigh": 600.8601582736576,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 23.17237095890411,
      "ttmEps": 14.83726,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 14.779823134867893,
        "peTTM": 21.4759,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": -0.38711234508330694,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 372.41777084355226,
        "fairHistProxy": 353.46911401361416,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.6402996062126609,
        "candSpread": 1.866643278575327,
        "fairAltExCappedGrowth": 459.32713918252955,
        "fairAltGapPct": -15.910574841165381,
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
          "fairPrice": 546.2365075215068,
          "per": 23.57275,
          "eps": 23.17237095890411,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 695.1711287671233,
          "per": 30.0,
          "eps": 23.17237095890411,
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
          "date": "2026-12-12",
          "prevFairPrice": 544.3277509128425,
          "newFairPrice": 544.7095022345752,
          "changePct": 0.07013262158553107,
          "epsEffect": 0.3817513217328173,
          "perEffect": -8.209466012923344e-14,
          "otherEffect": 0.0,
          "note": "EPS 23.0914->23.1076(적정PER 23.57배 유지 가정 시 +0.38) + 적정PER 23.57->23.57배(EPS 23.1076 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 544.7095022345752,
          "newFairPrice": 545.854756199774,
          "changePct": 0.21025041063182723,
          "epsEffect": 1.145253965198703,
          "perEffect": 8.226726448926195e-14,
          "otherEffect": 0.0,
          "note": "EPS 23.1076->23.1562(적정PER 23.57배 유지 가정 시 +1.15) + 적정PER 23.57->23.57배(EPS 23.1562 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 545.854756199774,
          "newFairPrice": 546.2365075215068,
          "changePct": 0.06993642858231959,
          "epsEffect": 0.38175132173290105,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 23.1562->23.1724(적정PER 23.57배 유지 가정 시 +0.38) + 적정PER 23.57->23.57배(EPS 23.1724 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "INTC": {
      "ticker": "INTC",
      "asOf": "2026-12-16",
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
      "currentPrice": 51.31999969482422,
      "fairPrice": 45.99774724194932,
      "ratio": 1.1157068067894655,
      "bandAggressiveLe": 36.79819779355946,
      "bandDcaHigh": 41.39797251775439,
      "bandFairHigh": 50.59752196614426,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 1.882025479452055,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "fairHistProxy": 22.88908790517632,
        "proxyPer": 12.1619436904969,
        "trailingPer": 11.656726240621182,
        "modelSplitEligible": true,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "fairAltExCappedGrowth": 35.534730100336986,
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
          "fairPrice": 35.534730100336986,
          "per": 18.88111,
          "eps": 1.882025479452055,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 56.46076438356165,
          "per": 30.0,
          "eps": 1.882025479452055,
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
          "date": "2026-12-12",
          "prevFairPrice": 46.58265659539657,
          "newFairPrice": 46.50952710681534,
          "changePct": -0.15698866042873394,
          "epsEffect": -0.0731294885812311,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 1.9060->1.9030(적정PER 24.44배 유지 가정 시 -0.07) + 적정PER 24.44->24.44배(EPS 1.9030 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 46.50952710681534,
          "newFairPrice": 46.141157053042605,
          "changePct": -0.792031389454305,
          "epsEffect": -0.36837005377273646,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 1.9030->1.8879(적정PER 24.44배 유지 가정 시 -0.37) + 적정PER 24.44->24.44배(EPS 1.8879 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 46.141157053042605,
          "newFairPrice": 45.99774724194932,
          "changePct": -0.3108067076177243,
          "epsEffect": -0.14340981109328604,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 1.8879->1.8820(적정PER 24.44배 유지 가정 시 -0.14) + 적정PER 24.44->24.44배(EPS 1.8820 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "QCOM": {
      "ticker": "QCOM",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "lastQuarter": "2026-09-27",
        "approvedThrough": "2026-06-28",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 145.97999572753906,
      "fairPrice": 172.96491400784245,
      "ratio": 0.8439861723685772,
      "bandAggressiveLe": 138.37193120627396,
      "bandDcaHigh": 155.6684226070582,
      "bandFairHigh": 190.2614054086267,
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
      "epsUsedForCandidates": 10.154843698630136,
      "ttmEps": 12.7,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.051116592165624,
        "peTTM": 12.1134,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": -5.109318171924215,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 213.01183860992714,
        "fairHistProxy": 135.29130100929885,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 1.2506347095931372,
        "candSpread": 1.600028822860631,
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
          "fairPrice": 172.96491400784245,
          "per": 17.03275,
          "eps": 10.154843698630136,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 133.13000088904107,
          "per": 13.109999999999998,
          "eps": 10.154843698630136,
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
          "date": "2026-12-12",
          "prevFairPrice": 172.37699247616436,
          "newFairPrice": 172.4945767825,
          "changePct": 0.06821345740319074,
          "epsEffect": 0.11758430633563335,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 10.1203->10.1272(적정PER 17.03배 유지 가정 시 +0.12) + 적정PER 17.03->17.03배(EPS 10.1272 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 172.4945767825,
          "newFairPrice": 172.84732970150682,
          "changePct": 0.20450087509221904,
          "epsEffect": 0.3527529190068396,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 10.1272->10.1479(적정PER 17.03배 유지 가정 시 +0.35) + 적정PER 17.03->17.03배(EPS 10.1479 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 172.84732970150682,
          "newFairPrice": 172.96491400784245,
          "changePct": 0.06802784083427156,
          "epsEffect": 0.11758430633563335,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 10.1479->10.1548(적정PER 17.03배 유지 가정 시 +0.12) + 적정PER 17.03->17.03배(EPS 10.1548 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ARM": {
      "ticker": "ARM",
      "asOf": "2026-12-16",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "신규 추격 금지",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 156.44000244140625,
      "fairPrice": 85.5943109589041,
      "ratio": 1.8276915917521304,
      "bandAggressiveLe": 68.47544876712328,
      "bandDcaHigh": 77.0348798630137,
      "bandFairHigh": 94.15374205479452,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 부족(2개 미만)",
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 2.8531436986301366,
      "ttmEps": 0.87,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 0.8996083474349389,
        "peTTM": 173.8979,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": 3.403258325855041,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.3049268077236026,
        "candSpread": null,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 30.0,
      "fairPriceBasis": "적정가 후보 1개(growth_per_peg)만 사용",
      "fairPriceCandidates": [
        {
          "candidate": "growth_per_peg",
          "fairPrice": 85.5943109589041,
          "per": 30.0,
          "eps": 2.8531436986301366,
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
          "date": "2026-12-12",
          "prevFairPrice": 85.31518767123288,
          "newFairPrice": 85.38349232876712,
          "changePct": 0.08006154519340411,
          "epsEffect": 0.06830465753424608,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 2.8438->2.8461(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8461 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 85.38349232876712,
          "newFairPrice": 85.52624630136987,
          "changePct": 0.16719153633711395,
          "epsEffect": 0.14275397260274936,
          "perEffect": -1.0128342171044583e-14,
          "otherEffect": 0.0,
          "note": "EPS 2.8461->2.8509(적정PER 30.00배 유지 가정 시 +0.14) + 적정PER 30.00->30.00배(EPS 2.8509 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 85.52624630136987,
          "newFairPrice": 85.5943109589041,
          "changePct": 0.07958335654577457,
          "epsEffect": 0.06806465753422584,
          "perEffect": 1.013640264570674e-14,
          "otherEffect": 0.0,
          "note": "EPS 2.8509->2.8531(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8531 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ANET": {
      "ticker": "ANET",
      "asOf": "2026-12-16",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 190.47999572753906,
      "fairPrice": 178.156470967636,
      "ratio": 1.0691724790739807,
      "bandAggressiveLe": 142.52517677410881,
      "bandDcaHigh": 160.3408238708724,
      "bandFairHigh": 195.97211806439964,
      "modelCheckNeeded": false,
      "confidence": "높음",
      "confidenceNote": "적정가 후보 모두 중앙값 ±1% 안",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "NTM PER 43.3배(기준 40 초과); 당해 회계연도 예상 EPS 성장률 46.9% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 47.64727228338068,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": null,
        "sectorPerValidPeers": 2,
        "sectorPerEpsBasis": null,
        "growthPerPeg": 30.0,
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
            "per": 19.938763954122813
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 5.968836301369864,
      "ttmEps": 3.7199999999999998,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 3.7795299740770245,
        "peTTM": 50.3978,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": 1.6002681203501234,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 177.2478528941761,
        "fairHistProxy": 164.8635748865118,
        "proxyPer": 27.620723129678588,
        "trailingPer": 47.64727228338068,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.0102525143026966,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "10-Q 2026-11-04",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": "2026-11-03",
        "earningsReleaseAtUtc": "2026-11-04T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.6232370619958617,
        "candSpread": 1.0102525143026966,
        "fairAltExCappedGrowth": 177.2478528941761,
        "fairAltGapPct": -0.5100112662340339,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 29.847772995005514,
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
          "fairPrice": 179.06508904109592,
          "per": 30.0,
          "eps": 5.968836301369864,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.59배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 177.81444425530725,
          "newFairPrice": 177.8826683648963,
          "changePct": 0.03836814825407679,
          "epsEffect": 0.1360148189460362,
          "perEffect": -0.06779070935699455,
          "otherEffect": 0.0,
          "note": "EPS 5.9460->5.9506(적정PER 29.90배 유지 가정 시 +0.14) + 적정PER 29.90->29.89배(EPS 5.9506 유지 가정 시 -0.07)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 177.8826683648963,
          "newFairPrice": 178.08824726900588,
          "changePct": 0.11556994618940385,
          "epsEffect": 0.4096957142440933,
          "perEffect": -0.20411681013449812,
          "otherEffect": 0.0,
          "note": "EPS 5.9506->5.9643(적정PER 29.89배 유지 가정 시 +0.41) + 적정PER 29.89->29.86배(EPS 5.9643 유지 가정 시 -0.20)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 178.08824726900588,
          "newFairPrice": 178.156470967636,
          "changePct": 0.03830892811645314,
          "epsEffect": 0.13580652934745016,
          "perEffect": -0.06758283071731831,
          "otherEffect": 0.0,
          "note": "EPS 5.9643->5.9688(적정PER 29.86배 유지 가정 시 +0.14) + 적정PER 29.86->29.85배(EPS 5.9688 유지 가정 시 -0.07)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ETN": {
      "ticker": "ETN",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "적극 모아가기",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "적극 모아가기",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "적극 모아가기",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 적극 모아가기 · Finnhub 쪽 결과 적극 모아가기"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 306.3399963378906,
      "fairPrice": 413.0281295626611,
      "ratio": 0.7416928156013533,
      "bandAggressiveLe": 330.4225036501289,
      "bandDcaHigh": 371.725316606395,
      "bandFairHigh": 454.33094251892726,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±26%",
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
        "growthPerPeg": 25.252501499999997,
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
            "per": 49.2054089962544
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.355929315068494,
      "ttmEps": 10.01,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.447036470664678,
        "peTTM": 32.4271,
        "finnhubUpdated": "2026-12-15 10:51",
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
        "gapPct": -5.624011282071151,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 305.09906198601976,
        "fairHistProxy": 414.61421236307353,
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
        "earningsReleaseDate": "2026-11-03",
        "earningsReleaseAtUtc": "2026-11-04T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.61201047077025,
        "candSpread": 1.4420296858530812,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.252501499999997,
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
          "fairPrice": 439.96190450976985,
          "per": 26.89923,
          "eps": 16.355929315068494,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 413.0281295626611,
          "per": 25.252501499999997,
          "eps": 16.355929315068494,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 412.0974849419697,
          "newFairPrice": 412.283613866108,
          "changePct": 0.045166236373539635,
          "epsEffect": 0.18612892413828977,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 16.3191->16.3264(적정PER 25.25배 유지 가정 시 +0.19) + 적정PER 25.25->25.25배(EPS 16.3264 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 412.283613866108,
          "newFairPrice": 412.8420006385228,
          "changePct": 0.13543753708245418,
          "epsEffect": 0.5583867724147796,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 16.3264->16.3486(적정PER 25.25배 유지 가정 시 +0.56) + 적정PER 25.25->25.25배(EPS 16.3486 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 412.8420006385228,
          "newFairPrice": 413.0281295626611,
          "changePct": 0.045084783973148405,
          "epsEffect": 0.18612892413828977,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 16.3486->16.3559(적정PER 25.25배 유지 가정 시 +0.19) + 적정PER 25.25->25.25배(EPS 16.3559 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "HUBB": {
      "ticker": "HUBB",
      "asOf": "2026-12-16",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "guard_off",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-10-28",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-10-28, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "분기 합 쪽 결과",
        "altAction": "분할매수",
        "chosenAction": "관망(적정가 근처)",
        "lastQuarter": null,
        "approvedThrough": null,
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "alt",
        "ceiling": null,
        "ceilingText": "분기 합 쪽 결과 분할매수 · 직전 확정 세션(2026-12-14) 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 411.9200134277344,
      "fairPrice": 440.8243069954278,
      "ratio": 0.9344312618224266,
      "bandAggressiveLe": 352.65944559634227,
      "bandDcaHigh": 396.741876295885,
      "bandFairHigh": 484.9067376949706,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±40%",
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
        "growthPerPeg": 18.6675,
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
            "per": 49.2054089962544
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 22.92431095890411,
      "ttmEps": 16.41763139356696,
      "ttmEpsSelection": {
        "rule": "finnhub_peTTM",
        "finnhub": 16.41763139356696,
        "peTTM": 25.0901,
        "finnhubUpdated": "2026-12-15 10:51",
        "source": "finnhub_peTTM(SEC 검증 분기 합이 판정을 바꿈 - 승인 기록 없음/분기 바뀜, 승인 대기)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 440.8243069954278,
        "fairHistProxy": 493.72287930436755,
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
        "valuationActualPeriodEnd": null,
        "valuationPeriods": null,
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": null
      },
      "diag": {
        "epsTtmNtmRatio": 0.7161668423970725,
        "candSpread": 1.440965849738851,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 19.229555374016847,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 440.8243069954278,
          "per": 26.85066416877645,
          "eps": 16.41763139356696,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 616.6463130750822,
          "per": 26.89923,
          "eps": 22.92431095890411,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 427.93957482534245,
          "per": 18.6675,
          "eps": 22.92431095890411,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-10-27",
          "prevFairPrice": 463.5578389736268,
          "newFairPrice": 453.5077178106343,
          "changePct": -2.16804038633986,
          "epsEffect": 0.4274922783629455,
          "perEffect": -10.477613441355473,
          "otherEffect": 0.0,
          "note": "EPS 22.5749->22.5957(적정PER 20.53배 유지 가정 시 +0.43) + 적정PER 20.53->20.07배(EPS 22.5957 유지 가정 시 -10.48)",
          "ruleChange": null
        },
        {
          "date": "2026-10-29",
          "prevFairPrice": 453.5077178106343,
          "newFairPrice": 458.0723307193263,
          "changePct": 1.0065127294257024,
          "epsEffect": 0.9837325624101527,
          "perEffect": 3.5808803462818743,
          "otherEffect": 0.0,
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
          "otherEffect": 0.0,
          "note": "EPS 22.6447->22.9243(적정PER 20.23배 유지 가정 시 +5.66) + 적정PER 20.23->19.23배(EPS 22.9243 유지 가정 시 -22.90)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "VRT": {
      "ticker": "VRT",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "적극 모아가기",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "적극 모아가기",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 적극 모아가기 · Finnhub 쪽 결과 적극 모아가기"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 168.22000122070312,
      "fairPrice": 254.17990340515314,
      "ratio": 0.6618147185010407,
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
        "growthPerPeg": 30.0,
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
            "per": 49.2054089962544
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.801440410958904,
      "ttmEps": 5.35,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 5.848953649274987,
        "peTTM": 28.7607,
        "finnhubUpdated": "2026-12-15 10:51",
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
        "gapPct": 9.326236435046509,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 254.17990340515314,
        "fairHistProxy": 347.16776557822686,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.5458381396695747,
        "candSpread": 1.272702898538428,
        "fairAltExCappedGrowth": 242.60914029971354,
        "fairAltGapPct": -4.552194312150726,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.932913199263737,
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
          "fairPrice": 231.03837719427398,
          "per": 23.57188,
          "eps": 9.801440410958904,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 294.04321232876714,
          "per": 30.0,
          "eps": 9.801440410958904,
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
          "otherEffect": 0.0,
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
          "otherEffect": 0.0,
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
          "otherEffect": 0.0,
          "note": "EPS 9.7276->9.7350(적정PER 29.27배 유지 가정 시 +0.22) + 적정PER 29.27->26.11배(EPS 9.7350 유지 가정 시 -30.79)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MOD": {
      "ticker": "MOD",
      "asOf": "2026-12-16",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 253.1999969482422,
      "fairPrice": 244.628611043926,
      "ratio": 1.0350383623065949,
      "bandAggressiveLe": 195.7028888351408,
      "bandDcaHigh": 220.1657499395334,
      "bandFairHigh": 269.09147214831864,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 9.132724520547946,
      "ttmEps": 2.39,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 2.430154619532437,
        "peTTM": 104.1909,
        "finnhubUpdated": "2026-12-15 10:51",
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
        "gapPct": 1.680109603867641,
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
        "earningsReleaseDate": "2026-11-03",
        "earningsReleaseAtUtc": "2026-11-04T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.2616962763546277,
        "candSpread": 1.2727028985384279,
        "fairAltExCappedGrowth": 215.2754864714137,
        "fairAltGapPct": -11.999056221286242,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 0개년 <5년) - corporate_events.json 기업분할/분리상장(2026-10-01) 이전 회계연도 8개 제외 - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 26.785939999999997,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "sector_per",
          "fairPrice": 215.2754864714137,
          "per": 23.57188,
          "eps": 9.132724520547946,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 273.98173561643836,
          "per": 30.0,
          "eps": 9.132724520547946,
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
          "date": "2026-12-12",
          "prevFairPrice": 240.51092957485207,
          "newFairPrice": 240.903448538028,
          "changePct": 0.16320213134170958,
          "epsEffect": 0.3925189631759037,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 8.9790->8.9937(적정PER 26.79배 유지 가정 시 +0.39) + 적정PER 26.79->26.79배(EPS 8.9937 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 240.903448538028,
          "newFairPrice": 244.2566167155425,
          "changePct": 1.3919137305272689,
          "epsEffect": 3.3531681775145232,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 8.9937->9.1188(적정PER 26.79배 유지 가정 시 +3.35) + 적정PER 26.79->26.79배(EPS 9.1188 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 244.2566167155425,
          "newFairPrice": 244.628611043926,
          "changePct": 0.15229652051421846,
          "epsEffect": 0.37199432838354074,
          "perEffect": -3.2445955328867433e-14,
          "otherEffect": 0.0,
          "note": "EPS 9.1188->9.1327(적정PER 26.79배 유지 가정 시 +0.37) + 적정PER 26.79->26.79배(EPS 9.1327 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PWR": {
      "ticker": "PWR",
      "asOf": "2026-12-16",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "신규 추격 금지",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "신규 추격 금지",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 581.3099975585938,
      "fairPrice": 476.4864067382812,
      "ratio": 1.2199928252683372,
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
        "sectorPer": 18.432386649437937,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 18.432386649437937,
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
            "per": 18.432386649437937
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 21.585926164383565,
      "ttmEps": 11.04,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 10.888565003570028,
        "peTTM": 53.3872,
        "finnhubUpdated": "2026-12-15 10:51",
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
        "gapPct": -1.3716938082424912,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 476.4864067382812,
        "fairHistProxy": 745.4946906801935,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.5114443510983477,
        "candSpread": 1.6275700250089316,
        "fairAltExCappedGrowth": 437.1832719932089,
        "fairAltGapPct": -8.248532211887472,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 22.073938505565547,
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
          "fairPrice": 397.8801372481367,
          "per": 18.432386649437937,
          "eps": 21.585926164383565,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 647.5777849315069,
          "per": 30.0,
          "eps": 21.585926164383565,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.34배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-10-28",
          "prevFairPrice": 406.9705253875068,
          "newFairPrice": 407.74198015388055,
          "changePct": 0.18956035345290984,
          "epsEffect": 0.7714547663737414,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 19.3396->19.3763(적정PER 21.04배 유지 가정 시 +0.77) + 적정PER 21.04->21.04배(EPS 19.3763 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-10-29",
          "prevFairPrice": 407.74198015388055,
          "newFairPrice": 407.9253739010761,
          "changePct": 0.04497789193213665,
          "epsEffect": 0.18339374719552945,
          "perEffect": 0.0,
          "otherEffect": 0.0,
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
          "otherEffect": 0.0,
          "note": "EPS 19.3850->19.3937(적정PER 21.04배 유지 가정 시 +0.18) + 적정PER 21.04->24.57배(EPS 19.3937 유지 가정 시 +68.38)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "EME": {
      "ticker": "EME",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 638.1599731445312,
      "fairPrice": 791.9233791204796,
      "ratio": 0.8058355012239694,
      "bandAggressiveLe": 633.5387032963837,
      "bandDcaHigh": 712.7310412084316,
      "bandFairHigh": 871.1157170325276,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±55% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 35.0% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 18.28518526053723,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 19.40473,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 19.40473,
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
            "per": 18.432386649437937
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 40.81084246575343,
      "ttmEps": 34.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 34.95100818483962,
        "peTTM": 18.2587,
        "finnhubUpdated": "2026-12-15 10:51",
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
        "gapPct": 0.9561183848631583,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 633.0331137197988,
        "fairHistProxy": 528.6911635346129,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.8483039777738354,
        "candSpread": 1.9340619747018941,
        "fairAltExCappedGrowth": 712.4782464201392,
        "fairAltGapPct": -10.031921622085871,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 19.40473,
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
          "fairPrice": 791.9233791204796,
          "per": 19.40473,
          "eps": 40.81084246575343,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1224.3252739726029,
          "per": 30.0,
          "eps": 40.81084246575343,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.64배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 790.2945620333727,
          "newFairPrice": 790.620325450794,
          "changePct": 0.04122050600767375,
          "epsEffect": 0.32576341742127973,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 40.7269->40.7437(적정PER 19.40배 유지 가정 시 +0.33) + 적정PER 19.40->19.40배(EPS 40.7437 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 790.620325450794,
          "newFairPrice": 791.5976157030581,
          "changePct": 0.12361056512262752,
          "epsEffect": 0.9772902522641149,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 40.7437->40.7941(적정PER 19.40배 유지 가정 시 +0.98) + 적정PER 19.40->19.40배(EPS 40.7941 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 791.5976157030581,
          "newFairPrice": 791.9233791204796,
          "changePct": 0.04115265268101972,
          "epsEffect": 0.3257634174215555,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 40.7941->40.8108(적정PER 19.40배 유지 가정 시 +0.33) + 적정PER 19.40->19.40배(EPS 40.8108 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "FIX": {
      "ticker": "FIX",
      "asOf": "2026-12-16",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "altAction": "관망(적정가 근처)",
        "chosenAction": "관망(적정가 근처)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 1104.1600341796875,
      "fairPrice": 1225.9929544663946,
      "ratio": 0.9006251056803715,
      "bandAggressiveLe": 980.7943635731158,
      "bandDcaHigh": 1103.3936590197552,
      "bandFairHigh": 1348.5922499130343,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±63% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 76.1% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 25.175573140306934,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 18.432386649437937,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 18.432386649437937,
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
            "per": 18.432386649437937
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 66.5129794520548,
      "ttmEps": 46.32,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 46.34498649221347,
        "peTTM": 23.8248,
        "finnhubUpdated": "2026-12-15 10:51",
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
        "gapPct": 0.05394320426050925,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1166.1325478590172,
        "fairHistProxy": 936.9674220626854,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.6964054291597221,
        "candSpread": 1.7111171343473057,
        "fairAltExCappedGrowth": 1196.0627511627058,
        "fairAltGapPct": -2.441303042945764,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 18.432386649437937,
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
          "fairPrice": 1225.9929544663946,
          "per": 18.432386649437937,
          "eps": 66.5129794520548,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1995.3893835616439,
          "per": 30.0,
          "eps": 66.5129794520548,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.63배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 1238.751210144515,
          "newFairPrice": 1206.3147202550624,
          "changePct": -2.6184830031906454,
          "epsEffect": 0.8356343882084291,
          "perEffect": -33.27212427766088,
          "otherEffect": 0.0,
          "note": "EPS 66.2894->66.3341(적정PER 18.69배 유지 가정 시 +0.84) + 적정PER 18.69->18.19배(EPS 66.3341 유지 가정 시 -33.27)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 1206.3147202550624,
          "newFairPrice": 1224.9498483252771,
          "changePct": 1.544798198788,
          "epsEffect": 2.439614620854175,
          "perEffect": 16.195513449360504,
          "otherEffect": 0.0,
          "note": "EPS 66.3341->66.4683(적정PER 18.19배 유지 가정 시 +2.44) + 적정PER 18.19->18.43배(EPS 66.4683 유지 가정 시 +16.20)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 1224.9498483252771,
          "newFairPrice": 1225.9929544663946,
          "changePct": 0.08515500798205049,
          "epsEffect": 0.8241006115592466,
          "perEffect": 0.21900552955819136,
          "otherEffect": 0.0,
          "note": "EPS 66.4683->66.5130(적정PER 18.43배 유지 가정 시 +0.82) + 적정PER 18.43->18.43배(EPS 66.5130 유지 가정 시 +0.22)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "COHR": {
      "ticker": "COHR",
      "asOf": "2026-12-16",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "관망(적정가 근처)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "관망(적정가 근처)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 관망 · Finnhub 쪽 결과 관망(적정가 근처)"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 251.19000244140625,
      "fairPrice": 272.5179821110243,
      "ratio": 0.9217373492038812,
      "bandAggressiveLe": 218.01438568881946,
      "bandDcaHigh": 245.26618389992188,
      "bandFairHigh": 299.7697803221268,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 12.884613506849314,
      "ttmEps": 4.82,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.802280455955796,
        "peTTM": 52.3064,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": -0.3676253951079622,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 158.4975590165692,
        "fairHistProxy": 278.9894075606338,
        "proxyPer": 21.652912399143847,
        "trailingPer": 32.88331099928821,
        "modelSplitEligible": true,
        "modelSplitRatio": 2.4387656668269004,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.3740896067575285,
        "candSpread": 2.4387656668269004,
        "fairAltExCappedGrowth": 158.4975590165692,
        "fairAltGapPct": -41.839596129110845,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.15065244030462,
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
          "fairPrice": 386.5384052054794,
          "per": 30.0,
          "eps": 12.884613506849314,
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
          "date": "2026-12-12",
          "prevFairPrice": 271.0910025219832,
          "newFairPrice": 271.3120404671887,
          "changePct": 0.08153643726613256,
          "epsEffect": 0.3123472884114277,
          "perEffect": -0.09130934320596748,
          "otherEffect": 0.0,
          "note": "EPS 12.7895->12.8042(적정PER 21.20배 유지 가정 시 +0.31) + 적정PER 21.20->21.19배(EPS 12.8042 유지 가정 시 -0.09)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 271.3120404671887,
          "newFairPrice": 272.2947915630791,
          "changePct": 0.36222170390896125,
          "epsEffect": 1.388251994505301,
          "perEffect": -0.40550089861485966,
          "otherEffect": 0.0,
          "note": "EPS 12.8042->12.8697(적정PER 21.19배 유지 가정 시 +1.39) + 적정PER 21.19->21.16배(EPS 12.8697 유지 가정 시 -0.41)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 272.2947915630791,
          "newFairPrice": 272.5179821110243,
          "changePct": 0.08196651381541029,
          "epsEffect": 0.3148141890356108,
          "perEffect": -0.09162364109043089,
          "otherEffect": 0.0,
          "note": "EPS 12.8697->12.8846(적정PER 21.16배 유지 가정 시 +0.31) + 적정PER 21.16->21.15배(EPS 12.8846 유지 가정 시 -0.09)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LITE": {
      "ticker": "LITE",
      "asOf": "2026-12-16",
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
      "currentPrice": 585.280029296875,
      "fairPrice": 961.6973293150685,
      "ratio": 0.6085906776030229,
      "bandAggressiveLe": 769.3578634520549,
      "bandDcaHigh": 865.5275963835617,
      "bandFairHigh": 1057.8670622465754,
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
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [
          {
            "ticker": "COHR",
            "per": 24.22857195574509
          },
          {
            "ticker": "AAOI",
            "per": 17.8492
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 32.05657764383562,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "fairHistProxy": 978.3667468947513,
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
        "earningsReleaseDate": "2026-11-02",
        "earningsReleaseAtUtc": "2026-11-03T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
      "convertedFairPer": 30.0,
      "fairPriceBasis": "적정가 후보 1개(growth_per_peg)만 사용",
      "fairPriceCandidates": [
        {
          "candidate": "growth_per_peg",
          "fairPrice": 961.6973293150685,
          "per": 30.0,
          "eps": 32.05657764383562,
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
          "date": "2026-12-12",
          "prevFairPrice": 954.1345742465753,
          "newFairPrice": 955.3720972602739,
          "changePct": 0.12970109742389244,
          "epsEffect": 1.2375230136986204,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 31.8045->31.8457(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 31.8457 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 955.3720972602739,
          "newFairPrice": 960.4567463013698,
          "changePct": 0.5322166154608398,
          "epsEffect": 5.084649041095801,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 31.8457->32.0152(적정PER 30.00배 유지 가정 시 +5.08) + 적정PER 30.00->30.00배(EPS 32.0152 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 960.4567463013698,
          "newFairPrice": 961.6973293150685,
          "changePct": 0.1291659430240957,
          "epsEffect": 1.2405830136987817,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 32.0152->32.0566(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 32.0566 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "CEG": {
      "ticker": "CEG",
      "asOf": "2026-12-16",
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
      "currentPrice": 242.27999877929688,
      "fairPrice": 298.07144736103254,
      "ratio": 0.8128252502019776,
      "bandAggressiveLe": 238.45715788882603,
      "bandDcaHigh": 268.2643026249293,
      "bandFairHigh": 327.8785920971358,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±47% (±40% 밖)",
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 13.349695753424658,
      "ttmEps": 12.775583532178718,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.775583532178718,
        "peTTM": 18.9643,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "fairHistTrailing": 298.07144736103254,
        "fairHistProxy": 229.71601969675217,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.9569943591337158,
        "candSpread": 2.5215593322910888,
        "fairAltExCappedGrowth": 228.44905880891355,
        "fairAltGapPct": -23.357617500273477,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 22.327958094817774,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 298.07144736103254,
          "per": 23.331337203522644,
          "eps": 12.775583532178718,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 158.82667025679453,
          "per": 11.8974,
          "eps": 13.349695753424658,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 400.4908726027397,
          "per": 30.0,
          "eps": 13.349695753424658,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.52배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 279.0139338264988,
          "newFairPrice": 280.9834138330519,
          "changePct": 0.70587155972567,
          "epsEffect": 0.060153674258498484,
          "perEffect": 1.909326332294529,
          "otherEffect": 0.0,
          "note": "EPS 13.3388->13.3416(적정PER 20.92배 유지 가정 시 +0.06) + 적정PER 20.92->21.06배(EPS 13.3416 유지 가정 시 +1.91)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 280.9834138330519,
          "newFairPrice": 289.97622415109953,
          "changePct": 3.2004772792001104,
          "epsEffect": 0.12735055197865633,
          "perEffect": 8.865459766068984,
          "otherEffect": 0.0,
          "note": "EPS 13.3416->13.3477(적정PER 21.06배 유지 가정 시 +0.13) + 적정PER 21.06->21.72배(EPS 13.3477 유지 가정 시 +8.87)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 289.97622415109953,
          "newFairPrice": 298.07144736103254,
          "changePct": 2.791685157509599,
          "epsEffect": 0.04378894595416755,
          "perEffect": 8.051434263978875,
          "otherEffect": 0.0,
          "note": "EPS 13.3477->13.3497(적정PER 21.72배 유지 가정 시 +0.04) + 적정PER 21.72->22.33배(EPS 13.3497 유지 가정 시 +8.05)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "VST": {
      "ticker": "VST",
      "asOf": "2026-12-16",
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
      "currentPrice": 129.4199981689453,
      "fairPrice": 131.9580758419333,
      "ratio": 0.980766029992524,
      "bandAggressiveLe": 105.56646067354664,
      "bandDcaHigh": 118.76226825773996,
      "bandFairHigh": 145.15388342612664,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±132% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(2/3: FCF 2년 연속 악화(3.8B→2.5B→1.3B), 부채/자본 3.45); EPS 하향 수정이 상향보다 많음(방향은 보합)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "현금흐름 거부권(2/3: FCF 2년 연속 악화(3.8B→2.5B→1.3B), 부채/자본 3.45)",
        "EPS 하향 수정이 상향보다 많음(방향은 보합)"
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 10.221113698630136,
      "ttmEps": 8.725610372631525,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 8.725610372631525,
        "peTTM": 14.8322,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "fairHistTrailing": 131.9580758419333,
        "fairHistProxy": 125.7856378081565,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.853684894807594,
        "candSpread": 2.5215593322910888,
        "fairAltExCappedGrowth": 126.78137698000774,
        "fairAltGapPct": -3.9229875313781415,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 12.910342232042552,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 131.9580758419333,
          "per": 15.123076805701622,
          "eps": 8.725610372631525,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 121.60467811808218,
          "per": 11.8974,
          "eps": 10.221113698630136,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 306.63341095890405,
          "per": 30.0,
          "eps": 10.221113698630136,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.52배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "⚠ 사업 경고(현금흐름/EPS 하향): 현금흐름 거부권 발동(2/3: FCF 2년 연속 악화(3.8B→2.5B→1.3B), 부채/자본 3.45); EPS 하향 수정이 상향보다 많음(방향은 보합)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 134.0764714618954,
          "newFairPrice": 129.65501271976962,
          "changePct": -3.29771412830056,
          "epsEffect": 0.042170472831798714,
          "perEffect": -4.4636292149576065,
          "otherEffect": 0.0,
          "note": "EPS 10.2051->10.2083(적정PER 13.14배 유지 가정 시 +0.04) + 적정PER 13.14->12.70배(EPS 10.2083 유지 가정 시 -4.46)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 129.65501271976962,
          "newFairPrice": 130.1023838224635,
          "changePct": 0.34504728610903784,
          "epsEffect": 0.12230096679771468,
          "perEffect": 0.3250701358961891,
          "otherEffect": 0.0,
          "note": "EPS 10.2083->10.2179(적정PER 12.70배 유지 가정 시 +0.12) + 적정PER 12.70->12.73배(EPS 10.2179 유지 가정 시 +0.33)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 130.1023838224635,
          "newFairPrice": 131.9580758419333,
          "changePct": 1.4263320662917638,
          "epsEffect": 0.040869103318028586,
          "perEffect": 1.8148229161517528,
          "otherEffect": 0.0,
          "note": "EPS 10.2179->10.2211(적정PER 12.73배 유지 가정 시 +0.04) + 적정PER 12.73->12.91배(EPS 10.2211 유지 가정 시 +1.81)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GEV": {
      "ticker": "GEV",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 1216.3863415341004,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 706.1599731445312,
      "fairPrice": 787.4139,
      "ratio": 0.8968091281402719,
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
        "growthPerPeg": 30.0,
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
        "finnhub": 40.38245837686319,
        "peTTM": 17.4868,
        "finnhubUpdated": "2026-12-15 10:50",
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
        "gapPct": 5.962892618376259,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
          "per": 30.0,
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
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 26.2598->26.3302(적정PER 30.00배 유지 가정 시 +2.11) + 적정PER 30.00->30.00배(EPS 26.3302 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 789.9048,
          "newFairPrice": 787.7925,
          "changePct": -0.2674119716705108,
          "epsEffect": -2.112299999999969,
          "perEffect": 0.0,
          "otherEffect": 0.0,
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
          "otherEffect": 0.0,
          "note": "EPS 26.2598->26.2471(적정PER 30.00배 유지 가정 시 -0.38) + 적정PER 30.00->30.00배(EPS 26.2471 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "BE": {
      "ticker": "BE",
      "asOf": "2026-12-16",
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
      "currentPrice": 178.16000366210938,
      "fairPrice": 158.93582465753425,
      "ratio": 1.120955606113337,
      "bandAggressiveLe": 127.1486597260274,
      "bandDcaHigh": 143.04224219178084,
      "bandFairHigh": 174.8294071232877,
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
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [],
        "excluded": [],
        "note": "비교군 없음(peer_groups.json에 비교군 정의 자체가 없음)"
      },
      "epsUsedForCandidates": 5.2978608219178085,
      "ttmEps": 1.7383346261117971,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.7383346261117971,
        "peTTM": 102.4889,
        "finnhubUpdated": "2026-12-15 10:51",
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.3281201006489494,
        "candSpread": null,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 30.0,
      "fairPriceBasis": "적정가 후보 1개(growth_per_peg)만 사용",
      "fairPriceCandidates": [
        {
          "candidate": "growth_per_peg",
          "fairPrice": 158.93582465753425,
          "per": 30.0,
          "eps": 5.2978608219178085,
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
          "date": "2026-12-12",
          "prevFairPrice": 158.06613287671235,
          "newFairPrice": 158.24007123287672,
          "changePct": 0.11004150794277873,
          "epsEffect": 0.17393835616438483,
          "perEffect": -1.8739388853446892e-14,
          "otherEffect": 0.0,
          "note": "EPS 5.2689->5.2747(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.2747 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 158.24007123287672,
          "newFairPrice": 158.76188630136988,
          "changePct": 0.32976164913704475,
          "epsEffect": 0.5218150684931544,
          "perEffect": 1.880118417116822e-14,
          "otherEffect": 0.0,
          "note": "EPS 5.2747->5.2921(적정PER 30.00배 유지 가정 시 +0.52) + 적정PER 30.00->30.00배(EPS 5.2921 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 158.76188630136988,
          "newFairPrice": 158.93582465753425,
          "changePct": 0.10955926527239163,
          "epsEffect": 0.17393835616438483,
          "perEffect": -1.8821782610408663e-14,
          "otherEffect": 0.0,
          "note": "EPS 5.2921->5.2979(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.2979 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AAPL": {
      "ticker": "AAPL",
      "asOf": "2026-12-16",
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
      "currentPrice": 327.67999267578125,
      "fairPrice": 195.452649886789,
      "ratio": 1.6765185474107493,
      "bandAggressiveLe": 156.36211990943121,
      "bandDcaHigh": 175.9073848981101,
      "bandFairHigh": 214.99791487546793,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±57% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 수정 방향 하향(하향)",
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
      "epsUsedForCandidates": 9.679635397260274,
      "ttmEps": 8.940351979323832,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 8.940351979323832,
        "peTTM": 36.6518,
        "finnhubUpdated": "2026-12-15 10:49",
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
        "fairHistTrailing": 306.15313360085815,
        "fairHistProxy": 272.5740857488023,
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
        "earningsReleaseDate": "2026-11-02",
        "earningsReleaseAtUtc": "2026-11-03T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.9236248693679425,
        "candSpread": 2.4222539089973254,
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
          "fairPrice": 306.15313360085815,
          "per": 34.243968728400425,
          "eps": 8.940351979323832,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 195.452649886789,
          "per": 20.192149999999998,
          "eps": 9.679635397260274,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 126.39184210361665,
          "per": 13.057500300000001,
          "eps": 9.679635397260274,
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
          "date": "2026-12-12",
          "prevFairPrice": 195.13049934680274,
          "newFairPrice": 195.19492945479996,
          "changePct": 0.033018983814885036,
          "epsEffect": 0.06443010799725189,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 9.6637->9.6669(적정PER 20.19배 유지 가정 시 +0.06) + 적정PER 20.19->20.19배(EPS 9.6669 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 195.19492945479996,
          "newFairPrice": 195.38821977879178,
          "changePct": 0.09902425464211484,
          "epsEffect": 0.19329032399179155,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 9.6669->9.6764(적정PER 20.19배 유지 가정 시 +0.19) + 적정PER 20.19->20.19배(EPS 9.6764 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 195.38821977879178,
          "newFairPrice": 195.452649886789,
          "changePct": 0.032975431205714195,
          "epsEffect": 0.06443010799725189,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 9.6764->9.6796(적정PER 20.19배 유지 가정 시 +0.06) + 적정PER 20.19->20.19배(EPS 9.6796 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MSFT": {
      "ticker": "MSFT",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "적극 모아가기",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "적극 모아가기",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "적극 모아가기",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 적극 모아가기 · Finnhub 쪽 결과 적극 모아가기"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 422.2799987792969,
      "fairPrice": 611.6943362012835,
      "ratio": 0.6903447911610904,
      "bandAggressiveLe": 489.3554689610268,
      "bandDcaHigh": 550.5249025811552,
      "bandFairHigh": 672.8637698214119,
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
      "epsUsedForCandidates": 22.01923575342466,
      "ttmEps": 19.16,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 18.436712703697424,
        "peTTM": 22.9043,
        "finnhubUpdated": "2026-12-15 10:49",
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
        "gapPct": -3.77498588884434,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 674.0440665000726,
        "fairHistProxy": 618.1358374308799,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.8701482746520863,
        "candSpread": 1.5160149528967108,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 27.7799985,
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
          "fairPrice": 444.6157112185137,
          "per": 20.192149999999998,
          "eps": 22.01923575342466,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 611.6943362012835,
          "per": 27.779998500000005,
          "eps": 22.01923575342466,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 1.74배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 610.1038361501774,
          "newFairPrice": 610.4219361603986,
          "changePct": 0.052138667448552244,
          "epsEffect": 0.31810001022123785,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 21.9620->21.9734(적정PER 27.78배 유지 가정 시 +0.32) + 적정PER 27.78->27.78배(EPS 21.9734 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 610.4219361603986,
          "newFairPrice": 611.3762361910623,
          "changePct": 0.15633449162497964,
          "epsEffect": 0.9543000306637136,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 21.9734->22.0078(적정PER 27.78배 유지 가정 시 +0.95) + 적정PER 27.78->27.78배(EPS 22.0078 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 611.3762361910623,
          "newFairPrice": 611.6943362012835,
          "changePct": 0.05203015612824557,
          "epsEffect": 0.31810001022123785,
          "perEffect": -7.822804005792484e-14,
          "otherEffect": 0.0,
          "note": "EPS 22.0078->22.0192(적정PER 27.78배 유지 가정 시 +0.32) + 적정PER 27.78->27.78배(EPS 22.0192 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": true,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 262.57000732421875,
      "fairPrice": 344.42794522400004,
      "ratio": 0.7623365379178375,
      "bandAggressiveLe": 275.54235617920006,
      "bandDcaHigh": 309.98515070160005,
      "bandFairHigh": 378.8707397464001,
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
        "growthPerPeg": 30.0,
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
      "epsUsedForCandidates": 14.88784,
      "ttmEps": 10.950000000000001,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 18.695175960086207,
        "peTTM": 14.0448,
        "finnhubUpdated": "2026-12-15 10:49",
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
        "gapPct": -2.4260127344143734,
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
        "fairHistProxy": 258.6669659138391,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.7354995754924825,
        "candSpread": 1.69356354610734,
        "fairAltExCappedGrowth": 304.0765180200516,
        "fairAltGapPct": -11.715491661893385,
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
          "fairPrice": 344.42794522400004,
          "per": 23.13485,
          "eps": 14.88784,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 446.6352,
          "per": 30.0,
          "eps": 14.88784,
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
          "date": "2026-12-09",
          "prevFairPrice": 344.641711238,
          "newFairPrice": 344.5304326095,
          "changePct": -0.03228820681637841,
          "epsEffect": -0.11127862850002011,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 14.8971->14.8923(적정PER 23.13배 유지 가정 시 -0.11) + 적정PER 23.13->23.13배(EPS 14.8923 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-10",
          "prevFairPrice": 344.5304326095,
          "newFairPrice": 344.4684312115,
          "changePct": -0.017995913316104863,
          "epsEffect": -0.062001397999995225,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 14.8923->14.8896(적정PER 23.13배 유지 가정 시 -0.06) + 적정PER 23.13->23.13배(EPS 14.8896 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-12",
          "prevFairPrice": 344.4684312115,
          "newFairPrice": 344.42794522400004,
          "changePct": -0.011753177891384432,
          "epsEffect": -0.04048598749998784,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 14.8896->14.8878(적정PER 23.13배 유지 가정 시 -0.04) + 적정PER 23.13->23.13배(EPS 14.8878 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "META": {
      "ticker": "META",
      "asOf": "2026-12-16",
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
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 657.719970703125,
      "fairPrice": 775.8355644950481,
      "ratio": 0.8477569227329782,
      "bandAggressiveLe": 620.6684515960385,
      "bandDcaHigh": 698.2520080455432,
      "bandFairHigh": 853.4191209445529,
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
        "growthPerPeg": 29.8275,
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
      "epsUsedForCandidates": 33.53536178082192,
      "ttmEps": 29.33,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 28.190334514993744,
        "peTTM": 23.3314,
        "finnhubUpdated": "2026-12-15 10:49",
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
        "gapPct": -3.885664797157362,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 716.4230703715406,
        "fairHistProxy": 665.251964187326,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.8745991825492435,
        "candSpread": 1.3962085321997209,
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
          "fairPrice": 775.8355644950481,
          "per": 23.13485,
          "eps": 33.53536178082192,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1000.2760035174659,
          "per": 29.8275,
          "eps": 33.53536178082192,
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
          "date": "2026-12-12",
          "prevFairPrice": 774.3345120438973,
          "newFairPrice": 774.6347225341274,
          "changePct": 0.03877012913160841,
          "epsEffect": 0.30021049023002,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 33.4705->33.4835(적정PER 23.13배 유지 가정 시 +0.30) + 적정PER 23.13->23.13배(EPS 33.4835 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 774.6347225341274,
          "newFairPrice": 775.5353540048177,
          "changePct": 0.11626531118357344,
          "epsEffect": 0.9006314706903887,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 33.4835->33.5224(적정PER 23.13배 유지 가정 시 +0.90) + 적정PER 23.13->23.13배(EPS 33.5224 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 775.5353540048177,
          "newFairPrice": 775.8355644950481,
          "changePct": 0.03871009731279188,
          "epsEffect": 0.3002104902303488,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 33.5224->33.5354(적정PER 23.13배 유지 가정 시 +0.30) + 적정PER 23.13->23.13배(EPS 33.5354 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AMZN": {
      "ticker": "AMZN",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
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
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 433.9665680112066,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 250.8699951171875,
      "fairPrice": 320.71709999999996,
      "ratio": 0.7822158379368843,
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
        "growthPerPeg": 30.0,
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
        "finnhub": 12.38931473399481,
        "peTTM": 20.2489,
        "finnhubUpdated": "2026-12-15 10:49",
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
        "gapPct": 0.15614174611811027,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
      "convertedFairPer": 30.0,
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
          "per": 30.0,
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
          "otherEffect": 0.0,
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
          "otherEffect": 0.0,
          "note": "EPS 10.6917->10.6921(적정PER 30.00배 유지 가정 시 +0.01) + 적정PER 30.00->30.00배(EPS 10.6921 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 320.7627,
          "newFairPrice": 320.71709999999996,
          "changePct": -0.014216116774187222,
          "epsEffect": -0.04560000000003228,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 10.6921->10.6906(적정PER 30.00배 유지 가정 시 -0.05) + 적정PER 30.00->30.00배(EPS 10.6906 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ORCL": {
      "ticker": "ORCL",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.49배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.49배)",
      "actionCapReason": "cashflow_veto_cap",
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
      "currentPrice": 108.31999969482422,
      "fairPrice": 220.16195947106576,
      "ratio": 0.4920014336493944,
      "bandAggressiveLe": 176.12956757685262,
      "bandDcaHigh": 198.14576352395918,
      "bandFairHigh": 242.17815541817234,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음 / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(3/3: FCF 2년 연속 악화(11.8B→-0.4B→-23.7B), 부채/자본 2.01, 발행주식수 +5.1%(3개분기))",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "현금흐름 거부권(3/3: FCF 2년 연속 악화(11.8B→-0.4B→-23.7B), 부채/자본 2.01, 발행주식수 +5.1%(3개분기))"
      ],
      "stockType": "기타",
      "stockTypeReason": "경기순환형·이익훼손형·고성장형 조건 모두 미해당",
      "candidates": {
        "historicalPer": 34.508144117721905,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 16.941061430780216,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 16.941061430780216,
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
            "per": 19.73383286156043
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.726304246575342,
      "ttmEps": 6.38,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 6.781146490470224,
        "peTTM": 15.9737,
        "finnhubUpdated": "2026-12-15 10:49",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-11-30",
          "2026-02-28",
          "2026-05-31",
          "2026-08-31"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 6.38,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-08-31)",
          "역산 주식수 일관(±3.0%)",
          "공시 주식수 대조 -0.8%"
        ],
        "gapPct": 6.287562546555248,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 220.16195947106576,
        "fairHistProxy": 276.1569691359668,
        "proxyPer": 28.39279567397888,
        "trailingPer": 34.508144117721905,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-12-31",
        "latestOfficialSource": "8-K(실적) 2026-12-14",
        "valuationActualPeriodEnd": "2026-08-31",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": "2026-12-14",
        "earningsReleaseAtUtc": "2026-12-15T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
        "periodCompareMethod": "fallback_45d",
        "pendingReflection": true,
        "consensusPreRelease": true,
        "actualComponents": {
          "periodEnd": "2026-08-31",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6559531594178143,
        "candSpread": 1.7708453583370518,
        "fairAltExCappedGrowth": 192.46793860337857,
        "fairAltGapPct": -12.578930953476908,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 22.635726159664948,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 220.16195947106576,
          "per": 34.508144117721905,
          "eps": 6.38,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 164.77391773569136,
          "per": 16.941061430780216,
          "eps": 9.726304246575342,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 291.78912739726024,
          "per": 30.0,
          "eps": 9.726304246575342,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.04배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "⚠ 사업 경고(현금흐름/EPS 하향): 현금흐름 거부권 발동(3/3: FCF 2년 연속 악화(11.8B→-0.4B→-23.7B), 부채/자본 2.01, 발행주식수 +5.1%(3개분기))"
      ],
      "recentChanges": [
        {
          "date": "2026-10-20",
          "prevFairPrice": 247.85260047617425,
          "newFairPrice": 249.1576057386983,
          "changePct": 0.5265247409213674,
          "epsEffect": null,
          "perEffect": null,
          "otherEffect": 1.3050052625240482,
          "note": "기타(종목유형 변경: None -> 기타)",
          "ruleChange": null
        },
        {
          "date": "2026-10-24",
          "prevFairPrice": 249.1576057386983,
          "newFairPrice": 215.2919446663169,
          "changePct": -13.59206393558689,
          "epsEffect": 0.8251100415335597,
          "perEffect": -34.690771113914934,
          "otherEffect": 0.0,
          "note": "EPS 9.2497->9.2804(적정PER 26.94배 유지 가정 시 +0.83) + 적정PER 26.94->23.20배(EPS 9.2804 유지 가정 시 -34.69)",
          "ruleChange": null
        },
        {
          "date": "2026-10-27",
          "prevFairPrice": 215.2919446663169,
          "newFairPrice": 220.16195947106576,
          "changePct": 2.2620515655134854,
          "epsEffect": 0.5432642675972188,
          "perEffect": 4.326750537151603,
          "otherEffect": 0.0,
          "note": "EPS 9.2804->9.3038(적정PER 23.20배 유지 가정 시 +0.54) + 적정PER 23.20->23.66배(EPS 9.3038 유지 가정 시 +4.33)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "CRM": {
      "ticker": "CRM",
      "asOf": "2026-12-16",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.42배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.42배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.43배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.43배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.43배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.42배)",
        "chosenAction": "분할매수 · 모델 점검 필요(현재가/적정가 0.42배)",
        "lastQuarter": "2026-10-31",
        "approvedThrough": "2026-07-31",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 2,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 분할매수 · Finnhub 쪽 결과 분할매수"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 161.10000610351562,
      "fairPrice": 380.67479409155175,
      "ratio": 0.42319588426643057,
      "bandAggressiveLe": 304.5398352732414,
      "bandDcaHigh": 342.6073146823966,
      "bandFairHigh": 418.742273500707,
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
        "sectorPer": 16.870531430780215,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 23.422498500000003,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 16.870531430780215,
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
            "per": 19.73383286156043
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.252527205479453,
      "ttmEps": 11.25,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 11.819776378314682,
        "peTTM": 13.6297,
        "finnhubUpdated": "2026-12-15 10:49",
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
        "gapPct": 5.0646789183527385,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 591.8857501008523,
        "fairHistProxy": 694.2346713371924,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.6922000411238889,
        "candSpread": 2.1586797586020414,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 23.422498500000003,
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
          "fairPrice": 274.1887710496516,
          "per": 16.870531430780215,
          "eps": 16.252527205479453,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 380.67479409155175,
          "per": 23.422498500000003,
          "eps": 16.252527205479453,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 3.12배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 380.3195417280822,
          "newFairPrice": 380.66876546917814,
          "changePct": 0.09182376995648565,
          "epsEffect": -0.016686639041075327,
          "perEffect": 0.36591038013700017,
          "otherEffect": 0.0,
          "note": "EPS 16.2634->16.2627(적정PER 23.39배 유지 가정 시 -0.02) + 적정PER 23.39->23.41배(EPS 16.2627 유지 가정 시 +0.37)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 380.66876546917814,
          "newFairPrice": 380.7509768909195,
          "changePct": 0.021596576656358012,
          "epsEffect": -0.16160089089041213,
          "perEffect": 0.2438123126317528,
          "otherEffect": 0.0,
          "note": "EPS 16.2627->16.2558(적정PER 23.41배 유지 가정 시 -0.16) + 적정PER 23.41->23.42배(EPS 16.2558 유지 가정 시 +0.24)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 380.7509768909195,
          "newFairPrice": 380.67479409155175,
          "changePct": -0.02000856307443763,
          "epsEffect": -0.07618279936775307,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 16.2558->16.2525(적정PER 23.42배 유지 가정 시 -0.08) + 적정PER 23.42->23.42배(EPS 16.2525 유지 가정 시 +0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PLTR": {
      "ticker": "PLTR",
      "asOf": "2026-12-16",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.34배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.34배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "pendingEpsHoldPrevAction": null,
      "pendingEpsHold": {
        "kind": "pending_last_quarter",
        "engineSession": "2026-12-15",
        "baseSession": "2026-12-14",
        "baseAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.32배)",
        "baseFrom": "verdict_log",
        "baseMismatch": false,
        "baseTtmSourceStatus": "확인",
        "baseEvidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)",
        "baseNote": null,
        "baseUnconfirmed": null,
        "baseVerdictLog": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.32배)",
            "source": "verdict_log.csv",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "baseFairPeHistory": {
          "confirmed": {
            "session": "2026-12-14",
            "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.32배)",
            "source": "fair_pe_history.json",
            "ttmSourceStatus": "확인",
            "evidence": "ttm_eps_rule_compare_history(2026-12-14, applied=on)"
          },
          "unconfirmed": null
        },
        "altLabel": "Finnhub 쪽 결과",
        "altAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.34배)",
        "chosenAction": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.34배)",
        "lastQuarter": "2026-09-30",
        "approvedThrough": "2026-06-30",
        "note": null,
        "failReason": null,
        "cause": "상향 아님",
        "ceilingRank": 0,
        "ceilingFrom": "base",
        "ceiling": null,
        "ceilingText": "직전 확정 세션(2026-12-14, verdict_log) 행동 신규 추격 금지 · Finnhub 쪽 결과 신규 추격 금지"
      },
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 177.9600067138672,
      "fairPrice": 75.92502739726028,
      "ratio": 2.3438912413258977,
      "bandAggressiveLe": 60.74002191780823,
      "bandDcaHigh": 68.33252465753425,
      "bandFairHigh": 83.51753013698631,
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
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [
          {
            "ticker": "NOW",
            "per": 19.73383286156043
          }
        ],
        "excluded": [
          {
            "ticker": "SNOW",
            "reason": "NTM PER 126.3배 >80배 제외"
          },
          {
            "ticker": "DDOG",
            "reason": "NTM PER 80.2배 >80배 제외"
          }
        ],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 2.530834246575343,
      "ttmEps": 1.43,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.540688571701988,
        "peTTM": 115.5068,
        "finnhubUpdated": "2026-12-15 10:49",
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
        "gapPct": 7.740459559579582,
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
        "earningsReleaseDate": "2026-11-02",
        "earningsReleaseAtUtc": "2026-11-03T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.5650310769798684,
        "candSpread": null,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 29.999999999999996,
      "fairPriceBasis": "적정가 후보 1개(growth_per_peg)만 사용",
      "fairPriceCandidates": [
        {
          "candidate": "growth_per_peg",
          "fairPrice": 75.92502739726028,
          "per": 30.0,
          "eps": 2.530834246575343,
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
          "date": "2026-12-12",
          "prevFairPrice": 75.5718698630137,
          "newFairPrice": 75.64250136986301,
          "changePct": 0.09346269581173634,
          "epsEffect": 0.07063150684931242,
          "perEffect": -8.957871643846598e-15,
          "otherEffect": 0.0,
          "note": "EPS 2.5191->2.5214(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.5214 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 75.64250136986301,
          "newFairPrice": 75.85439589041094,
          "changePct": 0.280126273867975,
          "epsEffect": 0.21189452054793723,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 2.5214->2.5285(적정PER 30.00배 유지 가정 시 +0.21) + 적정PER 30.00->30.00배(EPS 2.5285 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 75.85439589041094,
          "newFairPrice": 75.92502739726028,
          "changePct": 0.09311458620194084,
          "epsEffect": 0.07063150684933905,
          "perEffect": -8.99132944658498e-15,
          "otherEffect": 0.0,
          "note": "EPS 2.5285->2.5308(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.5308 유지 가정 시 -0.00)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSLA": {
      "ticker": "TSLA",
      "asOf": "2026-12-16",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 8.22배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 8.22배)",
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
      "currentPrice": 366.17999267578125,
      "fairPrice": 44.550331628310104,
      "ratio": 8.219467269758487,
      "bandAggressiveLe": 35.64026530264808,
      "bandDcaHigh": 40.0952984654791,
      "bandFairHigh": 49.00536479114112,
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
        "growthPerPeg": 22.04249985,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": null,
        "peers": [],
        "excluded": [],
        "note": "비교군 없음(peer_groups.json에 비교군 정의 자체가 없음)"
      },
      "epsUsedForCandidates": 2.147008904109589,
      "ttmEps": 0.91,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 0.8543058191758538,
        "peTTM": 428.6287,
        "finnhubUpdated": "2026-12-15 10:49",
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
        "gapPct": -6.120239651005077,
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
        "modelSplitRatio": 1.132859232392155,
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
        "consensusUpdatedAtUtc": "2026-12-15T00:58:36.861412+00:00",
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
        "epsTtmNtmRatio": 0.42384547090520647,
        "candSpread": 1.132859232392155,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.74995196481781,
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
          "fairPrice": 47.32544344678428,
          "per": 22.04249985,
          "eps": 2.147008904109589,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 2.08배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "과거 PER 이력 부족(2년치)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-12",
          "prevFairPrice": 44.48427357773224,
          "newFairPrice": 44.497485187847815,
          "changePct": 0.029699507383187523,
          "epsEffect": 0.02490643961081305,
          "perEffect": -0.011694829495239025,
          "otherEffect": 0.0,
          "note": "EPS 2.1410->2.1422(적정PER 20.78배 유지 가정 시 +0.02) + 적정PER 20.78->20.77배(EPS 2.1422 유지 가정 시 -0.01)",
          "ruleChange": null
        },
        {
          "date": "2026-12-15",
          "prevFairPrice": 44.497485187847815,
          "newFairPrice": 44.53712001819453,
          "changePct": 0.08907206818406394,
          "epsEffect": 0.07469968626014223,
          "perEffect": -0.03506485591342199,
          "otherEffect": 0.0,
          "note": "EPS 2.1422->2.1458(적정PER 20.77배 유지 가정 시 +0.07) + 적정PER 20.77->20.76배(EPS 2.1458 유지 가정 시 -0.04)",
          "ruleChange": null
        },
        {
          "date": "2026-12-16",
          "prevFairPrice": 44.53712001819453,
          "newFairPrice": 44.550331628310104,
          "changePct": 0.029664266818731543,
          "epsEffect": 0.02488030671809449,
          "perEffect": -0.011668696602524972,
          "otherEffect": 0.0,
          "note": "EPS 2.1458->2.1470(적정PER 20.76배 유지 가정 시 +0.02) + 적정PER 20.76->20.75배(EPS 2.1470 유지 가정 시 -0.01)",
          "ruleChange": null
        }
      ],
      "nextUpdateDate": "2027-01-01"
    }
  }
};
if (typeof window !== 'undefined') { window.PRICE_MAP_DATA = PRICE_MAP_DATA; }
