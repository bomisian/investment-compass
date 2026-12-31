// top100_reference_sample.py가 자동 생성 - 직접 수정하지 마세요.
const TOP100_REFERENCE_SAMPLE_DATA = {
  "schemaVersion": 1,
  "note": "참고 표본(과거 TOP100 신호) - 그 날짜에 실제로 기록된 신호와 이후 수익률, 현재 판정 로직으로 다시 계산하지 않음. 실시간 판정 성적표(verdict_scorecard_data.js)와는 분리된 구역.",
  "horizonDays": 20,
  "benchmarkNote": "TOP100 유니버스는 섹터 ETF가 지정돼 있지 않아 전부 SPY 대비로 계산함",
  "minSampleForRate": 20,
  "aggregate": {
    "n": 23,
    "label": null,
    "hit_rate": 56.5,
    "avg_excess": 0.55
  },
  "rows": [
    {
      "t": "DELL",
      "d": "2026-10-15",
      "ret": -21.59,
      "benchmark_ret": -1.9,
      "excess": -19.69,
      "hit": false,
      "benchmark": "SPY"
    },
    {
      "t": "ANET",
      "d": "2026-10-15",
      "ret": 11.34,
      "benchmark_ret": -1.9,
      "excess": 13.24,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "PANW",
      "d": "2026-10-16",
      "ret": -5.78,
      "benchmark_ret": -1.16,
      "excess": -4.61,
      "hit": false,
      "benchmark": "SPY"
    },
    {
      "t": "MRVL",
      "d": "2026-10-16",
      "ret": -31.19,
      "benchmark_ret": -1.16,
      "excess": -30.03,
      "hit": false,
      "benchmark": "SPY"
    },
    {
      "t": "APH",
      "d": "2026-10-20",
      "ret": -3.73,
      "benchmark_ret": -4.76,
      "excess": 1.03,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "META",
      "d": "2026-10-22",
      "ret": -8.11,
      "benchmark_ret": -6.29,
      "excess": -1.82,
      "hit": false,
      "benchmark": "SPY"
    },
    {
      "t": "APH",
      "d": "2026-10-22",
      "ret": 3.48,
      "benchmark_ret": -6.29,
      "excess": 9.77,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "AMD",
      "d": "2026-11-02",
      "ret": -0.67,
      "benchmark_ret": -1.74,
      "excess": 1.06,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "PLTR",
      "d": "2026-11-02",
      "ret": 1.24,
      "benchmark_ret": -1.74,
      "excess": 2.97,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "CRM",
      "d": "2026-11-03",
      "ret": -13.42,
      "benchmark_ret": -2.05,
      "excess": -11.37,
      "hit": false,
      "benchmark": "SPY"
    },
    {
      "t": "CRWD",
      "d": "2026-11-05",
      "ret": 23.07,
      "benchmark_ret": -0.67,
      "excess": 23.74,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "XOM",
      "d": "2026-11-09",
      "ret": -1.21,
      "benchmark_ret": -3.76,
      "excess": 2.56,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "CVX",
      "d": "2026-11-09",
      "ret": 0.79,
      "benchmark_ret": -3.76,
      "excess": 4.56,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "XOM",
      "d": "2026-11-10",
      "ret": -0.71,
      "benchmark_ret": -3.36,
      "excess": 2.65,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "CVX",
      "d": "2026-11-10",
      "ret": 0.54,
      "benchmark_ret": -3.36,
      "excess": 3.9,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "CRWD",
      "d": "2026-11-17",
      "ret": 7.08,
      "benchmark_ret": -4.95,
      "excess": 12.04,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "PFE",
      "d": "2026-11-18",
      "ret": -7.31,
      "benchmark_ret": -1.51,
      "excess": -5.79,
      "hit": false,
      "benchmark": "SPY"
    },
    {
      "t": "PM",
      "d": "2026-11-19",
      "ret": -2.94,
      "benchmark_ret": 1.61,
      "excess": -4.55,
      "hit": false,
      "benchmark": "SPY"
    },
    {
      "t": "DE",
      "d": "2026-11-19",
      "ret": -0.35,
      "benchmark_ret": 1.61,
      "excess": -1.95,
      "hit": false,
      "benchmark": "SPY"
    },
    {
      "t": "MSFT",
      "d": "2026-11-20",
      "ret": -5.32,
      "benchmark_ret": 6.04,
      "excess": -11.36,
      "hit": false,
      "benchmark": "SPY"
    },
    {
      "t": "TXN",
      "d": "2026-11-20",
      "ret": 13.38,
      "benchmark_ret": 6.04,
      "excess": 7.34,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "CRWD",
      "d": "2026-11-23",
      "ret": 21.29,
      "benchmark_ret": 0.89,
      "excess": 20.4,
      "hit": true,
      "benchmark": "SPY"
    },
    {
      "t": "MSFT",
      "d": "2026-12-01",
      "ret": -2.8,
      "benchmark_ret": -1.26,
      "excess": -1.54,
      "hit": false,
      "benchmark": "SPY"
    }
  ],
  "skipped": [
    {
      "t": "JNJ",
      "d": "2026-12-10",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "BLK",
      "d": "2026-12-10",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "CVX",
      "d": "2026-12-11",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "COP",
      "d": "2026-12-11",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "COST",
      "d": "2026-12-15",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "MRK",
      "d": "2026-12-15",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "BRK-B",
      "d": "2026-12-15",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "WMT",
      "d": "2026-12-15",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "HD",
      "d": "2026-12-15",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "KO",
      "d": "2026-12-16",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "SPGI",
      "d": "2026-12-16",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "ADP",
      "d": "2026-12-16",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "LLY",
      "d": "2026-12-18",
      "reason": "20거래일 뒤 데이터 아직 없음"
    },
    {
      "t": "KO",
      "d": "2026-12-21",
      "reason": "20거래일 뒤 데이터 아직 없음"
    }
  ]
};
