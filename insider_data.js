// 자동 생성 파일 - buy_signal_telegram.py 실행 시마다 갱신됨. 직접 수정하지 마세요.
// Finnhub 임원/이사 내부자 거래(Form 4, 공개시장 매수/매도만) - SEC 공개 공시라 민감정보 아님.
// 이 파일이 없어도 대시보드는 정상 동작함(해당 섹션만 숨김).
const INSIDER_DATA = {
  "QQQ": {
    "transactions": [],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "SPY": {
    "transactions": [],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "MSFT": {
    "transactions": [
      {
        "name": "Numoto Takeshi",
        "share": 5000,
        "transactionPrice": 531,
        "transactionDate": "2026-11-10",
        "filingDate": "2026-11-12",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 1393,
        "transactionPrice": 544.9467,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-10",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 5912,
        "transactionPrice": 544.2359,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-10",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 991,
        "transactionPrice": 546.5084,
        "transactionDate": "2026-10-13",
        "filingDate": "2026-10-14",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 2927,
        "transactionPrice": 545.7722,
        "transactionDate": "2026-10-13",
        "filingDate": "2026-10-14",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 3387,
        "transactionPrice": 544.8001,
        "transactionDate": "2026-10-13",
        "filingDate": "2026-10-14",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 3942,
        "transactionPrice": 500.783,
        "transactionDate": "2026-09-14",
        "filingDate": "2026-09-15",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 8834,
        "transactionPrice": 500.1135,
        "transactionDate": "2026-09-14",
        "filingDate": "2026-09-15",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 4305,
        "transactionPrice": 498.8845,
        "transactionDate": "2026-09-14",
        "filingDate": "2026-09-15",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 9821,
        "transactionPrice": 497.7849,
        "transactionDate": "2026-09-14",
        "filingDate": "2026-09-15",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 10433,
        "transactionPrice": 496.9118,
        "transactionDate": "2026-09-14",
        "filingDate": "2026-09-15",
        "code": "S"
      },
      {
        "name": "Hood Amy",
        "share": 4339,
        "transactionPrice": 495.974,
        "transactionDate": "2026-09-14",
        "filingDate": "2026-09-15",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "GOOGL": {
    "transactions": [
      {
        "name": "ARNOLD FRANCES",
        "share": 82,
        "transactionPrice": 291.67,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-02",
        "code": "S"
      },
      {
        "name": "Hennessy John L.",
        "share": 300,
        "transactionPrice": 300,
        "transactionDate": "2026-11-12",
        "filingDate": "2026-11-16",
        "code": "S"
      },
      {
        "name": "ARNOLD FRANCES",
        "share": 82,
        "transactionPrice": 284,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "ARNOLD FRANCES",
        "share": 83,
        "transactionPrice": 340.45,
        "transactionDate": "2026-09-30",
        "filingDate": "2026-10-02",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "AMZN": {
    "transactions": [
      {
        "name": "Herrington Douglas J",
        "share": 1000,
        "transactionPrice": 254.52,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "Zapolsky David",
        "share": 9258,
        "transactionPrice": 252.23,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Garman Matthew S",
        "share": 264,
        "transactionPrice": 260.68,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Garman Matthew S",
        "share": 343,
        "transactionPrice": 260.1289,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Garman Matthew S",
        "share": 43,
        "transactionPrice": 258.7133,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Garman Matthew S",
        "share": 5476,
        "transactionPrice": 257.4869,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Garman Matthew S",
        "share": 3139,
        "transactionPrice": 256.7651,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Garman Matthew S",
        "share": 2657,
        "transactionPrice": 255.6311,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Garman Matthew S",
        "share": 1284,
        "transactionPrice": 254.5492,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Garman Matthew S",
        "share": 895,
        "transactionPrice": 253.5526,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Garman Matthew S",
        "share": 440,
        "transactionPrice": 252.7204,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Herrington Douglas J",
        "share": 120,
        "transactionPrice": 260.47,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Herrington Douglas J",
        "share": 800,
        "transactionPrice": 259.992,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Herrington Douglas J",
        "share": 280,
        "transactionPrice": 258.6,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Herrington Douglas J",
        "share": 360,
        "transactionPrice": 257.7433,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Herrington Douglas J",
        "share": 240,
        "transactionPrice": 256.4267,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Herrington Douglas J",
        "share": 522,
        "transactionPrice": 255.1142,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Herrington Douglas J",
        "share": 2000,
        "transactionPrice": 254.2526,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Herrington Douglas J",
        "share": 1480,
        "transactionPrice": 253.2782,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Herrington Douglas J",
        "share": 560,
        "transactionPrice": 252.0418,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "META": {
    "transactions": [
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 837,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 837,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S"
      },
      {
        "name": "LI SUSAN J",
        "share": 80,
        "transactionPrice": 625.96,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "LI SUSAN J",
        "share": 280,
        "transactionPrice": 625.2964,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "LI SUSAN J",
        "share": 610,
        "transactionPrice": 624.1334,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "LI SUSAN J",
        "share": 1229,
        "transactionPrice": 623.1286,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "LI SUSAN J",
        "share": 3269,
        "transactionPrice": 622.1192,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "LI SUSAN J",
        "share": 2933,
        "transactionPrice": 621.1674,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "LI SUSAN J",
        "share": 795,
        "transactionPrice": 620.2521,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Mahoney Curtis J.",
        "share": 1559,
        "transactionPrice": 625,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Bosworth Andrew",
        "share": 7847,
        "transactionPrice": 625,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 640.39,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "AAPL": {
    "transactions": [
      {
        "name": "Newstead Jennifer",
        "share": 2398,
        "transactionPrice": 350.93,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "Khan Sabih",
        "share": 55000,
        "transactionPrice": 356.26,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Khan Sabih",
        "share": 55000,
        "transactionPrice": 349.38,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2398,
        "transactionPrice": 347.56,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "S"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2398,
        "transactionPrice": 352.77,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "LEVINSON ARTHUR D",
        "share": 53208,
        "transactionPrice": 353.43,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "LEVINSON ARTHUR D",
        "share": 36792,
        "transactionPrice": 352.26,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 351.36,
        "transactionDate": "2026-11-10",
        "filingDate": "2026-11-12",
        "code": "S"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 325.75,
        "transactionDate": "2026-11-03",
        "filingDate": "2026-11-05",
        "code": "S"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 343.36,
        "transactionDate": "2026-10-27",
        "filingDate": "2026-10-29",
        "code": "S"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 339.62,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-22",
        "code": "S"
      },
      {
        "name": "Borders Ben",
        "share": 40,
        "transactionPrice": 347.43,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S"
      },
      {
        "name": "Borders Ben",
        "share": 40,
        "transactionPrice": 346.22,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S"
      },
      {
        "name": "Borders Ben",
        "share": 969,
        "transactionPrice": 345.74,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S"
      },
      {
        "name": "Borders Ben",
        "share": 80,
        "transactionPrice": 344.18,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S"
      },
      {
        "name": "Borders Ben",
        "share": 151,
        "transactionPrice": 343.08,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S"
      },
      {
        "name": "Parekh Kevan",
        "share": 40,
        "transactionPrice": 347.46,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S"
      },
      {
        "name": "Parekh Kevan",
        "share": 80,
        "transactionPrice": 346.47,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S"
      },
      {
        "name": "Parekh Kevan",
        "share": 880,
        "transactionPrice": 345.66,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S"
      },
      {
        "name": "Parekh Kevan",
        "share": 192,
        "transactionPrice": 343.68,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "TSLA": {
    "transactions": [
      {
        "name": "Taneja Vaibhav",
        "share": 2606,
        "transactionPrice": 360.134,
        "transactionDate": "2026-09-08",
        "filingDate": "2026-09-09",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "ORCL": {
    "transactions": [
      {
        "name": "RUSCKOWSKI STEPHEN H",
        "share": 25000,
        "transactionPrice": 139.352,
        "transactionDate": "2026-09-29",
        "filingDate": "2026-10-01",
        "code": "P"
      },
      {
        "name": "Smith Maria",
        "share": 2631,
        "transactionPrice": 151.7,
        "transactionDate": "2026-09-22",
        "filingDate": "2026-09-23",
        "code": "S"
      },
      {
        "name": "Sicilia Michael D.",
        "share": 22562,
        "transactionPrice": 151.59,
        "transactionDate": "2026-09-22",
        "filingDate": "2026-09-23",
        "code": "S"
      },
      {
        "name": "Sicilia Michael D.",
        "share": 10882,
        "transactionPrice": 139.94,
        "transactionDate": "2026-09-16",
        "filingDate": "2026-09-17",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "CRM": {
    "transactions": [
      {
        "name": "Kirk David Blair",
        "share": 4176,
        "transactionPrice": 239.3321,
        "transactionDate": "2026-09-18",
        "filingDate": "2026-09-21",
        "code": "P"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "PLTR": {
    "transactions": [
      {
        "name": "Stat Lauren Elaina Friedman",
        "share": 1389,
        "transactionPrice": 180,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "Sankar Shyam",
        "share": 115320,
        "transactionPrice": 175.0168,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 1250,
        "transactionPrice": 158.1,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Sankar Shyam",
        "share": 412,
        "transactionPrice": 160.8975,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Sankar Shyam",
        "share": 1726,
        "transactionPrice": 160.1522,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Sankar Shyam",
        "share": 6188,
        "transactionPrice": 159.2017,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Sankar Shyam",
        "share": 15555,
        "transactionPrice": 158.1873,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Sankar Shyam",
        "share": 10863,
        "transactionPrice": 157.387,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Sankar Shyam",
        "share": 1616,
        "transactionPrice": 156.3241,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Sankar Shyam",
        "share": 742,
        "transactionPrice": 155.2619,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Karp Alexander C.",
        "share": 2667,
        "transactionPrice": 160.8975,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Karp Alexander C.",
        "share": 11164,
        "transactionPrice": 160.1522,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Karp Alexander C.",
        "share": 40020,
        "transactionPrice": 159.2017,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Karp Alexander C.",
        "share": 100597,
        "transactionPrice": 158.1873,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Karp Alexander C.",
        "share": 70251,
        "transactionPrice": 157.387,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Karp Alexander C.",
        "share": 10448,
        "transactionPrice": 156.3241,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Karp Alexander C.",
        "share": 4797,
        "transactionPrice": 155.2619,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Glazer David A.",
        "share": 269,
        "transactionPrice": 160.8975,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Glazer David A.",
        "share": 1126,
        "transactionPrice": 160.1522,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Glazer David A.",
        "share": 4038,
        "transactionPrice": 159.2017,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "NVDA": {
    "transactions": [
      {
        "name": "Teter Timothy S.",
        "share": 1410,
        "transactionPrice": 157.4947,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 2383,
        "transactionPrice": 156.7099,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 2312,
        "transactionPrice": 155.5607,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 1459,
        "transactionPrice": 154.5982,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 2971,
        "transactionPrice": 153.3654,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 4104,
        "transactionPrice": 152.6977,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 930,
        "transactionPrice": 151.7508,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 1160,
        "transactionPrice": 150.4106,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 2760,
        "transactionPrice": 149.3466,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 4860,
        "transactionPrice": 148.4804,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 4217,
        "transactionPrice": 147.2413,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 1434,
        "transactionPrice": 146.0298,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 4499,
        "transactionPrice": 223.7479,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 13478,
        "transactionPrice": 223.0489,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S"
      },
      {
        "name": "Teter Timothy S.",
        "share": 12483,
        "transactionPrice": 222.1932,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S"
      },
      {
        "name": "STEVENS MARK A",
        "share": 10000,
        "transactionPrice": 220.4199,
        "transactionDate": "2026-09-18",
        "filingDate": "2026-09-22",
        "code": "S"
      },
      {
        "name": "STEVENS MARK A",
        "share": 1356000,
        "transactionPrice": 219.7219,
        "transactionDate": "2026-09-18",
        "filingDate": "2026-09-22",
        "code": "S"
      },
      {
        "name": "Kress Colette",
        "share": 9868,
        "transactionPrice": 219.5932,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-18",
        "code": "S"
      },
      {
        "name": "Kress Colette",
        "share": 20369,
        "transactionPrice": 219.0172,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-18",
        "code": "S"
      },
      {
        "name": "Kress Colette",
        "share": 4681,
        "transactionPrice": 218.0144,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-18",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "AMD": {
    "transactions": [
      {
        "name": "Hahn Ava",
        "share": 34,
        "transactionPrice": 511,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 80,
        "transactionPrice": 525.94,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 440,
        "transactionPrice": 524.82,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 1040,
        "transactionPrice": 523.74,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 1200,
        "transactionPrice": 522.91,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 680,
        "transactionPrice": 521.62,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 800,
        "transactionPrice": 520.71,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 560,
        "transactionPrice": 519.54,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 480,
        "transactionPrice": 518.53,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 80,
        "transactionPrice": 517.02,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 240,
        "transactionPrice": 516.14,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 642,
        "transactionPrice": 514.2,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 1278,
        "transactionPrice": 513.49,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 560,
        "transactionPrice": 512.3,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 2338,
        "transactionPrice": 511.16,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 3622,
        "transactionPrice": 510.32,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 4216,
        "transactionPrice": 509.28,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 4902,
        "transactionPrice": 508.29,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 2890,
        "transactionPrice": 507.28,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Su Lisa T",
        "share": 4361,
        "transactionPrice": 506.31,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "AVGO": {
    "transactions": [
      {
        "name": "SAMUELI HENRY",
        "share": 11309,
        "transactionPrice": 361.79,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 407,
        "transactionPrice": 361.18,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 22579,
        "transactionPrice": 359.44,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 44618,
        "transactionPrice": 358.42,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 50998,
        "transactionPrice": 357.52,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 85221,
        "transactionPrice": 356.58,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 230031,
        "transactionPrice": 355.5,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 186809,
        "transactionPrice": 354.71,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 512,
        "transactionPrice": 361.48,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 397,
        "transactionPrice": 360.76,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 2162,
        "transactionPrice": 359.48,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 4560,
        "transactionPrice": 358.47,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 6959,
        "transactionPrice": 357.66,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 10058,
        "transactionPrice": 356.59,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 22946,
        "transactionPrice": 355.55,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 22624,
        "transactionPrice": 354.75,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "QCOM": {
    "transactions": [
      {
        "name": "Grech Patricia Y",
        "share": 209,
        "transactionPrice": 173.5,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Grech Patricia Y",
        "share": 628,
        "transactionPrice": 163.19,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 12,
        "transactionPrice": 166.61,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 44,
        "transactionPrice": 166.182,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 104,
        "transactionPrice": 165.2029,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 303,
        "transactionPrice": 164.0268,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 401,
        "transactionPrice": 163.114,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 457,
        "transactionPrice": 162.1868,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 323,
        "transactionPrice": 161.3073,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 228,
        "transactionPrice": 159.8093,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 628,
        "transactionPrice": 159.2013,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S"
      },
      {
        "name": "ACE HEATHER S",
        "share": 3200,
        "transactionPrice": 165.42,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-09",
        "code": "S"
      },
      {
        "name": "CHAPLIN ANN C",
        "share": 1501,
        "transactionPrice": 161.54,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-06",
        "code": "S"
      },
      {
        "name": "ACEVEDO SYLVIA",
        "share": 61,
        "transactionPrice": 166.05,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-06",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 306,
        "transactionPrice": 176.5777,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 940,
        "transactionPrice": 175.8889,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 738,
        "transactionPrice": 174.8976,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 144,
        "transactionPrice": 174.1337,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 196,
        "transactionPrice": 172.8412,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 176,
        "transactionPrice": 171.8844,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "ARM": {
    "transactions": [
      {
        "name": "Child Jason",
        "share": 10400,
        "transactionPrice": 189.73,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Grisenthwaite Richard Roy",
        "share": 5762,
        "transactionPrice": 180.4,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-18",
        "code": "S"
      },
      {
        "name": "Child Jason",
        "share": 10400,
        "transactionPrice": 300,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "MRVL": {
    "transactions": [
      {
        "name": "Koopmans Chris",
        "share": 10000,
        "transactionPrice": 150.44,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-02",
        "code": "S"
      },
      {
        "name": "MURPHY MATTHEW J",
        "share": 7500,
        "transactionPrice": 146.54,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S"
      },
      {
        "name": "Koopmans Chris",
        "share": 10000,
        "transactionPrice": 186.97,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S"
      },
      {
        "name": "Bharathi Sandeep",
        "share": 3685,
        "transactionPrice": 234.97,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-16",
        "code": "S"
      },
      {
        "name": "MURPHY MATTHEW J",
        "share": 7500,
        "transactionPrice": 235.47,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-16",
        "code": "S"
      },
      {
        "name": "Scarpulla Justin",
        "share": 1100,
        "transactionPrice": 273.59,
        "transactionDate": "2026-10-08",
        "filingDate": "2026-10-09",
        "code": "S"
      },
      {
        "name": "Koopmans Chris",
        "share": 10000,
        "transactionPrice": 262.05,
        "transactionDate": "2026-10-01",
        "filingDate": "2026-10-01",
        "code": "S"
      },
      {
        "name": "MURPHY MATTHEW J",
        "share": 7500,
        "transactionPrice": 223.39,
        "transactionDate": "2026-09-15",
        "filingDate": "2026-09-15",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "INTC": {
    "transactions": [
      {
        "name": "TAN LIP BU",
        "share": 150000,
        "transactionPrice": 64.7312,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "P"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "TSM": {
    "transactions": [
      {
        "name": "Lu Lee-Chung",
        "share": 3000,
        "transactionPrice": 60.57,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-20",
        "code": "P"
      },
      {
        "name": "Lu Lee-Chung",
        "share": 2000,
        "transactionPrice": 60.57,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-20",
        "code": "P"
      },
      {
        "name": "BURNS URSULA M",
        "share": 1375,
        "transactionPrice": 363.665,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-18",
        "code": "P"
      },
      {
        "name": "Wu Shien-Yang",
        "share": 59,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Yoo Chue-San",
        "share": 54,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Yeap Choh Fei",
        "share": 57,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Zhang Kevin Xiaoqiang",
        "share": 65,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Wu Yi-Huang",
        "share": 41,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Yuan Lipen",
        "share": 43,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Tien Bor-Zen",
        "share": 6,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Tien Bor-Zen",
        "share": 43,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Lin Chris Horng-Dar",
        "share": 50,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Hwang Yuan-Ko",
        "share": 41,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Wei Che-Chia",
        "share": 155,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Jang Syun-Ming",
        "share": 51,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Ku Yao-Ching",
        "share": 48,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Lu Chin-Sheng",
        "share": 40,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Wang Ying-Lang",
        "share": 56,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Lin Shyue-Shyh",
        "share": 47,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      },
      {
        "name": "Lu Lee-Chung",
        "share": 53,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "ASML": {
    "transactions": [],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "AMAT": {
    "transactions": [
      {
        "name": "Sanders Adam",
        "share": 725,
        "transactionPrice": 544.562,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S"
      },
      {
        "name": "BRUNER JUDY",
        "share": 1000,
        "transactionPrice": 465,
        "transactionDate": "2026-09-08",
        "filingDate": "2026-09-10",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "LRCX": {
    "transactions": [
      {
        "name": "Mayer Bethany",
        "share": 16,
        "transactionPrice": 208.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-09",
        "code": "S"
      },
      {
        "name": "Mayer Bethany",
        "share": 719,
        "transactionPrice": 242.59,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S"
      },
      {
        "name": "ARCHER TIMOTHY",
        "share": 31400,
        "transactionPrice": 227.02,
        "transactionDate": "2026-10-23",
        "filingDate": "2026-10-26",
        "code": "S"
      },
      {
        "name": "Mayer Bethany",
        "share": 9557,
        "transactionPrice": 314.74,
        "transactionDate": "2026-09-09",
        "filingDate": "2026-09-10",
        "code": "S"
      },
      {
        "name": "ARCHER TIMOTHY",
        "share": 30000,
        "transactionPrice": 319.26,
        "transactionDate": "2026-09-09",
        "filingDate": "2026-09-10",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "KLAC": {
    "transactions": [
      {
        "name": "WALLACE RICHARD P",
        "share": 72014,
        "transactionPrice": 149.02,
        "transactionDate": "2026-11-10",
        "filingDate": "2026-11-12",
        "code": "S"
      },
      {
        "name": "WALLACE RICHARD P",
        "share": 72019,
        "transactionPrice": 171.88,
        "transactionDate": "2026-09-15",
        "filingDate": "2026-09-16",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "MU": {
    "transactions": [
      {
        "name": "Deboer Scott J",
        "share": 1,
        "transactionPrice": 902.01,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-20",
        "code": "S"
      },
      {
        "name": "Deboer Scott J",
        "share": 100,
        "transactionPrice": 901,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-20",
        "code": "S"
      },
      {
        "name": "Deboer Scott J",
        "share": 28444,
        "transactionPrice": 900,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-20",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 40,
        "transactionPrice": 947.29,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 120,
        "transactionPrice": 945.91,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 944.98,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 240,
        "transactionPrice": 943.81,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 320,
        "transactionPrice": 942.58,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 941,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 560,
        "transactionPrice": 939.78,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 160,
        "transactionPrice": 938.73,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 280,
        "transactionPrice": 937.64,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 936.14,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 160,
        "transactionPrice": 934.95,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 160,
        "transactionPrice": 934.05,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 40,
        "transactionPrice": 932.04,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 120,
        "transactionPrice": 930.97,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 240,
        "transactionPrice": 929.96,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 240,
        "transactionPrice": 928.31,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 927.17,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "SNDK": {
    "transactions": [
      {
        "name": "Ilkbahar Alper",
        "share": 274,
        "transactionPrice": 85.1842,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 353,
        "transactionPrice": 84.007,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 1147,
        "transactionPrice": 83.2147,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 120,
        "transactionPrice": 82.2033,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 160,
        "transactionPrice": 80.9775,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 220,
        "transactionPrice": 80.0997,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 200,
        "transactionPrice": 79.02,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 190,
        "transactionPrice": 78.0113,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Pokorny Michael",
        "share": 26016,
        "transactionPrice": 90.9904,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 1968,
        "transactionPrice": 98.01,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S"
      },
      {
        "name": "Shek Bernard",
        "share": 600,
        "transactionPrice": 1158.26,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S"
      },
      {
        "name": "Shek Bernard",
        "share": 600,
        "transactionPrice": 1734.94,
        "transactionDate": "2026-10-01",
        "filingDate": "2026-10-02",
        "code": "S"
      },
      {
        "name": "Goeckeler David",
        "share": 165,
        "transactionPrice": 1587,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-21",
        "code": "S"
      },
      {
        "name": "Goeckeler David",
        "share": 1520,
        "transactionPrice": 1585.8488,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-21",
        "code": "S"
      },
      {
        "name": "Goeckeler David",
        "share": 1080,
        "transactionPrice": 1583.799,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-21",
        "code": "S"
      },
      {
        "name": "Goeckeler David",
        "share": 1480,
        "transactionPrice": 1580.2465,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-21",
        "code": "S"
      },
      {
        "name": "Goeckeler David",
        "share": 640,
        "transactionPrice": 1579.405,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-21",
        "code": "S"
      },
      {
        "name": "Goeckeler David",
        "share": 2876,
        "transactionPrice": 1578.3401,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-21",
        "code": "S"
      },
      {
        "name": "Goeckeler David",
        "share": 4139,
        "transactionPrice": 1576.8204,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-21",
        "code": "S"
      },
      {
        "name": "Goeckeler David",
        "share": 2778,
        "transactionPrice": 1575.5829,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-21",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "WDC": {
    "transactions": [
      {
        "name": "Tregillis Cynthia L",
        "share": 728,
        "transactionPrice": 286.38,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S"
      },
      {
        "name": "Tregillis Cynthia L",
        "share": 684,
        "transactionPrice": 302.47,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-23",
        "code": "S"
      },
      {
        "name": "Tan Irving",
        "share": 3124,
        "transactionPrice": 311.535,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S"
      },
      {
        "name": "Tan Irving",
        "share": 258,
        "transactionPrice": 310.6073,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S"
      },
      {
        "name": "Tan Irving",
        "share": 3576,
        "transactionPrice": 310.0861,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S"
      },
      {
        "name": "Tan Irving",
        "share": 6962,
        "transactionPrice": 308.5533,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S"
      },
      {
        "name": "Tan Irving",
        "share": 1280,
        "transactionPrice": 307.8692,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S"
      },
      {
        "name": "Tan Irving",
        "share": 680,
        "transactionPrice": 306.5797,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S"
      },
      {
        "name": "Tan Irving",
        "share": 4120,
        "transactionPrice": 305.1417,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 43,
        "transactionPrice": 401.4675,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 88,
        "transactionPrice": 400.3294,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 303,
        "transactionPrice": 399.3569,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 723,
        "transactionPrice": 398.4499,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 584,
        "transactionPrice": 397.4792,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 317,
        "transactionPrice": 396.3138,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 209,
        "transactionPrice": 395.3043,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 243,
        "transactionPrice": 394.4098,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 494,
        "transactionPrice": 393.2193,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 407,
        "transactionPrice": 392.4181,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      },
      {
        "name": "Cole Martin I",
        "share": 385,
        "transactionPrice": 391.0458,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "ANET": {
    "transactions": [
      {
        "name": "Ullal Jayshree",
        "share": 210234,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S"
      },
      {
        "name": "Ullal Jayshree",
        "share": 929,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S"
      },
      {
        "name": "Ullal Jayshree",
        "share": 929,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S"
      },
      {
        "name": "Ullal Jayshree",
        "share": 44272,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S"
      },
      {
        "name": "Ullal Jayshree",
        "share": 44272,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S"
      },
      {
        "name": "Breithaupt Chantelle Yvette",
        "share": 612,
        "transactionPrice": 187.5,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 1025,
        "transactionPrice": 196.4902,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 875,
        "transactionPrice": 195.464,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 400,
        "transactionPrice": 193.1108,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 300,
        "transactionPrice": 191.96,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 700,
        "transactionPrice": 190.9731,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 300,
        "transactionPrice": 189.56,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 203,
        "transactionPrice": 188.0726,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 540,
        "transactionPrice": 187.2066,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 657,
        "transactionPrice": 186.0784,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "Ullal Jayshree",
        "share": 330,
        "transactionPrice": 160.4606,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S"
      },
      {
        "name": "Ullal Jayshree",
        "share": 2058,
        "transactionPrice": 159.7418,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S"
      },
      {
        "name": "Ullal Jayshree",
        "share": 3347,
        "transactionPrice": 158.6183,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S"
      },
      {
        "name": "Ullal Jayshree",
        "share": 4266,
        "transactionPrice": 157.6951,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S"
      },
      {
        "name": "Ullal Jayshree",
        "share": 3810,
        "transactionPrice": 156.7725,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "COHR": {
    "transactions": [
      {
        "name": "Eng Julie Sheridan",
        "share": 607,
        "transactionPrice": 250,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-02",
        "code": "S"
      },
      {
        "name": "Beard Robert P",
        "share": 2000,
        "transactionPrice": 242.995,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-01",
        "code": "S"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 240,
        "transactionPrice": 199.4067,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1320,
        "transactionPrice": 198.4091,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1600,
        "transactionPrice": 197.355,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1935,
        "transactionPrice": 196.418,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 2134,
        "transactionPrice": 195.6062,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1460,
        "transactionPrice": 194.3099,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1601,
        "transactionPrice": 193.6799,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 720,
        "transactionPrice": 192.4183,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 240,
        "transactionPrice": 191.5017,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 3342,
        "transactionPrice": 198.2467,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 17752,
        "transactionPrice": 197.4077,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 19642,
        "transactionPrice": 196.456,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 22922,
        "transactionPrice": 195.5027,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 13751,
        "transactionPrice": 194.5536,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 16734,
        "transactionPrice": 193.5215,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 6577,
        "transactionPrice": 192.3538,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1320,
        "transactionPrice": 191.3524,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1368,
        "transactionPrice": 221.5153,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "LITE": {
    "transactions": [
      {
        "name": "Wupen Yuen",
        "share": 115,
        "transactionPrice": 447.65,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-25",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 527.49,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 563.07,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 513.62,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-20",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 573.86,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-20",
        "code": "S"
      },
      {
        "name": "Lundstrom Paul",
        "share": 1000,
        "transactionPrice": 578.92,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-20",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 578.92,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-20",
        "code": "S"
      },
      {
        "name": "HURLSTON MICHAEL E.",
        "share": 548,
        "transactionPrice": 566.38,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-17",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 566.38,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-17",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 553.93,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S"
      },
      {
        "name": "Ali Wajid",
        "share": 24542,
        "transactionPrice": 1048.5,
        "transactionDate": "2026-10-01",
        "filingDate": "2026-10-02",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 935.75,
        "transactionDate": "2026-09-25",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 921.07,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-25",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 946.56,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-23",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 935.55,
        "transactionDate": "2026-09-22",
        "filingDate": "2026-09-23",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 959.27,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 920,
        "transactionDate": "2026-09-18",
        "filingDate": "2026-09-18",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 933.45,
        "transactionDate": "2026-09-17",
        "filingDate": "2026-09-18",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 856.83,
        "transactionDate": "2026-09-16",
        "filingDate": "2026-09-18",
        "code": "S"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 841.51,
        "transactionDate": "2026-09-15",
        "filingDate": "2026-09-15",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "GEV": {
    "transactions": [],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "CEG": {
    "transactions": [],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "VST": {
    "transactions": [
      {
        "name": "Moldovan Kristopher E.",
        "share": 20000,
        "transactionPrice": 165,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "S"
      },
      {
        "name": "HUDSON SCOTT A",
        "share": 22222,
        "transactionPrice": 160.14,
        "transactionDate": "2026-10-06",
        "filingDate": "2026-10-07",
        "code": "S"
      },
      {
        "name": "Moldovan Kristopher E.",
        "share": 20000,
        "transactionPrice": 151.03,
        "transactionDate": "2026-09-08",
        "filingDate": "2026-09-10",
        "code": "S"
      },
      {
        "name": "HUDSON SCOTT A",
        "share": 7841,
        "transactionPrice": 152.56,
        "transactionDate": "2026-09-08",
        "filingDate": "2026-09-10",
        "code": "S"
      },
      {
        "name": "HUDSON SCOTT A",
        "share": 28826,
        "transactionPrice": 151.85,
        "transactionDate": "2026-09-08",
        "filingDate": "2026-09-10",
        "code": "S"
      },
      {
        "name": "HUDSON SCOTT A",
        "share": 7777,
        "transactionPrice": 150.97,
        "transactionDate": "2026-09-08",
        "filingDate": "2026-09-10",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "ETN": {
    "transactions": [
      {
        "name": "Trabacchin Andrea",
        "share": 1650,
        "transactionPrice": 305.61,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P"
      },
      {
        "name": "RUIZ STERNADT PAULO",
        "share": 300,
        "transactionPrice": 322.63,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-23",
        "code": "P"
      },
      {
        "name": "Foster David B",
        "share": 150,
        "transactionPrice": 323.6,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-23",
        "code": "P"
      },
      {
        "name": "Johnson Gerald",
        "share": 300,
        "transactionPrice": 338.819,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "P"
      },
      {
        "name": "Foster David B",
        "share": 200,
        "transactionPrice": 346.24,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "P"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "PWR": {
    "transactions": [],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "HUBB": {
    "transactions": [],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "VRT": {
    "transactions": [
      {
        "name": "MONSER EDWARD L",
        "share": 15287,
        "transactionPrice": 200,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "MOD": {
    "transactions": [
      {
        "name": "Agen Brian Jon",
        "share": 4306,
        "transactionPrice": 180.3,
        "transactionDate": "2026-09-10",
        "filingDate": "2026-09-14",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "STX": {
    "transactions": [
      {
        "name": "Lee James CI",
        "share": 450,
        "transactionPrice": 600,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 2481,
        "transactionPrice": 593.4809,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1888,
        "transactionPrice": 592.616,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1191,
        "transactionPrice": 591.6096,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1241,
        "transactionPrice": 590.5063,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 930,
        "transactionPrice": 589.7265,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 510,
        "transactionPrice": 588.7749,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1080,
        "transactionPrice": 587.4996,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1282,
        "transactionPrice": 586.6566,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 719,
        "transactionPrice": 585.5201,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 638,
        "transactionPrice": 584.4223,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 436,
        "transactionPrice": 583.266,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 204,
        "transactionPrice": 582.0151,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 160,
        "transactionPrice": 580.2875,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 200,
        "transactionPrice": 578.732,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1299,
        "transactionPrice": 578.0418,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1061,
        "transactionPrice": 577.1163,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 440,
        "transactionPrice": 576.1086,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 280,
        "transactionPrice": 575.21,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 720,
        "transactionPrice": 573.7739,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "EME": {
    "transactions": [],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "FIX": {
    "transactions": [
      {
        "name": "Sasser Craig",
        "share": 190,
        "transactionPrice": 1166.2771,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-02",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  },
  "BE": {
    "transactions": [
      {
        "name": "Joshi Aman",
        "share": 5148,
        "transactionPrice": 178.53,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S"
      },
      {
        "name": "Chitoori Satish",
        "share": 2260,
        "transactionPrice": 178.38,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S"
      },
      {
        "name": "SODERBERG SHAWN MARIE",
        "share": 3081,
        "transactionPrice": 178.39,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S"
      },
      {
        "name": "Burger Barbara J",
        "share": 2333,
        "transactionPrice": 215.05,
        "transactionDate": "2026-11-03",
        "filingDate": "2026-11-05",
        "code": "S"
      },
      {
        "name": "CHAMBERS JOHN T",
        "share": 8828,
        "transactionPrice": 203.43,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S"
      },
      {
        "name": "Joshi Aman",
        "share": 8437,
        "transactionPrice": 277.17,
        "transactionDate": "2026-10-01",
        "filingDate": "2026-10-02",
        "code": "S"
      },
      {
        "name": "Joshi Aman",
        "share": 3601,
        "transactionPrice": 269.94,
        "transactionDate": "2026-09-16",
        "filingDate": "2026-09-18",
        "code": "S"
      },
      {
        "name": "Kurzymski Maciej",
        "share": 2295,
        "transactionPrice": 268.42,
        "transactionDate": "2026-09-16",
        "filingDate": "2026-09-18",
        "code": "S"
      },
      {
        "name": "Chitoori Satish",
        "share": 2870,
        "transactionPrice": 270.06,
        "transactionDate": "2026-09-16",
        "filingDate": "2026-09-18",
        "code": "S"
      },
      {
        "name": "SODERBERG SHAWN MARIE",
        "share": 2870,
        "transactionPrice": 270.07,
        "transactionDate": "2026-09-16",
        "filingDate": "2026-09-18",
        "code": "S"
      }
    ],
    "_fetched_at": 1796645460.2881446,
    "_updated_label": "2026-12-07"
  }
};
