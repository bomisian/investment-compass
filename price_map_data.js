const PRICE_MAP_DATA = {
  "_meta": {
    "title": "WO17 가격지도(price_map) - 화면용 production 데이터",
    "as_of": "2026-12-12",
    "input_snapshot_hash": "db9a80f59f36ae0ce0a6b4cf6b062a6fe66c0e65ad018a73a9a00e30823dbf9e",
    "generated_by": "price_map_engine.py write_price_map_data_js()",
    "session_date": "2026-12-11",
    "session_date_source": "daily_run_arg(확정 종가 거래일)",
    "fxRates": {
      "EURUSD": {
        "rate": 1.0789,
        "asOf": "2026-12-11",
        "source": "Yahoo Finance chart API(query1.finance.yahoo.com)"
      },
      "TWDUSD": {
        "rate": 0.0303,
        "asOf": "2026-12-11",
        "source": "Yahoo Finance chart API(query1.finance.yahoo.com)"
      }
    },
    "ttmEpsRule": {
      "mode": "verified_quarterly_sum",
      "status": "applied_with_ticker_fallback",
      "changed": [
        "WDC"
      ],
      "changed_approved": [],
      "pending_approval": [
        "WDC"
      ],
      "auto_reverted": [],
      "quarterly_sum_count": 32,
      "fair_changed": [
        "ASML",
        "SNDK",
        "AVGO",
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
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 309.8699951171875,
      "fairPrice": 512.903903437223,
      "ratio": 0.6041482489031479,
      "bandAggressiveLe": 410.3231227497784,
      "bandDcaHigh": 461.6135130935007,
      "bandFairHigh": 564.1942937809454,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±47% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 50.5% · 2027-10-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 21.351561546325684,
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
      "epsUsedForCandidates": 20.03909736986301,
      "ttmEps": 12.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 13.26702724380416,
        "peTTM": 23.3564,
        "finnhubUpdated": "2026-12-12 02:40",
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
          "공시 주식수 대조 +0.9%"
        ],
        "gapPct": 5.12699876231506,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 269.4567067146301,
        "fairHistProxy": 305.59042343989375,
        "proxyPer": 15.249709994396959,
        "trailingPer": 21.351561546325684,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.6297688846494323,
        "candSpread": 2.2310556988012418,
        "fairAltExCappedGrowth": 391.1803050759265,
        "fairAltGapPct": -23.732242540087213,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 25.595160000000003,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 269.4567067146301,
          "per": 21.351561546325684,
          "eps": 12.62,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 512.903903437223,
          "per": 25.59516,
          "eps": 20.03909736986301,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 601.1729210958904,
          "per": 30.0,
          "eps": 20.03909736986301,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 512.0199482902257,
          "newFairPrice": 512.491075244778,
          "changePct": 0.09201339833058611,
          "epsEffect": 0.47112695455226905,
          "perEffect": 7.113587308246167e-14,
          "otherEffect": 0.0,
          "note": "EPS 20.0046->20.0230(적정PER 25.60배 유지 가정 시 +0.47) + 적정PER 25.60->25.60배(EPS 20.0230 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 512.491075244778,
          "newFairPrice": 512.5158092854224,
          "changePct": 0.0048262383169427655,
          "epsEffect": 0.024734040644377935,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 20.0230->20.0239(적정PER 25.60배 유지 가정 시 +0.02) + 적정PER 25.60->25.60배(EPS 20.0239 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LRCX": {
      "ticker": "LRCX",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 182.14999389648438,
      "fairPrice": 276.7301786427288,
      "ratio": 0.6582223694931671,
      "bandAggressiveLe": 221.38414291418303,
      "bandDcaHigh": 249.0571607784559,
      "bandFairHigh": 304.40319650700167,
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
      "epsUsedForCandidates": 10.811816712328767,
      "ttmEps": 6.71,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 6.927145890165254,
        "peTTM": 26.2951,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 3.236153355666982,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 157.15951313800122,
        "fairHistProxy": 208.128292810423,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.6206172541149865,
        "candSpread": 2.063855346033354,
        "fairAltExCappedGrowth": 216.944845890365,
        "fairAltGapPct": -21.604196927704567,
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
          "fairPrice": 276.7301786427288,
          "per": 25.59516,
          "eps": 10.811816712328767,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 324.354501369863,
          "per": 30.0,
          "eps": 10.811816712328767,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 276.62119304897425,
          "newFairPrice": 276.48984920641317,
          "changePct": -0.047481482207990505,
          "epsEffect": -0.13134384256113013,
          "perEffect": 7.675586082096082e-14,
          "otherEffect": 0.0,
          "note": "EPS 10.8076->10.8024(적정PER 25.60배 유지 가정 시 -0.13) + 적정PER 25.60->25.60배(EPS 10.8024 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 276.48984920641317,
          "newFairPrice": 276.6698329690586,
          "changePct": 0.06509597482945557,
          "epsEffect": 0.17998376264543967,
          "perEffect": -3.840291289840049e-14,
          "otherEffect": 0.0,
          "note": "EPS 10.8024->10.8095(적정PER 25.60배 유지 가정 시 +0.18) + 적정PER 25.60->25.60배(EPS 10.8095 유지 가정 시 -0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "KLAC": {
      "ticker": "KLAC",
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 142.10000610351562,
      "fairPrice": 143.9424120557589,
      "ratio": 0.9872003954503029,
      "bandAggressiveLe": 115.15392964460712,
      "bandDcaHigh": 129.548170850183,
      "bandFairHigh": 158.3366532613348,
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
      "epsUsedForCandidates": 6.367690684931507,
      "ttmEps": 4.0,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.180715343710557,
        "peTTM": 33.9894,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 4.517883592763927,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 96.99626457539618,
        "fairHistProxy": 152.14075202206604,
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
        "earningsReleaseDate": "2026-10-28",
        "earningsReleaseAtUtc": "2026-10-29T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.6281712158955198,
        "candSpread": 1.9694647147927546,
        "fairAltExCappedGrowth": 120.46933831557755,
        "fairAltGapPct": -16.307267194528187,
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
          "fairPrice": 143.9424120557589,
          "per": 22.60512,
          "eps": 6.367690684931507,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 191.0307205479452,
          "per": 30.0,
          "eps": 6.367690684931507,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 143.87746166247453,
          "newFairPrice": 143.85516867892602,
          "changePct": -0.015494423720657525,
          "epsEffect": -0.022292983548506024,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 6.3648->6.3638(적정PER 22.61배 유지 가정 시 -0.02) + 적정PER 22.61->22.61배(EPS 6.3638 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 143.85516867892602,
          "newFairPrice": 143.93751944074518,
          "changePct": 0.05724560512869563,
          "epsEffect": 0.08235076181917658,
          "perEffect": -2.262181285521813e-14,
          "otherEffect": 0.0,
          "note": "EPS 6.3638->6.3675(적정PER 22.61배 유지 가정 시 +0.08) + 적정PER 22.61->22.61배(EPS 6.3675 유지 가정 시 -0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ASML": {
      "ticker": "ASML",
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 1313.1099853515625,
      "fairPrice": 1273.727066617294,
      "ratio": 1.030919433029605,
      "bandAggressiveLe": 1018.9816532938353,
      "bandDcaHigh": 1146.3543599555646,
      "bandFairHigh": 1401.0997732790236,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: ADR 통화환산 적용(EUR->USD); WO8-B 분류 불가(이력 부족 - 유효 4개년 <5년; 필터 없음(원본 그대로))",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "분류불가(이력부족)",
      "stockTypeReason": "유효 연간 EPS 4개년(<5년 기준) - 필터 없음(원본 그대로)",
      "candidates": {
        "historicalPer": 33.730838727733115,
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
      "epsUsedForCandidates": 56.169005917808214,
      "ttmEps": 37.7615,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 29.84266269142277,
        "peTTM": 44.0011,
        "finnhubUpdated": "2026-12-12 02:40",
        "periods": "Q4'25~Q3'26",
        "endDates": [
          "2025-12-31",
          "2026-03-31",
          "2026-06-30",
          "2026-09-30"
        ],
        "secVerified": false,
        "secVerifiedSource": null,
        "quarterly": 37.7615,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-09-30)",
          "역산 주식수 일관(±0.8%)",
          "EUR35.00(보통주1주) x ADR비율1 x EURUSD=X(1.0789) = $37.76(ADR 1주)"
        ],
        "gapPct": -20.970664058835663,
        "gapPrevPct": 0.4002452973049575,
        "gapCause": "period",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1273.727066617294,
        "fairHistProxy": 1460.246509203078,
        "proxyPer": 25.997371421168612,
        "trailingPer": 33.730838727733115,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.6722835731730091,
        "candSpread": 1.3271329681063406,
        "fairAltExCappedGrowth": 1271.7170928350292,
        "fairAltGapPct": -0.15780254930145565,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 22.676688786002934,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 1273.727066617294,
          "per": 33.730838727733115,
          "eps": 37.7615,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 1269.7071190527647,
          "per": 22.60512,
          "eps": 56.169005917808214,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1685.0701775342463,
          "per": 30.0,
          "eps": 56.169005917808214,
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
          "date": "2026-12-09",
          "prevFairPrice": 1273.727066617294,
          "newFairPrice": 1273.7270666172942,
          "changePct": 1.7851051563745178e-14,
          "epsEffect": 1.9470909758388608,
          "perEffect": -1.9470909758386354,
          "otherEffect": 0.0,
          "note": "EPS 55.9552->56.0407(적정PER 22.76배 유지 가정 시 +1.95) + 적정PER 22.76->22.73배(EPS 56.0407 유지 가정 시 -1.95)",
          "ruleChange": null
        },
        {
          "date": "2026-12-10",
          "prevFairPrice": 1273.7270666172942,
          "newFairPrice": 1273.7270666172938,
          "changePct": -3.5702103127490356e-14,
          "epsEffect": 0.9720595429210048,
          "perEffect": -0.972059542921414,
          "otherEffect": 0.0,
          "note": "EPS 56.0407->56.0835(적정PER 22.73배 유지 가정 시 +0.97) + 적정PER 22.73->22.71배(EPS 56.0835 유지 가정 시 -0.97)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MU": {
      "ticker": "MU",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 756.75,
      "fairPrice": 1185.993096679272,
      "ratio": 0.6380728539810783,
      "bandAggressiveLe": 948.7944773434176,
      "bandDcaHigh": 1067.3937870113448,
      "bandFairHigh": 1304.5924063471994,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "EPS 품질 경고: 경기순환형(WO8-B 최종본, 39종목 적용) - 정상화 EPS 사용(과거PER 후보 포함); 경기순환형(item2)인데 비교군 정상화 EPS 유효 비교군 부족 - 업종PER 후보를 비움(forwardPE 기준으로 섞어 쓰지 않음, 원래 forwardPE 기준 업종PER None는 참고용으로만 보관) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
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
            "per": 43.666873075630896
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
      "epsUsedForCandidates": 53.4292,
      "ttmEps": 74.21,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 66.95006723759643,
        "peTTM": 11.3032,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": -9.782957502228228,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 183.09590876712326,
        "normalized_eps": 53.4292,
        "change_pct": -70.81900935975814,
        "fair_without_normalization": 3280.562925424197,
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
            "fairPrice": 5492.877263013698,
            "per": 30.0,
            "eps": 183.09590876712326,
            "epsBasis": "NTM EPS"
          }
        ],
        "note": "표시 전용 참고값 - 정상화 EPS 대신 NTM EPS, 정상화 기준 업종PER 대신 forwardPE 기준 업종PER, 과거PER 후보는 TTM EPS. 판정·행동에 쓰지 않음."
      },
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 769.1101933585438,
        "fairHistProxy": 591.4255615967825,
        "proxyPer": 11.069332155390356,
        "trailingPer": 14.394941218632205,
        "modelSplitEligible": false,
        "modelSplitRatio": 2.0840654744160583,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 1.38894087877041,
        "candSpread": 2.0840654744160583,
        "fairAltExCappedGrowth": 769.1101933585438,
        "fairAltGapPct": -35.150533716257016,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "경기순환형(WO8-B 최종본: (A) EPS 30%+·매출 5%+ 동반 감소 2회(2019→2020 EPS -57%·매출 -8%, 2022→2023 EPS -169%·매출 -49%, 기준 2회 이상)) - NTM EPS(183.0959) 대신 정상화 EPS 53.4292(순이익률 사이클 중앙값 22% x NTM매출/주식수 242.86, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
      "convertedFairPer": 22.197470609316102,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 769.1101933585438,
          "per": 14.394941218632205,
          "eps": 53.4292,
          "epsBasis": "정상화 EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1602.876,
          "per": 30.0,
          "eps": 53.4292,
          "epsBasis": "NTM EPS(또는 정상화 EPS)"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.08배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "경기순환형(WO8-B 최종본, 39종목 적용) - 정상화 EPS 사용(과거PER 후보 포함)",
        "경기순환형(item2)인데 비교군 정상화 EPS 유효 비교군 부족 - 업종PER 후보를 비움(forwardPE 기준으로 섞어 쓰지 않음, 원래 forwardPE 기준 업종PER None는 참고용으로만 보관) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)"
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
        }
      ],
      "nextUpdateDate": "2026-12-18"
    },
    "SNDK": {
      "ticker": "SNDK",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.13배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.13배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 85.58999633789062,
      "fairPrice": 658.4414934231346,
      "ratio": 0.12998876467052764,
      "bandAggressiveLe": 526.7531947385077,
      "bandDcaHigh": 592.5973440808211,
      "bandFairHigh": 724.2856427654481,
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
      "epsUsedForCandidates": 31.598967534246576,
      "ttmEps": 15.59375,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 17.09406757297596,
        "peTTM": 5.007,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 9.6212750170803,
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
        "modelSplitRatio": 2.5696209054360715,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-02",
        "latestOfficialSource": "10-Q 2026-10-30",
        "valuationActualPeriodEnd": "2026-10-02",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-10-29",
        "earningsReleaseAtUtc": "2026-10-30T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.49348922502292786,
        "candSpread": 2.5696209054360715,
        "fairAltExCappedGrowth": 368.913960818872,
        "fairAltGapPct": -43.971641443654185,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 4개년 <5년) - 필터 없음(원본 그대로) - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 20.837436941872348,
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
          "fairPrice": 947.9690260273973,
          "per": 30.0,
          "eps": 31.598967534246576,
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
          "date": "2026-12-10",
          "prevFairPrice": 657.5683713683401,
          "newFairPrice": 657.8594120532716,
          "changePct": 0.04426014048180507,
          "epsEffect": 0.40451181867432773,
          "perEffect": -0.11347113374275386,
          "otherEffect": 0.0,
          "note": "EPS 31.5408->31.5602(적정PER 20.85배 유지 가정 시 +0.40) + 적정PER 20.85->20.84배(EPS 31.5602 유지 가정 시 -0.11)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 657.8594120532716,
          "newFairPrice": 658.1504527382031,
          "changePct": 0.04424055954798191,
          "epsEffect": 0.4044420583303224,
          "perEffect": -0.11340137339889934,
          "otherEffect": 0.0,
          "note": "EPS 31.5602->31.5796(적정PER 20.84배 유지 가정 시 +0.40) + 적정PER 20.84->20.84배(EPS 31.5796 유지 가정 시 -0.11)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "WDC": {
      "ticker": "WDC",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.37배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.37배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 303.8900146484375,
      "fairPrice": 820.4459101355097,
      "ratio": 0.37039616005672477,
      "bandAggressiveLe": 656.3567281084079,
      "bandDcaHigh": 738.4013191219587,
      "bandFairHigh": 902.4905011490608,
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
      "epsUsedForCandidates": 31.469421369863014,
      "ttmEps": 31.388732598093014,
      "ttmEpsSelection": {
        "rule": "finnhub_peTTM",
        "finnhub": 31.388732598093014,
        "peTTM": 9.6815,
        "finnhubUpdated": "2026-12-12 02:41",
        "source": "finnhub_peTTM(SEC 검증 분기 합이 판정을 바꿈 - 승인 기록 없음/분기 바뀜, 승인 대기)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 696.8091791751291,
        "fairHistProxy": null,
        "proxyPer": null,
        "trailingPer": 22.199341021416803,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.3548653911440711,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": null
      },
      "diag": {
        "epsTtmNtmRatio": 0.9974359626501658,
        "candSpread": 1.3548653911440711,
        "fairAltExCappedGrowth": 696.8091791751291,
        "fairAltGapPct": -15.069455455017145,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "WO8-B 분류 불가(이력 부족, 유효 1개년 <5년) - corporate_events.json 기업분할/분리상장(2025-02-21) 이전 회계연도 7개 제외 - 경기순환 여부 판단 안 함, NTM EPS 그대로 사용",
      "convertedFairPer": 26.07121054094809,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 696.8091791751291,
          "per": 22.199341021416803,
          "eps": 31.388732598093014,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 944.0826410958904,
          "per": 30.0,
          "eps": 31.469421369863014,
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
          "date": "2026-12-10",
          "prevFairPrice": 756.2664311074,
          "newFairPrice": 825.2590382237147,
          "changePct": 9.122791159101025,
          "epsEffect": 0.9922817303162582,
          "perEffect": 68.00032538599847,
          "otherEffect": 0.0,
          "note": "EPS 31.3460->31.3872(적정PER 24.13배 유지 가정 시 +0.99) + 적정PER 24.13->26.29배(EPS 31.3872 유지 가정 시 +68.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 825.2590382237147,
          "newFairPrice": 757.5002859019205,
          "changePct": -8.210604087128564,
          "epsEffect": 1.0813866549505786,
          "perEffect": -68.84013897674473,
          "otherEffect": 0.0,
          "note": "EPS 31.3872->31.4283(적정PER 26.29배 유지 가정 시 +1.08) + 적정PER 26.29->24.10배(EPS 31.4283 유지 가정 시 -68.84)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "STX": {
      "ticker": "STX",
      "asOf": "2026-12-12",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 509.5400085449219,
      "fairPrice": 296.9252865944078,
      "ratio": 1.716054615587322,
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
            "per": 14.163603422847432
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
        "finnhub": 19.338189015287995,
        "peTTM": 26.3489,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 1.5647798723241513,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 51.069578493150686,
        "normalized_eps": 11.668800000000001,
        "change_pct": -77.15117229415749,
        "fair_without_normalization": 964.939773994379,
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
            "fairPrice": 1532.0873547945207,
            "per": 30.0,
            "eps": 51.069578493150686,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2022→2023 EPS -135%·매출 -37%) + 이익 정점 의심(당해 회계연도 예상 EPS $40.24 · 2027-06-30 결산이 과거 8년 EPS 중앙값 $6.06의 3배 초과)) - NTM EPS(51.0696) 대신 정상화 EPS 11.6688(순이익률 사이클 중앙값 13.2% x NTM매출/주식수 88.4, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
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
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.50배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.50배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 127.52999877929688,
      "fairPrice": 255.79415113451017,
      "ratio": 0.4985649523793639,
      "bandAggressiveLe": 204.63532090760816,
      "bandDcaHigh": 230.21473602105917,
      "bandFairHigh": 281.3735662479612,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "경기순환형",
      "stockTypeReason": "(B) EPS 30%+·매출 5%+ 동반 감소 1회(2019→2020 EPS -32%·매출 -7%) + 이익 정점 의심(당해 회계연도 예상 EPS $9.66 · 2027-01-31 결산이 과거 8년 EPS 중앙값 $0.28의 3배 초과)",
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
            "per": 33.577152583944674
          }
        ],
        "excluded": [
          {
            "ticker": "AMD",
            "reason": "정상화기준 PER 219.9배 >80배 제외"
          },
          {
            "ticker": "MRVL",
            "reason": "정상화 EPS 산출 제한(사이클 중앙 순이익률(-9.3%)이 0 이하 - 정상화 모델 산출 제한)"
          }
        ],
        "note": "업종 비교 불가(정상화 비교군 부족) - 업종 비교 불가(정상화기준 유효 비교군 1개 <3개)"
      },
      "epsUsedForCandidates": 6.293639999999999,
      "ttmEps": 9.31,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.574467993460628,
        "peTTM": 13.3198,
        "finnhubUpdated": "2026-12-12 02:40",
        "periods": "Q1'26~Q4'26",
        "endDates": [
          "2026-01-25",
          "2026-04-26",
          "2026-07-26",
          "2026-10-31"
        ],
        "secVerified": true,
        "secVerifiedSource": "sec_auto",
        "quarterly": 9.31,
        "checks": [
          "분기 연속 OK",
          "최신성 OK(승인 근거 2026-07-26)",
          "역산 주식수 일관(±0.6%)",
          "공시 주식수 대조 +0.7%"
        ],
        "gapPct": 2.8406873626275697,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": {
        "ntm_eps_raw": 15.694523424657534,
        "normalized_eps": 6.293639999999999,
        "change_pct": -59.89913277575467,
        "fair_without_normalization": 471.87562186184385,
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
            "fairPrice": 471.87562186184385,
            "per": 30.06626,
            "eps": 15.694523424657534,
            "epsBasis": "NTM EPS"
          },
          {
            "candidate": "growth_per_peg",
            "fairPrice": 470.835702739726,
            "per": 30.0,
            "eps": 15.694523424657534,
            "epsBasis": "NTM EPS"
          }
        ],
        "note": "표시 전용 참고값 - 정상화 EPS 대신 NTM EPS, 정상화 기준 업종PER 대신 forwardPE 기준 업종PER, 과거PER 후보는 TTM EPS. 판정·행동에 쓰지 않음."
      },
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 322.77910226902037,
        "fairHistProxy": 183.1834502182318,
        "proxyPer": 29.106121452487244,
        "trailingPer": 51.28655313443737,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.7095517711479125,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-10-31",
        "latestOfficialSource": "8-K(실적) 2026-11-17 · 보고 분기 = 분기말 2026-10-31(분기말 뒤 17일 발표)",
        "valuationActualPeriodEnd": "2026-10-31",
        "valuationPeriods": "Q1'26~Q4'26",
        "earningsReleaseDate": "2026-11-17",
        "earningsReleaseAtUtc": "2026-11-18T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 1.4792711372115346,
        "candSpread": 1.7095517711479125,
        "fairAltExCappedGrowth": 322.77910226902037,
        "fairAltGapPct": 26.18705347147907,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": "경기순환형(WO8-B 최종본: (B) EPS 30%+·매출 5%+ 동반 감소 1회(2019→2020 EPS -32%·매출 -7%) + 이익 정점 의심(당해 회계연도 예상 EPS $9.66 · 2027-01-31 결산이 과거 8년 EPS 중앙값 $0.28의 3배 초과)) - NTM EPS(15.6945) 대신 정상화 EPS 6.2936(순이익률 사이클 중앙값 35.8% x NTM매출/주식수 17.58, 기준연수 8) 사용 - 업종PER·성장PER·과거PER 후보 전부 동일 기준 적용(item3)",
      "convertedFairPer": 40.643276567218685,
      "fairPriceBasis": "적정가 후보 2개 평균",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 322.77910226902037,
          "per": 51.28655313443737,
          "eps": 6.293639999999999,
          "epsBasis": "정상화 EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 188.80919999999998,
          "per": 30.0,
          "eps": 6.293639999999999,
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AMD": {
      "ticker": "AMD",
      "asOf": "2026-12-12",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 420.2799987792969,
      "fairPrice": 291.23354342226355,
      "ratio": 1.44310299507611,
      "bandAggressiveLe": 232.98683473781085,
      "bandDcaHigh": 262.11018908003723,
      "bandFairHigh": 320.35689776448993,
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
      "epsUsedForCandidates": 17.141407589041094,
      "ttmEps": 4.6,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 4.730874378549838,
        "peTTM": 88.8377,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 2.8450951858660423,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 261.5735397635731,
        "fairHistProxy": 711.0705385393427,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.26835602479582177,
        "candSpread": 1.9659566030112905,
        "fairAltExCappedGrowth": 276.4035415929183,
        "fairAltGapPct": -5.092133843883162,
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
          "fairPrice": 291.23354342226355,
          "per": 16.99006,
          "eps": 17.141407589041094,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 514.2422276712329,
          "per": 30.0,
          "eps": 17.141407589041094,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 3.35배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 289.38119491580653,
          "newFairPrice": 289.8243017318608,
          "changePct": 0.15312218756412807,
          "epsEffect": 0.44310681605427815,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 17.0324->17.0585(적정PER 16.99배 유지 가정 시 +0.44) + 적정PER 16.99->16.99배(EPS 17.0585 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 289.8243017318608,
          "newFairPrice": 290.59177672218084,
          "changePct": 0.26480698331158653,
          "epsEffect": 0.7674749903200149,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 17.0585->17.1036(적정PER 16.99배 유지 가정 시 +0.77) + 적정PER 16.99->16.99배(EPS 17.1036 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AVGO": {
      "ticker": "AVGO",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": 630.3620391780822,
      "fairPriceB": 454.6430189230681,
      "fairBasisMode": "ex_capped_growth_floor_b",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 350.79998779296875,
      "fairPrice": 454.6430189230681,
      "ratio": 0.7715943568734945,
      "bandAggressiveLe": 363.7144151384545,
      "bandDcaHigh": 409.1787170307613,
      "bandFairHigh": 500.107320815375,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±39% / 사업 위험으로 신뢰도 1단계 하향(보통→낮음): EPS 하향 수정이 상향보다 많음(방향은 보합)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 하향 수정이 상향보다 많음(방향은 보합)"
      ],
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
      "epsUsedForCandidates": 21.01206797260274,
      "ttmEps": 7.83,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 8.62808919774432,
        "peTTM": 40.6579,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 10.192710060591569,
        "gapPrevPct": 43.801486629071995,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 277.53173904418946,
        "fairHistProxy": 489.763305877896,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.37264299783388277,
        "candSpread": 2.276331712465351,
        "fairAltExCappedGrowth": 454.6430189230681,
        "fairAltGapPct": 0.0,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.637233399200355,
      "fairPriceBasis": "B안: 성장 PER 상한 후보 제외, 나머지 두 후보의 평균 (A안 상한 포함 $630.36, 낮은 쪽 적용)",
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
          "fairPrice": 631.7542988019468,
          "per": 30.06626,
          "eps": 21.01206797260274,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 630.3620391780822,
          "per": 30.0,
          "eps": 21.01206797260274,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": null,
      "qualityWarnings": [
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 하향 수정이 상향보다 많음(방향은 보합)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-09",
          "prevFairPrice": 428.5132144916947,
          "newFairPrice": 428.6785789216947,
          "changePct": 0.038590275493863256,
          "epsEffect": 0.24456080337618466,
          "perEffect": -0.07919637337625186,
          "otherEffect": 0.0,
          "note": "EPS 19.2739->19.2849(적정PER 22.23배 유지 가정 시 +0.24) + 적정PER 22.23->22.23배(EPS 19.2849 유지 가정 시 -0.08)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MRVL": {
      "ticker": "MRVL",
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 148.86000061035156,
      "fairPrice": 137.13891167957533,
      "ratio": 1.085468732303801,
      "bandAggressiveLe": 109.71112934366028,
      "bandDcaHigh": 123.4250205116178,
      "bandFairHigh": 150.85280284753287,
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
      "epsUsedForCandidates": 8.071714383561643,
      "ttmEps": 1.58,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.671705222538615,
        "peTTM": 89.0468,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 5.804128008773102,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.195745280979928,
        "candSpread": 14.918025025448324,
        "fairAltExCappedGrowth": 76.68552452494433,
        "fairAltGapPct": -44.08186299150467,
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
          "fairPrice": 137.13891167957533,
          "per": 16.99006,
          "eps": 8.071714383561643,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 242.1514315068493,
          "per": 30.0,
          "eps": 8.071714383561643,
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
          "date": "2026-12-10",
          "prevFairPrice": 136.36491157525316,
          "newFairPrice": 136.73747193833864,
          "changePct": 0.27320837800703995,
          "epsEffect": 0.3725603630854642,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 8.0262->8.0481(적정PER 16.99배 유지 가정 시 +0.37) + 적정PER 16.99->16.99배(EPS 8.0481 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 136.73747193833864,
          "newFairPrice": 136.93783920702683,
          "changePct": 0.14653427904425337,
          "epsEffect": 0.2003672686882042,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 8.0481->8.0599(적정PER 16.99배 유지 가정 시 +0.20) + 적정PER 16.99->16.99배(EPS 8.0599 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSM": {
      "ticker": "TSM",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 330.9700012207031,
      "fairPrice": 544.7095022345752,
      "ratio": 0.6076082753521955,
      "bandAggressiveLe": 435.76760178766017,
      "bandDcaHigh": 490.2385520111177,
      "bandFairHigh": 599.1804524580327,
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
      "epsUsedForCandidates": 23.107592547945202,
      "ttmEps": 14.88639,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 15.411228457047347,
        "peTTM": 21.4759,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 3.525626139361826,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 372.4177708435523,
        "fairHistProxy": 351.31768677547245,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.6442207239509139,
        "candSpread": 1.8614250734280122,
        "fairAltExCappedGrowth": 458.56363653906374,
        "fairAltGapPct": -15.815010632660742,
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
          "fairPrice": 544.7095022345752,
          "per": 23.57275,
          "eps": 23.107592547945202,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 693.227776438356,
          "per": 30.0,
          "eps": 23.107592547945202,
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
          "date": "2026-12-10",
          "prevFairPrice": 543.5642482693767,
          "newFairPrice": 543.9459995911095,
          "changePct": 0.07023113145286615,
          "epsEffect": 0.38175132173281723,
          "perEffect": 8.197959055588112e-14,
          "otherEffect": 0.0,
          "note": "EPS 23.0590->23.0752(적정PER 23.57배 유지 가정 시 +0.38) + 적정PER 23.57->23.57배(EPS 23.0752 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 543.9459995911095,
          "newFairPrice": 544.3277509128425,
          "changePct": 0.07018184195121027,
          "epsEffect": 0.38175132173290105,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 23.0752->23.0914(적정PER 23.57배 유지 가정 시 +0.38) + 적정PER 23.57->23.57배(EPS 23.0914 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "INTC": {
      "ticker": "INTC",
      "asOf": "2026-12-12",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 54.650001525878906,
      "fairPrice": 46.50952710681534,
      "ratio": 1.1750281055399225,
      "bandAggressiveLe": 37.207621685452274,
      "bandDcaHigh": 41.85857439613381,
      "bandFairHigh": 51.16047981749688,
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
      "epsUsedForCandidates": 1.9029652602739726,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "fairHistProxy": 23.14375634042383,
        "proxyPer": 12.1619436904969,
        "trailingPer": 11.656726240621182,
        "modelSplitEligible": true,
        "modelSplitRatio": 1.5888896362554956,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-26",
        "latestOfficialSource": "10-Q 2026-10-30",
        "valuationActualPeriodEnd": "2026-09-26",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": "2026-10-29",
        "earningsReleaseAtUtc": "2026-10-30T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "fairAltExCappedGrowth": 35.930096405411504,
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
          "fairPrice": 35.930096405411504,
          "per": 18.88111,
          "eps": 1.9029652602739726,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 57.08895780821918,
          "per": 30.0,
          "eps": 1.9029652602739726,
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
          "date": "2026-12-10",
          "prevFairPrice": 46.870242244841236,
          "newFairPrice": 46.7264494201189,
          "changePct": -0.30678916479926277,
          "epsEffect": -0.14379282472233257,
          "perEffect": -6.792222845047347e-15,
          "otherEffect": 0.0,
          "note": "EPS 1.9177->1.9118(적정PER 24.44배 유지 가정 시 -0.14) + 적정PER 24.44->24.44배(EPS 1.9118 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 46.7264494201189,
          "newFairPrice": 46.58265659539657,
          "changePct": -0.3077332570884638,
          "epsEffect": -0.14379282472232713,
          "perEffect": 6.7713209164575755e-15,
          "otherEffect": 0.0,
          "note": "EPS 1.9118->1.9060(적정PER 24.44배 유지 가정 시 -0.14) + 적정PER 24.44->24.44배(EPS 1.9060 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "QCOM": {
      "ticker": "QCOM",
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 155.64999389648438,
      "fairPrice": 172.4945767825,
      "ratio": 0.9023471740375055,
      "bandAggressiveLe": 137.995661426,
      "bandDcaHigh": 155.24511910425,
      "bandFairHigh": 189.74403446075002,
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
      "epsUsedForCandidates": 10.127229999999999,
      "ttmEps": 12.7,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.728669880235548,
        "peTTM": 12.2283,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 0.22574708846889724,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 213.01183860992714,
        "fairHistProxy": 134.92340827512965,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 1.2540447881602375,
        "candSpread": 1.6043915867866017,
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
          "fairPrice": 172.4945767825,
          "per": 17.03275,
          "eps": 10.127229999999999,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 132.76798529999996,
          "per": 13.109999999999998,
          "eps": 10.127229999999999,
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
          "date": "2026-12-10",
          "prevFairPrice": 172.14182386349316,
          "newFairPrice": 172.25940816982876,
          "changePct": 0.06830664605299203,
          "epsEffect": 0.1175843063356031,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 10.1065->10.1134(적정PER 17.03배 유지 가정 시 +0.12) + 적정PER 17.03->17.03배(EPS 10.1134 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 172.25940816982876,
          "newFairPrice": 172.37699247616436,
          "changePct": 0.06826001992278767,
          "epsEffect": 0.1175843063356031,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 10.1134->10.1203(적정PER 17.03배 유지 가정 시 +0.12) + 적정PER 17.03->17.03배(EPS 10.1203 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ARM": {
      "ticker": "ARM",
      "asOf": "2026-12-12",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 156.9499969482422,
      "fairPrice": 85.38349232876712,
      "ratio": 1.8381772947856236,
      "bandAggressiveLe": 68.3067938630137,
      "bandDcaHigh": 76.8451430958904,
      "bandFairHigh": 93.92184156164384,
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
      "epsUsedForCandidates": 2.846116410958904,
      "ttmEps": 0.87,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 0.852020403694507,
        "peTTM": 184.2092,
        "finnhubUpdated": "2026-12-12 02:40",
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
          "역산 주식수 일관(±2.0%)"
        ],
        "gapPct": -2.066620264999186,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.30567969625208774,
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
          "fairPrice": 85.38349232876712,
          "per": 30.0,
          "eps": 2.846116410958904,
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
          "date": "2026-12-10",
          "prevFairPrice": 85.17857835616438,
          "newFairPrice": 85.24688301369865,
          "changePct": 0.08018994781606009,
          "epsEffect": 0.06830465753425939,
          "perEffect": 2.0190517823858216e-14,
          "otherEffect": 0.0,
          "note": "EPS 2.8393->2.8416(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8416 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 85.24688301369865,
          "newFairPrice": 85.31518767123288,
          "changePct": 0.0801256950629518,
          "epsEffect": 0.06830465753423277,
          "perEffect": -1.0103347808300697e-14,
          "otherEffect": 0.0,
          "note": "EPS 2.8416->2.8438(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.8438 유지 가정 시 -0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ANET": {
      "ticker": "ANET",
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 189.55999755859375,
      "fairPrice": 177.8826683648963,
      "ratio": 1.065646244803026,
      "bandAggressiveLe": 142.30613469191704,
      "bandDcaHigh": 160.09440152840668,
      "bandFairHigh": 195.67093520138593,
      "modelCheckNeeded": false,
      "confidence": "높음",
      "confidenceNote": "적정가 후보 모두 중앙값 ±0% 안",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "NTM PER 43.0배(기준 40 초과); 당해 회계연도 예상 EPS 성장률 46.9% · 2026-12-31 결산(기준 30% 초과)",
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
            "per": 18.988371868040527
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 5.950582794520548,
      "ttmEps": 3.7199999999999998,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 3.791071054756013,
        "peTTM": 50.0017,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 1.910512224624017,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 177.2478528941761,
        "fairHistProxy": 164.35939982768113,
        "proxyPer": 27.620723129678588,
        "trailingPer": 47.64727228338068,
        "modelSplitEligible": false,
        "modelSplitRatio": 1.0071630257896458,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.6251488515419822,
        "candSpread": 1.0071630257896458,
        "fairAltExCappedGrowth": 177.2478528941761,
        "fairAltGapPct": -0.3568731437162631,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 29.893318773531778,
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
          "fairPrice": 178.51748383561645,
          "per": 30.0,
          "eps": 5.950582794520548,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.59배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 177.67799603612917,
          "newFairPrice": 177.7462201457182,
          "changePct": 0.03839761316036358,
          "epsEffect": 0.1361186875464412,
          "perEffect": -0.06789457795741437,
          "otherEffect": 0.0,
          "note": "EPS 5.9369->5.9415(적정PER 29.93배 유지 가정 시 +0.14) + 적정PER 29.93->29.92배(EPS 5.9415 유지 가정 시 -0.07)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 177.7462201457182,
          "newFairPrice": 177.81444425530725,
          "changePct": 0.03838287505248111,
          "epsEffect": 0.1360667134899528,
          "perEffect": -0.06784260390091257,
          "otherEffect": 0.0,
          "note": "EPS 5.9415->5.9460(적정PER 29.92배 유지 가정 시 +0.14) + 적정PER 29.92->29.90배(EPS 5.9460 유지 가정 시 -0.07)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ETN": {
      "ticker": "ETN",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 320.3699951171875,
      "fairPrice": 412.283613866108,
      "ratio": 0.7770621590147163,
      "bandAggressiveLe": 329.8268910928864,
      "bandDcaHigh": 371.0552524794972,
      "bandFairHigh": 453.51197525271886,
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
            "per": 49.215135307580006
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.326446465753424,
      "ttmEps": 10.01,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 9.692204218415323,
        "peTTM": 33.0544,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": -3.174783032813955,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 305.09906198601976,
        "fairHistProxy": 413.8668376274953,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.6131156599813139,
        "candSpread": 1.4394303138995295,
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
          "fairPrice": 439.16883856498845,
          "per": 26.89923,
          "eps": 16.326446465753424,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 412.283613866108,
          "per": 25.252501499999997,
          "eps": 16.326446465753424,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 415.91750327969845,
          "newFairPrice": 411.9113560178315,
          "changePct": -0.9632071817792356,
          "epsEffect": -0.7030392248238198,
          "perEffect": -3.303108037043119,
          "otherEffect": 0.0,
          "note": "EPS 16.3393->16.3117(적정PER 25.46배 유지 가정 시 -0.70) + 적정PER 25.46->25.25배(EPS 16.3117 유지 가정 시 -3.30)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 411.9113560178315,
          "newFairPrice": 412.0974849419697,
          "changePct": 0.04518664548061909,
          "epsEffect": 0.18612892413820006,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 16.3117->16.3191(적정PER 25.25배 유지 가정 시 +0.19) + 적정PER 25.25->25.25배(EPS 16.3191 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "HUBB": {
      "ticker": "HUBB",
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 429.44000244140625,
      "fairPrice": 458.0723307193263,
      "ratio": 0.9374938708195761,
      "bandAggressiveLe": 366.4578645754611,
      "bandDcaHigh": 412.2650976473937,
      "bandFairHigh": 503.879563791259,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±34%",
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
            "per": 49.215135307580006
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 22.897508547945204,
      "ttmEps": 17.060000000000002,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 17.222654561990417,
        "peTTM": 24.9346,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 0.9534265063916525,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 458.0723307193263,
        "fairHistProxy": 493.1456334480078,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.7450592261720521,
        "candSpread": 1.4409658497388507,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.005335067794228,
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
          "fairPrice": 615.925348858144,
          "per": 26.89923,
          "eps": 22.897508547945204,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 427.43924081876713,
          "per": 18.6675,
          "eps": 22.897508547945204,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-10-24",
          "prevFairPrice": 451.8675605057078,
          "newFairPrice": 463.5578389736268,
          "changePct": 2.5871028349182335,
          "epsEffect": 0.5562993881699464,
          "perEffect": 11.133979079749048,
          "otherEffect": 0.0,
          "note": "EPS 22.5471->22.5749(적정PER 20.04배 유지 가정 시 +0.56) + 적정PER 20.04->20.53배(EPS 22.5749 유지 가정 시 +11.13)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "VRT": {
      "ticker": "VRT",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 172.2899932861328,
      "fairPrice": 254.17990340515314,
      "ratio": 0.6778269681356716,
      "bandAggressiveLe": 203.34392272412254,
      "bandDcaHigh": 228.76191306463784,
      "bandFairHigh": 279.5978937456685,
      "modelCheckNeeded": false,
      "confidence": "높음",
      "confidenceNote": "적정가 후보 모두 중앙값 ±15% 안",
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
            "per": 49.215135307580006
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.771608520547945,
      "ttmEps": 5.35,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 6.146803807676737,
        "peTTM": 28.0292,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 14.893529115453031,
        "gapPrevPct": 39.06795944969994,
        "gapCause": "definition_unexplained",
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 254.17990340515314,
        "fairHistProxy": 346.111117748652,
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
        "earningsReleaseDate": "2026-10-28",
        "earningsReleaseAtUtc": "2026-10-29T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.5475045371240473,
        "candSpread": 1.272702898538428,
        "fairAltExCappedGrowth": 242.2575434292434,
        "fairAltGapPct": -4.690520303214507,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 26.01208417945298,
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
          "fairPrice": 230.33518345333368,
          "per": 23.57188,
          "eps": 9.771608520547945,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 293.14825561643835,
          "per": 30.0,
          "eps": 9.771608520547945,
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
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 253.0,
      "fairPrice": 240.903448538028,
      "ratio": 1.0502132764615135,
      "bandAggressiveLe": 192.7227588304224,
      "bandDcaHigh": 216.81310368422518,
      "bandFairHigh": 264.9937933918308,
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
      "epsUsedForCandidates": 8.99365295890411,
      "ttmEps": 2.39,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 2.444144534921802,
        "peTTM": 103.5127,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 2.2654617122092935,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.26574296461303804,
        "candSpread": 1.2727028985384279,
        "fairAltExCappedGrowth": 211.99730830893265,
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
          "fairPrice": 211.99730830893265,
          "per": 23.57188,
          "eps": 8.99365295890411,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 269.80958876712333,
          "per": 30.0,
          "eps": 8.99365295890411,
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
          "date": "2026-12-10",
          "prevFairPrice": 232.44081974155398,
          "newFairPrice": 232.8201570868044,
          "changePct": 0.16319738747788912,
          "epsEffect": 0.3793373452504179,
          "perEffect": -3.087975843979234e-14,
          "otherEffect": 0.0,
          "note": "EPS 8.6777->8.6919(적정PER 26.79배 유지 가정 시 +0.38) + 적정PER 26.79->26.79배(EPS 8.6919 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 232.8201570868044,
          "newFairPrice": 240.51092957485207,
          "changePct": 3.3033104110398255,
          "epsEffect": 7.690772488047693,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 8.6919->8.9790(적정PER 26.79배 유지 가정 시 +7.69) + 적정PER 26.79->26.79배(EPS 8.9790 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PWR": {
      "ticker": "PWR",
      "asOf": "2026-12-12",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 596.0700073242188,
      "fairPrice": 476.4864067382812,
      "ratio": 1.250969595133951,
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
        "sectorPer": 18.185436131626602,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 18.185436131626602,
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
            "per": 18.185436131626602
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 21.538903479452053,
      "ttmEps": 11.04,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 11.118406586028243,
        "peTTM": 53.6111,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 0.710204583589169,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 476.4864067382812,
        "fairHistProxy": 743.8707083830702,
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
        "earningsReleaseDate": "2026-10-29",
        "earningsReleaseAtUtc": "2026-10-30T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.5125609114935713,
        "candSpread": 1.6496717363751583,
        "fairAltExCappedGrowth": 434.09038015456326,
        "fairAltGapPct": -8.897636109691732,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 22.12212925290489,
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
          "fairPrice": 391.6943535708453,
          "per": 18.185436131626602,
          "eps": 21.538903479452053,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 646.1671043835615,
          "per": 30.0,
          "eps": 21.538903479452053,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.37배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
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
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 639.47998046875,
      "fairPrice": 790.620325450794,
      "ratio": 0.8088332159992634,
      "bandAggressiveLe": 632.4962603606352,
      "bandDcaHigh": 711.5582929057146,
      "bandFairHigh": 869.6823579958734,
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
            "per": 18.185436131626602
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 40.74369112328767,
      "ttmEps": 34.62,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 34.553971289789644,
        "peTTM": 18.5067,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": -0.19072417738403846,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 633.0331137197988,
        "fairHistProxy": 527.8212397781766,
        "proxyPer": 12.95467409128508,
        "trailingPer": 18.28518526053723,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-09-30",
        "latestOfficialSource": "8-K(실적) 2026-10-29 · 보고 분기 = 분기말 2026-09-30(분기말 뒤 29일 발표)",
        "valuationActualPeriodEnd": "2026-09-30",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": "2026-10-29",
        "earningsReleaseAtUtc": "2026-10-30T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.8497021022283476,
        "candSpread": 1.9308796130997732,
        "fairAltExCappedGrowth": 711.8267195852964,
        "fairAltGapPct": -9.96604859868373,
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
          "fairPrice": 790.620325450794,
          "per": 19.40473,
          "eps": 40.74369112328767,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1222.31073369863,
          "per": 30.0,
          "eps": 40.74369112328767,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.64배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 789.64303519853,
          "newFairPrice": 789.9687986159513,
          "changePct": 0.04125451664870099,
          "epsEffect": 0.32576341742127973,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 40.6933->40.7101(적정PER 19.40배 유지 가정 시 +0.33) + 적정PER 19.40->19.40배(EPS 40.7101 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 789.9687986159513,
          "newFairPrice": 790.2945620333727,
          "changePct": 0.04123750431563198,
          "epsEffect": 0.3257634174214176,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 40.7101->40.7269(적정PER 19.40배 유지 가정 시 +0.33) + 적정PER 19.40->19.40배(EPS 40.7269 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "FIX": {
      "ticker": "FIX",
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 1098.469970703125,
      "fairPrice": 1206.3147202550624,
      "ratio": 0.9105998229639983,
      "bandAggressiveLe": 965.0517762040499,
      "bandDcaHigh": 1085.6832482295563,
      "bandFairHigh": 1326.9461922805688,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±65% (±40% 밖)",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
      "stockType": "고성장형",
      "stockTypeReason": "당해 회계연도 예상 EPS 성장률 76.1% · 2026-12-31 결산(기준 30% 초과)",
      "candidates": {
        "historicalPer": 25.175573140306934,
        "historicalPerYearsUsed": 5,
        "historicalPerEpsBasis": "TTM EPS",
        "sectorPer": 18.185436131626602,
        "sectorPerValidPeers": 3,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 18.185436131626602,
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
            "per": 18.185436131626602
          }
        ],
        "excluded": [],
        "note": "유효 비교군 3개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 66.33410997260275,
      "ttmEps": 46.32,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 45.736423205806,
        "peTTM": 24.0174,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": -1.2598808164810071,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 1166.1325478590172,
        "fairHistProxy": 934.4476901783441,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.6982832816952099,
        "candSpread": 1.7065155267569736,
        "fairAltExCappedGrowth": 1186.2236340570398,
        "fairAltGapPct": -1.6654929149645614,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 18.185436131626602,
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
          "fairPrice": 1206.3147202550624,
          "per": 18.185436131626602,
          "eps": 66.33410997260275,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 1990.0232991780824,
          "per": 30.0,
          "eps": 66.33410997260275,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 1.65배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 1238.905361938279,
          "newFairPrice": 1239.742229378734,
          "changePct": 0.06754894006962674,
          "epsEffect": 0.8368674404551333,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 66.2000->66.2447(적정PER 18.71배 유지 가정 시 +0.84) + 적정PER 18.71->18.71배(EPS 66.2447 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 1239.742229378734,
          "newFairPrice": 1238.751210144515,
          "changePct": -0.07993752336045398,
          "epsEffect": 0.8368674404551333,
          "perEffect": -1.827886674674244,
          "otherEffect": 0.0,
          "note": "EPS 66.2447->66.2894(적정PER 18.71배 유지 가정 시 +0.84) + 적정PER 18.71->18.69배(EPS 66.2894 유지 가정 시 -1.83)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "COHR": {
      "ticker": "COHR",
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_two_candidates",
      "candidateBadge": "후보 2개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 255.8300018310547,
      "fairPrice": 271.3120404671887,
      "ratio": 0.942936411485924,
      "bandAggressiveLe": 217.04963237375097,
      "bandDcaHigh": 244.18083642046983,
      "bandFairHigh": 298.4432445139076,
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
      "epsUsedForCandidates": 12.804217397260274,
      "ttmEps": 4.82,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 5.231237372399865,
        "peTTM": 48.9043,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 8.531895692943259,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 158.4975590165692,
        "fairHistProxy": 277.2485976424704,
        "proxyPer": 21.652912399143847,
        "trailingPer": 32.88331099928821,
        "modelSplitEligible": true,
        "modelSplitRatio": 2.423548503214816,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.37643846948672854,
        "candSpread": 2.423548503214816,
        "fairAltExCappedGrowth": 158.4975590165692,
        "fairAltGapPct": -41.58108178920382,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.189271632114078,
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
          "fairPrice": 384.1265219178082,
          "per": 30.0,
          "eps": 12.804217397260274,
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
          "date": "2026-12-10",
          "prevFairPrice": 270.6489266315723,
          "newFairPrice": 270.86996457677776,
          "changePct": 0.08166961826024909,
          "epsEffect": 0.3125581851104206,
          "perEffect": -0.09152023990496712,
          "otherEffect": 0.0,
          "note": "EPS 12.7600->12.7747(적정PER 21.21배 유지 가정 시 +0.31) + 적정PER 21.21->21.20배(EPS 12.7747 유지 가정 시 -0.09)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 270.86996457677776,
          "newFairPrice": 271.0910025219832,
          "changePct": 0.08160297342336521,
          "epsEffect": 0.312452615124615,
          "perEffect": -0.09141466991915678,
          "otherEffect": 0.0,
          "note": "EPS 12.7747->12.7895(적정PER 21.20배 유지 가정 시 +0.31) + 적정PER 21.20->21.20배(EPS 12.7895 유지 가정 시 -0.09)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "LITE": {
      "ticker": "LITE",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 574.780029296875,
      "fairPrice": 955.3720972602739,
      "ratio": 0.6016294917395798,
      "bandAggressiveLe": 764.2976778082192,
      "bandDcaHigh": 859.8348875342465,
      "bandFairHigh": 1050.9093069863013,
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
            "per": 22.98600716363108
          },
          {
            "ticker": "AAOI",
            "per": 17.8492
          }
        ],
        "excluded": [],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 31.845736575342464,
      "ttmEps": null,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": null,
        "peTTM": null,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "fairHistProxy": 971.9318775027241,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
          "fairPrice": 955.3720972602739,
          "per": 30.0,
          "eps": 31.845736575342464,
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
          "date": "2026-12-10",
          "prevFairPrice": 951.6595282191779,
          "newFairPrice": 952.8970512328767,
          "changePct": 0.13003841993938445,
          "epsEffect": 1.237523013698727,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 31.7220->31.7632(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 31.7632 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 952.8970512328767,
          "newFairPrice": 954.1345742465753,
          "changePct": 0.1298695396420275,
          "epsEffect": 1.2375230136986204,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 31.7632->31.8045(적정PER 30.00배 유지 가정 시 +1.24) + 적정PER 30.00->30.00배(EPS 31.8045 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "CEG": {
      "ticker": "CEG",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 225.92999267578125,
      "fairPrice": 280.9834138330519,
      "ratio": 0.8040687868146517,
      "bandAggressiveLe": 224.78673106644152,
      "bandDcaHigh": 252.8850724497467,
      "bandFairHigh": 309.0817552163571,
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
      "epsUsedForCandidates": 13.341633287671232,
      "ttmEps": 12.043176581864671,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.043176581864671,
        "peTTM": 18.76,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "fairHistTrailing": 280.9834138330519,
        "fairHistProxy": 229.57728413483173,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.9026763307153374,
        "candSpread": 2.5215593322910888,
        "fairAltExCappedGrowth": 219.8570808548958,
        "fairAltGapPct": -21.754427474667494,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 21.06064585755806,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 280.9834138330519,
          "per": 23.331337203522644,
          "eps": 12.043176581864671,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 158.7307478767397,
          "per": 11.8974,
          "eps": 13.341633287671232,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 400.24899863013695,
          "per": 30.0,
          "eps": 13.341633287671232,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.52배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 286.26792651006696,
          "newFairPrice": 292.63197733133666,
          "changePct": 2.2231099721351075,
          "epsEffect": 0.2646457310670358,
          "perEffect": 6.099405090202705,
          "otherEffect": 0.0,
          "note": "EPS 13.3604->13.3728(적정PER 21.43배 유지 가정 시 +0.26) + 적정PER 21.43->21.88배(EPS 13.3728 유지 가정 시 +6.10)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 292.63197733133666,
          "newFairPrice": 279.0139338264988,
          "changePct": -4.65364162489276,
          "epsEffect": -0.7449092350341978,
          "perEffect": -12.873134269803632,
          "otherEffect": 0.0,
          "note": "EPS 13.3728->13.3388(적정PER 21.88배 유지 가정 시 -0.74) + 적정PER 21.88->20.92배(EPS 13.3388 유지 가정 시 -12.87)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "VST": {
      "ticker": "VST",
      "asOf": "2026-12-12",
      "verdict": "적정",
      "action": "관망(적정가 근처)",
      "actionRaw": "관망(적정가 근처)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": true,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 125.44999694824219,
      "fairPrice": 129.65501271976962,
      "ratio": 0.9675676575604836,
      "bandAggressiveLe": 103.72401017581569,
      "bandDcaHigh": 116.68951144779265,
      "bandFairHigh": 142.62051399174658,
      "modelCheckNeeded": false,
      "confidence": "낮음",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±136% (±40% 밖) / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): 현금흐름 거부권 발동(2/3: FCF 2년 연속 악화(3.8B→2.5B→1.3B), 부채/자본 3.45); EPS 하향 수정이 상향보다 많음(방향은 보합)",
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
      "epsUsedForCandidates": 10.208274684931506,
      "ttmEps": 8.573322372527247,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 8.573322372527247,
        "peTTM": 14.6326,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "fairHistTrailing": 129.65501271976962,
        "fairHistProxy": 125.62763511152997,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.8398404859914652,
        "candSpread": 2.521559332291089,
        "fairAltExCappedGrowth": 125.55346997813686,
        "fairAltGapPct": -3.1634278194069054,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 12.700972174186704,
      "fairPriceBasis": "세 적정가 후보 중앙값",
      "fairPriceCandidates": [
        {
          "candidate": "historical_per",
          "fairPrice": 129.65501271976962,
          "per": 15.123076805701622,
          "eps": 8.573322372527247,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 121.4519272365041,
          "per": 11.8974,
          "eps": 10.208274684931506,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 306.2482405479452,
          "per": 30.0,
          "eps": 10.208274684931506,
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
          "date": "2026-12-10",
          "prevFairPrice": 132.7954585165914,
          "newFairPrice": 140.8432617667381,
          "changePct": 6.0603000584852165,
          "epsEffect": 0.735526905663663,
          "perEffect": 7.312276344483033,
          "otherEffect": 0.0,
          "note": "EPS 10.1457->10.2019(적정PER 13.09배 유지 가정 시 +0.74) + 적정PER 13.09->13.81배(EPS 10.2019 유지 가정 시 +7.31)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 140.8432617667381,
          "newFairPrice": 134.0764714618954,
          "changePct": -4.80448281299372,
          "epsEffect": 0.044312738605327334,
          "perEffect": -6.811103043448006,
          "otherEffect": 0.0,
          "note": "EPS 10.2019->10.2051(적정PER 13.81배 유지 가정 시 +0.04) + 적정PER 13.81->13.14배(EPS 10.2051 유지 가정 시 -6.81)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GEV": {
      "ticker": "GEV",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 1216.3863415341004,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 684.9299926757812,
      "fairPrice": 787.4139,
      "ratio": 0.8698474749757164,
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
        "finnhub": 38.78184216587762,
        "peTTM": 17.6611,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "gapPct": 1.7629025606864968,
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
        "earningsReleaseDate": "2026-10-28",
        "earningsReleaseAtUtc": "2026-10-29T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
      "asOf": "2026-12-12",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": true,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 175.94000244140625,
      "fairPrice": 158.24007123287672,
      "ratio": 1.1118549244235434,
      "bandAggressiveLe": 126.59205698630137,
      "bandDcaHigh": 142.41606410958906,
      "bandFairHigh": 174.0640783561644,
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
      "epsUsedForCandidates": 5.2746690410958905,
      "ttmEps": 1.6911649029113935,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.6911649029113935,
        "peTTM": 104.0348,
        "finnhubUpdated": "2026-12-12 02:41",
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.32062009762796967,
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
          "fairPrice": 158.24007123287672,
          "per": 30.0,
          "eps": 5.2746690410958905,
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
          "date": "2026-12-10",
          "prevFairPrice": 157.71825616438355,
          "newFairPrice": 157.89219452054795,
          "changePct": 0.11028422479076225,
          "epsEffect": 0.17393835616438477,
          "perEffect": 1.8698191974966006e-14,
          "otherEffect": 0.0,
          "note": "EPS 5.2573->5.2631(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.2631 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 157.89219452054795,
          "newFairPrice": 158.06613287671235,
          "changePct": 0.1101627326750233,
          "epsEffect": 0.1739383561643848,
          "perEffect": 1.871879041420645e-14,
          "otherEffect": 0.0,
          "note": "EPS 5.2631->5.2689(적정PER 30.00배 유지 가정 시 +0.17) + 적정PER 30.00->30.00배(EPS 5.2689 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AAPL": {
      "ticker": "AAPL",
      "asOf": "2026-12-12",
      "verdict": "고평가",
      "action": "신규 추격 금지",
      "actionRaw": "신규 추격 금지",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 338.6499938964844,
      "fairPrice": 195.19492945479996,
      "ratio": 1.7349323306828182,
      "bandAggressiveLe": 156.15594356383997,
      "bandDcaHigh": 175.67543650931998,
      "bandFairHigh": 214.71442240027997,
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
      "epsUsedForCandidates": 9.666872,
      "ttmEps": 8.944772831991578,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 8.944772831991578,
        "peTTM": 37.8601,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "fairHistTrailing": 306.30452114136534,
        "fairHistProxy": 272.21467434573924,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.925301672763597,
        "candSpread": 2.426651412480015,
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
          "fairPrice": 306.30452114136534,
          "per": 34.243968728400425,
          "eps": 8.944772831991578,
          "epsBasis": "TTM EPS"
        },
        {
          "candidate": "sector_per",
          "fairPrice": 195.19492945479996,
          "per": 20.192149999999998,
          "eps": 9.666872,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 126.2251840400616,
          "per": 13.057500300000001,
          "eps": 9.666872,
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
          "date": "2026-12-10",
          "prevFairPrice": 195.01376825104794,
          "newFairPrice": 195.11654961380546,
          "changePct": 0.052704669869878935,
          "epsEffect": 0.10278136275753966,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 9.6579->9.6630(적정PER 20.19배 유지 가정 시 +0.10) + 적정PER 20.19->20.19배(EPS 9.6630 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 195.11654961380546,
          "newFairPrice": 195.13049934680274,
          "changePct": 0.007149436080581717,
          "epsEffect": 0.013949732997261939,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 9.6630->9.6637(적정PER 20.19배 유지 가정 시 +0.01) + 적정PER 20.19->20.19배(EPS 9.6637 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "MSFT": {
      "ticker": "MSFT",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "적극 모아가기",
      "actionRaw": "적극 모아가기",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 439.9100036621094,
      "fairPrice": 610.4219361603986,
      "ratio": 0.7206654571249151,
      "bandAggressiveLe": 488.3375489283189,
      "bandDcaHigh": 549.3797425443587,
      "bandFairHigh": 671.4641297764384,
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
      "epsUsedForCandidates": 21.97343301369863,
      "ttmEps": 19.16,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 19.133010484516895,
        "peTTM": 22.9922,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": -0.14086385951516123,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 674.0440665000726,
        "fairHistProxy": 616.8500382689914,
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
        "earningsReleaseDate": "2026-10-28",
        "earningsReleaseAtUtc": "2026-10-29T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.8719620638275009,
        "candSpread": 1.5191750252561371,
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
          "fairPrice": 443.69085542755477,
          "per": 20.192149999999998,
          "eps": 21.97343301369863,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 610.4219361603986,
          "per": 27.779998500000005,
          "eps": 21.97343301369863,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 1.74배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 609.4676361297348,
          "newFairPrice": 609.785736139956,
          "changePct": 0.05219309301494861,
          "epsEffect": 0.31810001022123785,
          "perEffect": -7.798395402799804e-14,
          "otherEffect": 0.0,
          "note": "EPS 21.9391->21.9505(적정PER 27.78배 유지 가정 시 +0.32) + 적정PER 27.78->27.78배(EPS 21.9505 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 609.785736139956,
          "newFairPrice": 610.1038361501774,
          "changePct": 0.05216586603598505,
          "epsEffect": 0.31810001022123785,
          "perEffect": 7.802463503298584e-14,
          "otherEffect": 0.0,
          "note": "EPS 21.9505->21.9620(적정PER 27.78배 유지 가정 시 +0.32) + 적정PER 27.78->27.78배(EPS 21.9620 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "GOOGL": {
      "ticker": "GOOGL",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 268.8500061035156,
      "fairPrice": 344.42794522400004,
      "ratio": 0.7805696658227542,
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
        "finnhub": 18.85105709682618,
        "peTTM": 14.2618,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": -1.6124368641639797,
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
        "earningsReleaseDate": "2026-10-28",
        "earningsReleaseAtUtc": "2026-10-29T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "분할매수",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 687.3400268554688,
      "fairPrice": 774.6347225341274,
      "ratio": 0.8873085686204665,
      "bandAggressiveLe": 619.707778027302,
      "bandDcaHigh": 697.1712502807146,
      "bandFairHigh": 852.0981947875401,
      "modelCheckNeeded": false,
      "confidence": "보통",
      "confidenceNote": "적정가 후보 중 최대 괴리 ±29%",
      "bizRiskBadge": false,
      "bizRiskDetail": [],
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
      "epsUsedForCandidates": 33.48345558904109,
      "ttmEps": 29.33,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 31.160012823027454,
        "peTTM": 22.0584,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 6.239389099991333,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 716.4230703715406,
        "fairHistProxy": 664.2222840466625,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.8759549898308437,
        "candSpread": 1.3940474740214297,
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
          "fairPrice": 774.6347225341274,
          "per": 23.13485,
          "eps": 33.48345558904109,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 998.7277715821232,
          "per": 29.8275,
          "eps": 33.48345558904109,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": null,
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 775.1985353082465,
          "newFairPrice": 774.0343015536671,
          "changePct": -0.1501852366267014,
          "epsEffect": -1.164233754579397,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 33.5078->33.4575(적정PER 23.13배 유지 가정 시 -1.16) + 적정PER 23.13->23.13배(EPS 33.4575 유지 가정 시 +0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 774.0343015536671,
          "newFairPrice": 774.3345120438973,
          "changePct": 0.038785166190653815,
          "epsEffect": 0.30021049023018437,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 33.4575->33.4705(적정PER 23.13배 유지 가정 시 +0.30) + 적정PER 23.13->23.13배(EPS 33.4705 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "AMZN": {
      "ticker": "AMZN",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수",
      "actionRaw": "적극 모아가기",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": 433.9830201112066,
      "fairBasisMode": "a_kept_b_higher",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 252.38999938964844,
      "fairPrice": 320.7627,
      "ratio": 0.7868433561310229,
      "bandAggressiveLe": 256.61016,
      "bandDcaHigh": 288.68643000000003,
      "bandFairHigh": 352.83897,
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
      "epsUsedForCandidates": 10.69209,
      "ttmEps": 12.37,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 12.589097299504118,
        "peTTM": 20.0483,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 1.7711988642208576,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 636.5090219474132,
        "fairHistProxy": 327.16005837853083,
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
        "earningsReleaseDate": "2026-10-29",
        "earningsReleaseAtUtc": "2026-10-30T04:59:00+00:00",
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 1.1569300295826166,
        "candSpread": 2.7500095987202275,
        "fairAltExCappedGrowth": 433.9830201112066,
        "fairAltGapPct": 35.29722131382689,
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
          "fairPrice": 231.45701827500002,
          "per": 21.6475,
          "eps": 10.69209,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 320.7627,
          "per": 30.0,
          "eps": 10.69209,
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
          "date": "2026-12-09",
          "prevFairPrice": 320.166,
          "newFairPrice": 320.76090000000005,
          "changePct": 0.18580986113455283,
          "epsEffect": 0.5949000000000204,
          "perEffect": 3.798572123514532e-14,
          "otherEffect": 0.0,
          "note": "EPS 10.6722->10.6920(적정PER 30.00배 유지 가정 시 +0.59) + 적정PER 30.00->30.00배(EPS 10.6920 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "ORCL": {
      "ticker": "ORCL",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.44배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.44배)",
      "actionCapReason": "cashflow_veto_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": true,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_capped_not_used",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 97.18000030517578,
      "fairPrice": 220.16195947106576,
      "ratio": 0.44140232281111863,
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
        "sectorPer": 17.209824926003833,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 30.0,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 17.209824926003833,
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
            "per": 20.271359852007663
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 9.69465109589041,
      "ttmEps": 6.38,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 6.11014356166264,
        "peTTM": 15.9047,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": -4.2297247388300985,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 220.16195947106576,
        "fairHistProxy": 275.2582476961319,
        "proxyPer": 28.39279567397888,
        "trailingPer": 34.508144117721905,
        "modelSplitEligible": false,
        "modelSplitRatio": null,
        "actionBeforeModelSplit": null,
        "modelSplitMode": "on"
      },
      "earningsStatus": {
        "latestOfficialPeriodEnd": "2026-08-31",
        "latestOfficialSource": "10-Q 2026-09-11",
        "valuationActualPeriodEnd": "2026-08-31",
        "valuationPeriods": "Q4'25~Q3'26",
        "earningsReleaseDate": null,
        "earningsReleaseAtUtc": null,
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
        "periodCompareMethod": "fiscal_period",
        "pendingReflection": false,
        "consensusPreRelease": false,
        "actualComponents": {
          "periodEnd": "2026-08-31",
          "eps": "반영",
          "revenue": "반영",
          "cashflow": "반영",
          "fcfProxy": true
        }
      },
      "diag": {
        "epsTtmNtmRatio": 0.6580948542546827,
        "candSpread": 1.743190307222148,
        "fairAltExCappedGrowth": 193.50260377501547,
        "fairAltGapPct": -12.108974574944186,
        "fairAltApplicable": true,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 22.709632073751784,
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
          "fairPrice": 166.84324807896516,
          "per": 17.209824926003833,
          "eps": 9.69465109589041,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 290.8395328767123,
          "per": 30.0,
          "eps": 9.69465109589041,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": true,
      "dispersionFlag": "최대/최소 2.01배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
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
      "nextUpdateDate": "2026-12-15"
    },
    "CRM": {
      "ticker": "CRM",
      "asOf": "2026-12-12",
      "verdict": "매수",
      "action": "분할매수 · 모델 점검 필요(현재가/적정가 0.43배)",
      "actionRaw": "적극 모아가기 · 모델 점검 필요(현재가/적정가 0.43배)",
      "actionCapReason": "low_confidence_cap",
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": "median",
      "sectorFewPeers": true,
      "currentPrice": 164.5500030517578,
      "fairPrice": 380.66876546917814,
      "ratio": 0.4322655756874307,
      "bandAggressiveLe": 304.53501237534255,
      "bandDcaHigh": 342.60188892226034,
      "bandFairHigh": 418.735642016096,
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
        "sectorPer": 17.13929492600383,
        "sectorPerValidPeers": 4,
        "sectorPerEpsBasis": "NTM EPS",
        "growthPerPeg": 23.407500000000002,
        "growthPerPegEpsBasis": "NTM EPS"
      },
      "sectorPeerDisplay": {
        "basis": "forwardPE",
        "medianPer": 17.13929492600383,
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
            "per": 20.271359852007663
          },
          {
            "ticker": "ADBE",
            "per": 9.15169
          }
        ],
        "excluded": [],
        "note": "유효 비교군 4개 중앙값 (제외 0개) · 비교군 소수(5개 미만)"
      },
      "epsUsedForCandidates": 16.262683561643836,
      "ttmEps": 11.25,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 11.725848390716079,
        "peTTM": 14.0331,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 4.229763473031811,
        "gapCause": null,
        "source": "quarterly_sum(검증 통과)"
      },
      "normalizationSensitivity": null,
      "wo32": {
        "histMode": "trailing",
        "fairHistTrailing": 591.8857501008523,
        "fairHistProxy": 694.6685050723784,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.6917677489915353,
        "candSpread": 2.1235022263824193,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 23.407500000000002,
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
          "fairPrice": 278.7309298512881,
          "per": 17.13929492600383,
          "eps": 16.262683561643836,
          "epsBasis": "NTM EPS"
        },
        {
          "candidate": "growth_per_peg",
          "fairPrice": 380.66876546917814,
          "per": 23.407500000000002,
          "eps": 16.262683561643836,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 3.07배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 380.7848438630137,
          "newFairPrice": 380.3950464472603,
          "changePct": -0.10236684102206722,
          "epsEffect": -0.1457980273972332,
          "perEffect": -0.24399938835611587,
          "otherEffect": 0.0,
          "note": "EPS 16.2729->16.2666(적정PER 23.40배 유지 가정 시 -0.15) + 적정PER 23.40->23.39배(EPS 16.2666 유지 가정 시 -0.24)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 380.3950464472603,
          "newFairPrice": 380.3195417280822,
          "changePct": -0.019849027973237714,
          "epsEffect": -0.07550471917812132,
          "perEffect": 0.0,
          "otherEffect": 0.0,
          "note": "EPS 16.2666->16.2634(적정PER 23.39배 유지 가정 시 -0.08) + 적정PER 23.39->23.39배(EPS 16.2634 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "PLTR": {
      "ticker": "PLTR",
      "asOf": "2026-12-12",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.38배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 2.38배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "a_kept_one_candidate",
      "candidateBadge": "후보 1개",
      "lowConfidenceCapEligible": true,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 179.8300018310547,
      "fairPrice": 75.64250136986301,
      "ratio": 2.3773672019616923,
      "bandAggressiveLe": 60.514001095890414,
      "bandDcaHigh": 68.07825123287671,
      "bandFairHigh": 83.20675150684932,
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
            "per": 20.271359852007663
          }
        ],
        "excluded": [
          {
            "ticker": "SNOW",
            "reason": "NTM PER 125.7배 >80배 제외"
          },
          {
            "ticker": "DDOG",
            "reason": "NTM PER 80.2배 >80배 제외"
          }
        ],
        "note": "유효 비교군 2개 이하(최소 3개 기준 미달)"
      },
      "epsUsedForCandidates": 2.521416712328767,
      "ttmEps": 1.43,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 1.5140123965903753,
        "peTTM": 118.7771,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": 5.874992768557719,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.5671414776493885,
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
          "fairPrice": 75.64250136986301,
          "per": 30.0,
          "eps": 2.521416712328767,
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
          "date": "2026-12-10",
          "prevFairPrice": 75.43060684931505,
          "newFairPrice": 75.50123835616438,
          "changePct": 0.09363772850246574,
          "epsEffect": 0.07063150684932573,
          "perEffect": -8.941142742477408e-15,
          "otherEffect": 0.0,
          "note": "EPS 2.5144->2.5167(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.5167 유지 가정 시 -0.00)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 75.50123835616438,
          "newFairPrice": 75.5718698630137,
          "changePct": 0.09355013028545535,
          "epsEffect": 0.0706315068493124,
          "perEffect": 1.7899014386324007e-14,
          "otherEffect": 0.0,
          "note": "EPS 2.5167->2.5191(적정PER 30.00배 유지 가정 시 +0.07) + 적정PER 30.00->30.00배(EPS 2.5191 유지 가정 시 +0.00)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    },
    "TSLA": {
      "ticker": "TSLA",
      "asOf": "2026-12-12",
      "verdict": "고평가",
      "action": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 7.85배)",
      "actionRaw": "신규 추격 금지 · 모델 점검 필요(현재가/적정가 7.85배)",
      "actionCapReason": null,
      "dataDeficitPrevAction": null,
      "dataDeficit": null,
      "cashflowVeto": false,
      "fairPriceUpper": null,
      "fairPriceB": null,
      "fairBasisMode": "median",
      "candidateBadge": null,
      "lowConfidenceCapEligible": false,
      "sectorPerMethod": null,
      "sectorFewPeers": null,
      "currentPrice": 349.1700134277344,
      "fairPrice": 44.497485187847815,
      "ratio": 7.846960608081557,
      "bandAggressiveLe": 35.597988150278255,
      "bandDcaHigh": 40.047736669063035,
      "bandFairHigh": 48.9472337066326,
      "modelCheckNeeded": true,
      "confidence": "낮음",
      "confidenceNote": "현재가/적정가가 2배 초과 또는 0.5배 미만 - 모델 점검 필요로 강제 낮음 / 사업 위험으로 신뢰도 1단계 하향(낮음→낮음): EPS 수정 방향 하향(하향)",
      "bizRiskBadge": true,
      "bizRiskDetail": [
        "EPS 수정 방향 하향(하향)"
      ],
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
      "epsUsedForCandidates": 2.1422139452054796,
      "ttmEps": 0.91,
      "ttmEpsSelection": {
        "rule": "verified_quarterly_sum",
        "finnhub": 0.8176653682368136,
        "peTTM": 427.0329,
        "finnhubUpdated": "2026-12-12 02:40",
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
        "gapPct": -10.146662831119391,
        "gapPrevPct": -24.290243681776523,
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
        "modelSplitRatio": 1.1303291946950296,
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
        "consensusUpdatedAtUtc": "2026-12-11T17:42:32.668222+00:00",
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
        "epsTtmNtmRatio": 0.42479417241993234,
        "candSpread": 1.1303291946950296,
        "fairAltExCappedGrowth": null,
        "fairAltGapPct": null,
        "fairAltApplicable": false,
        "note": "2026-10-22 지시[2] 병행 기록/진단용 - 판정·적정가·신뢰도 계산에는 전혀 반영 안 됨. 성장률PER이 30배 상한에 안 걸렸으면 fairAlt*는 비움."
      },
      "epsBasisNote": null,
      "convertedFairPer": 20.771727906747262,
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
          "fairPrice": 47.21975056585969,
          "per": 22.04249985,
          "eps": 2.1422139452054796,
          "epsBasis": "NTM EPS"
        }
      ],
      "growthPerCapped": false,
      "dispersionFlag": "최대/최소 2.08배 > 기준 1.5배 - 계산은 그대로, 원인 점검 필요",
      "qualityWarnings": [
        "과거 PER 이력 부족(2년치)",
        "⚠ 사업 경고(현금흐름/EPS 하향): EPS 수정 방향 하향(하향)"
      ],
      "recentChanges": [
        {
          "date": "2026-12-10",
          "prevFairPrice": 44.45785035750109,
          "newFairPrice": 44.47106196761666,
          "changePct": 0.02971715908289932,
          "epsEffect": 0.024919550001262395,
          "perEffect": -0.01170793988568768,
          "otherEffect": 0.0,
          "note": "EPS 2.1386->2.1398(적정PER 20.79배 유지 가정 시 +0.02) + 적정PER 20.79->20.78배(EPS 2.1398 유지 가정 시 -0.01)",
          "ruleChange": null
        },
        {
          "date": "2026-12-11",
          "prevFairPrice": 44.47106196761666,
          "newFairPrice": 44.48427357773224,
          "changePct": 0.02970833061103077,
          "epsEffect": 0.02491299113376358,
          "perEffect": -0.011701381018190427,
          "otherEffect": 0.0,
          "note": "EPS 2.1398->2.1410(적정PER 20.78배 유지 가정 시 +0.02) + 적정PER 20.78->20.78배(EPS 2.1410 유지 가정 시 -0.01)",
          "ruleChange": null
        },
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
        }
      ],
      "nextUpdateDate": "2027-01-01"
    }
  }
};
if (typeof window !== 'undefined') { window.PRICE_MAP_DATA = PRICE_MAP_DATA; }
