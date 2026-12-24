// 자동 생성 파일 - buy_signal_telegram.py 실행 시마다 갱신됨. 직접 수정하지 마세요.
// 티커별 SEC 8-K(Item 2.02) 공시에서 파싱한 공식 매출/EPS 가이던스 이력.
// 각 기록: filingDate, sourceUrl(SEC 원문), guidance{metrics,targetPeriod}, comparison(이전 동일기간 가이던스 대비 상향/하향/유지), outcome(실제 결과 확정 시 대조 결과).
const GUIDANCE_HISTORY_DATA = {
  "AMAT": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-11-14",
      "accessionNumber": "0000006951-24-000037",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000000695124000037/exhibit991q42024earningsre.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 7.15,
            "plusMinus": 400.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 2.29,
            "plusMinus": 0.18,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "first quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q1'25",
        "actual": 7.166,
        "low": 6.75,
        "high": 7.55,
        "unit": "billion",
        "variancePct": 0.22,
        "actualEndDate": "2025-01-26",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-13",
      "accessionNumber": "0000006951-25-000005",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000000695125000005/exhibit991q12025earningsre.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 7100.0,
            "plusMinus": 400.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          },
          {
            "metric": "eps",
            "center": 2.3,
            "plusMinus": 0.18,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-05-15",
      "accessionNumber": "0000006951-25-000017",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000000695125000017/exhibit991q22025earningsre.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 7200.0,
            "plusMinus": 500.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          },
          {
            "metric": "eps",
            "center": 2.35,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-08-14",
      "accessionNumber": "0000006951-25-000032",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000000695125000032/exhibit991q32025earningsre.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 6700.0,
            "plusMinus": 500.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          },
          {
            "metric": "eps",
            "center": 2.11,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-11-13",
      "accessionNumber": "0001628280-25-051998",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000162828025051998/exhibit991q42025earningsre.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 6850.0,
            "plusMinus": 500.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          },
          {
            "metric": "eps",
            "center": 2.18,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-12",
      "accessionNumber": "0001628280-26-007661",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000162828026007661/exhibit991q12026earningsre.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 7650.0,
            "plusMinus": 500.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          },
          {
            "metric": "eps",
            "center": 2.64,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-05-14",
      "accessionNumber": "0001628280-26-035071",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000162828026035071/exhibit991q22026earningsre.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 8950.0,
            "plusMinus": 500.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          },
          {
            "metric": "eps",
            "center": 3.36,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1790509161.0760088,
      "filingDate": "2026-08-13",
      "accessionNumber": "0001628280-26-056699",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000162828026056699/exhibit991q32026earningsre.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 10250.0,
            "plusMinus": 500.0,
            "unit": "million",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 4.02,
            "plusMinus": 0.2,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "q3 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1798117206.1589215,
      "filingDate": "2026-11-12",
      "accessionNumber": "0001628280-26-073360",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000162828026073360/exhibit991q42026earningsre.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 11100.0,
            "plusMinus": 500.0,
            "unit": "million",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 4.35,
            "plusMinus": 0.2,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "COHR": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-11-06",
      "accessionNumber": "0001193125-24-252062",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312524252062/d857703dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.33,
            "high": 1.41,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 0.61,
            "high": 0.77,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-05",
      "accessionNumber": "0001193125-25-020821",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312525020821/d835094dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.39,
            "high": 1.48,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 0.75,
            "high": 0.95,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "third quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q1'25",
        "actual": 1.4979,
        "low": 1.39,
        "high": 1.48,
        "unit": "billion",
        "variancePct": 4.38,
        "actualEndDate": "2025-03-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-05-07",
      "accessionNumber": "0001193125-25-114882",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312525114882/d930395dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.425,
            "high": 1.575,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 0.81,
            "high": 1.01,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "fourth quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q2'25",
        "actual": 1.5294,
        "low": 1.425,
        "high": 1.575,
        "unit": "billion",
        "variancePct": 1.96,
        "actualEndDate": "2025-06-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-08-13",
      "accessionNumber": "0001193125-25-179833",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312525179833/d22249dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.46,
            "high": 1.6,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 0.93,
            "high": 1.13,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "first quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q3'25",
        "actual": 1.5814,
        "low": 1.46,
        "high": 1.6,
        "unit": "billion",
        "variancePct": 3.36,
        "actualEndDate": "2025-09-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-11-05",
      "accessionNumber": "0001193125-25-266951",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312525266951/d27982dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.56,
            "high": 1.7,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.1,
            "high": 1.3,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "second quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q4'25",
        "actual": 1.6856,
        "low": 1.56,
        "high": 1.7,
        "unit": "billion",
        "variancePct": 3.41,
        "actualEndDate": "2025-12-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-04",
      "accessionNumber": "0001193125-26-037556",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312526037556/d101115dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.7,
            "high": 1.84,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.28,
            "high": 1.48,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "third quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q1'26",
        "actual": 1.8056,
        "low": 1.7,
        "high": 1.84,
        "unit": "billion",
        "variancePct": 2.01,
        "actualEndDate": "2026-03-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-05-06",
      "accessionNumber": "0001193125-26-208972",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312526208972/d57080dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.91,
            "high": 2.05,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.52,
            "high": 1.72,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q2'26",
        "actual": 2.0455,
        "low": 1.91,
        "high": 2.05,
        "unit": "billion",
        "variancePct": 3.31,
        "actualEndDate": "2026-06-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1790422462.603656,
      "filingDate": "2026-08-12",
      "accessionNumber": "0001193125-26-346860",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312526346860/d128030dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 2.2,
            "high": 2.4,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.85,
            "high": 2.05,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 2.3703,
        "low": 2.2,
        "high": 2.4,
        "unit": "billion",
        "variancePct": 3.06,
        "actualEndDate": "2026-09-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1797687059.8438637,
      "filingDate": "2026-11-04",
      "accessionNumber": "0001193125-26-447200",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312526447200/d176836dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 2.55,
            "high": 2.75,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 2.28,
            "high": 2.48,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "second quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "LITE": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-11-07",
      "accessionNumber": "0001628280-24-046302",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828024046302/lite_ex991xq1fy25.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 380.0,
            "high": 400.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 0.3,
            "high": 0.4,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-03",
      "accessionNumber": "0001193125-25-019371",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000119312525019371/d842830dex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 380.0,
            "high": 400.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 0.4,
            "high": 0.42,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-06",
      "accessionNumber": "0001628280-25-004265",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828025004265/lite_ex991xq2fy25.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 410.0,
            "high": 425.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 0.47,
            "high": 0.53,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "third quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q1'25",
        "actual": 425.2,
        "low": 410.0,
        "high": 425.0,
        "unit": "million",
        "variancePct": 1.84,
        "actualEndDate": "2025-03-29",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-05-06",
      "accessionNumber": "0001628280-25-022709",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828025022709/lite_ex991xq3fy25.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 440.0,
            "high": 470.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 0.7,
            "high": 0.8,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-08-12",
      "accessionNumber": "0001628280-25-039896",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828025039896/lite_ex991xq4fy25.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 510.0,
            "high": 540.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 0.95,
            "high": 1.1,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-11-04",
      "accessionNumber": "0001628280-25-048860",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828025048860/lite_ex991xq1fy26.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 630.0,
            "high": 670.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 1.3,
            "high": 1.5,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-03",
      "accessionNumber": "0001628280-26-005005",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828026005005/lite_ex991xq2fy26.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 780.0,
            "high": 830.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 2.15,
            "high": 2.35,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "third quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q1'26",
        "actual": 808.4,
        "low": 780.0,
        "high": 830.0,
        "unit": "million",
        "variancePct": 0.42,
        "actualEndDate": "2026-03-28",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-05-05",
      "accessionNumber": "0001628280-26-030530",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828026030530/lite_ex991xq3fy26.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 960.0,
            "high": 1.01,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 2.85,
            "high": 3.05,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1790332411.6500573,
      "filingDate": "2026-08-11",
      "accessionNumber": "0001628280-26-055726",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828026055726/lite_ex991xq4fy26.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.225,
            "high": 1.275,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 4.05,
            "high": 4.35,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 1.2626,
        "low": 1.225,
        "high": 1.275,
        "unit": "billion",
        "variancePct": 1.01,
        "actualEndDate": "2026-09-26",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1797505944.2803545,
      "filingDate": "2026-11-02",
      "accessionNumber": "0001628280-26-068655",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828026068655/lite_ex991xq1fy27.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.575,
            "high": 1.625,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 5.9,
            "high": 6.2,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "second quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "CRM": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-12-03",
      "accessionNumber": "0001108524-24-000033",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852424000033/crm-q3fy25xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 9.9,
            "high": 10.1,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fiscal year 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-26",
      "accessionNumber": "0001108524-25-000002",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852425000002/crm-q4fy25xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 40.5,
            "high": 40.9,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fiscal year 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-05-28",
      "accessionNumber": "0001108524-25-000027",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852425000027/crm-q1fy26xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 10.11,
            "high": 10.16,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-09-03",
      "accessionNumber": "0001108524-25-000083",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852425000083/crm-q2fy26xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 10.24,
            "high": 10.29,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-12-03",
      "accessionNumber": "0001108524-25-000234",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852425000234/crm-q3fy26xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 41.45,
            "high": 41.55,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q1'26",
        "actual": 11.201,
        "low": 41.45,
        "high": 41.55,
        "unit": "billion",
        "variancePct": -73.01,
        "actualEndDate": "2026-01-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-25",
      "accessionNumber": "0001108524-26-000056",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000056/crm-q4fy26xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 45.8,
            "high": 46.2,
            "unit": "billion"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q2'26",
        "actual": 11.133,
        "low": 45.8,
        "high": 46.2,
        "unit": "billion",
        "variancePct": -75.8,
        "actualEndDate": "2026-04-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-05-27",
      "accessionNumber": "0001108524-26-000125",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000125/crm-q1fy27xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 11.27,
            "high": 11.35,
            "unit": "billion"
          }
        ],
        "targetPeriod": "second quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 11.345,
        "low": 11.27,
        "high": 11.35,
        "unit": "billion",
        "variancePct": 0.31,
        "actualEndDate": "2026-07-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1791641765.2567627,
      "filingDate": "2026-08-26",
      "accessionNumber": "0001108524-26-000187",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000187/crm-q2fy27xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 46.1,
            "high": 46.4,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.81,
            "high": 1.83,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 1.81,
            "high": 1.83,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "second quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "available",
        "targetPeriod": "second quarter 2027",
        "overall": "raised",
        "metrics": [
          {
            "metric": "revenue",
            "direction": "raised",
            "previousMidpoint": 11.31,
            "currentMidpoint": 46.25,
            "changePct": 308.93,
            "unit": "billion"
          }
        ]
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q4'26",
        "actual": 11.63,
        "low": 46.1,
        "high": 46.4,
        "unit": "billion",
        "variancePct": -74.85,
        "actualEndDate": "2026-10-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      }
    },
    {
      "capturedAt": 1798137344.2102826,
      "filingDate": "2026-12-02",
      "accessionNumber": "0001108524-26-000258",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000258/crm-q3fy27xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 12.14,
            "high": 12.29,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.42,
            "high": 1.44,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 1.42,
            "high": 1.44,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "third quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "MRVL": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-12-03",
      "accessionNumber": "0001835632-24-000197",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000183563224000197/q325_8kx1122024ex-991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 1.8,
            "plusMinus": 5.0,
            "unit": "billion",
            "deltaUnit": "percent",
            "_deltaUnitCorrection": "2026-09-15 외부 검토로 발견 - MRVL 8-K는 매출 가이던스를 항상 금액이 아니라 비율(+/- X%)로 제시하는데, 예전 파싱 코드가 \"%\" 뒤 \\b 경계 처리 버그로 percent를 못 알아채고 매번 center와 같은 단위(billion)로 잘못 저장했다(실측: 2026-08-27 공시 원문 재확인 결과 \"+/- 5%\"이고 대상분기는 FY2027 Q3). 코드는 고쳤고(percent 인식·계산 수정), 이 기록들은 같은 반복 패턴이라 일괄 보정한다."
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-03-05",
      "accessionNumber": "0001835632-25-000051",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000183563225000051/q425_8kx212025ex-991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 1.875,
            "plusMinus": 5.0,
            "unit": "billion",
            "deltaUnit": "percent",
            "_deltaUnitCorrection": "2026-09-15 외부 검토로 발견 - MRVL 8-K는 매출 가이던스를 항상 금액이 아니라 비율(+/- X%)로 제시하는데, 예전 파싱 코드가 \"%\" 뒤 \\b 경계 처리 버그로 percent를 못 알아채고 매번 center와 같은 단위(billion)로 잘못 저장했다(실측: 2026-08-27 공시 원문 재확인 결과 \"+/- 5%\"이고 대상분기는 FY2027 Q3). 코드는 고쳤고(percent 인식·계산 수정), 이 기록들은 같은 반복 패턴이라 일괄 보정한다."
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-05-06",
      "accessionNumber": "0001193125-25-113881",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000119312525113881/d920821dex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 1.875,
            "plusMinus": 2.0,
            "unit": "billion",
            "deltaUnit": "percent",
            "_deltaUnitCorrection": "2026-09-15 외부 검토로 발견 - MRVL 8-K는 매출 가이던스를 항상 금액이 아니라 비율(+/- X%)로 제시하는데, 예전 파싱 코드가 \"%\" 뒤 \\b 경계 처리 버그로 percent를 못 알아채고 매번 center와 같은 단위(billion)로 잘못 저장했다(실측: 2026-08-27 공시 원문 재확인 결과 \"+/- 5%\"이고 대상분기는 FY2027 Q3). 코드는 고쳤고(percent 인식·계산 수정), 이 기록들은 같은 반복 패턴이라 일괄 보정한다."
          }
        ],
        "targetPeriod": "first quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q2'25",
        "actual": 1.8953,
        "low": 1.8375,
        "high": 1.9125,
        "unit": "billion",
        "variancePct": 1.08,
        "actualEndDate": "2025-05-03",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-05-29",
      "accessionNumber": "0001835632-25-000115",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000183563225000115/q126_8kx532025ex-991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.0,
            "plusMinus": 5.0,
            "unit": "billion",
            "deltaUnit": "percent",
            "_deltaUnitCorrection": "2026-09-15 외부 검토로 발견 - MRVL 8-K는 매출 가이던스를 항상 금액이 아니라 비율(+/- X%)로 제시하는데, 예전 파싱 코드가 \"%\" 뒤 \\b 경계 처리 버그로 percent를 못 알아채고 매번 center와 같은 단위(billion)로 잘못 저장했다(실측: 2026-08-27 공시 원문 재확인 결과 \"+/- 5%\"이고 대상분기는 FY2027 Q3). 코드는 고쳤고(percent 인식·계산 수정), 이 기록들은 같은 반복 패턴이라 일괄 보정한다."
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-08-28",
      "accessionNumber": "0001835632-25-000187",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000183563225000187/q226_8kx822025ex-991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.06,
            "plusMinus": 5.0,
            "unit": "billion",
            "deltaUnit": "percent",
            "_deltaUnitCorrection": "2026-09-15 외부 검토로 발견 - MRVL 8-K는 매출 가이던스를 항상 금액이 아니라 비율(+/- X%)로 제시하는데, 예전 파싱 코드가 \"%\" 뒤 \\b 경계 처리 버그로 percent를 못 알아채고 매번 center와 같은 단위(billion)로 잘못 저장했다(실측: 2026-08-27 공시 원문 재확인 결과 \"+/- 5%\"이고 대상분기는 FY2027 Q3). 코드는 고쳤고(percent 인식·계산 수정), 이 기록들은 같은 반복 패턴이라 일괄 보정한다."
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-12-02",
      "accessionNumber": "0001835632-25-000193",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000183563225000193/q326_8kx1112025ex-991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.2,
            "plusMinus": 5.0,
            "unit": "billion",
            "deltaUnit": "percent",
            "_deltaUnitCorrection": "2026-09-15 외부 검토로 발견 - MRVL 8-K는 매출 가이던스를 항상 금액이 아니라 비율(+/- X%)로 제시하는데, 예전 파싱 코드가 \"%\" 뒤 \\b 경계 처리 버그로 percent를 못 알아채고 매번 center와 같은 단위(billion)로 잘못 저장했다(실측: 2026-08-27 공시 원문 재확인 결과 \"+/- 5%\"이고 대상분기는 FY2027 Q3). 코드는 고쳤고(percent 인식·계산 수정), 이 기록들은 같은 반복 패턴이라 일괄 보정한다."
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-03-05",
      "accessionNumber": "0001835632-26-000006",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000183563226000006/q426_8kx1312026ex-991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.4,
            "plusMinus": 5.0,
            "unit": "billion",
            "deltaUnit": "percent",
            "_deltaUnitCorrection": "2026-09-15 외부 검토로 발견 - MRVL 8-K는 매출 가이던스를 항상 금액이 아니라 비율(+/- X%)로 제시하는데, 예전 파싱 코드가 \"%\" 뒤 \\b 경계 처리 버그로 percent를 못 알아채고 매번 center와 같은 단위(billion)로 잘못 저장했다(실측: 2026-08-27 공시 원문 재확인 결과 \"+/- 5%\"이고 대상분기는 FY2027 Q3). 코드는 고쳤고(percent 인식·계산 수정), 이 기록들은 같은 반복 패턴이라 일괄 보정한다."
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-05-27",
      "accessionNumber": "0001835632-26-000014",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000183563226000014/q127_8kx522026ex-991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.7,
            "plusMinus": 5.0,
            "unit": "billion",
            "deltaUnit": "percent",
            "_deltaUnitCorrection": "2026-09-15 외부 검토로 발견 - MRVL 8-K는 매출 가이던스를 항상 금액이 아니라 비율(+/- X%)로 제시하는데, 예전 파싱 코드가 \"%\" 뒤 \\b 경계 처리 버그로 percent를 못 알아채고 매번 center와 같은 단위(billion)로 잘못 저장했다(실측: 2026-08-27 공시 원문 재확인 결과 \"+/- 5%\"이고 대상분기는 FY2027 Q3). 코드는 고쳤고(percent 인식·계산 수정), 이 기록들은 같은 반복 패턴이라 일괄 보정한다."
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1791712870.0760913,
      "filingDate": "2026-08-27",
      "accessionNumber": "0001835632-26-000022",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000183563226000022/q227_8kx812026ex-991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.15,
            "plusMinus": 5.0,
            "unit": "billion",
            "deltaUnit": "percent"
          },
          {
            "metric": "eps",
            "center": 0.53,
            "plusMinus": 0.05,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "center": 1.1,
            "plusMinus": 0.05,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "third quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q4'26",
        "actual": 3.1552,
        "low": 2.9925,
        "high": 3.3075,
        "unit": "billion",
        "variancePct": 0.17,
        "actualEndDate": "2026-10-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1798137344.2102826,
      "filingDate": "2026-12-01",
      "accessionNumber": "0001104659-26-133339",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000110465926133339/tm2630963d1_ex99-1.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.9,
            "plusMinus": 5.0,
            "unit": "billion",
            "deltaUnit": "percent"
          },
          {
            "metric": "eps",
            "center": 0.89,
            "plusMinus": 0.09,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "center": 1.47,
            "plusMinus": 0.09,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fourth quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "META": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-30",
      "accessionNumber": "0001326801-24-000077",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000132680124000077/meta-09302024xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 45.0,
            "high": 48.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fourth quarter 2024",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q4'24",
        "actual": 48.385,
        "low": 45.0,
        "high": 48.0,
        "unit": "billion",
        "variancePct": 4.05,
        "actualEndDate": "2024-12-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-01-29",
      "accessionNumber": "0001326801-25-000014",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000132680125000014/meta-12312024xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 39.5,
            "high": 41.8,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-30",
      "accessionNumber": "0001326801-25-000050",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000132680125000050/meta-03312025xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 42.5,
            "high": 45.5,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-30",
      "accessionNumber": "0001628280-25-036719",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000162828025036719/meta-06302025xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 47.5,
            "high": 50.5,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-29",
      "accessionNumber": "0001628280-25-047114",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000162828025047114/meta-09302025xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 56.0,
            "high": 59.0,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 6.2,
            "high": 7.25,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-01-28",
      "accessionNumber": "0001628280-26-003832",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026003832/meta-12312025xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 53.5,
            "high": 56.5,
            "unit": "billion"
          }
        ],
        "targetPeriod": "first quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q1'26",
        "actual": 56.311,
        "low": 53.5,
        "high": 56.5,
        "unit": "billion",
        "variancePct": 2.38,
        "actualEndDate": "2026-03-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-29",
      "accessionNumber": "0001628280-26-028364",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026028364/meta-03312026xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 58.0,
            "high": 61.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": "second quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q2'26",
        "actual": 60.801,
        "low": 58.0,
        "high": 61.0,
        "unit": "billion",
        "variancePct": 2.19,
        "actualEndDate": "2026-06-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1789221603.113387,
      "filingDate": "2026-07-29",
      "accessionNumber": "0001628280-26-050596",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026050596/meta-06302026xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 61.0,
            "high": 64.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": "third quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 64.601,
        "low": 61.0,
        "high": 64.0,
        "unit": "billion",
        "variancePct": 3.36,
        "actualEndDate": "2026-09-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1796479274.1341977,
      "filingDate": "2026-10-21",
      "accessionNumber": "0001628280-26-066700",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066700/meta-09302026xexhibit991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 73.0,
            "high": 76.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "PLTR": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-11-04",
      "accessionNumber": "0001321655-24-000207",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165524000207/a2024q3ex991earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 767.0,
            "high": 771.0,
            "unit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-03",
      "accessionNumber": "0001321655-25-000007",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165525000007/a2024q4ex991earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 858.0,
            "high": 862.0,
            "unit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-05-05",
      "accessionNumber": "0001321655-25-000063",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165525000063/a2025q1ex991pressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 934.0,
            "high": 938.0,
            "unit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-08-04",
      "accessionNumber": "0001321655-25-000105",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165525000105/a2025q2ex991pressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.083,
            "high": 1.087,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-11-03",
      "accessionNumber": "0001321655-25-000130",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165525000130/a2025q3ex991earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.327,
            "high": 1.331,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-02",
      "accessionNumber": "0001321655-26-000004",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000004/a2025q4ex991earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.532,
            "high": 1.536,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-05-04",
      "accessionNumber": "0001321655-26-000026",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000026/a2026q1ex991pressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.797,
            "high": 1.801,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1789635968.6194522,
      "filingDate": "2026-08-03",
      "accessionNumber": "0001321655-26-000039",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000039/a2026q2ex991pressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 2.16,
            "high": 2.164,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "value": 0.41,
            "unit": "USD/share",
            "basis": "single_point_gaap_or_unspecified"
          }
        ],
        "targetPeriod": "q3 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 2.3134,
        "low": 2.16,
        "high": 2.164,
        "unit": "billion",
        "variancePct": 7.0,
        "actualEndDate": "2026-09-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1797505944.2803545,
      "filingDate": "2026-11-02",
      "accessionNumber": "0001321655-26-000045",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000045/a2026q3ex991pressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 2.649,
            "high": 2.653,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "value": 0.44,
            "unit": "USD/share",
            "basis": "single_point_gaap_or_unspecified"
          }
        ],
        "targetPeriod": "q4 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "AMD": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-08-05",
      "accessionNumber": "0000002488-25-000106",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2488/000000248825000106/amdq225earningsslidesfin.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 8.7,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": "q2 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q3'25",
        "actual": 9.246,
        "low": 8.4,
        "high": 9.0,
        "unit": "billion",
        "variancePct": 6.28,
        "actualEndDate": "2025-09-27",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-11-04",
      "accessionNumber": "0000002488-25-000163",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2488/000000248825000163/amdq325earningsslidesfin.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 9.6,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": "q3 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q4'25",
        "actual": 10.27,
        "low": 9.3,
        "high": 9.9,
        "unit": "billion",
        "variancePct": 6.98,
        "actualEndDate": "2025-12-27",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-03",
      "accessionNumber": "0000002488-26-000014",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2488/000000248826000014/amdq425earningsslidesfin.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 9.8,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": "q4 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q1'26",
        "actual": 10.253,
        "low": 9.5,
        "high": 10.1,
        "unit": "billion",
        "variancePct": 4.62,
        "actualEndDate": "2026-03-28",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1789701326.7094023,
      "filingDate": "2026-08-04",
      "accessionNumber": "0000002488-26-000121",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2488/000000248826000121/amdq22026earningsslidesf.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 13.0,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": "third quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 13.377,
        "low": 12.7,
        "high": 13.3,
        "unit": "billion",
        "variancePct": 2.9,
        "actualEndDate": "2026-09-26",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1797596738.3581655,
      "filingDate": "2026-11-03",
      "accessionNumber": "0000002488-26-000188",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2488/000000248826000188/amdq32026earningsslidesf.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 17.0,
            "plusMinus": 3.0,
            "unit": "billion",
            "deltaUnit": "percent"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "QCOM": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-11-06",
      "accessionNumber": "0000804328-24-000074",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432824000074/qcom092924erex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 2.39,
            "high": 2.59,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "first quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-05",
      "accessionNumber": "0000804328-25-000010",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432825000010/qcom122924erex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 2.38,
            "high": 2.58,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-30",
      "accessionNumber": "0000804328-25-000029",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432825000029/qcom033025erex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 2.14,
            "high": 2.34,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-30",
      "accessionNumber": "0000804328-25-000044",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432825000044/qcom062925erex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 2.23,
            "high": 2.43,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-11-05",
      "accessionNumber": "0000804328-25-000084",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432825000084/qcom092825erex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 2.55,
            "high": 2.75,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-04",
      "accessionNumber": "0000804328-26-000016",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432826000016/qcom122825erex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 1.69,
            "high": 1.89,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-29",
      "accessionNumber": "0000804328-26-000060",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432826000060/qcom032926erex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 1.26,
            "high": 1.46,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1789218003.1508608,
      "filingDate": "2026-07-29",
      "accessionNumber": "0000804328-26-000085",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432826000085/qcom062826erex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 9.7,
            "high": 10.5,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.22,
            "high": 1.42,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 2.05,
            "high": 2.25,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 10.322,
        "low": 9.7,
        "high": 10.5,
        "unit": "billion",
        "variancePct": 2.2,
        "actualEndDate": "2026-09-27",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1797685172.8197815,
      "filingDate": "2026-11-04",
      "accessionNumber": "0000804328-26-000127",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432826000127/qcom092726erex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 10.4,
            "high": 11.2,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.03,
            "high": 1.23,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 2.15,
            "high": 2.35,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "INTC": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-31",
      "accessionNumber": "0000050863-24-000147",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086324000147/q324_earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 13.3,
            "high": 14.3,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-01-30",
      "accessionNumber": "0000050863-25-000004",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086325000004/q424_earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 11.7,
            "high": 12.7,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-24",
      "accessionNumber": "0000050863-25-000070",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086325000070/q125_earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 11.2,
            "high": 12.4,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-24",
      "accessionNumber": "0000050863-25-000107",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086325000107/q225_earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 12.6,
            "high": 13.6,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-23",
      "accessionNumber": "0000050863-25-000169",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086325000169/q325earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 12.8,
            "high": 13.8,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-01-22",
      "accessionNumber": "0000050863-26-000009",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086326000009/q425earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 11.7,
            "high": 12.7,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-23",
      "accessionNumber": "0000050863-26-000077",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086326000077/q126earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 13.8,
            "high": 14.8,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-07-23",
      "accessionNumber": "0000050863-26-000155",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086326000155/q226earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 15.8,
            "high": 16.8,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1797172757.299726,
      "filingDate": "2026-10-29",
      "accessionNumber": "0000050863-26-000188",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086326000188/q326earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "value": 0.6,
            "unit": "USD/share",
            "basis": "unknown_pair"
          },
          {
            "metric": "eps",
            "value": 0.9,
            "unit": "USD/share",
            "basis": "unknown_pair"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "LRCX": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-23",
      "accessionNumber": "0000707549-24-000125",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754924000125/lrcx_exhibitx991xq1x2025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 4.3,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-01-29",
      "accessionNumber": "0000707549-25-000009",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754925000009/lrcx_exhibitx991xq2x2025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 4.65,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-23",
      "accessionNumber": "0000707549-25-000051",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754925000051/lrcx_exhibitx991xq3x2025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 5.0,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-30",
      "accessionNumber": "0000707549-25-000068",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754925000068/lrcx_exhibitx991xq4x2025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 5.2,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-22",
      "accessionNumber": "0000707549-25-000082",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754925000082/lrcx_exhibitx991xq1x2026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 5.2,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-01-28",
      "accessionNumber": "0000707549-26-000006",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754926000006/lrcx_exhibitx991xq2x2026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 5.7,
            "plusMinus": 300.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-22",
      "accessionNumber": "0000707549-26-000020",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754926000020/lrcx_exhibitx991xq3x2026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 6.6,
            "plusMinus": 400.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-07-29",
      "accessionNumber": "0000707549-26-000033",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754926000033/lrcx_exhibitx991xq4x2026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 8.1,
            "plusMinus": 400.0,
            "unit": "billion",
            "deltaUnit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "KLAC": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-30",
      "accessionNumber": "0000319201-24-000024",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920124000024/exhibit991earningsrelease0.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.95,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 7.45,
            "plusMinus": 0.6,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-01-30",
      "accessionNumber": "0000319201-25-000004",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920125000004/exhibit991earningsrelease1.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.0,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 7.77,
            "plusMinus": 0.6,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "third quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q1'25",
        "actual": 3.063,
        "low": 2.85,
        "high": 3.15,
        "unit": "billion",
        "variancePct": 2.1,
        "actualEndDate": "2025-03-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-30",
      "accessionNumber": "0000319201-25-000009",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920125000009/exhibit991earningsrelease0.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.075,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 8.28,
            "plusMinus": 0.78,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-31",
      "accessionNumber": "0000319201-25-000020",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920125000020/exhibit991earningsrelease7.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.15,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 8.28,
            "plusMinus": 0.77,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-29",
      "accessionNumber": "0000319201-25-000031",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920125000031/exhibit991earningsrelease0.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.225,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 8.46,
            "plusMinus": 0.78,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-01-29",
      "accessionNumber": "0000319201-26-000006",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920126000006/exhibit991earningsrelease1.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.35,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 8.85,
            "plusMinus": 0.78,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-29",
      "accessionNumber": "0000319201-26-000014",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920126000014/exhibit991earningsrelease3.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.575,
            "plusMinus": 200.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 9.66,
            "plusMinus": 1.0,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q2'26",
        "actual": 3.6576,
        "low": 3.375,
        "high": 3.775,
        "unit": "billion",
        "variancePct": 2.31,
        "actualEndDate": "2026-06-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1789119453.0966542,
      "filingDate": "2026-07-28",
      "accessionNumber": "0000319201-26-000024",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920126000024/exhibit991earningsrelease7.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 4.0,
            "plusMinus": 200.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 1.14,
            "plusMinus": 0.1,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "center": 1.16,
            "plusMinus": 0.1,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 4.136,
        "low": 3.8,
        "high": 4.2,
        "unit": "billion",
        "variancePct": 3.4,
        "actualEndDate": "2026-09-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1797081035.062465,
      "filingDate": "2026-10-28",
      "accessionNumber": "0000319201-26-000032",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920126000032/exhibit991earningsrelease0.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 4.7,
            "plusMinus": 200.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 1.41,
            "plusMinus": 0.11,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "center": 1.44,
            "plusMinus": 0.11,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fiscal year 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "SNDK": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-05-07",
      "accessionNumber": "0002023554-25-000021",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2023554/000202355425000021/sndkq3fy25ex991-pressrelea.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.75,
            "high": 1.85,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fourth quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q2'25",
        "actual": 1.901,
        "low": 1.75,
        "high": 1.85,
        "unit": "billion",
        "variancePct": 5.61,
        "actualEndDate": "2025-06-27",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-08-14",
      "accessionNumber": "0001193125-25-180782",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2023554/000119312525180782/d926236dex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 2.1,
            "high": 2.2,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 0.7,
            "high": 0.9,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-11-06",
      "accessionNumber": "0001628280-25-050180",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2023554/000162828025050180/sndkq1fy26ex991-pressrelea.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 2.55,
            "high": 2.65,
            "unit": "billion"
          }
        ],
        "targetPeriod": "second quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q1'26",
        "actual": 3.025,
        "low": 2.55,
        "high": 2.65,
        "unit": "billion",
        "variancePct": 16.35,
        "actualEndDate": "2026-01-02",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-01-29",
      "accessionNumber": "0001628280-26-004121",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2023554/000162828026004121/sndkq2fy26ex991-pressrelea.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 4.4,
            "high": 4.8,
            "unit": "billion"
          }
        ],
        "targetPeriod": "third quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q2'26",
        "actual": 5.95,
        "low": 4.4,
        "high": 4.8,
        "unit": "billion",
        "variancePct": 29.35,
        "actualEndDate": "2026-04-03",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-30",
      "accessionNumber": "0001628280-26-028879",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2023554/000162828026028879/sndkq3-26ex991xpressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 7.75,
            "high": 8.25,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 8.965,
        "low": 7.75,
        "high": 8.25,
        "unit": "billion",
        "variancePct": 12.06,
        "actualEndDate": "2026-07-03",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1789822924.940172,
      "filingDate": "2026-08-05",
      "accessionNumber": "0001628280-26-053346",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2023554/000162828026053346/sndkq4-26ex991xpressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 10.3,
            "high": 10.8,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 44.0,
            "high": 46.0,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 44.0,
            "high": 46.0,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q4'26",
        "actual": 11.031,
        "low": 10.3,
        "high": 10.8,
        "unit": "billion",
        "variancePct": 4.56,
        "actualEndDate": "2026-10-02",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1797172757.299726,
      "filingDate": "2026-10-29",
      "accessionNumber": "0001628280-26-068243",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2023554/000162828026068243/sndkq1-27ex991xpressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 12.2,
            "high": 12.6,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 55.0,
            "high": 57.0,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 55.0,
            "high": 57.0,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "second quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "WDC": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-24",
      "accessionNumber": "0000106040-24-000037",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000010604024000037/a4ex991-pressreleaseq125.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 4.2,
            "high": 4.4,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.75,
            "high": 2.05,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "second quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q4'24",
        "actual": 2.409,
        "low": 4.2,
        "high": 4.4,
        "unit": "billion",
        "variancePct": -43.98,
        "actualEndDate": "2024-12-27",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-01-29",
      "accessionNumber": "0000106040-25-000005",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000010604025000005/a4ex991-pressreleaseq225.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 3.75,
            "high": 3.95,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 0.9,
            "high": 1.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-30",
      "accessionNumber": "0000106040-25-000020",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000010604025000020/a4ex991-pressreleaseq325.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.45,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 1.45,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-30",
      "accessionNumber": "0000106040-25-000030",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000010604025000030/a4ex991-pressreleaseq425.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.7,
            "plusMinus": 100.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          },
          {
            "metric": "eps",
            "center": 1.54,
            "plusMinus": 0.15,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-30",
      "accessionNumber": "0001628280-25-047539",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000162828025047539/a4ex991-pressreleaseq126.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.9,
            "plusMinus": 100.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-01-29",
      "accessionNumber": "0001628280-26-004131",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000162828026004131/a4ex991-pressreleaseq226.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.2,
            "plusMinus": 100.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-30",
      "accessionNumber": "0001628280-26-028878",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000162828026028878/a4ex991-pressreleaseq326.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.65,
            "plusMinus": 100.0,
            "unit": "unspecified",
            "deltaUnit": "unspecified"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1789822924.940172,
      "filingDate": "2026-08-05",
      "accessionNumber": "0001628280-26-053305",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000162828026053305/a4ex991-pressreleaseq426.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 4.1,
            "plusMinus": 100.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "value": 3.56,
            "unit": "USD/share",
            "basis": "single_point_gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "value": 4.0,
            "unit": "USD/share",
            "basis": "single_point_non_gaap"
          }
        ],
        "targetPeriod": "fiscal year 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1796565621.827142,
      "filingDate": "2026-10-22",
      "accessionNumber": "0001628280-26-066882",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000162828026066882/a4ex991-pressreleaseq127.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 5.1,
            "plusMinus": 100.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "value": 4.64,
            "unit": "USD/share",
            "basis": "single_point_gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "value": 5.8,
            "unit": "USD/share",
            "basis": "single_point_non_gaap"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "ANET": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-11-07",
      "accessionNumber": "0001596532-24-000366",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1596532/000159653224000366/ex991q324-earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.85,
            "high": 1.9,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fourth quarter 2024",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q4'24",
        "actual": 1.9304,
        "low": 1.85,
        "high": 1.9,
        "unit": "billion",
        "variancePct": 2.95,
        "actualEndDate": "2024-12-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-18",
      "accessionNumber": "0001596532-25-000018",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1596532/000159653225000018/ex991q424-earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.93,
            "high": 1.97,
            "unit": "billion"
          }
        ],
        "targetPeriod": "first quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q1'25",
        "actual": 2.0048,
        "low": 1.93,
        "high": 1.97,
        "unit": "billion",
        "variancePct": 2.81,
        "actualEndDate": "2025-03-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-11-04",
      "accessionNumber": "0001596532-25-000284",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1596532/000159653225000284/ex991q325-earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 2.3,
            "high": 2.4,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fourth quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q4'25",
        "actual": 2.4878,
        "low": 2.3,
        "high": 2.4,
        "unit": "billion",
        "variancePct": 5.86,
        "actualEndDate": "2025-12-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1789701326.7094023,
      "filingDate": "2026-08-04",
      "accessionNumber": "0001596532-26-000174",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1596532/000159653226000174/ex991q226-earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 1.06,
            "high": 1.08,
            "unit": "USD/share",
            "basis": "non_gaap"
          },
          {
            "metric": "revenue",
            "value": 3.3,
            "unit": "billion"
          }
        ],
        "targetPeriod": "third quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 3.6576,
        "low": 3.3,
        "high": 3.3,
        "unit": "billion",
        "variancePct": 10.84,
        "actualEndDate": "2026-09-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1797596738.3581655,
      "filingDate": "2026-11-03",
      "accessionNumber": "0001596532-26-000252",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1596532/000159653226000252/ex991q326-earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 3.9,
            "high": 4.0,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 1.26,
            "high": 1.3,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "q3 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "GEV": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-23",
      "accessionNumber": "0001996810-24-000080",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681024000080/gev3q2024earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 34.0,
            "high": 35.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-01-22",
      "accessionNumber": "0001996810-25-000004",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681025000004/gev4q2024earningsrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 36.0,
            "high": 37.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-23",
      "accessionNumber": "0001996810-25-000072",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681025000072/gevpressrelease1q25.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 36.0,
            "high": 37.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-23",
      "accessionNumber": "0001996810-25-000132",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681025000132/gevpressrelease2q25.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 36.0,
            "high": 37.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": "second quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q3'25",
        "actual": 9.969,
        "low": 36.0,
        "high": 37.0,
        "unit": "billion",
        "variancePct": -72.69,
        "actualEndDate": "2025-09-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-22",
      "accessionNumber": "0001996810-25-000159",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681025000159/gevpressrelease3q25.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 36.0,
            "high": 37.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": "third quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q4'25",
        "actual": 10.956,
        "low": 36.0,
        "high": 37.0,
        "unit": "billion",
        "variancePct": -69.98,
        "actualEndDate": "2025-12-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-01-28",
      "accessionNumber": "0001996810-26-000012",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681026000012/gevpressrelease4q25.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 44.0,
            "high": 45.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fourth quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q1'26",
        "actual": 9.339,
        "low": 44.0,
        "high": 45.0,
        "unit": "billion",
        "variancePct": -79.01,
        "actualEndDate": "2026-03-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-22",
      "accessionNumber": "0001996810-26-000063",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681026000063/gevpressrelease1q26.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 44.5,
            "high": 45.5,
            "unit": "billion"
          }
        ],
        "targetPeriod": "first quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q2'26",
        "actual": 11.104,
        "low": 44.5,
        "high": 45.5,
        "unit": "billion",
        "variancePct": -75.32,
        "actualEndDate": "2026-06-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-07-22",
      "accessionNumber": "0001996810-26-000147",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681026000147/gevpressrelease2q26.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 45.5,
            "high": 46.5,
            "unit": "billion"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1797081035.062465,
      "filingDate": "2026-10-28",
      "accessionNumber": "0001996810-26-000162",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681026000162/gevpressrelease3q26.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 46.5,
            "high": 47.5,
            "unit": "billion"
          }
        ],
        "targetPeriod": "third quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "CEG": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-05-11",
      "accessionNumber": "0001868275-26-000063",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000063/ceg-20260511992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 0.3,
            "high": 1.0,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1789912535.1361036,
      "filingDate": "2026-08-06",
      "accessionNumber": "0001868275-26-000097",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000097/ceg-20260806992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "value": 35.0,
            "unit": "unspecified"
          }
        ],
        "targetPeriod": "q2 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1798117206.1589215,
      "filingDate": "2026-11-09",
      "accessionNumber": "0001868275-26-000116",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000116/ceg-20261109992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "value": 35.0,
            "unit": "unspecified"
          },
          {
            "metric": "eps",
            "value": 600.0,
            "unit": "USD/share",
            "basis": "unknown_pair"
          },
          {
            "metric": "eps",
            "value": 900.0,
            "unit": "USD/share",
            "basis": "unknown_pair"
          }
        ],
        "targetPeriod": "q3 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "VST": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-11-07",
      "accessionNumber": "0001193125-24-252608",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1692819/000119312524252608/d852941dex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 500.0,
            "high": 2024.0,
            "unit": "million"
          }
        ],
        "targetPeriod": "third quarter 2024",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q4'24",
        "actual": 4037.0,
        "low": 500.0,
        "high": 2024.0,
        "unit": "million",
        "variancePct": 219.89,
        "actualEndDate": "2024-12-31",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      },
      "quarantined": true,
      "quarantineReason": "2026-09-15 검증: 원문은 '2024년 조정 EBITDA에 세액공제가 약 $500M 기여할 수 있다'는 서술인데 매출 가이던스로 잘못 파싱되어 low=500/high=2024(연도 숫자)가 매출 범위로 저장됨. 대상기간도 '2024년 3분기'로 저장됐지만 결과 대조는 4분기 실적을 사용해 기간도 불일치. 현재 가이던스 카드·비교·성과판정에서 제외(격리). 원본은 감사 이력 보존을 위해 삭제하지 않음."
    }
  ],
  "PWR": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-31",
      "accessionNumber": "0001193125-25-169944",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1050915/000119312525169944/d28227dex992.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 425.0,
            "high": 475.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 0.08,
            "high": 0.12,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-07-30",
      "accessionNumber": "0001193125-26-324855",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1050915/000119312526324855/d56853dex991.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 120.0,
            "high": 140.0,
            "unit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "HUBB": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-29",
      "accessionNumber": "0001628280-24-044010",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828024044010/exhibit991_10292024.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 14.2,
            "high": 14.4,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "third quarter 2024",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-04",
      "accessionNumber": "0001628280-25-003586",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828025003586/exhibit991_02042025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 16.0,
            "high": 16.5,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "fourth quarter 2024",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-05-01",
      "accessionNumber": "0001628280-25-021342",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828025021342/exhibit991_05012025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 15.95,
            "high": 16.45,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "first quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-29",
      "accessionNumber": "0001628280-25-036316",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828025036316/exhibit991_07292025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 16.25,
            "high": 16.75,
            "unit": "unspecified"
          },
          {
            "metric": "eps",
            "low": 16.25,
            "high": 16.75,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "second quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-28",
      "accessionNumber": "0001628280-25-046573",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828025046573/exhibit991_10282025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 16.55,
            "high": 16.75,
            "unit": "unspecified"
          },
          {
            "metric": "eps",
            "low": 16.55,
            "high": 16.75,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "third quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-03",
      "accessionNumber": "0001628280-26-004800",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828026004800/exhibit991_02032026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 17.3,
            "high": 18.0,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "fourth quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-30",
      "accessionNumber": "0001628280-26-028600",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828026028600/exhibit991_04302026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 17.45,
            "high": 18.0,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "first quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1789119453.0966542,
      "filingDate": "2026-07-28",
      "accessionNumber": "0001628280-26-049934",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828026049934/exhibit991_07282026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 17.25,
            "high": 17.55,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 20.25,
            "high": 20.55,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fiscal year 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1796990908.14485,
      "filingDate": "2026-10-27",
      "accessionNumber": "0001628280-26-067421",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828026067421/exhibit991_10272026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 17.3,
            "high": 17.5,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 20.4,
            "high": 20.6,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fiscal year 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "available",
        "targetPeriod": "fiscal year 2026",
        "overall": "maintained",
        "metrics": [
          {
            "metric": "eps",
            "direction": "maintained",
            "previousMidpoint": 17.4,
            "currentMidpoint": 17.4,
            "changePct": 0.0,
            "unit": "USD/share"
          },
          {
            "metric": "eps",
            "direction": "maintained",
            "previousMidpoint": 20.4,
            "currentMidpoint": 20.5,
            "changePct": 0.49,
            "unit": "USD/share"
          }
        ]
      }
    }
  ],
  "VRT": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-23",
      "accessionNumber": "0001628280-24-043343",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000162828024043343/q32024exhibit991vrt102324.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 0.8,
            "high": 0.84,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-12",
      "accessionNumber": "0001628280-25-005006",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000162828025005006/exhibit991vrt02122025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 9125.0,
            "high": 9275.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 2.93,
            "high": 3.03,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-23",
      "accessionNumber": "0001628280-25-018915",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000162828025018915/q12025exhibit991vrt042325.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 0.77,
            "high": 0.85,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-30",
      "accessionNumber": "0001674101-25-000006",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000167410125000006/q22025exhibit991vrt7302025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 0.94,
            "high": 1.0,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-22",
      "accessionNumber": "0001674101-25-000020",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000167410125000020/q32025exhibit991vrt10222025.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 3.8,
            "high": 4.1,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-11",
      "accessionNumber": "0001674101-26-000006",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000167410126000006/exhibit991vrt02112026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 13250.0,
            "high": 13750.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 5.27,
            "high": 5.37,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-22",
      "accessionNumber": "0001628280-26-026379",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000162828026026379/q12026exhibit991vrt04222026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 13500.0,
            "high": 14000.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 5.6,
            "high": 5.7,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1789218003.1508608,
      "filingDate": "2026-07-29",
      "accessionNumber": "0001628280-26-050323",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000162828026050323/q22026exhibit991vrt07292026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 3650.0,
            "high": 3850.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 5.82,
            "high": 5.92,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 6.65,
            "high": 6.75,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fiscal year 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1797081035.062465,
      "filingDate": "2026-10-28",
      "accessionNumber": "0001628280-26-067707",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000162828026067707/q32026exhibit991vrt10282026.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 14450.0,
            "high": 14850.0,
            "unit": "million"
          },
          {
            "metric": "eps",
            "low": 2.22,
            "high": 2.28,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fiscal year 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "available",
        "targetPeriod": "fiscal year 2026",
        "overall": "mixed",
        "metrics": [
          {
            "metric": "revenue",
            "direction": "raised",
            "previousMidpoint": 3750.0,
            "currentMidpoint": 14650.0,
            "changePct": 290.67,
            "unit": "million"
          },
          {
            "metric": "eps",
            "direction": "lowered",
            "previousMidpoint": 6.7,
            "currentMidpoint": 2.25,
            "changePct": -66.42,
            "unit": "USD/share"
          }
        ]
      }
    }
  ],
  "MOD": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-04",
      "accessionNumber": "0001558370-25-000627",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/67347/000155837025000627/tmb-20250204xex99d2.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 3.65,
            "high": 3.95,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "fiscal year 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-05-26",
      "accessionNumber": "0001104659-26-066291",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/67347/000110465926066291/mod-20260526xex99d2.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 150.0,
            "high": 200.0,
            "unit": "million"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1789221603.113387,
      "filingDate": "2026-07-29",
      "accessionNumber": "0001104659-26-088230",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/67347/000110465926088230/mod-20260729xex99d2.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 3.82,
            "high": 4.29,
            "unit": "billion"
          }
        ],
        "targetPeriod": "fiscal year 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1797596738.3581655,
      "filingDate": "2026-11-03",
      "accessionNumber": "0001104659-26-122032",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/67347/000110465926122032/mod-ex99d2.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 3.1,
            "high": 3.2,
            "unit": "billion"
          }
        ],
        "targetPeriod": "third quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "STX": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-22",
      "accessionNumber": "0001137789-24-000141",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778924000141/stxq12025pressreleasefinan.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.3,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 1.85,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "second quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q4'24",
        "actual": 2.325,
        "low": 2.15,
        "high": 2.45,
        "unit": "billion",
        "variancePct": 1.09,
        "actualEndDate": "2024-12-27",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-01-21",
      "accessionNumber": "0001137789-25-000006",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778925000006/stxq22025pressreleasefinan.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "center": 1.7,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "third quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-29",
      "accessionNumber": "0001137789-25-000070",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778925000070/stxq32025pressreleasefinan.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.4,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 2.4,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "fourth quarter 2025",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q2'25",
        "actual": 2.444,
        "low": 2.25,
        "high": 2.55,
        "unit": "billion",
        "variancePct": 1.83,
        "actualEndDate": "2025-06-27",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-29",
      "accessionNumber": "0001137789-25-000148",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778925000148/stxq42025pressreleasefinan.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.5,
            "plusMinus": 150.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 2.3,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "first quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "met",
        "metric": "revenue",
        "period": "Q4'25",
        "actual": 2.629,
        "low": 2.35,
        "high": 2.65,
        "unit": "billion",
        "variancePct": 5.16,
        "actualEndDate": "2025-10-03",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-28",
      "accessionNumber": "0001137789-25-000283",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778925000283/stxq12026pressreleasefinan.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.7,
            "plusMinus": 100.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 2.75,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "second quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q1'26",
        "actual": 2.825,
        "low": 2.6,
        "high": 2.8,
        "unit": "billion",
        "variancePct": 4.63,
        "actualEndDate": "2026-01-02",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-01-27",
      "accessionNumber": "0001137789-26-000016",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778926000016/stxq22026pressreleasefinan.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 2.9,
            "plusMinus": 100.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 3.4,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "third quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q2'26",
        "actual": 3.112,
        "low": 2.8,
        "high": 3.0,
        "unit": "billion",
        "variancePct": 7.31,
        "actualEndDate": "2026-04-03",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-28",
      "accessionNumber": "0001137789-26-000084",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778926000084/stxq32026pressreleasefinan.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 3.45,
            "plusMinus": 100.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 5.0,
            "plusMinus": 0.2,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 3.629,
        "low": 3.35,
        "high": 3.55,
        "unit": "billion",
        "variancePct": 5.19,
        "actualEndDate": "2026-07-03",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1789119453.0966542,
      "filingDate": "2026-07-28",
      "accessionNumber": "0001137789-26-000153",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778926000153/stxq42026pressreleasefinan.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 4.1,
            "plusMinus": 100.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 7.3,
            "plusMinus": 0.2,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "above_high",
        "metric": "revenue",
        "period": "Q4'26",
        "actual": 4.233,
        "low": 4.0,
        "high": 4.2,
        "unit": "billion",
        "variancePct": 3.24,
        "actualEndDate": "2026-10-02",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "SEC 검증 매출만 비교했습니다. EPS는 현재 출처가 혼합돼 사후 판정에서 제외합니다."
      }
    },
    {
      "capturedAt": 1796990908.14485,
      "filingDate": "2026-10-27",
      "accessionNumber": "0001137789-26-000300",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778926000300/stxq12027pressreleasefinan.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "center": 4.8,
            "plusMinus": 100.0,
            "unit": "billion",
            "deltaUnit": "million"
          },
          {
            "metric": "eps",
            "center": 9.2,
            "plusMinus": 0.2,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "second quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "EME": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-10-31",
      "accessionNumber": "0000105634-24-000039",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563424000039/eme-ex991_2024930xq3.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 20.5,
            "high": 21.0,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-02-26",
      "accessionNumber": "0000105634-25-000019",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563425000019/eme-ex991_20241231xq4.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 16.1,
            "high": 16.9,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 22.25,
            "high": 24.0,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-04-30",
      "accessionNumber": "0000105634-25-000032",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563425000032/eme-ex991_2025331xq1.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 16.1,
            "high": 16.9,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 22.65,
            "high": 24.0,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-07-31",
      "accessionNumber": "0000105634-25-000049",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563425000049/eme-ex991_2025630xq2.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 16.4,
            "high": 16.9,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 24.5,
            "high": 25.75,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2025-10-30",
      "accessionNumber": "0000105634-25-000082",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563425000082/eme-ex991_2025930xq3.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 16.7,
            "high": 16.8,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 25.0,
            "high": 25.75,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-26",
      "accessionNumber": "0000105634-26-000027",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563426000027/eme-ex991_20251231xq4.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 17.75,
            "high": 18.5,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 27.25,
            "high": 29.25,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-29",
      "accessionNumber": "0000105634-26-000048",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563426000048/eme-ex991_2026331xq1.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 18.5,
            "high": 19.25,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 28.25,
            "high": 29.75,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1789304462.336406,
      "filingDate": "2026-07-30",
      "accessionNumber": "0000105634-26-000112",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563426000112/eme-ex991_2026630xq2.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 20.0,
            "high": 20.5,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 32.0,
            "high": 33.25,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          }
        ],
        "targetPeriod": "second quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      },
      "outcome": {
        "status": "uncertain_period_match",
        "metric": "revenue",
        "period": "Q3'26",
        "actual": 5.5415,
        "low": 20.0,
        "high": 20.5,
        "unit": "billion",
        "variancePct": -72.63,
        "actualEndDate": "2026-09-30",
        "source": "SEC Company Facts",
        "settledAt": 1798137344.2102826,
        "notice": "실제 매출과 가이던스 중앙값 차이가 비정상적으로 커서(±40%p 초과), 대상 분기 추정이 틀렸을 가능성이 있습니다 - met/missed로 단정하지 않았습니다."
      }
    },
    {
      "capturedAt": 1797172757.299726,
      "filingDate": "2026-10-29",
      "accessionNumber": "0000105634-26-000132",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563426000132/eme-ex991_2026930xq3.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 20.6,
            "high": 21.0,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 34.5,
            "high": 35.5,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "third quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "BE": [
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2024-11-07",
      "accessionNumber": "0001628280-24-046303",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1664703/000162828024046303/ex991_q32024financialresul.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 1.4,
            "high": 1.6,
            "unit": "unspecified"
          }
        ],
        "targetPeriod": "third quarter 2024",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-02-05",
      "accessionNumber": "0001628280-26-005798",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1664703/000162828026005798/ex991_q42025financialresul.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 1.33,
            "high": 1.48,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1788497406.3788342,
      "filingDate": "2026-04-28",
      "accessionNumber": "0001628280-26-027913",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1664703/000162828026027913/ex991_q126financialresults.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 1.85,
            "high": 2.25,
            "unit": "USD/share"
          }
        ],
        "targetPeriod": null,
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1789119453.0966542,
      "filingDate": "2026-07-28",
      "accessionNumber": "0001628280-26-050150",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1664703/000162828026050150/ex991_q226financialresults.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 3.9,
            "high": 4.2,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 2.55,
            "high": 2.85,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fiscal year 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1796565621.827142,
      "filingDate": "2026-10-22",
      "accessionNumber": "0001628280-26-066890",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1664703/000162828026066890/ex991_q326financialresults.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "low": 4.4,
            "high": 4.6,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "low": 3.1,
            "high": 3.4,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fiscal year 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "available",
        "targetPeriod": "fiscal year 2026",
        "overall": "raised",
        "metrics": [
          {
            "metric": "revenue",
            "direction": "raised",
            "previousMidpoint": 4.05,
            "currentMidpoint": 4.5,
            "changePct": 11.11,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "direction": "raised",
            "previousMidpoint": 2.7,
            "currentMidpoint": 3.25,
            "changePct": 20.37,
            "unit": "USD/share"
          }
        ]
      }
    }
  ],
  "ORCL": [
    {
      "capturedAt": 1792934272.2682579,
      "filingDate": "2026-09-10",
      "accessionNumber": "0001193125-26-387905",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526387905/orcl-ex99_1.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 1.83,
            "high": 1.91,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "q2 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1798137344.2102826,
      "filingDate": "2026-12-14",
      "accessionNumber": "0001193125-26-495937",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526495937/orcl-ex99_1.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 2.07,
            "high": 2.15,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 2.07,
            "high": 2.15,
            "unit": "USD/share",
            "basis": "non_gaap"
          },
          {
            "metric": "revenue",
            "value": 225.0,
            "unit": "billion"
          }
        ],
        "targetPeriod": "q2 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "available",
        "targetPeriod": "q2 2027",
        "overall": "raised",
        "metrics": [
          {
            "metric": "eps",
            "direction": "raised",
            "previousMidpoint": 1.87,
            "currentMidpoint": 2.11,
            "changePct": 12.83,
            "unit": "USD/share"
          }
        ]
      }
    }
  ],
  "AVGO": [
    {
      "capturedAt": 1792242005.3420546,
      "filingDate": "2026-09-02",
      "accessionNumber": "0001730168-26-000076",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000076/avgo-08022026x8kxex99.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "value": 0.65,
            "unit": "unspecified"
          }
        ],
        "targetPeriod": "fourth quarter 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1798137344.2102826,
      "filingDate": "2026-12-09",
      "accessionNumber": "0001730168-26-000089",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000089/avgo-11012026x8kxex99.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "value": 38.7,
            "unit": "billion"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "ETN": [
    {
      "capturedAt": 1789388953.3311799,
      "filingDate": "2026-07-31",
      "accessionNumber": "0001551182-26-000027",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1551182/000155118226000027/etn06302026exhibit99.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 10.36,
            "high": 10.56,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 13.4,
            "high": 13.6,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1797596738.3581655,
      "filingDate": "2026-11-03",
      "accessionNumber": "0001551182-26-000037",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1551182/000155118226000037/etn09302026exhibit99.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "low": 10.39,
            "high": 10.49,
            "unit": "USD/share",
            "basis": "gaap_or_unspecified"
          },
          {
            "metric": "eps",
            "low": 13.7,
            "high": 13.8,
            "unit": "USD/share",
            "basis": "non_gaap"
          }
        ],
        "targetPeriod": "fiscal year 2026",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    }
  ],
  "MU": [
    {
      "capturedAt": 1794653304.7657075,
      "filingDate": "2026-09-30",
      "accessionNumber": "0000723125-26-000018",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000018/a2026q4ex991-pressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "eps",
            "value": 37.84,
            "unit": "USD/share",
            "basis": "single_point_gaap_or_unspecified"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "같은 대상기간의 이전 공식 가이던스 없음"
      }
    },
    {
      "capturedAt": 1798137344.2102826,
      "filingDate": "2026-12-17",
      "accessionNumber": "0000723125-26-000042",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000042/a2027q1ex991-pressrelease.htm",
      "guidance": {
        "status": "available",
        "metrics": [
          {
            "metric": "revenue",
            "value": 63.61,
            "unit": "billion"
          },
          {
            "metric": "eps",
            "value": 41.64,
            "unit": "USD/share",
            "basis": "unknown_pair"
          },
          {
            "metric": "eps",
            "value": 33.0,
            "unit": "USD/share",
            "basis": "unknown_pair"
          }
        ],
        "targetPeriod": "first quarter 2027",
        "comparison": "no_prior_guidance"
      },
      "comparison": {
        "status": "unavailable",
        "reason": "동일 지표·단위로 비교 가능한 이전 가이던스 없음"
      }
    }
  ]
};
// 티커별 '가장 최근 공시를 언제·어떤 결과로 확인했는지'(성공/실패 무관). checkedAt(수집 시각),
// filingDate(그 공시 날짜), guidanceStatus(available/unavailable/unavailable_no_target_period),
// exhibitStatus(원문 수집 성공 여부).
const GUIDANCE_LAST_CHECK_DATA = {
  "MSFT": {
    "checkedAt": 1797081035.062465,
    "filingDate": "2026-10-28",
    "accessionNumber": "0001193125-26-436122",
    "guidanceStatus": "unavailable",
    "targetPeriod": "first quarter 2027",
    "metrics": [],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/789019/000119312526436122/msft-ex99_1.htm"
  },
  "AMZN": {
    "checkedAt": 1797172757.299726,
    "filingDate": "2026-10-29",
    "accessionNumber": "0001018724-26-000038",
    "guidanceStatus": "unavailable",
    "targetPeriod": null,
    "metrics": [],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000038/amzn-20260930xex992.htm"
  },
  "META": {
    "checkedAt": 1796479274.1341977,
    "filingDate": "2026-10-21",
    "accessionNumber": "0001628280-26-066700",
    "guidanceStatus": "available",
    "targetPeriod": "fourth quarter 2026",
    "metrics": [
      {
        "metric": "revenue",
        "low": 73.0,
        "high": 76.0,
        "unit": "billion"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066700/meta-09302026xexhibit991.htm"
  },
  "AAPL": {
    "checkedAt": 1797505944.2803545,
    "filingDate": "2026-11-02",
    "accessionNumber": "0000320193-26-000024",
    "guidanceStatus": "unavailable",
    "targetPeriod": null,
    "metrics": [],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/320193/000032019326000024/a8-kex991q4202609262026.htm"
  },
  "PLTR": {
    "checkedAt": 1797505944.2803545,
    "filingDate": "2026-11-02",
    "accessionNumber": "0001321655-26-000045",
    "guidanceStatus": "available",
    "targetPeriod": "q4 2026",
    "metrics": [
      {
        "metric": "revenue",
        "low": 2.649,
        "high": 2.653,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "value": 0.44,
        "unit": "USD/share",
        "basis": "single_point_gaap_or_unspecified"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000045/a2026q3ex991pressrelease.htm"
  },
  "AMD": {
    "checkedAt": 1797596738.3581655,
    "filingDate": "2026-11-03",
    "accessionNumber": "0000002488-26-000188",
    "guidanceStatus": "available",
    "targetPeriod": "fourth quarter 2026",
    "metrics": [
      {
        "metric": "revenue",
        "center": 17.0,
        "plusMinus": 3.0,
        "unit": "billion",
        "deltaUnit": "percent"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2488/000000248826000188/amdq32026earningsslidesf.htm"
  },
  "QCOM": {
    "checkedAt": 1797685172.8197815,
    "filingDate": "2026-11-04",
    "accessionNumber": "0000804328-26-000127",
    "guidanceStatus": "available",
    "targetPeriod": "first quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "low": 10.4,
        "high": 11.2,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "low": 1.03,
        "high": 1.23,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "low": 2.15,
        "high": 2.35,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432826000127/qcom092726erex991.htm"
  },
  "LRCX": {
    "checkedAt": 1796418019.8139799,
    "filingDate": "2026-10-21",
    "accessionNumber": "0000707549-26-000052",
    "guidanceStatus": "unavailable_date_only_period",
    "targetPeriod": null,
    "metrics": [
      {
        "metric": "revenue",
        "center": 8.6,
        "plusMinus": 400.0,
        "unit": "billion",
        "deltaUnit": "million"
      },
      {
        "metric": "eps",
        "center": 2.33,
        "plusMinus": 0.15,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "center": 2.33,
        "plusMinus": 0.15,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": "quarter ending December 27, 2026",
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754926000052/lrcx_exhibitx991xq1x2027.htm"
  },
  "SNDK": {
    "checkedAt": 1797172757.299726,
    "filingDate": "2026-10-29",
    "accessionNumber": "0001628280-26-068243",
    "guidanceStatus": "available",
    "targetPeriod": "second quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "low": 12.2,
        "high": 12.6,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "low": 55.0,
        "high": 57.0,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "low": 55.0,
        "high": 57.0,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2023554/000162828026068243/sndkq1-27ex991xpressrelease.htm"
  },
  "WDC": {
    "checkedAt": 1796565621.827142,
    "filingDate": "2026-10-22",
    "accessionNumber": "0001628280-26-066882",
    "guidanceStatus": "available",
    "targetPeriod": "first quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "center": 5.1,
        "plusMinus": 100.0,
        "unit": "billion",
        "deltaUnit": "million"
      },
      {
        "metric": "eps",
        "value": 4.64,
        "unit": "USD/share",
        "basis": "single_point_gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "value": 5.8,
        "unit": "USD/share",
        "basis": "single_point_non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000162828026066882/a4ex991-pressreleaseq127.htm"
  },
  "ANET": {
    "checkedAt": 1797596738.3581655,
    "filingDate": "2026-11-03",
    "accessionNumber": "0001596532-26-000252",
    "guidanceStatus": "available",
    "targetPeriod": "q3 2026",
    "metrics": [
      {
        "metric": "revenue",
        "low": 3.9,
        "high": 4.0,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "low": 1.26,
        "high": 1.3,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1596532/000159653226000252/ex991q326-earningsrelease.htm"
  },
  "LITE": {
    "checkedAt": 1797505944.2803545,
    "filingDate": "2026-11-02",
    "accessionNumber": "0001628280-26-068655",
    "guidanceStatus": "available",
    "targetPeriod": "second quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "low": 1.575,
        "high": 1.625,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "low": 5.9,
        "high": 6.2,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828026068655/lite_ex991xq1fy27.htm"
  },
  "CEG": {
    "checkedAt": 1798117206.1589215,
    "filingDate": "2026-11-09",
    "accessionNumber": "0001868275-26-000116",
    "guidanceStatus": "available",
    "targetPeriod": "q3 2026",
    "metrics": [
      {
        "metric": "revenue",
        "value": 35.0,
        "unit": "unspecified"
      },
      {
        "metric": "eps",
        "value": 600.0,
        "unit": "USD/share",
        "basis": "unknown_pair"
      },
      {
        "metric": "eps",
        "value": 900.0,
        "unit": "USD/share",
        "basis": "unknown_pair"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000116/ceg-20261109992.htm"
  },
  "VST": {
    "checkedAt": 1797844004.8537238,
    "filingDate": "2026-11-06",
    "accessionNumber": "0001692819-26-000023",
    "guidanceStatus": "unavailable",
    "targetPeriod": "third quarter 2025",
    "metrics": [],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1692819/000169281926000023/vistra-20260930xearningsre.htm"
  },
  "ETN": {
    "checkedAt": 1797596738.3581655,
    "filingDate": "2026-11-03",
    "accessionNumber": "0001551182-26-000037",
    "guidanceStatus": "available",
    "targetPeriod": "fiscal year 2026",
    "metrics": [
      {
        "metric": "eps",
        "low": 10.39,
        "high": 10.49,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "low": 13.7,
        "high": 13.8,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1551182/000155118226000037/etn09302026exhibit99.htm"
  },
  "PWR": {
    "checkedAt": 1797172757.299726,
    "filingDate": "2026-10-29",
    "accessionNumber": "0001193125-26-436949",
    "guidanceStatus": "unavailable_date_only_period",
    "targetPeriod": null,
    "metrics": [
      {
        "metric": "revenue",
        "low": 41.3,
        "high": 41.6,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "low": 12.57,
        "high": 12.97,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "low": 17.9,
        "high": 18.3,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": "year ending December 31, 2026",
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1050915/000119312526436949/d77812dex991.htm"
  },
  "VRT": {
    "checkedAt": 1797081035.062465,
    "filingDate": "2026-10-28",
    "accessionNumber": "0001628280-26-067707",
    "guidanceStatus": "available",
    "targetPeriod": "fiscal year 2026",
    "metrics": [
      {
        "metric": "revenue",
        "low": 14450.0,
        "high": 14850.0,
        "unit": "million"
      },
      {
        "metric": "eps",
        "low": 2.22,
        "high": 2.28,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000162828026067707/q32026exhibit991vrt10282026.htm"
  },
  "MOD": {
    "checkedAt": 1797596738.3581655,
    "filingDate": "2026-11-03",
    "accessionNumber": "0001104659-26-122032",
    "guidanceStatus": "available",
    "targetPeriod": "third quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "low": 3.1,
        "high": 3.2,
        "unit": "billion"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/67347/000110465926122032/mod-ex99d2.htm"
  },
  "EME": {
    "checkedAt": 1797172757.299726,
    "filingDate": "2026-10-29",
    "accessionNumber": "0000105634-26-000132",
    "guidanceStatus": "available",
    "targetPeriod": "third quarter 2026",
    "metrics": [
      {
        "metric": "revenue",
        "low": 20.6,
        "high": 21.0,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "low": 34.5,
        "high": 35.5,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563426000132/eme-ex991_2026930xq3.htm"
  },
  "ORCL": {
    "checkedAt": 1798137344.2102826,
    "filingDate": "2026-12-14",
    "accessionNumber": "0001193125-26-495937",
    "guidanceStatus": "available",
    "targetPeriod": "q2 2027",
    "metrics": [
      {
        "metric": "eps",
        "low": 2.07,
        "high": 2.15,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "low": 2.07,
        "high": 2.15,
        "unit": "USD/share",
        "basis": "non_gaap"
      },
      {
        "metric": "revenue",
        "value": 225.0,
        "unit": "billion"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526495937/orcl-ex99_1.htm"
  },
  "AVGO": {
    "checkedAt": 1798137344.2102826,
    "filingDate": "2026-12-09",
    "accessionNumber": "0001730168-26-000089",
    "guidanceStatus": "available",
    "targetPeriod": "first quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "value": 38.7,
        "unit": "billion"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000089/avgo-11012026x8kxex99.htm"
  },
  "KLAC": {
    "checkedAt": 1797081035.062465,
    "filingDate": "2026-10-28",
    "accessionNumber": "0000319201-26-000032",
    "guidanceStatus": "available",
    "targetPeriod": "fiscal year 2027",
    "metrics": [
      {
        "metric": "revenue",
        "center": 4.7,
        "plusMinus": 200.0,
        "unit": "billion",
        "deltaUnit": "million"
      },
      {
        "metric": "eps",
        "center": 1.41,
        "plusMinus": 0.11,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "center": 1.44,
        "plusMinus": 0.11,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920126000032/exhibit991earningsrelease0.htm"
  },
  "HUBB": {
    "checkedAt": 1796990908.14485,
    "filingDate": "2026-10-27",
    "accessionNumber": "0001628280-26-067421",
    "guidanceStatus": "available",
    "targetPeriod": "fiscal year 2026",
    "metrics": [
      {
        "metric": "eps",
        "low": 17.3,
        "high": 17.5,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "low": 20.4,
        "high": 20.6,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828026067421/exhibit991_10272026.htm"
  },
  "STX": {
    "checkedAt": 1796990908.14485,
    "filingDate": "2026-10-27",
    "accessionNumber": "0001137789-26-000300",
    "guidanceStatus": "available",
    "targetPeriod": "second quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "center": 4.8,
        "plusMinus": 100.0,
        "unit": "billion",
        "deltaUnit": "million"
      },
      {
        "metric": "eps",
        "center": 9.2,
        "plusMinus": 0.2,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778926000300/stxq12027pressreleasefinan.htm"
  },
  "BE": {
    "checkedAt": 1796565621.827142,
    "filingDate": "2026-10-22",
    "accessionNumber": "0001628280-26-066890",
    "guidanceStatus": "available",
    "targetPeriod": "fiscal year 2026",
    "metrics": [
      {
        "metric": "revenue",
        "low": 4.4,
        "high": 4.6,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "low": 3.1,
        "high": 3.4,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1664703/000162828026066890/ex991_q326financialresults.htm"
  },
  "CRM": {
    "checkedAt": 1798137344.2102826,
    "filingDate": "2026-12-02",
    "accessionNumber": "0001108524-26-000258",
    "guidanceStatus": "available",
    "targetPeriod": "third quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "low": 12.14,
        "high": 12.29,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "low": 1.42,
        "high": 1.44,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "low": 1.42,
        "high": 1.44,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000258/crm-q3fy27xexhibit991.htm"
  },
  "NVDA": {
    "checkedAt": 1798117206.1589215,
    "filingDate": "2026-11-17",
    "accessionNumber": "0001045810-26-000088",
    "guidanceStatus": "unavailable",
    "targetPeriod": null,
    "metrics": [],
    "rawPeriodPhrase": null,
    "exhibitStatus": "unavailable",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/nvda-20261117.htm"
  },
  "MRVL": {
    "checkedAt": 1798137344.2102826,
    "filingDate": "2026-12-01",
    "accessionNumber": "0001104659-26-133339",
    "guidanceStatus": "available",
    "targetPeriod": "fourth quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "center": 3.9,
        "plusMinus": 5.0,
        "unit": "billion",
        "deltaUnit": "percent"
      },
      {
        "metric": "eps",
        "center": 0.89,
        "plusMinus": 0.09,
        "unit": "USD/share",
        "basis": "gaap_or_unspecified"
      },
      {
        "metric": "eps",
        "center": 1.47,
        "plusMinus": 0.09,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000110465926133339/tm2630963d1_ex99-1.htm"
  },
  "AMAT": {
    "checkedAt": 1798117206.1589215,
    "filingDate": "2026-11-12",
    "accessionNumber": "0001628280-26-073360",
    "guidanceStatus": "available",
    "targetPeriod": "first quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "center": 11100.0,
        "plusMinus": 500.0,
        "unit": "million",
        "deltaUnit": "million"
      },
      {
        "metric": "eps",
        "center": 4.35,
        "plusMinus": 0.2,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000162828026073360/exhibit991q42026earningsre.htm"
  },
  "COHR": {
    "checkedAt": 1797687059.8438637,
    "filingDate": "2026-11-04",
    "accessionNumber": "0001193125-26-447200",
    "guidanceStatus": "available",
    "targetPeriod": "second quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "low": 2.55,
        "high": 2.75,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "low": 2.28,
        "high": 2.48,
        "unit": "USD/share",
        "basis": "non_gaap"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312526447200/d176836dex992.htm"
  },
  "MU": {
    "checkedAt": 1798137344.2102826,
    "filingDate": "2026-12-17",
    "accessionNumber": "0000723125-26-000042",
    "guidanceStatus": "available",
    "targetPeriod": "first quarter 2027",
    "metrics": [
      {
        "metric": "revenue",
        "value": 63.61,
        "unit": "billion"
      },
      {
        "metric": "eps",
        "value": 41.64,
        "unit": "USD/share",
        "basis": "unknown_pair"
      },
      {
        "metric": "eps",
        "value": 33.0,
        "unit": "USD/share",
        "basis": "unknown_pair"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000042/a2027q1ex991-pressrelease.htm"
  },
  "TSLA": {
    "checkedAt": 1796479274.1341977,
    "filingDate": "2026-10-21",
    "accessionNumber": "0001628280-26-066738",
    "guidanceStatus": "unavailable_no_target_period",
    "targetPeriod": null,
    "metrics": [
      {
        "metric": "revenue",
        "value": 100.0,
        "unit": "billion"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1318605/000162828026066738/exhibit9914.htm"
  },
  "FIX": {
    "checkedAt": 1796565621.827142,
    "filingDate": "2026-10-22",
    "accessionNumber": "0001104659-26-118156",
    "guidanceStatus": "unavailable",
    "targetPeriod": null,
    "metrics": [],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1035983/000110465926118156/fix-ex99d2.htm"
  },
  "GEV": {
    "checkedAt": 1797081035.062465,
    "filingDate": "2026-10-28",
    "accessionNumber": "0001996810-26-000162",
    "guidanceStatus": "available",
    "targetPeriod": "third quarter 2026",
    "metrics": [
      {
        "metric": "revenue",
        "low": 46.5,
        "high": 47.5,
        "unit": "billion"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681026000162/gevpressrelease3q26.htm"
  },
  "GOOGL": {
    "checkedAt": 1797081035.062465,
    "filingDate": "2026-10-28",
    "accessionNumber": "0001652044-26-000080",
    "guidanceStatus": "unavailable",
    "targetPeriod": null,
    "metrics": [],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000080/googexhibit991q32026.htm"
  },
  "INTC": {
    "checkedAt": 1797172757.299726,
    "filingDate": "2026-10-29",
    "accessionNumber": "0000050863-26-000188",
    "guidanceStatus": "available",
    "targetPeriod": "fourth quarter 2026",
    "metrics": [
      {
        "metric": "eps",
        "value": 0.6,
        "unit": "USD/share",
        "basis": "unknown_pair"
      },
      {
        "metric": "eps",
        "value": 0.9,
        "unit": "USD/share",
        "basis": "unknown_pair"
      }
    ],
    "rawPeriodPhrase": null,
    "exhibitStatus": "available",
    "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086326000188/q326earningsrelease.htm"
  }
};
// 공시(accession)별 새 파서(guidance_v2) 결과: state(ok/unresolved/no_eps/no_exhibit/fetch_error/parse_error), v2.eps[기간·GAAP/비GAAP·형식].
const GUIDANCE_V2_DATA = {
  "MSFT": {
    "0001193125-26-436122": {
      "accessionNumber": "0001193125-26-436122",
      "filingDate": "2026-10-28",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/789019/000119312526436122/msft-ex99_1.htm",
      "state": "no_eps",
      "checkedAt": 1797081035.062465,
      "lastAttemptAt": 1797081035.062465,
      "attempts": 10,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "GOOGL": {
    "0001652044-26-000080": {
      "accessionNumber": "0001652044-26-000080",
      "filingDate": "2026-10-28",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000080/googexhibit991q32026.htm",
      "state": "no_eps",
      "checkedAt": 1797081035.062465,
      "lastAttemptAt": 1797081035.062465,
      "attempts": 10,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "AMZN": {
    "0001018724-26-000038": {
      "accessionNumber": "0001018724-26-000038",
      "filingDate": "2026-10-29",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000038/amzn-20260930xex992.htm",
      "state": "no_eps",
      "checkedAt": 1797172757.299726,
      "lastAttemptAt": 1797172757.299726,
      "attempts": 14,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "AAPL": {
    "0000320193-26-000024": {
      "accessionNumber": "0000320193-26-000024",
      "filingDate": "2026-11-02",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/320193/000032019326000024/a8-kex991q4202609262026.htm",
      "state": "no_eps",
      "checkedAt": 1797505944.2803545,
      "lastAttemptAt": 1797505944.2803545,
      "attempts": 26,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "CRM": {
    "0001108524-26-000258": {
      "accessionNumber": "0001108524-26-000258",
      "filingDate": "2026-12-02",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000258/crm-q3fy27xexhibit991.htm",
      "state": "ok",
      "checkedAt": 1798137344.2102826,
      "lastAttemptAt": 1798137344.2102826,
      "attempts": 54,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 2.47,
            "mid": 2.47,
            "evidence": "nd non-GAAP operating margin of 36.4% • GAAP diluted net income per share of $2.47"
          },
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 4.14,
            "mid": 4.14,
            "evidence": "come per share of $2.47, up 13% Y/Y and non-GAAP diluted net income per share of $4.14"
          },
          {
            "basis": "gaap",
            "periodType": "quarter",
            "quarter": 4,
            "fiscalYear": 2027,
            "periodText": "Q4 FY27",
            "form": "range",
            "low": 1.42,
            "high": 1.44,
            "mid": 1.43,
            "evidence": "(2) 8% - 10% 9% - 10% CC, ($50M) Y/Y FX Diluted net income per share $1.42 - $1.44"
          },
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 4,
            "fiscalYear": 2027,
            "periodText": "Q4 FY27",
            "form": "range",
            "low": 3.39,
            "high": 3.41,
            "mid": 3.4,
            "evidence": "(2) 8% - 10% 9% - 10% CC, ($50M) Y/Y FX Diluted net income per share $1.42 - $1.44 $3.39 - $3.41"
          },
          {
            "basis": "gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2027,
            "periodText": "Full Year FY27",
            "form": "range",
            "low": 10.63,
            "high": 10.65,
            "mid": 10.64,
            "evidence": "ntribution Operating margin 20.0% 34.3% Diluted net income per share $10.63 - $10.65"
          },
          {
            "basis": "non_gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2027,
            "periodText": "Full Year FY27",
            "form": "range",
            "low": 17.31,
            "high": 17.33,
            "mid": 17.32,
            "evidence": "ntribution Operating margin 20.0% 34.3% Diluted net income per share $10.63 - $10.65 $17.31 - $17.33"
          }
        ]
      },
      "failures": 0
    }
  },
  "PLTR": {
    "0001321655-26-000045": {
      "accessionNumber": "0001321655-26-000045",
      "filingDate": "2026-11-02",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000045/a2026q3ex991pressrelease.htm",
      "state": "no_eps",
      "checkedAt": 1797505944.2803545,
      "lastAttemptAt": 1797505944.2803545,
      "attempts": 26,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "NVDA": {
    "0001045810-26-000088": {
      "accessionNumber": "0001045810-26-000088",
      "filingDate": "2026-11-17",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/nvda-20261117.htm",
      "state": "no_exhibit",
      "checkedAt": 1798117206.1589215,
      "lastAttemptAt": 1798117206.1589215,
      "attempts": 53,
      "v2": null,
      "failures": 0
    }
  },
  "AMD": {
    "0000002488-26-000188": {
      "accessionNumber": "0000002488-26-000188",
      "filingDate": "2026-11-03",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2488/000000248826000188/amdq32026earningsslidesf.htm",
      "state": "no_eps",
      "checkedAt": 1797596738.3581655,
      "lastAttemptAt": 1797596738.3581655,
      "attempts": 30,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "AVGO": {
    "0001730168-26-000089": {
      "accessionNumber": "0001730168-26-000089",
      "filingDate": "2026-12-09",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000089/avgo-11012026x8kxex99.htm",
      "state": "no_eps",
      "checkedAt": 1798137344.2102826,
      "lastAttemptAt": 1798137344.2102826,
      "attempts": 54,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "QCOM": {
    "0000804328-26-000127": {
      "accessionNumber": "0000804328-26-000127",
      "filingDate": "2026-11-04",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/804328/000080432826000127/qcom092726erex991.htm",
      "state": "ok",
      "checkedAt": 1797685172.8197815,
      "lastAttemptAt": 1797685172.8197815,
      "attempts": 34,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "quarter",
            "quarter": 1,
            "fiscalYear": 2027,
            "periodText": "Q1 FY27",
            "form": "range",
            "low": 1.03,
            "high": 1.23,
            "mid": 1.13,
            "evidence": "9.0B - $9.6B QTL revenues $1.3B - $1.5B GAAP diluted EPS $1.03 - $1.23"
          },
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 1,
            "fiscalYear": 2027,
            "periodText": "Q1 FY27",
            "form": "range",
            "low": 2.15,
            "high": 2.35,
            "mid": 2.25,
            "evidence": "S attributable to other items 3 ($0.13) Non-GAAP diluted EPS $2.15 - $2.35"
          }
        ]
      },
      "failures": 0
    }
  },
  "MRVL": {
    "0001104659-26-133339": {
      "accessionNumber": "0001104659-26-133339",
      "filingDate": "2026-12-01",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000110465926133339/tm2630963d1_ex99-1.htm",
      "state": "ok",
      "checkedAt": 1798137344.2102826,
      "lastAttemptAt": 1798137344.2102826,
      "attempts": 54,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "quarter",
            "quarter": 4,
            "fiscalYear": 2027,
            "periodText": "Fourth Quarter of Fiscal 2027",
            "form": "center_pm",
            "center": 0.89,
            "plusMinus": 0.09,
            "low": 0.8,
            "high": 0.98,
            "mid": 0.89,
            "evidence": "nding are expected to be 922 million. · GAAP diluted net income per share is expected to be $0.89 +/- $0.09"
          },
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 4,
            "fiscalYear": 2027,
            "periodText": "Fourth Quarter of Fiscal 2027",
            "form": "center_pm",
            "center": 1.47,
            "plusMinus": 0.09,
            "low": 1.38,
            "high": 1.56,
            "mid": 1.47,
            "evidence": "cted to be $0.89 +/- $0.09 per share. · Non-GAAP diluted net income per share is expected to be $1.47 +/- $0.09"
          },
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "center_pm",
            "center": 1.47,
            "plusMinus": 0.09,
            "low": 1.38,
            "high": 1.56,
            "mid": 1.47,
            "evidence": "fects and adjustments (0.01) Other 0.04 Non-GAAP diluted net income per share $1.47 +/- $0.09"
          }
        ]
      },
      "failures": 0
    },
    "0001193125-26-442714": {
      "accessionNumber": "0001193125-26-442714",
      "filingDate": "2026-11-02",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1835632/000119312526442714/d81187dex992.htm",
      "state": "no_eps",
      "checkedAt": 1797505944.2803545,
      "lastAttemptAt": 1797505944.2803545,
      "attempts": 26,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "INTC": {
    "0000050863-26-000188": {
      "accessionNumber": "0000050863-26-000188",
      "filingDate": "2026-10-29",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/50863/000005086326000188/q326earningsrelease.htm",
      "state": "no_eps",
      "checkedAt": 1797172757.299726,
      "lastAttemptAt": 1797172757.299726,
      "attempts": 14,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "AMAT": {
    "0001628280-26-073360": {
      "accessionNumber": "0001628280-26-073360",
      "filingDate": "2026-11-12",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/6951/000162828026073360/exhibit991q42026earningsre.htm",
      "state": "ok",
      "checkedAt": 1798117206.1589215,
      "lastAttemptAt": 1798117206.1589215,
      "attempts": 53,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 1,
            "fiscalYear": 2027,
            "periodText": "Q1 FY2027",
            "form": "center_pm",
            "center": 4.35,
            "plusMinus": 0.2,
            "low": 4.15,
            "high": 4.55,
            "mid": 4.35,
            "evidence": "ounts) Total revenue $ 11,100 +/- $ 500 Non-GAAP diluted EPS $ 4.35 +/- $ 0.20"
          }
        ]
      },
      "failures": 0
    }
  },
  "KLAC": {
    "0000319201-26-000032": {
      "accessionNumber": "0000319201-26-000032",
      "filingDate": "2026-10-28",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/319201/000031920126000032/exhibit991earningsrelease0.htm",
      "state": "ok",
      "checkedAt": 1797081035.062465,
      "lastAttemptAt": 1797081035.062465,
      "attempts": 10,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "second quarter of fiscal 2027",
            "form": "center_pm",
            "center": 1.41,
            "plusMinus": 0.11,
            "low": 1.3,
            "high": 1.52,
            "mid": 1.41,
            "evidence": "ed to be in a range of 62.5% +/- 1.0% • GAAP diluted EPS is expected to be in a range of $1.41 +/- $0.11"
          },
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "second quarter of fiscal 2027",
            "form": "center_pm",
            "center": 1.44,
            "plusMinus": 0.11,
            "low": 1.33,
            "high": 1.55,
            "mid": 1.44,
            "evidence": "d to be in a range of $1.41 +/- $0.11 • Non-GAAP diluted EPS is expected to be in a range of $1.44 +/- $0.11"
          }
        ]
      },
      "failures": 0
    }
  },
  "SNDK": {
    "0001628280-26-068243": {
      "accessionNumber": "0001628280-26-068243",
      "filingDate": "2026-10-29",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2023554/000162828026068243/sndkq1-27ex991xpressrelease.htm",
      "state": "ok",
      "checkedAt": 1797172757.299726,
      "lastAttemptAt": 1797172757.299726,
      "attempts": 14,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "second quarter 2027",
            "form": "range",
            "low": 55.0,
            "high": 57.0,
            "mid": 56.0,
            "evidence": "billion to $12.6 billion, with expected Non-GAAP diluted net income per share on a pre-split basis in the range of $55.00 to $57.00"
          }
        ]
      },
      "failures": 0
    }
  },
  "ANET": {
    "0001596532-26-000252": {
      "accessionNumber": "0001596532-26-000252",
      "filingDate": "2026-11-03",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1596532/000159653226000252/ex991q326-earningsrelease.htm",
      "state": "ok",
      "checkedAt": 1797596738.3581655,
      "lastAttemptAt": 1797596738.3581655,
      "attempts": 30,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 1.22,
            "mid": 1.22,
            "evidence": "n the third quarter of 2025. • GAAP and non-GAAP diluted earnings per share of $1.22"
          },
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 4,
            "fiscalYear": 2026,
            "periodText": "fourth quarter of 2026",
            "form": "range",
            "low": 1.26,
            "high": 1.3,
            "mid": 1.28,
            "evidence": "AAP operating margin of 48 - 49%; and • Non-GAAP diluted net income per share of $1.26 - $1.30"
          }
        ]
      },
      "failures": 0
    }
  },
  "COHR": {
    "0001193125-26-447200": {
      "accessionNumber": "0001193125-26-447200",
      "filingDate": "2026-11-04",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/820318/000119312526447200/d176836dex992.htm",
      "state": "ok",
      "checkedAt": 1797687059.8438637,
      "lastAttemptAt": 1797687059.8438637,
      "attempts": 34,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 2.09,
            "mid": 2.09,
            "evidence": "argin of 40.6%, up 184 basis points YoY Non-GAAP EPS of $2.09"
          },
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "SECOND QUARTER FISCAL 2027",
            "form": "range",
            "low": 2.28,
            "high": 2.48,
            "mid": 2.38,
            "evidence": "50 million NON-GAAP TAX RATE 18% to 20% NON-GAAP EARNINGS PER SHARE $2.28 to $2.48"
          }
        ]
      },
      "failures": 0
    }
  },
  "LITE": {
    "0001628280-26-068655": {
      "accessionNumber": "0001628280-26-068655",
      "filingDate": "2026-11-02",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1633978/000162828026068655/lite_ex991xq1fy27.htm",
      "state": "ok",
      "checkedAt": 1797505944.2803545,
      "lastAttemptAt": 1797505944.2803545,
      "attempts": 26,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "second quarter of fiscal year 2027",
            "form": "range",
            "low": 5.9,
            "high": 6.2,
            "mid": 6.05,
            "evidence": "AP operating margin of 45.0% to 46.0% • Non-GAAP diluted earnings per share of $5.90 to $6.20"
          }
        ]
      },
      "failures": 0
    }
  },
  "GEV": {
    "0001996810-26-000162": {
      "accessionNumber": "0001996810-26-000162",
      "filingDate": "2026-10-28",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1996810/000199681026000162/gevpressrelease3q26.htm",
      "state": "ok",
      "checkedAt": 1797081035.062465,
      "lastAttemptAt": 1797081035.062465,
      "attempts": 10,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "quarter",
            "quarter": 3,
            "fiscalYear": 2026,
            "periodText": "Third Quarter 2026",
            "form": "point",
            "value": 1.0,
            "mid": 1.0,
            "evidence": "lly* led by Power and Electrification • Net income of $1"
          }
        ]
      },
      "failures": 0
    }
  },
  "CEG": {
    "0001868275-26-000116": {
      "accessionNumber": "0001868275-26-000116",
      "filingDate": "2026-11-09",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000116/ceg-20261109992.htm",
      "state": "unresolved",
      "checkedAt": 1798117206.1589215,
      "lastAttemptAt": 1798117206.1589215,
      "attempts": 53,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "unknown",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "range",
            "low": 6.65,
            "high": 6.75,
            "mid": 6.7,
            "evidence": "gins and volume ~20% Adjusted Operating Earnings* Growth on 2026 Base Earnings through 2029 (1) 21 $6.65 - $6.75"
          }
        ]
      },
      "failures": 0
    }
  },
  "VST": {
    "0001692819-26-000023": {
      "accessionNumber": "0001692819-26-000023",
      "filingDate": "2026-11-06",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1692819/000169281926000023/vistra-20260930xearningsre.htm",
      "state": "no_eps",
      "checkedAt": 1797844004.8537238,
      "lastAttemptAt": 1797844004.8537238,
      "attempts": 41,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "ETN": {
    "0001551182-26-000037": {
      "accessionNumber": "0001551182-26-000037",
      "filingDate": "2026-11-03",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1551182/000155118226000037/etn09302026exhibit99.htm",
      "state": "ok",
      "checkedAt": 1797596738.3581655,
      "lastAttemptAt": 1797596738.3581655,
      "attempts": 30,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "range",
            "low": 10.39,
            "high": 10.49,
            "mid": 10.44,
            "evidence": "lity markets in Europe • Full year 2026 earnings per share expected to be between $10.39 and $10.49"
          },
          {
            "basis": "non_gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2026,
            "periodText": "Full year 2026",
            "form": "range",
            "low": 13.7,
            "high": 13.8,
            "mid": 13.75,
            "evidence": "pected to be between $10.39 and $10.49; adjusted earnings per share expected to be between $13.70 and $13.80"
          },
          {
            "basis": "gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2026,
            "periodText": "Full year 2026",
            "form": "point",
            "value": 2.77,
            "mid": 2.77,
            "evidence": "g third quarter 2026 results, including earnings per share of $2.77"
          },
          {
            "basis": "gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2026,
            "periodText": "full year 2026",
            "form": "range",
            "low": 10.39,
            "high": 10.49,
            "mid": 10.44,
            "evidence": "3-15% • Segment margins of 24.1-24.5% • Earnings per share between $10.39 and $10.49"
          },
          {
            "basis": "gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "range",
            "low": 3.28,
            "high": 3.38,
            "mid": 3.33,
            "evidence": "3-15% • Segment margins of 25.4-25.8% • Earnings per share between $3.28 and $3.38"
          },
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "range",
            "low": 4.05,
            "high": 4.15,
            "mid": 4.1,
            "evidence": "ngs per share between $3.28 and $3.38 • Adjusted earnings per share between $4.05 and $4.15"
          },
          {
            "basis": "unknown",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "range",
            "low": 3.28,
            "high": 3.38,
            "mid": 3.33,
            "evidence": "r 31, 2026 Year ended December 31, 2026 Net income per share attributable to Eaton ordinary shareholders - diluted $3.28 - $3.38"
          }
        ]
      },
      "failures": 0
    }
  },
  "PWR": {
    "0001193125-26-436949": {
      "accessionNumber": "0001193125-26-436949",
      "filingDate": "2026-10-29",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1050915/000119312526436949/d77812dex991.htm",
      "state": "unresolved",
      "checkedAt": 1797172757.299726,
      "lastAttemptAt": 1797172757.299726,
      "attempts": 14,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "range",
            "low": 12.57,
            "high": 12.97,
            "mid": 12.77,
            "evidence": " $1.98 billion. Quanta also now expects diluted earnings per share attributable to common stock to range between $12.57 and $12.97"
          },
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "range",
            "low": 17.9,
            "high": 18.3,
            "mid": 18.1,
            "evidence": " to range between $12.57 and $12.97 and adjusted diluted earnings per share attributable to common stock to range between $17.90 and $18.30"
          }
        ]
      },
      "failures": 0
    }
  },
  "HUBB": {
    "0001628280-26-067421": {
      "accessionNumber": "0001628280-26-067421",
      "filingDate": "2026-10-27",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/48898/000162828026067421/exhibit991_10272026.htm",
      "state": "ok",
      "checkedAt": 1796990908.14485,
      "lastAttemptAt": 1796990908.14485,
      "attempts": 6,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "unknown",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "range",
            "low": 20.4,
            "high": 20.6,
            "mid": 20.5,
            "evidence": "ed range of $17.30-$17.50; raising adj. diluted EPS to $20.40-$20.60"
          },
          {
            "basis": "gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2026,
            "periodText": "full year 2026",
            "form": "range",
            "low": 17.3,
            "high": 17.5,
            "mid": 17.4,
            "evidence": " growth of 10-11%. Hubbell expects 2026 GAAP diluted earnings per share in the range of $17.30 to $17.50"
          },
          {
            "basis": "non_gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2026,
            "periodText": "full year 2026",
            "form": "range",
            "low": 20.4,
            "high": 20.6,
            "mid": 20.5,
            "evidence": "re in the range of $17.30 to $17.50 and adjusted diluted earnings per share (“Adjusted EPS”) in the range of $20.40 to $20.60"
          }
        ]
      },
      "failures": 0
    }
  },
  "VRT": {
    "0001628280-26-067707": {
      "accessionNumber": "0001628280-26-067707",
      "filingDate": "2026-10-28",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1674101/000162828026067707/q32026exhibit991vrt10282026.htm",
      "state": "ok",
      "checkedAt": 1797081035.062465,
      "lastAttemptAt": 1797081035.062465,
      "attempts": 10,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "quarter",
            "quarter": 4,
            "fiscalYear": 2026,
            "periodText": "fourth quarter 2026",
            "form": "point",
            "value": 2.08,
            "mid": 2.08,
            "evidence": "ter 2025. • Expects fourth quarter 2026 diluted EPS of $2.08"
          },
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 4,
            "fiscalYear": 2026,
            "periodText": "fourth quarter 2026",
            "form": "point",
            "value": 2.25,
            "mid": 2.25,
            "evidence": "h quarter 2026 diluted EPS of $2.08 and adjusted diluted EPS of $2.25"
          },
          {
            "basis": "gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2026,
            "periodText": "full year 2026",
            "form": "point",
            "value": 6.29,
            "mid": 6.29,
            "evidence": "ull year 2025. • Expects full year 2026 diluted EPS of $6.29"
          },
          {
            "basis": "non_gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2026,
            "periodText": "full year 2026",
            "form": "point",
            "value": 7.15,
            "mid": 7.15,
            "evidence": "full year 2026 diluted EPS of $6.29 and adjusted diluted EPS of $7.15"
          }
        ]
      },
      "failures": 0
    }
  },
  "MOD": {
    "0001104659-26-122032": {
      "accessionNumber": "0001104659-26-122032",
      "filingDate": "2026-11-03",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/67347/000110465926122032/mod-ex99d2.htm",
      "state": "no_eps",
      "checkedAt": 1797596738.3581655,
      "lastAttemptAt": 1797596738.3581655,
      "attempts": 30,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "STX": {
    "0001137789-26-000300": {
      "accessionNumber": "0001137789-26-000300",
      "filingDate": "2026-10-27",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1137789/000113778926000300/stxq12027pressreleasefinan.htm",
      "state": "ok",
      "checkedAt": 1796990908.14485,
      "lastAttemptAt": 1796990908.14485,
      "attempts": 6,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "fiscal second quarter 2027",
            "form": "point",
            "value": 9.2,
            "mid": 9.2,
            "evidence": "8 billion, plus or minus $100 million • Non-GAAP diluted EPS of $9.20"
          }
        ]
      },
      "failures": 0
    }
  },
  "EME": {
    "0000105634-26-000132": {
      "accessionNumber": "0000105634-26-000132",
      "filingDate": "2026-10-29",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/105634/000010563426000132/eme-ex991_2026930xq3.htm",
      "state": "ok",
      "checkedAt": 1797172757.299726,
      "lastAttemptAt": 1797172757.299726,
      "attempts": 14,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "range",
            "low": 34.5,
            "high": 35.5,
            "mid": 35.0,
            "evidence": " billion - $20.5 billion Increases 2026 Non-GAAP Diluted EPS Guidance Range to $34.50 - $35.50"
          },
          {
            "basis": "unknown",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 295.0,
            "mid": 295.0,
            "evidence": "or $9.04 per diluted share, compared to net income of $295"
          },
          {
            "basis": "non_gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2026,
            "periodText": "full year 2026",
            "form": "range",
            "low": 34.5,
            "high": 35.5,
            "mid": 35.0,
            "evidence": "GAAP Operating Margin* ~10% 9.5% – 9.8% Non-GAAP Diluted EPS* $34.50 – $35.50"
          }
        ]
      },
      "failures": 0
    }
  },
  "WDC": {
    "0001628280-26-066882": {
      "accessionNumber": "0001628280-26-066882",
      "filingDate": "2026-10-22",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/106040/000162828026066882/a4ex991-pressreleaseq127.htm",
      "state": "ok",
      "checkedAt": 1796885217.2908695,
      "lastAttemptAt": 1796885217.2908695,
      "attempts": 1,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "fiscal second quarter of 2027",
            "form": "point",
            "value": 5.8,
            "mid": 5.8,
            "evidence": "on, non-GAAP gross margin of 60.5%, and non-GAAP EPS of $5.80"
          },
          {
            "basis": "unknown",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "fiscal second quarter of 2027",
            "form": "center_pm",
            "center": 5.8,
            "plusMinus": 0.2,
            "low": 5.6,
            "high": 6.0,
            "mid": 5.8,
            "evidence": "ther expense, net ~ $15M Tax rate ~ 17% Diluted net income per common share $5.80 +/- $0.20"
          }
        ]
      },
      "failures": 0
    }
  },
  "FIX": {
    "0001104659-26-118156": {
      "accessionNumber": "0001104659-26-118156",
      "filingDate": "2026-10-22",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1035983/000110465926118156/fix-ex99d2.htm",
      "state": "no_eps",
      "checkedAt": 1796885217.2908695,
      "lastAttemptAt": 1796885217.2908695,
      "attempts": 1,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "BE": {
    "0001628280-26-066890": {
      "accessionNumber": "0001628280-26-066890",
      "filingDate": "2026-10-22",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1664703/000162828026066890/ex991_q326financialresults.htm",
      "state": "ok",
      "checkedAt": 1796885217.2908695,
      "lastAttemptAt": 1796885217.2908695,
      "attempts": 1,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 0.78,
            "mid": 0.78,
            "evidence": "5.7 million increased $239.4 million. • EPS of $0.78"
          },
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 0.94,
            "mid": 0.94,
            "evidence": "illion. • EPS of $0.78 increased $0.88. Non-GAAP EPS of $0.94"
          },
          {
            "basis": "non_gaap",
            "periodType": "annual",
            "quarter": null,
            "fiscalYear": 2026,
            "periodText": "full-year 2026",
            "form": "range",
            "low": 3.1,
            "high": 3.4,
            "mid": 3.25,
            "evidence": "AAP Operating Income: $960M - $1,030M • Non-GAAP EPS: $3.10 - $3.40"
          }
        ]
      },
      "failures": 0
    }
  },
  "TSLA": {
    "0001628280-26-066738": {
      "accessionNumber": "0001628280-26-066738",
      "filingDate": "2026-10-21",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1318605/000162828026066738/exhibit9914.htm",
      "state": "no_eps",
      "checkedAt": 1796885217.2908695,
      "lastAttemptAt": 1796885217.2908695,
      "attempts": 1,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "META": {
    "0001628280-26-066700": {
      "accessionNumber": "0001628280-26-066700",
      "filingDate": "2026-10-21",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066700/meta-09302026xexhibit991.htm",
      "state": "no_eps",
      "checkedAt": 1796885217.2908695,
      "lastAttemptAt": 1796885217.2908695,
      "attempts": 1,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": []
      },
      "failures": 0
    }
  },
  "LRCX": {
    "0000707549-26-000052": {
      "accessionNumber": "0000707549-26-000052",
      "filingDate": "2026-10-21",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/707549/000070754926000052/lrcx_exhibitx991xq1x2027.htm",
      "state": "unresolved",
      "checkedAt": 1796885217.2908695,
      "lastAttemptAt": 1796885217.2908695,
      "attempts": 1,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "unknown",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "center_pm",
            "center": 2.33,
            "plusMinus": 0.15,
            "low": 2.18,
            "high": 2.48,
            "mid": 2.33,
            "evidence": "40.5% +/- 1% $ 3.0 Million 40.5% +/- 1% Net income per diluted share $2.33 +/- $0.15"
          }
        ]
      },
      "failures": 0
    }
  },
  "MU": {
    "0000723125-26-000018": {
      "accessionNumber": "0000723125-26-000018",
      "filingDate": "2026-09-30",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000018/a2026q4ex991-pressrelease.htm",
      "state": "unresolved",
      "checkedAt": 1796885217.2908695,
      "lastAttemptAt": 1796885217.2908695,
      "attempts": 1,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "unknown",
            "periodType": "quarter",
            "quarter": 1,
            "fiscalYear": 2027,
            "periodText": "first quarter of 2027",
            "form": "center_pm",
            "center": 37.84,
            "plusMinus": 1.0,
            "low": 36.84,
            "high": 38.84,
            "mid": 37.84,
            "evidence": ".31 billion Approximately $2.06 billion Diluted earnings per share $37.84 ± $1.00"
          },
          {
            "basis": "gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "center_pm",
            "center": 37.84,
            "plusMinus": 1.0,
            "low": 36.84,
            "high": 38.84,
            "mid": 37.84,
            "evidence": "3 million B Approximately $2.06 billion Diluted earnings per share (1) $37.84 ± $1.00"
          }
        ]
      },
      "failures": 0
    },
    "0000723125-26-000042": {
      "accessionNumber": "0000723125-26-000042",
      "filingDate": "2026-12-17",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000042/a2027q1ex991-pressrelease.htm",
      "state": "unresolved",
      "checkedAt": 1798137344.2102826,
      "lastAttemptAt": 1798137344.2102826,
      "attempts": 27,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 47.2,
            "mid": 47.2,
            "evidence": "billion for the same period last year • GAAP net income of $47.2"
          },
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 45.9,
            "mid": 45.9,
            "evidence": " billion, or $41.19 per diluted share • Non-GAAP net income of $45.9"
          },
          {
            "basis": "unknown",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "second quarter of 2027",
            "form": "center_pm",
            "center": 43.15,
            "plusMinus": 1.0,
            "low": 42.15,
            "high": 44.15,
            "mid": 43.15,
            "evidence": ".64 billion Approximately $2.39 billion Diluted earnings per share $43.15 ± $1.00"
          },
          {
            "basis": "gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "center_pm",
            "center": 43.15,
            "plusMinus": 1.0,
            "low": 42.15,
            "high": 44.15,
            "mid": 43.15,
            "evidence": "1 million B Approximately $2.39 billion Diluted earnings per share (1) $43.15 ± $1.00"
          }
        ]
      },
      "failures": 0
    }
  },
  "ORCL": {
    "0001193125-26-387905": {
      "accessionNumber": "0001193125-26-387905",
      "filingDate": "2026-09-10",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526387905/orcl-ex99_1.htm",
      "state": "ok",
      "checkedAt": 1796885217.2908695,
      "lastAttemptAt": 1796885217.2908695,
      "attempts": 1,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 2,
            "fiscalYear": 2027,
            "periodText": "Q2 FY 2027",
            "form": "range",
            "low": 1.83,
            "high": 1.91,
            "mid": 1.87,
            "evidence": "rency and between 65% and 71% in USD. • Non-GAAP earnings per share is expected to be between $1.83 and $1.91"
          }
        ]
      },
      "failures": 0
    },
    "0001193125-26-495937": {
      "accessionNumber": "0001193125-26-495937",
      "filingDate": "2026-12-14",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526495937/orcl-ex99_1.htm",
      "state": "ok",
      "checkedAt": 1798137344.2102826,
      "lastAttemptAt": 1798137344.2102826,
      "attempts": 38,
      "v2": {
        "parserVersion": "guidance_v2_20261210b",
        "eps": [
          {
            "basis": "gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 1.58,
            "mid": 1.58,
            "evidence": " constant currency to $4.3 billion • Q2 GAAP earnings per share of $1.58"
          },
          {
            "basis": "non_gaap",
            "periodType": "unknown",
            "quarter": null,
            "fiscalYear": null,
            "periodText": null,
            "form": "point",
            "value": 2.04,
            "mid": 2.04,
            "evidence": "GAAP earnings per share of $1.58 and Q2 Non-GAAP earnings per share of $2.04"
          },
          {
            "basis": "non_gaap",
            "periodType": "quarter",
            "quarter": 3,
            "fiscalYear": 2027,
            "periodText": "Q3 FY 2027",
            "form": "range",
            "low": 2.07,
            "high": 2.15,
            "mid": 2.11,
            "evidence": "rency and between 75% and 81% in USD. • Non-GAAP earnings per share 3 is expected to be between $2.07 and $2.15"
          }
        ]
      },
      "failures": 0
    }
  }
};
