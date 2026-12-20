// 자동 생성 파일 - buy_signal_telegram.py 실행 시마다 갱신됨. 직접 수정하지 마세요.
// Finnhub 임원/이사 내부자 거래(Form 4, 공개시장 매수/매도만) - SEC 공개 공시라 민감정보 아님.
// 이 파일이 없어도 대시보드는 정상 동작함(해당 섹션만 숨김).
const INSIDER_DATA = {
  "QQQ": {
    "transactions": [],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "SPY": {
    "transactions": [],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "MSFT": {
    "transactions": [
      {
        "name": "Numoto Takeshi",
        "share": 5000,
        "transactionPrice": 531,
        "transactionDate": "2026-11-10",
        "filingDate": "2026-11-12",
        "code": "S",
        "filingId": "0000789019-26-000234"
      },
      {
        "name": "Hood Amy",
        "share": 1393,
        "transactionPrice": 544.9467,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-10",
        "code": "S",
        "filingId": "0000789019-26-000232"
      },
      {
        "name": "Hood Amy",
        "share": 5912,
        "transactionPrice": 544.2359,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-10",
        "code": "S",
        "filingId": "0000789019-26-000232"
      },
      {
        "name": "Hood Amy",
        "share": 991,
        "transactionPrice": 546.5084,
        "transactionDate": "2026-10-13",
        "filingDate": "2026-10-14",
        "code": "S",
        "filingId": "0000789019-26-000226"
      },
      {
        "name": "Hood Amy",
        "share": 2927,
        "transactionPrice": 545.7722,
        "transactionDate": "2026-10-13",
        "filingDate": "2026-10-14",
        "code": "S",
        "filingId": "0000789019-26-000226"
      },
      {
        "name": "Hood Amy",
        "share": 3387,
        "transactionPrice": 544.8001,
        "transactionDate": "2026-10-13",
        "filingDate": "2026-10-14",
        "code": "S",
        "filingId": "0000789019-26-000226"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "GOOGL": {
    "transactions": [
      {
        "name": "ARNOLD FRANCES",
        "share": 82,
        "transactionPrice": 291.67,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-02",
        "code": "S",
        "filingId": "0001193125-26-485640"
      },
      {
        "name": "Hennessy John L.",
        "share": 300,
        "transactionPrice": 300,
        "transactionDate": "2026-11-12",
        "filingDate": "2026-11-16",
        "code": "S",
        "filingId": "0001193125-26-463983"
      },
      {
        "name": "ARNOLD FRANCES",
        "share": 82,
        "transactionPrice": 284,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001193125-26-442116"
      },
      {
        "name": "ARNOLD FRANCES",
        "share": 83,
        "transactionPrice": 340.45,
        "transactionDate": "2026-09-30",
        "filingDate": "2026-10-02",
        "code": "S",
        "filingId": "0001193125-26-412669"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "AMZN": {
    "transactions": [
      {
        "name": "Herrington Douglas J",
        "share": 1000,
        "transactionPrice": 254.52,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001018724-26-000060"
      },
      {
        "name": "Zapolsky David",
        "share": 9258,
        "transactionPrice": 252.23,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001557979-26-000010"
      },
      {
        "name": "Garman Matthew S",
        "share": 264,
        "transactionPrice": 260.68,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0002024813-26-000012"
      },
      {
        "name": "Garman Matthew S",
        "share": 343,
        "transactionPrice": 260.1289,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0002024813-26-000012"
      },
      {
        "name": "Garman Matthew S",
        "share": 43,
        "transactionPrice": 258.7133,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0002024813-26-000012"
      },
      {
        "name": "Garman Matthew S",
        "share": 5476,
        "transactionPrice": 257.4869,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0002024813-26-000012"
      },
      {
        "name": "Garman Matthew S",
        "share": 3139,
        "transactionPrice": 256.7651,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0002024813-26-000012"
      },
      {
        "name": "Garman Matthew S",
        "share": 2657,
        "transactionPrice": 255.6311,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0002024813-26-000012"
      },
      {
        "name": "Garman Matthew S",
        "share": 1284,
        "transactionPrice": 254.5492,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0002024813-26-000012"
      },
      {
        "name": "Garman Matthew S",
        "share": 895,
        "transactionPrice": 253.5526,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0002024813-26-000012"
      },
      {
        "name": "Garman Matthew S",
        "share": 440,
        "transactionPrice": 252.7204,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0002024813-26-000012"
      },
      {
        "name": "Herrington Douglas J",
        "share": 120,
        "transactionPrice": 260.47,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001936006-26-000032"
      },
      {
        "name": "Herrington Douglas J",
        "share": 800,
        "transactionPrice": 259.992,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001936006-26-000032"
      },
      {
        "name": "Herrington Douglas J",
        "share": 280,
        "transactionPrice": 258.6,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001936006-26-000032"
      },
      {
        "name": "Herrington Douglas J",
        "share": 360,
        "transactionPrice": 257.7433,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001936006-26-000032"
      },
      {
        "name": "Herrington Douglas J",
        "share": 240,
        "transactionPrice": 256.4267,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001936006-26-000032"
      },
      {
        "name": "Herrington Douglas J",
        "share": 522,
        "transactionPrice": 255.1142,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001936006-26-000032"
      },
      {
        "name": "Herrington Douglas J",
        "share": 2000,
        "transactionPrice": 254.2526,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001936006-26-000032"
      },
      {
        "name": "Herrington Douglas J",
        "share": 1480,
        "transactionPrice": 253.2782,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001936006-26-000032"
      },
      {
        "name": "Herrington Douglas J",
        "share": 560,
        "transactionPrice": 252.0418,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001936006-26-000032"
      },
      {
        "name": "Olsavsky Brian T",
        "share": 6172,
        "transactionPrice": 260,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001639902-26-000010"
      },
      {
        "name": "Zapolsky David",
        "share": 147,
        "transactionPrice": 260.2563,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001557979-26-000010"
      },
      {
        "name": "Zapolsky David",
        "share": 69,
        "transactionPrice": 258.9664,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001557979-26-000010"
      },
      {
        "name": "Zapolsky David",
        "share": 2701,
        "transactionPrice": 257.4372,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001557979-26-000010"
      },
      {
        "name": "Zapolsky David",
        "share": 1075,
        "transactionPrice": 256.6645,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001557979-26-000010"
      },
      {
        "name": "Zapolsky David",
        "share": 1148,
        "transactionPrice": 255.5106,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001557979-26-000010"
      },
      {
        "name": "Zapolsky David",
        "share": 586,
        "transactionPrice": 254.3681,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001557979-26-000010"
      },
      {
        "name": "Zapolsky David",
        "share": 370,
        "transactionPrice": 253.3538,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001557979-26-000010"
      },
      {
        "name": "Zapolsky David",
        "share": 76,
        "transactionPrice": 252.3256,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001557979-26-000010"
      },
      {
        "name": "Jassy Andrew R",
        "share": 196,
        "transactionPrice": 260.0294,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001374545-26-000012"
      },
      {
        "name": "Jassy Andrew R",
        "share": 216,
        "transactionPrice": 258.9595,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001374545-26-000012"
      },
      {
        "name": "Jassy Andrew R",
        "share": 2062,
        "transactionPrice": 257.7995,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001374545-26-000012"
      },
      {
        "name": "Jassy Andrew R",
        "share": 9074,
        "transactionPrice": 257.1777,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001374545-26-000012"
      },
      {
        "name": "Jassy Andrew R",
        "share": 3197,
        "transactionPrice": 255.9831,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001374545-26-000012"
      },
      {
        "name": "Jassy Andrew R",
        "share": 2705,
        "transactionPrice": 255.1212,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001374545-26-000012"
      },
      {
        "name": "Jassy Andrew R",
        "share": 1324,
        "transactionPrice": 253.9919,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001374545-26-000012"
      },
      {
        "name": "Jassy Andrew R",
        "share": 1006,
        "transactionPrice": 253.0925,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001374545-26-000012"
      },
      {
        "name": "Jassy Andrew R",
        "share": 220,
        "transactionPrice": 251.5436,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001374545-26-000012"
      },
      {
        "name": "Reynolds Shelley",
        "share": 40,
        "transactionPrice": 261.52,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Reynolds Shelley",
        "share": 40,
        "transactionPrice": 260.2,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Reynolds Shelley",
        "share": 280,
        "transactionPrice": 259.77,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Reynolds Shelley",
        "share": 160,
        "transactionPrice": 258.14,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Reynolds Shelley",
        "share": 80,
        "transactionPrice": 256.87,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Reynolds Shelley",
        "share": 80,
        "transactionPrice": 256.16,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Reynolds Shelley",
        "share": 343,
        "transactionPrice": 254.819,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Reynolds Shelley",
        "share": 720,
        "transactionPrice": 253.9933,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Reynolds Shelley",
        "share": 440,
        "transactionPrice": 253.0627,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Reynolds Shelley",
        "share": 160,
        "transactionPrice": 251.8025,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001018724-26-000058"
      },
      {
        "name": "Huttenlocher Daniel P",
        "share": 783,
        "transactionPrice": 259.63,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-20",
        "code": "S",
        "filingId": "0001018724-26-000056"
      },
      {
        "name": "Herrington Douglas J",
        "share": 360,
        "transactionPrice": 262.5144,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001936006-26-000030"
      },
      {
        "name": "Herrington Douglas J",
        "share": 1720,
        "transactionPrice": 261.7333,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001936006-26-000030"
      },
      {
        "name": "Herrington Douglas J",
        "share": 680,
        "transactionPrice": 260.7859,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001936006-26-000030"
      },
      {
        "name": "Herrington Douglas J",
        "share": 981,
        "transactionPrice": 259.6232,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001936006-26-000030"
      },
      {
        "name": "Herrington Douglas J",
        "share": 1000,
        "transactionPrice": 243.47,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0001936006-26-000028"
      },
      {
        "name": "Herrington Douglas J",
        "share": 1000,
        "transactionPrice": 251.5,
        "transactionDate": "2026-10-01",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001936006-26-000026"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "META": {
    "transactions": [
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 686.82,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0000950103-26-019375"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 686.82,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0000950103-26-019375"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 686.82,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0000950103-26-019375"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 686.82,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0000950103-26-019375"
      },
      {
        "name": "Olivan Javier",
        "share": 837,
        "transactionPrice": 686.82,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0000950103-26-019375"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 638.48,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0000950103-26-019066"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 638.48,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0000950103-26-019066"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 638.48,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0000950103-26-019066"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 638.48,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0000950103-26-019066"
      },
      {
        "name": "Olivan Javier",
        "share": 837,
        "transactionPrice": 638.48,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0000950103-26-019066"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S",
        "filingId": "0000950103-26-018755"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S",
        "filingId": "0000950103-26-018755"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S",
        "filingId": "0000950103-26-018755"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S",
        "filingId": "0000950103-26-018755"
      },
      {
        "name": "Olivan Javier",
        "share": 837,
        "transactionPrice": 630.99,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-02",
        "code": "S",
        "filingId": "0000950103-26-018755"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0000950103-26-018246"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0000950103-26-018246"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0000950103-26-018246"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0000950103-26-018246"
      },
      {
        "name": "Olivan Javier",
        "share": 837,
        "transactionPrice": 600,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0000950103-26-018246"
      },
      {
        "name": "LI SUSAN J",
        "share": 80,
        "transactionPrice": 625.96,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000950103-26-017904"
      },
      {
        "name": "LI SUSAN J",
        "share": 280,
        "transactionPrice": 625.2964,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000950103-26-017904"
      },
      {
        "name": "LI SUSAN J",
        "share": 610,
        "transactionPrice": 624.1334,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000950103-26-017904"
      },
      {
        "name": "LI SUSAN J",
        "share": 1229,
        "transactionPrice": 623.1286,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000950103-26-017904"
      },
      {
        "name": "LI SUSAN J",
        "share": 3269,
        "transactionPrice": 622.1192,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000950103-26-017904"
      },
      {
        "name": "LI SUSAN J",
        "share": 2933,
        "transactionPrice": 621.1674,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000950103-26-017904"
      },
      {
        "name": "LI SUSAN J",
        "share": 795,
        "transactionPrice": 620.2521,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000950103-26-017904"
      },
      {
        "name": "Mahoney Curtis J.",
        "share": 1559,
        "transactionPrice": 625,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000950103-26-017902"
      },
      {
        "name": "Bosworth Andrew",
        "share": 7847,
        "transactionPrice": 625,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000950103-26-017900"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 640.39,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000950103-26-017696"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 640.39,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000950103-26-017696"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 640.39,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000950103-26-017696"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 640.39,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000950103-26-017696"
      },
      {
        "name": "Olivan Javier",
        "share": 939,
        "transactionPrice": 640.39,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000950103-26-017696"
      },
      {
        "name": "LI SUSAN J",
        "share": 2127,
        "transactionPrice": 641.69,
        "transactionDate": "2026-11-15",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000950103-26-017701"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 631.03,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-12",
        "code": "S",
        "filingId": "0000950103-26-017398"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 631.03,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-12",
        "code": "S",
        "filingId": "0000950103-26-017398"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 631.03,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-12",
        "code": "S",
        "filingId": "0000950103-26-017398"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 631.03,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-12",
        "code": "S",
        "filingId": "0000950103-26-017398"
      },
      {
        "name": "Olivan Javier",
        "share": 946,
        "transactionPrice": 631.03,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-12",
        "code": "S",
        "filingId": "0000950103-26-017398"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 614.15,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0000950103-26-016962"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 614.15,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0000950103-26-016962"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 614.15,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0000950103-26-016962"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 614.15,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0000950103-26-016962"
      },
      {
        "name": "Olivan Javier",
        "share": 946,
        "transactionPrice": 614.15,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0000950103-26-016962"
      },
      {
        "name": "Andreessen Marc L",
        "share": 64,
        "transactionPrice": 613.88,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0001160077-26-000013"
      },
      {
        "name": "Andreessen Marc L",
        "share": 1292,
        "transactionPrice": 613.1,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0001160077-26-000013"
      },
      {
        "name": "Andreessen Marc L",
        "share": 1986,
        "transactionPrice": 612.12,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0001160077-26-000013"
      },
      {
        "name": "Andreessen Marc L",
        "share": 4571,
        "transactionPrice": 611.14,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0001160077-26-000013"
      },
      {
        "name": "Andreessen Marc L",
        "share": 4629,
        "transactionPrice": 610.27,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0001160077-26-000013"
      },
      {
        "name": "Andreessen Marc L",
        "share": 1964,
        "transactionPrice": 609.33,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0001160077-26-000013"
      },
      {
        "name": "Andreessen Marc L",
        "share": 872,
        "transactionPrice": 608.26,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0001160077-26-000013"
      },
      {
        "name": "Andreessen Marc L",
        "share": 5573,
        "transactionPrice": 606.85,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "S",
        "filingId": "0001160077-26-000013"
      },
      {
        "name": "Alford Peggy",
        "share": 390,
        "transactionPrice": 640,
        "transactionDate": "2026-10-26",
        "filingDate": "2026-10-28",
        "code": "S",
        "filingId": "0000950103-26-016314"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 640,
        "transactionDate": "2026-10-26",
        "filingDate": "2026-10-28",
        "code": "S",
        "filingId": "0000950103-26-016313"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 640,
        "transactionDate": "2026-10-26",
        "filingDate": "2026-10-28",
        "code": "S",
        "filingId": "0000950103-26-016313"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 640,
        "transactionDate": "2026-10-26",
        "filingDate": "2026-10-28",
        "code": "S",
        "filingId": "0000950103-26-016313"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 640,
        "transactionDate": "2026-10-26",
        "filingDate": "2026-10-28",
        "code": "S",
        "filingId": "0000950103-26-016313"
      },
      {
        "name": "Olivan Javier",
        "share": 946,
        "transactionPrice": 640,
        "transactionDate": "2026-10-26",
        "filingDate": "2026-10-28",
        "code": "S",
        "filingId": "0000950103-26-016313"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 707.2,
        "transactionDate": "2026-10-19",
        "filingDate": "2026-10-21",
        "code": "S",
        "filingId": "0000950103-26-015980"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 707.2,
        "transactionDate": "2026-10-19",
        "filingDate": "2026-10-21",
        "code": "S",
        "filingId": "0000950103-26-015980"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 707.2,
        "transactionDate": "2026-10-19",
        "filingDate": "2026-10-21",
        "code": "S",
        "filingId": "0000950103-26-015980"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 707.2,
        "transactionDate": "2026-10-19",
        "filingDate": "2026-10-21",
        "code": "S",
        "filingId": "0000950103-26-015980"
      },
      {
        "name": "Olivan Javier",
        "share": 946,
        "transactionPrice": 707.2,
        "transactionDate": "2026-10-19",
        "filingDate": "2026-10-21",
        "code": "S",
        "filingId": "0000950103-26-015980"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 728.1,
        "transactionDate": "2026-10-12",
        "filingDate": "2026-10-14",
        "code": "S",
        "filingId": "0000950103-26-015598"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 728.1,
        "transactionDate": "2026-10-12",
        "filingDate": "2026-10-14",
        "code": "S",
        "filingId": "0000950103-26-015598"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 728.1,
        "transactionDate": "2026-10-12",
        "filingDate": "2026-10-14",
        "code": "S",
        "filingId": "0000950103-26-015598"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 728.1,
        "transactionDate": "2026-10-12",
        "filingDate": "2026-10-14",
        "code": "S",
        "filingId": "0000950103-26-015598"
      },
      {
        "name": "Olivan Javier",
        "share": 946,
        "transactionPrice": 728.1,
        "transactionDate": "2026-10-12",
        "filingDate": "2026-10-14",
        "code": "S",
        "filingId": "0000950103-26-015598"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 728.08,
        "transactionDate": "2026-10-05",
        "filingDate": "2026-10-07",
        "code": "S",
        "filingId": "0000950103-26-015324"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 728.08,
        "transactionDate": "2026-10-05",
        "filingDate": "2026-10-07",
        "code": "S",
        "filingId": "0000950103-26-015324"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 728.08,
        "transactionDate": "2026-10-05",
        "filingDate": "2026-10-07",
        "code": "S",
        "filingId": "0000950103-26-015324"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 728.08,
        "transactionDate": "2026-10-05",
        "filingDate": "2026-10-07",
        "code": "S",
        "filingId": "0000950103-26-015324"
      },
      {
        "name": "Olivan Javier",
        "share": 946,
        "transactionPrice": 728.08,
        "transactionDate": "2026-10-05",
        "filingDate": "2026-10-07",
        "code": "S",
        "filingId": "0000950103-26-015324"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 476,
        "transactionPrice": 779.2765,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 2146,
        "transactionPrice": 778.3993,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 4810,
        "transactionPrice": 777.6616,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 1769,
        "transactionPrice": 776.5624,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 1133,
        "transactionPrice": 775.3185,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 600,
        "transactionPrice": 779.3263,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 4324,
        "transactionPrice": 778.3554,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 7607,
        "transactionPrice": 777.6303,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 2516,
        "transactionPrice": 776.5564,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Zuckerberg Mark",
        "share": 2093,
        "transactionPrice": 775.3906,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-28",
        "code": "S",
        "filingId": "0000950103-26-014647"
      },
      {
        "name": "Cox Christopher K",
        "share": 20000,
        "transactionPrice": 725.0164,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0000950103-26-014403"
      },
      {
        "name": "Cox Christopher K",
        "share": 20000,
        "transactionPrice": 700.4966,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0000950103-26-014403"
      },
      {
        "name": "Olivan Javier",
        "share": 408,
        "transactionPrice": 680.27,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0000950103-26-014402"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 680.27,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0000950103-26-014402"
      },
      {
        "name": "Olivan Javier",
        "share": 57,
        "transactionPrice": 680.27,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0000950103-26-014402"
      },
      {
        "name": "Olivan Javier",
        "share": 82,
        "transactionPrice": 680.27,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0000950103-26-014402"
      },
      {
        "name": "Olivan Javier",
        "share": 946,
        "transactionPrice": 680.27,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0000950103-26-014402"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "AAPL": {
    "transactions": [
      {
        "name": "Borders Ben",
        "share": 114,
        "transactionPrice": 326.64,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001140361-26-048649"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2398,
        "transactionPrice": 332.42,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001140361-26-048647"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2398,
        "transactionPrice": 350.37,
        "transactionDate": "2026-12-08",
        "filingDate": "2026-12-10",
        "code": "S",
        "filingId": "0001140361-26-047716"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2398,
        "transactionPrice": 350.93,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001140361-26-046868"
      },
      {
        "name": "Khan Sabih",
        "share": 55000,
        "transactionPrice": 356.26,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001140361-26-046128"
      },
      {
        "name": "Khan Sabih",
        "share": 55000,
        "transactionPrice": 349.38,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001140361-26-046128"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2398,
        "transactionPrice": 347.56,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0001140361-26-045775"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2398,
        "transactionPrice": 352.77,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0001140361-26-044952"
      },
      {
        "name": "LEVINSON ARTHUR D",
        "share": 53208,
        "transactionPrice": 353.43,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0001140361-26-044773"
      },
      {
        "name": "LEVINSON ARTHUR D",
        "share": 36792,
        "transactionPrice": 352.26,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0001140361-26-044773"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 351.36,
        "transactionDate": "2026-11-10",
        "filingDate": "2026-11-12",
        "code": "S",
        "filingId": "0001140361-26-043484"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 325.75,
        "transactionDate": "2026-11-03",
        "filingDate": "2026-11-05",
        "code": "S",
        "filingId": "0001140361-26-042149"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 343.36,
        "transactionDate": "2026-10-27",
        "filingDate": "2026-10-29",
        "code": "S",
        "filingId": "0001140361-26-041201"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 339.62,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-22",
        "code": "S",
        "filingId": "0001140361-26-040540"
      },
      {
        "name": "Borders Ben",
        "share": 40,
        "transactionPrice": 347.43,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040127"
      },
      {
        "name": "Borders Ben",
        "share": 40,
        "transactionPrice": 346.22,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040127"
      },
      {
        "name": "Borders Ben",
        "share": 969,
        "transactionPrice": 345.74,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040127"
      },
      {
        "name": "Borders Ben",
        "share": 80,
        "transactionPrice": 344.18,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040127"
      },
      {
        "name": "Borders Ben",
        "share": 151,
        "transactionPrice": 343.08,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040127"
      },
      {
        "name": "Parekh Kevan",
        "share": 40,
        "transactionPrice": 347.46,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040126"
      },
      {
        "name": "Parekh Kevan",
        "share": 80,
        "transactionPrice": 346.47,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040126"
      },
      {
        "name": "Parekh Kevan",
        "share": 880,
        "transactionPrice": 345.66,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040126"
      },
      {
        "name": "Parekh Kevan",
        "share": 192,
        "transactionPrice": 343.68,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040126"
      },
      {
        "name": "Parekh Kevan",
        "share": 200,
        "transactionPrice": 342.66,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0001140361-26-040126"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 345,
        "transactionDate": "2026-10-13",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001140361-26-039785"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 332.01,
        "transactionDate": "2026-10-06",
        "filingDate": "2026-10-08",
        "code": "S",
        "filingId": "0001140361-26-039158"
      },
      {
        "name": "Ternus John",
        "share": 3754,
        "transactionPrice": 334.05,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038669"
      },
      {
        "name": "Ternus John",
        "share": 12746,
        "transactionPrice": 333.34,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038669"
      },
      {
        "name": "Ternus John",
        "share": 5348,
        "transactionPrice": 332.26,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038669"
      },
      {
        "name": "Ternus John",
        "share": 3564,
        "transactionPrice": 331.38,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038669"
      },
      {
        "name": "O'BRIEN DEIRDRE",
        "share": 5625,
        "transactionPrice": 333.91,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038672"
      },
      {
        "name": "O'BRIEN DEIRDRE",
        "share": 40764,
        "transactionPrice": 333.35,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038672"
      },
      {
        "name": "COOK TIMOTHY D",
        "share": 40879,
        "transactionPrice": 333.94,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038674"
      },
      {
        "name": "COOK TIMOTHY D",
        "share": 88239,
        "transactionPrice": 333.26,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038674"
      },
      {
        "name": "COOK TIMOTHY D",
        "share": 39492,
        "transactionPrice": 332.16,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038674"
      },
      {
        "name": "COOK TIMOTHY D",
        "share": 23143,
        "transactionPrice": 331.44,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001140361-26-038674"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 336.18,
        "transactionDate": "2026-09-29",
        "filingDate": "2026-10-01",
        "code": "S",
        "filingId": "0001140361-26-038307"
      },
      {
        "name": "Newstead Jennifer",
        "share": 2399,
        "transactionPrice": 340.06,
        "transactionDate": "2026-09-22",
        "filingDate": "2026-09-24",
        "code": "S",
        "filingId": "0001140361-26-037584"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "TSLA": {
    "transactions": [
      {
        "name": "Zhu Xiaotong",
        "share": 13000,
        "transactionPrice": 366.149,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137966"
      },
      {
        "name": "Zhu Xiaotong",
        "share": 19970,
        "transactionPrice": 363.701,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137966"
      },
      {
        "name": "Taneja Vaibhav",
        "share": 2898,
        "transactionPrice": 364.722,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-08",
        "code": "S",
        "filingId": "0001104659-26-135696"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "ORCL": {
    "transactions": [
      {
        "name": "RUSCKOWSKI STEPHEN H",
        "share": 25000,
        "transactionPrice": 139.352,
        "transactionDate": "2026-09-29",
        "filingDate": "2026-10-01",
        "code": "P",
        "filingId": "0001341439-26-000099"
      },
      {
        "name": "Smith Maria",
        "share": 2631,
        "transactionPrice": 151.7,
        "transactionDate": "2026-09-22",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0001341439-26-000096"
      },
      {
        "name": "Sicilia Michael D.",
        "share": 22562,
        "transactionPrice": 151.59,
        "transactionDate": "2026-09-22",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0001341439-26-000094"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "CRM": {
    "transactions": [
      {
        "name": "Niles Sabastian",
        "share": 372,
        "transactionPrice": 166.27,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-15",
        "code": "S",
        "filingId": "0001108524-26-000266"
      },
      {
        "name": "Harris Parker",
        "share": 2875,
        "transactionPrice": 186.0036,
        "transactionDate": "2026-12-08",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0001108524-26-000264"
      },
      {
        "name": "Harris Parker",
        "share": 4854,
        "transactionPrice": 185.2269,
        "transactionDate": "2026-12-08",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0001108524-26-000264"
      },
      {
        "name": "Harris Parker",
        "share": 13092,
        "transactionPrice": 183.9157,
        "transactionDate": "2026-12-08",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0001108524-26-000264"
      },
      {
        "name": "Harris Parker",
        "share": 63669,
        "transactionPrice": 183.2276,
        "transactionDate": "2026-12-08",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0001108524-26-000264"
      },
      {
        "name": "Harris Parker",
        "share": 34585,
        "transactionPrice": 182.3502,
        "transactionDate": "2026-12-08",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0001108524-26-000264"
      },
      {
        "name": "Harris Parker",
        "share": 19650,
        "transactionPrice": 181.3274,
        "transactionDate": "2026-12-08",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0001108524-26-000264"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "PLTR": {
    "transactions": [
      {
        "name": "Moore Alexander D.",
        "share": 100,
        "transactionPrice": 182.13,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001823952-26-000028"
      },
      {
        "name": "Moore Alexander D.",
        "share": 800,
        "transactionPrice": 181.415,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001823952-26-000028"
      },
      {
        "name": "Moore Alexander D.",
        "share": 3324,
        "transactionPrice": 180.3791,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001823952-26-000028"
      },
      {
        "name": "Moore Alexander D.",
        "share": 5932,
        "transactionPrice": 179.3385,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001823952-26-000028"
      },
      {
        "name": "Moore Alexander D.",
        "share": 3869,
        "transactionPrice": 178.3995,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001823952-26-000028"
      },
      {
        "name": "Moore Alexander D.",
        "share": 1148,
        "transactionPrice": 177.4356,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001823952-26-000028"
      },
      {
        "name": "Moore Alexander D.",
        "share": 827,
        "transactionPrice": 176.2918,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001823952-26-000028"
      },
      {
        "name": "Stat Lauren Elaina Friedman",
        "share": 1389,
        "transactionPrice": 180,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001840244-26-000025"
      },
      {
        "name": "Sankar Shyam",
        "share": 115320,
        "transactionPrice": 175.0168,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001824159-26-000023"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 1250,
        "transactionPrice": 158.1,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Sankar Shyam",
        "share": 412,
        "transactionPrice": 160.8975,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 1726,
        "transactionPrice": 160.1522,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 6188,
        "transactionPrice": 159.2017,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 15555,
        "transactionPrice": 158.1873,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 10863,
        "transactionPrice": 157.387,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 1616,
        "transactionPrice": 156.3241,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 742,
        "transactionPrice": 155.2619,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Karp Alexander C.",
        "share": 2667,
        "transactionPrice": 160.8975,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000013"
      },
      {
        "name": "Karp Alexander C.",
        "share": 11164,
        "transactionPrice": 160.1522,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000013"
      },
      {
        "name": "Karp Alexander C.",
        "share": 40020,
        "transactionPrice": 159.2017,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000013"
      },
      {
        "name": "Karp Alexander C.",
        "share": 100597,
        "transactionPrice": 158.1873,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000013"
      },
      {
        "name": "Karp Alexander C.",
        "share": 70251,
        "transactionPrice": 157.387,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000013"
      },
      {
        "name": "Karp Alexander C.",
        "share": 10448,
        "transactionPrice": 156.3241,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000013"
      },
      {
        "name": "Karp Alexander C.",
        "share": 4797,
        "transactionPrice": 155.2619,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000013"
      },
      {
        "name": "Glazer David A.",
        "share": 269,
        "transactionPrice": 160.8975,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 1126,
        "transactionPrice": 160.1522,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 4038,
        "transactionPrice": 159.2017,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 10150,
        "transactionPrice": 158.1873,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 7088,
        "transactionPrice": 157.387,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 1054,
        "transactionPrice": 156.3241,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 484,
        "transactionPrice": 155.2619,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 313,
        "transactionPrice": 160.8975,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 1310,
        "transactionPrice": 160.1522,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 4696,
        "transactionPrice": 159.2017,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 11804,
        "transactionPrice": 158.1873,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 8243,
        "transactionPrice": 157.387,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 1226,
        "transactionPrice": 156.3241,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 563,
        "transactionPrice": 155.2619,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 15,
        "transactionPrice": 160.8975,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 62,
        "transactionPrice": 160.1522,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 221,
        "transactionPrice": 159.2017,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 556,
        "transactionPrice": 158.1873,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 388,
        "transactionPrice": 157.387,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 58,
        "transactionPrice": 156.3241,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 26,
        "transactionPrice": 155.2619,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Sankar Shyam",
        "share": 871,
        "transactionPrice": 151.8751,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 1174,
        "transactionPrice": 150.7922,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 3537,
        "transactionPrice": 149.9579,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 2605,
        "transactionPrice": 149.0913,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 1771,
        "transactionPrice": 147.8727,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 3179,
        "transactionPrice": 146.9122,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 3880,
        "transactionPrice": 145.9835,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 2147,
        "transactionPrice": 144.8487,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 4354,
        "transactionPrice": 143.7137,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Sankar Shyam",
        "share": 1735,
        "transactionPrice": 142.9207,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001824159-26-000021"
      },
      {
        "name": "Karp Alexander C.",
        "share": 4400,
        "transactionPrice": 151.8445,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 5200,
        "transactionPrice": 150.7059,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 5500,
        "transactionPrice": 149.7805,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 5520,
        "transactionPrice": 148.742,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 8980,
        "transactionPrice": 147.8251,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 16328,
        "transactionPrice": 146.808,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 15272,
        "transactionPrice": 145.9616,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 13300,
        "transactionPrice": 144.7802,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 9200,
        "transactionPrice": 143.7458,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 6300,
        "transactionPrice": 142.8957,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 5635,
        "transactionPrice": 151.8751,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 7594,
        "transactionPrice": 150.7922,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 22876,
        "transactionPrice": 149.9579,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 16849,
        "transactionPrice": 149.0913,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 11453,
        "transactionPrice": 147.8727,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 20557,
        "transactionPrice": 146.9122,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 25096,
        "transactionPrice": 145.9835,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 13882,
        "transactionPrice": 144.8487,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 28159,
        "transactionPrice": 143.7137,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Karp Alexander C.",
        "share": 11218,
        "transactionPrice": 142.9207,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823951-26-000011"
      },
      {
        "name": "Glazer David A.",
        "share": 568,
        "transactionPrice": 151.8751,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 766,
        "transactionPrice": 150.7922,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 2308,
        "transactionPrice": 149.9579,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 1700,
        "transactionPrice": 149.0913,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 1156,
        "transactionPrice": 147.8727,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 2074,
        "transactionPrice": 146.9122,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 2532,
        "transactionPrice": 145.9835,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 1401,
        "transactionPrice": 144.8487,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 2841,
        "transactionPrice": 143.7137,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Glazer David A.",
        "share": 1132,
        "transactionPrice": 142.9207,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823940-26-000014"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 661,
        "transactionPrice": 151.8751,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 891,
        "transactionPrice": 150.7922,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 2684,
        "transactionPrice": 149.9579,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 1977,
        "transactionPrice": 149.0913,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 1344,
        "transactionPrice": 147.8727,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 2412,
        "transactionPrice": 146.9122,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 2945,
        "transactionPrice": 145.9835,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 1629,
        "transactionPrice": 144.8487,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 3304,
        "transactionPrice": 143.7137,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Taylor Ryan D.",
        "share": 1317,
        "transactionPrice": 142.9207,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001823923-26-000017"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 31,
        "transactionPrice": 151.8751,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 42,
        "transactionPrice": 150.7922,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 126,
        "transactionPrice": 149.9579,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 93,
        "transactionPrice": 149.0913,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      },
      {
        "name": "Buckley Jeffrey",
        "share": 63,
        "transactionPrice": 147.8727,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001705189-26-000019"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20",
    "_truncated": true,
    "_rows_total": 149
  },
  "NVDA": {
    "transactions": [
      {
        "name": "Teter Timothy S.",
        "share": 9134,
        "transactionPrice": 129.1612,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001696841-26-000022"
      },
      {
        "name": "Teter Timothy S.",
        "share": 16700,
        "transactionPrice": 128.5293,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001696841-26-000022"
      },
      {
        "name": "Teter Timothy S.",
        "share": 4629,
        "transactionPrice": 127.2796,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001696841-26-000022"
      },
      {
        "name": "Kress Colette",
        "share": 899,
        "transactionPrice": 132.2792,
        "transactionDate": "2026-12-10",
        "filingDate": "2026-12-11",
        "code": "S",
        "filingId": "0001588670-26-000018"
      },
      {
        "name": "Kress Colette",
        "share": 5691,
        "transactionPrice": 131.6692,
        "transactionDate": "2026-12-10",
        "filingDate": "2026-12-11",
        "code": "S",
        "filingId": "0001588670-26-000018"
      },
      {
        "name": "Kress Colette",
        "share": 861,
        "transactionPrice": 130.8437,
        "transactionDate": "2026-12-10",
        "filingDate": "2026-12-11",
        "code": "S",
        "filingId": "0001588670-26-000018"
      },
      {
        "name": "Dabiri John",
        "share": 439,
        "transactionPrice": 129.72,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "S",
        "filingId": "0001818224-26-000008"
      },
      {
        "name": "Teter Timothy S.",
        "share": 1410,
        "transactionPrice": 157.4947,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 2383,
        "transactionPrice": 156.7099,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 2312,
        "transactionPrice": 155.5607,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 1459,
        "transactionPrice": 154.5982,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 2971,
        "transactionPrice": 153.3654,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 4104,
        "transactionPrice": 152.6977,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 930,
        "transactionPrice": 151.7508,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 1160,
        "transactionPrice": 150.4106,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 2760,
        "transactionPrice": 149.3466,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 4860,
        "transactionPrice": 148.4804,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 4217,
        "transactionPrice": 147.2413,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 1434,
        "transactionPrice": 146.0298,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001696841-26-000016"
      },
      {
        "name": "Teter Timothy S.",
        "share": 4499,
        "transactionPrice": 223.7479,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0001696841-26-000014"
      },
      {
        "name": "Teter Timothy S.",
        "share": 13478,
        "transactionPrice": 223.0489,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0001696841-26-000014"
      },
      {
        "name": "Teter Timothy S.",
        "share": 12483,
        "transactionPrice": 222.1932,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0001696841-26-000014"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "AMD": {
    "transactions": [
      {
        "name": "Norrod Forrest Eugene",
        "share": 200,
        "transactionPrice": 419.68,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000229"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 4238,
        "transactionPrice": 419.27,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000229"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 1760,
        "transactionPrice": 418.16,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000229"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 800,
        "transactionPrice": 416.94,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000229"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 80,
        "transactionPrice": 414.72,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000229"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 242,
        "transactionPrice": 413.77,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000229"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 120,
        "transactionPrice": 412.8,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000229"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 2080,
        "transactionPrice": 411.1,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000229"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 480,
        "transactionPrice": 410.53,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000229"
      },
      {
        "name": "Su Lisa T",
        "share": 32080,
        "transactionPrice": 411.08,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000231"
      },
      {
        "name": "Su Lisa T",
        "share": 7920,
        "transactionPrice": 410.05,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000002488-26-000231"
      },
      {
        "name": "GRASBY PAUL DARREN",
        "share": 7500,
        "transactionPrice": 422.79,
        "transactionDate": "2026-12-11",
        "filingDate": "2026-12-15",
        "code": "S",
        "filingId": "0000002488-26-000225"
      },
      {
        "name": "Hahn Ava",
        "share": 34,
        "transactionPrice": 511,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000002488-26-000215"
      },
      {
        "name": "Su Lisa T",
        "share": 80,
        "transactionPrice": 525.94,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 440,
        "transactionPrice": 524.82,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 1040,
        "transactionPrice": 523.74,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 1200,
        "transactionPrice": 522.91,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 680,
        "transactionPrice": 521.62,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 800,
        "transactionPrice": 520.71,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 560,
        "transactionPrice": 519.54,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 480,
        "transactionPrice": 518.53,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 80,
        "transactionPrice": 517.02,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 240,
        "transactionPrice": 516.14,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 642,
        "transactionPrice": 514.2,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 1278,
        "transactionPrice": 513.49,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 560,
        "transactionPrice": 512.3,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 2338,
        "transactionPrice": 511.16,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 3622,
        "transactionPrice": 510.32,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 4216,
        "transactionPrice": 509.28,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 4902,
        "transactionPrice": 508.29,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 2890,
        "transactionPrice": 507.28,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 4361,
        "transactionPrice": 506.31,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 3749,
        "transactionPrice": 505.21,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 3201,
        "transactionPrice": 504.28,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 31761,
        "transactionPrice": 503.41,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Su Lisa T",
        "share": 880,
        "transactionPrice": 502.06,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0000002488-26-000213"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 80,
        "transactionPrice": 508.2,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000002488-26-000211"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 842,
        "transactionPrice": 507.5,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000002488-26-000211"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 5974,
        "transactionPrice": 507,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000002488-26-000211"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 465,
        "transactionPrice": 505.7,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000002488-26-000211"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 239,
        "transactionPrice": 504.41,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000002488-26-000211"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 2400,
        "transactionPrice": 503.4,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0000002488-26-000211"
      },
      {
        "name": "Denzel Nora",
        "share": 9000,
        "transactionPrice": 564.88,
        "transactionDate": "2026-11-11",
        "filingDate": "2026-11-13",
        "code": "S",
        "filingId": "0000002488-26-000193"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 4136,
        "transactionPrice": 543.03,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0000002488-26-000184"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 2218,
        "transactionPrice": 542.09,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0000002488-26-000184"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 4699,
        "transactionPrice": 541.16,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0000002488-26-000184"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 1969,
        "transactionPrice": 540.31,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0000002488-26-000184"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 917,
        "transactionPrice": 539.35,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0000002488-26-000184"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 1208,
        "transactionPrice": 538.24,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0000002488-26-000184"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 476,
        "transactionPrice": 537.39,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0000002488-26-000184"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 823,
        "transactionPrice": 536.11,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0000002488-26-000184"
      },
      {
        "name": "Norrod Forrest Eugene",
        "share": 816,
        "transactionPrice": 535.15,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-19",
        "code": "S",
        "filingId": "0000002488-26-000184"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "AVGO": {
    "transactions": [
      {
        "name": "SAMUELI HENRY",
        "share": 440,
        "transactionPrice": 365.77,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 15285,
        "transactionPrice": 365.18,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 4926,
        "transactionPrice": 363.93,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 31767,
        "transactionPrice": 362.95,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 90693,
        "transactionPrice": 362.02,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 68020,
        "transactionPrice": 361.16,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 22250,
        "transactionPrice": 360.01,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 5097,
        "transactionPrice": 359.16,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 12252,
        "transactionPrice": 357.46,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 5970,
        "transactionPrice": 356.7,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 18298,
        "transactionPrice": 355.33,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 49040,
        "transactionPrice": 354.33,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 111993,
        "transactionPrice": 353.51,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 65157,
        "transactionPrice": 352.64,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 54983,
        "transactionPrice": 351.47,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 50182,
        "transactionPrice": 350.57,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 25271,
        "transactionPrice": 349.35,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137886"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 1914,
        "transactionPrice": 365.17,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 441,
        "transactionPrice": 364,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 2662,
        "transactionPrice": 363.1,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 9318,
        "transactionPrice": 362.12,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 8661,
        "transactionPrice": 361.26,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 2781,
        "transactionPrice": 360.14,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 563,
        "transactionPrice": 359.13,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 960,
        "transactionPrice": 357.6,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 985,
        "transactionPrice": 356.85,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 1712,
        "transactionPrice": 355.48,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 4609,
        "transactionPrice": 354.46,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 12168,
        "transactionPrice": 353.6,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 8347,
        "transactionPrice": 352.77,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 5857,
        "transactionPrice": 351.58,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 6773,
        "transactionPrice": 350.65,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 2431,
        "transactionPrice": 349.46,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001104659-26-137882"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 11309,
        "transactionPrice": 361.79,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 407,
        "transactionPrice": 361.18,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 22579,
        "transactionPrice": 359.44,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 44618,
        "transactionPrice": 358.42,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 50998,
        "transactionPrice": 357.52,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 85221,
        "transactionPrice": 356.58,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 230031,
        "transactionPrice": 355.5,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 186809,
        "transactionPrice": 354.71,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 512,
        "transactionPrice": 361.48,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 397,
        "transactionPrice": 360.76,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 2162,
        "transactionPrice": 359.48,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 4560,
        "transactionPrice": 358.47,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 6959,
        "transactionPrice": 357.66,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 10058,
        "transactionPrice": 356.59,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 22946,
        "transactionPrice": 355.55,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      },
      {
        "name": "SAMUELI HENRY",
        "share": 22624,
        "transactionPrice": 354.75,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001104659-26-110983"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "QCOM": {
    "transactions": [
      {
        "name": "CHAPLIN ANN C",
        "share": 3165,
        "transactionPrice": 152.0801,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000804328-26-000147"
      },
      {
        "name": "CHAPLIN ANN C",
        "share": 2945,
        "transactionPrice": 150.9576,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000804328-26-000147"
      },
      {
        "name": "CHAPLIN ANN C",
        "share": 2100,
        "transactionPrice": 150.2414,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000804328-26-000147"
      },
      {
        "name": "ROGERS ALEXANDER H",
        "share": 6099,
        "transactionPrice": 152.0701,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000804328-26-000146"
      },
      {
        "name": "ROGERS ALEXANDER H",
        "share": 6614,
        "transactionPrice": 151.0295,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000804328-26-000146"
      },
      {
        "name": "ROGERS ALEXANDER H",
        "share": 4300,
        "transactionPrice": 150.2606,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000804328-26-000146"
      },
      {
        "name": "Grech Patricia Y",
        "share": 209,
        "transactionPrice": 173.5,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0000804328-26-000141"
      },
      {
        "name": "Grech Patricia Y",
        "share": 628,
        "transactionPrice": 163.19,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0000804328-26-000135"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 12,
        "transactionPrice": 166.61,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000804328-26-000133"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 44,
        "transactionPrice": 166.182,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000804328-26-000133"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 104,
        "transactionPrice": 165.2029,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000804328-26-000133"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 303,
        "transactionPrice": 164.0268,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000804328-26-000133"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 401,
        "transactionPrice": 163.114,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000804328-26-000133"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 457,
        "transactionPrice": 162.1868,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000804328-26-000133"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 323,
        "transactionPrice": 161.3073,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000804328-26-000133"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 228,
        "transactionPrice": 159.8093,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000804328-26-000133"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 628,
        "transactionPrice": 159.2013,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-19",
        "code": "S",
        "filingId": "0000804328-26-000133"
      },
      {
        "name": "ACE HEATHER S",
        "share": 3200,
        "transactionPrice": 165.42,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-09",
        "code": "S",
        "filingId": "0000804328-26-000132"
      },
      {
        "name": "CHAPLIN ANN C",
        "share": 1501,
        "transactionPrice": 161.54,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-06",
        "code": "S",
        "filingId": "0000804328-26-000130"
      },
      {
        "name": "ACEVEDO SYLVIA",
        "share": 61,
        "transactionPrice": 166.05,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-06",
        "code": "S",
        "filingId": "0000804328-26-000131"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 306,
        "transactionPrice": 176.5777,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S",
        "filingId": "0000804328-26-000106"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 940,
        "transactionPrice": 175.8889,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S",
        "filingId": "0000804328-26-000106"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 738,
        "transactionPrice": 174.8976,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S",
        "filingId": "0000804328-26-000106"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 144,
        "transactionPrice": 174.1337,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S",
        "filingId": "0000804328-26-000106"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 196,
        "transactionPrice": 172.8412,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S",
        "filingId": "0000804328-26-000106"
      },
      {
        "name": "Palkhiwala Akash J.",
        "share": 176,
        "transactionPrice": 171.8844,
        "transactionDate": "2026-10-20",
        "filingDate": "2026-10-20",
        "code": "S",
        "filingId": "0000804328-26-000106"
      },
      {
        "name": "CHAPLIN ANN C",
        "share": 1827,
        "transactionPrice": 174.75,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-16",
        "code": "S",
        "filingId": "0000804328-26-000103"
      },
      {
        "name": "Grech Patricia Y",
        "share": 98,
        "transactionPrice": 186.55,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-02",
        "code": "S",
        "filingId": "0000804328-26-000099"
      },
      {
        "name": "AMON CRISTIANO R",
        "share": 10000,
        "transactionPrice": 200,
        "transactionDate": "2026-09-25",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0000804328-26-000096"
      },
      {
        "name": "AMON CRISTIANO R",
        "share": 10000,
        "transactionPrice": 195,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0000804328-26-000095"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "ARM": {
    "transactions": [
      {
        "name": "Child Jason",
        "share": 10400,
        "transactionPrice": 189.73,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001973239-26-000157"
      },
      {
        "name": "Grisenthwaite Richard Roy",
        "share": 5762,
        "transactionPrice": 180.4,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-18",
        "code": "S",
        "filingId": "0001973239-26-000144"
      },
      {
        "name": "Child Jason",
        "share": 10400,
        "transactionPrice": 300,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0001973239-26-000136"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "MRVL": {
    "transactions": [
      {
        "name": "MURPHY MATTHEW J",
        "share": 7500,
        "transactionPrice": 152.1,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001628280-26-080036"
      },
      {
        "name": "Koopmans Chris",
        "share": 10000,
        "transactionPrice": 150.44,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-02",
        "code": "S",
        "filingId": "0001628280-26-076881"
      },
      {
        "name": "MURPHY MATTHEW J",
        "share": 7500,
        "transactionPrice": 146.54,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001628280-26-074618"
      },
      {
        "name": "Koopmans Chris",
        "share": 10000,
        "transactionPrice": 186.97,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001628280-26-069600"
      },
      {
        "name": "Bharathi Sandeep",
        "share": 3685,
        "transactionPrice": 234.97,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-16",
        "code": "S",
        "filingId": "0001628280-26-066137"
      },
      {
        "name": "MURPHY MATTHEW J",
        "share": 7500,
        "transactionPrice": 235.47,
        "transactionDate": "2026-10-15",
        "filingDate": "2026-10-16",
        "code": "S",
        "filingId": "0001628280-26-066130"
      },
      {
        "name": "Scarpulla Justin",
        "share": 1100,
        "transactionPrice": 273.59,
        "transactionDate": "2026-10-08",
        "filingDate": "2026-10-09",
        "code": "S",
        "filingId": "0001628280-26-065570"
      },
      {
        "name": "Koopmans Chris",
        "share": 10000,
        "transactionPrice": 262.05,
        "transactionDate": "2026-10-01",
        "filingDate": "2026-10-01",
        "code": "S",
        "filingId": "0001628280-26-064351"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "INTC": {
    "transactions": [
      {
        "name": "TAN LIP BU",
        "share": 150000,
        "transactionPrice": 64.7312,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-04",
        "code": "P",
        "filingId": "0000050863-26-000195"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "TSM": {
    "transactions": [
      {
        "name": "Zhang Kevin Xiaoqiang",
        "share": 64,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0002115263-26-000002"
      },
      {
        "name": "Yuan Lipen",
        "share": 43,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000868"
      },
      {
        "name": "Yoo Chue-San",
        "share": 54,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000867"
      },
      {
        "name": "Yeap Choh Fei",
        "share": 58,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000866"
      },
      {
        "name": "Mii Yuh-Jier",
        "share": 74,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000862"
      },
      {
        "name": "Tien Bor-Zen",
        "share": 7,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000861"
      },
      {
        "name": "Tien Bor-Zen",
        "share": 44,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000861"
      },
      {
        "name": "Wang Ying-Lang",
        "share": 57,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000860"
      },
      {
        "name": "Wu Shien-Yang",
        "share": 58,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000859"
      },
      {
        "name": "Wu Yi-Huang",
        "share": 42,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000858"
      },
      {
        "name": "Wei Che-Chia",
        "share": 156,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000857"
      },
      {
        "name": "Lin Chris Horng-Dar",
        "share": 49,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000850"
      },
      {
        "name": "Lu Lee-Chung",
        "share": 53,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000849"
      },
      {
        "name": "Lin Shyue-Shyh",
        "share": 48,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000848"
      },
      {
        "name": "Lu Chin-Sheng",
        "share": 39,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000847"
      },
      {
        "name": "Ku Yao-Ching",
        "share": 49,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000846"
      },
      {
        "name": "Jang Syun-Ming",
        "share": 51,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000845"
      },
      {
        "name": "Lee Chun-Hsien",
        "share": 55,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000844"
      },
      {
        "name": "Hwang Yuan-Ko",
        "share": 43,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000836"
      },
      {
        "name": "Huang Jen-Chau",
        "share": 30,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000835"
      },
      {
        "name": "Hsu Kuo-Chin",
        "share": 58,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000834"
      },
      {
        "name": "Hou Yung-Chin",
        "share": 64,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000833"
      },
      {
        "name": "He Jun",
        "share": 49,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000832"
      },
      {
        "name": "Fang Shu-Hua",
        "share": 57,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000831"
      },
      {
        "name": "Chang Tzonz-Sheng",
        "share": 55,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000824"
      },
      {
        "name": "Chen Chih-Ho",
        "share": 33,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000823"
      },
      {
        "name": "Chuang Juiping",
        "share": 51,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000822"
      },
      {
        "name": "Chen Pei-Hung",
        "share": 48,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000821"
      },
      {
        "name": "Chin Yung-Pei",
        "share": 74,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000816"
      },
      {
        "name": "Cao Min",
        "share": 58,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000815"
      },
      {
        "name": "Chuang Tzu-Sou",
        "share": 50,
        "transactionPrice": 70.14,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-09",
        "code": "P",
        "filingId": "0001046179-26-000814"
      },
      {
        "name": "Lu Lee-Chung",
        "share": 3000,
        "transactionPrice": 60.57,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-20",
        "code": "P",
        "filingId": "0002114032-26-000002"
      },
      {
        "name": "Lu Lee-Chung",
        "share": 2000,
        "transactionPrice": 60.57,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-20",
        "code": "P",
        "filingId": "0002114032-26-000002"
      },
      {
        "name": "BURNS URSULA M",
        "share": 1375,
        "transactionPrice": 363.665,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-18",
        "code": "P",
        "filingId": "0001046179-26-000803"
      },
      {
        "name": "Wu Shien-Yang",
        "share": 59,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000794"
      },
      {
        "name": "Yoo Chue-San",
        "share": 54,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000793"
      },
      {
        "name": "Yeap Choh Fei",
        "share": 57,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000792"
      },
      {
        "name": "Zhang Kevin Xiaoqiang",
        "share": 65,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000791"
      },
      {
        "name": "Wu Yi-Huang",
        "share": 41,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000790"
      },
      {
        "name": "Yuan Lipen",
        "share": 43,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000789"
      },
      {
        "name": "Tien Bor-Zen",
        "share": 6,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000782"
      },
      {
        "name": "Tien Bor-Zen",
        "share": 43,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000782"
      },
      {
        "name": "Lin Chris Horng-Dar",
        "share": 50,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000781"
      },
      {
        "name": "Hwang Yuan-Ko",
        "share": 41,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000780"
      },
      {
        "name": "Wei Che-Chia",
        "share": 155,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000779"
      },
      {
        "name": "Jang Syun-Ming",
        "share": 51,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000778"
      },
      {
        "name": "Ku Yao-Ching",
        "share": 48,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000777"
      },
      {
        "name": "Lu Chin-Sheng",
        "share": 40,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000776"
      },
      {
        "name": "Wang Ying-Lang",
        "share": 56,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000775"
      },
      {
        "name": "Lin Shyue-Shyh",
        "share": 47,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000774"
      },
      {
        "name": "Lu Lee-Chung",
        "share": 53,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000773"
      },
      {
        "name": "Lee Chun-Hsien",
        "share": 54,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000772"
      },
      {
        "name": "Mii Yuh-Jier",
        "share": 73,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000771"
      },
      {
        "name": "Huang Jen-Chau",
        "share": 30,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000758"
      },
      {
        "name": "Chuang Tzu-Sou",
        "share": 48,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000757"
      },
      {
        "name": "Hsu Kuo-Chin",
        "share": 56,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000756"
      },
      {
        "name": "Fang Shu-Hua",
        "share": 58,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000755"
      },
      {
        "name": "Hou Yung-Chin",
        "share": 64,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000754"
      },
      {
        "name": "He Jun",
        "share": 47,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000753"
      },
      {
        "name": "Chuang Juiping",
        "share": 50,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000746"
      },
      {
        "name": "Chen Pei-Hung",
        "share": 48,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000745"
      },
      {
        "name": "Chen Chih-Ho",
        "share": 33,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000744"
      },
      {
        "name": "Chang Tzonz-Sheng",
        "share": 55,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000743"
      },
      {
        "name": "Chin Yung-Pei",
        "share": 73,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000742"
      },
      {
        "name": "Cao Min",
        "share": 57,
        "transactionPrice": 70.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-10",
        "code": "P",
        "filingId": "0001046179-26-000741"
      },
      {
        "name": "SPLINTER MICHAEL R",
        "share": 840,
        "transactionPrice": 357,
        "transactionDate": "2026-11-05",
        "filingDate": "2026-11-09",
        "code": "P",
        "filingId": "0001046179-26-000734"
      },
      {
        "name": "Yuan Lipen",
        "share": 1000,
        "transactionPrice": 71.49,
        "transactionDate": "2026-11-01",
        "filingDate": "2026-11-03",
        "code": "P",
        "filingId": "0001046179-26-000732"
      },
      {
        "name": "Yuan Lipen",
        "share": 40,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000724"
      },
      {
        "name": "Yeap Choh Fei",
        "share": 52,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000723"
      },
      {
        "name": "Zhang Kevin Xiaoqiang",
        "share": 59,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000722"
      },
      {
        "name": "Yoo Chue-San",
        "share": 50,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000721"
      },
      {
        "name": "Wu Shien-Yang",
        "share": 53,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000716"
      },
      {
        "name": "Wei Che-Chia",
        "share": 144,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000715"
      },
      {
        "name": "Wu Yi-Huang",
        "share": 39,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000714"
      },
      {
        "name": "Wang Ying-Lang",
        "share": 52,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000710"
      },
      {
        "name": "Mii Yuh-Jier",
        "share": 68,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000709"
      },
      {
        "name": "Tien Bor-Zen",
        "share": 7,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000708"
      },
      {
        "name": "Tien Bor-Zen",
        "share": 40,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000708"
      },
      {
        "name": "Lu Chin-Sheng",
        "share": 36,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000704"
      },
      {
        "name": "Lu Lee-Chung",
        "share": 49,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000703"
      },
      {
        "name": "Lin Shyue-Shyh",
        "share": 44,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000702"
      },
      {
        "name": "Lin Chris Horng-Dar",
        "share": 44,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000698"
      },
      {
        "name": "Lee Chun-Hsien",
        "share": 51,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000697"
      },
      {
        "name": "Ku Yao-Ching",
        "share": 46,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000696"
      },
      {
        "name": "Hwang Yuan-Ko",
        "share": 39,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000692"
      },
      {
        "name": "Huang Jen-Chau",
        "share": 28,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000691"
      },
      {
        "name": "Jang Syun-Ming",
        "share": 46,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000690"
      },
      {
        "name": "Hou Yung-Chin",
        "share": 60,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000686"
      },
      {
        "name": "Hsu Kuo-Chin",
        "share": 52,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000685"
      },
      {
        "name": "He Jun",
        "share": 43,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000684"
      },
      {
        "name": "Chuang Tzu-Sou",
        "share": 46,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000679"
      },
      {
        "name": "Cao Min",
        "share": 51,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000678"
      },
      {
        "name": "Chin Yung-Pei",
        "share": 67,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000677"
      },
      {
        "name": "Chang Tzonz-Sheng",
        "share": 51,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000676"
      },
      {
        "name": "Fang Shu-Hua",
        "share": 53,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000675"
      },
      {
        "name": "Chuang Juiping",
        "share": 46,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000674"
      },
      {
        "name": "Chen Pei-Hung",
        "share": 43,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000673"
      },
      {
        "name": "Chen Chih-Ho",
        "share": 31,
        "transactionPrice": 79.39,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "P",
        "filingId": "0001046179-26-000672"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "ASML": {
    "transactions": [],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "AMAT": {
    "transactions": [
      {
        "name": "Sanders Adam",
        "share": 725,
        "transactionPrice": 544.562,
        "transactionDate": "2026-10-02",
        "filingDate": "2026-10-05",
        "code": "S",
        "filingId": "0001628280-26-065097"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "LRCX": {
    "transactions": [
      {
        "name": "Mayer Bethany",
        "share": 16,
        "transactionPrice": 208.5,
        "transactionDate": "2026-11-06",
        "filingDate": "2026-11-09",
        "code": "S",
        "filingId": "0000707549-26-000059"
      },
      {
        "name": "Mayer Bethany",
        "share": 719,
        "transactionPrice": 242.59,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001405693-26-000013"
      },
      {
        "name": "ARCHER TIMOTHY",
        "share": 31400,
        "transactionPrice": 227.02,
        "transactionDate": "2026-10-23",
        "filingDate": "2026-10-26",
        "code": "S",
        "filingId": "0001343600-26-000015"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "KLAC": {
    "transactions": [
      {
        "name": "WALLACE RICHARD P",
        "share": 101665,
        "transactionPrice": 137.17,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001193125-26-499336"
      },
      {
        "name": "Higgins Bren D.",
        "share": 22545,
        "transactionPrice": 140.56,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-15",
        "code": "S",
        "filingId": "0001193125-26-497462"
      },
      {
        "name": "WALLACE RICHARD P",
        "share": 72014,
        "transactionPrice": 149.02,
        "transactionDate": "2026-11-10",
        "filingDate": "2026-11-12",
        "code": "S",
        "filingId": "0001193125-26-458307"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "MU": {
    "transactions": [
      {
        "name": "Deboer Scott J",
        "share": 1,
        "transactionPrice": 902.01,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-20",
        "code": "S",
        "filingId": "0001568238-26-000003"
      },
      {
        "name": "Deboer Scott J",
        "share": 100,
        "transactionPrice": 901,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-20",
        "code": "S",
        "filingId": "0001568238-26-000003"
      },
      {
        "name": "Deboer Scott J",
        "share": 28444,
        "transactionPrice": 900,
        "transactionDate": "2026-10-16",
        "filingDate": "2026-10-20",
        "code": "S",
        "filingId": "0001568238-26-000003"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 40,
        "transactionPrice": 947.29,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000005"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 120,
        "transactionPrice": 945.91,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 944.98,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 240,
        "transactionPrice": 943.81,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 320,
        "transactionPrice": 942.58,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 941,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 560,
        "transactionPrice": 939.78,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 160,
        "transactionPrice": 938.73,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 280,
        "transactionPrice": 937.64,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 936.14,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 160,
        "transactionPrice": 934.95,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 160,
        "transactionPrice": 934.05,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 40,
        "transactionPrice": 932.04,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 120,
        "transactionPrice": 930.97,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 240,
        "transactionPrice": 929.96,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 240,
        "transactionPrice": 928.31,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 927.17,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 926.15,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 160,
        "transactionPrice": 924.53,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 320,
        "transactionPrice": 923.69,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 400,
        "transactionPrice": 922.63,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 480,
        "transactionPrice": 921.65,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 920.62,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 919.36,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 200,
        "transactionPrice": 917.92,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 80,
        "transactionPrice": 916.38,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 120,
        "transactionPrice": 915.5,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      },
      {
        "name": "RAY MICHAEL CHARLES",
        "share": 488,
        "transactionPrice": 914.13,
        "transactionDate": "2026-10-14",
        "filingDate": "2026-10-15",
        "code": "S",
        "filingId": "0001593199-26-000004"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "SNDK": {
    "transactions": [
      {
        "name": "Ilkbahar Alper",
        "share": 274,
        "transactionPrice": 85.1842,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001242648-26-000063"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 353,
        "transactionPrice": 84.007,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001242648-26-000063"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 1147,
        "transactionPrice": 83.2147,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001242648-26-000063"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 120,
        "transactionPrice": 82.2033,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001242648-26-000063"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 160,
        "transactionPrice": 80.9775,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001242648-26-000063"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 220,
        "transactionPrice": 80.0997,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001242648-26-000063"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 200,
        "transactionPrice": 79.02,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001242648-26-000063"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 190,
        "transactionPrice": 78.0113,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001242648-26-000063"
      },
      {
        "name": "Pokorny Michael",
        "share": 26016,
        "transactionPrice": 90.9904,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001242648-26-000059"
      },
      {
        "name": "Ilkbahar Alper",
        "share": 1968,
        "transactionPrice": 98.01,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001242648-26-000055"
      },
      {
        "name": "Shek Bernard",
        "share": 600,
        "transactionPrice": 1158.26,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001242648-26-000049"
      },
      {
        "name": "Shek Bernard",
        "share": 600,
        "transactionPrice": 1734.94,
        "transactionDate": "2026-10-01",
        "filingDate": "2026-10-02",
        "code": "S",
        "filingId": "0001242648-26-000045"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "WDC": {
    "transactions": [
      {
        "name": "Tregillis Cynthia L",
        "share": 432,
        "transactionPrice": 312.84,
        "transactionDate": "2026-12-04",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001266824-26-000269"
      },
      {
        "name": "Tregillis Cynthia L",
        "share": 728,
        "transactionPrice": 286.38,
        "transactionDate": "2026-11-27",
        "filingDate": "2026-11-30",
        "code": "S",
        "filingId": "0001266824-26-000260"
      },
      {
        "name": "Tregillis Cynthia L",
        "share": 684,
        "transactionPrice": 302.47,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-23",
        "code": "S",
        "filingId": "0001266824-26-000248"
      },
      {
        "name": "Tan Irving",
        "share": 3124,
        "transactionPrice": 311.535,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S",
        "filingId": "0001266824-26-000221"
      },
      {
        "name": "Tan Irving",
        "share": 258,
        "transactionPrice": 310.6073,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S",
        "filingId": "0001266824-26-000221"
      },
      {
        "name": "Tan Irving",
        "share": 3576,
        "transactionPrice": 310.0861,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S",
        "filingId": "0001266824-26-000221"
      },
      {
        "name": "Tan Irving",
        "share": 6962,
        "transactionPrice": 308.5533,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S",
        "filingId": "0001266824-26-000221"
      },
      {
        "name": "Tan Irving",
        "share": 1280,
        "transactionPrice": 307.8692,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S",
        "filingId": "0001266824-26-000221"
      },
      {
        "name": "Tan Irving",
        "share": 680,
        "transactionPrice": 306.5797,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S",
        "filingId": "0001266824-26-000221"
      },
      {
        "name": "Tan Irving",
        "share": 4120,
        "transactionPrice": 305.1417,
        "transactionDate": "2026-11-13",
        "filingDate": "2026-11-16",
        "code": "S",
        "filingId": "0001266824-26-000221"
      },
      {
        "name": "Cole Martin I",
        "share": 43,
        "transactionPrice": 401.4675,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 88,
        "transactionPrice": 400.3294,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 303,
        "transactionPrice": 399.3569,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 723,
        "transactionPrice": 398.4499,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 584,
        "transactionPrice": 397.4792,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 317,
        "transactionPrice": 396.3138,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 209,
        "transactionPrice": 395.3043,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 243,
        "transactionPrice": 394.4098,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 494,
        "transactionPrice": 393.2193,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 407,
        "transactionPrice": 392.4181,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 385,
        "transactionPrice": 391.0458,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Cole Martin I",
        "share": 204,
        "transactionPrice": 390.0406,
        "transactionDate": "2026-10-29",
        "filingDate": "2026-10-30",
        "code": "S",
        "filingId": "0001266824-26-000219"
      },
      {
        "name": "Tregillis Cynthia L",
        "share": 807,
        "transactionPrice": 380,
        "transactionDate": "2026-10-21",
        "filingDate": "2026-10-22",
        "code": "S",
        "filingId": "0001266824-26-000217"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "ANET": {
    "transactions": [
      {
        "name": "Giancarlo Charles H",
        "share": 744,
        "transactionPrice": 205.5099,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 362,
        "transactionPrice": 204.3947,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 319,
        "transactionPrice": 203.5408,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 108,
        "transactionPrice": 202.5076,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 129,
        "transactionPrice": 201.3586,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 623,
        "transactionPrice": 200.3519,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 606,
        "transactionPrice": 199.6846,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 150,
        "transactionPrice": 198.3258,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 683,
        "transactionPrice": 197.5839,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 808,
        "transactionPrice": 196.428,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 468,
        "transactionPrice": 195.6174,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-18",
        "code": "S",
        "filingId": "0001596532-26-000336"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 320,
        "transactionPrice": 195.8524,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001596532-26-000334"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 1960,
        "transactionPrice": 195.3429,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001596532-26-000334"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 7273,
        "transactionPrice": 194.2187,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001596532-26-000334"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 26647,
        "transactionPrice": 193.2124,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001596532-26-000334"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 77749,
        "transactionPrice": 192.2116,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001596532-26-000334"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 80259,
        "transactionPrice": 191.2995,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001596532-26-000334"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 76716,
        "transactionPrice": 190.35,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001596532-26-000334"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 21620,
        "transactionPrice": 189.2737,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001596532-26-000334"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 7456,
        "transactionPrice": 188.3187,
        "transactionDate": "2026-12-15",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001596532-26-000334"
      },
      {
        "name": "Nightingale Todd",
        "share": 1250,
        "transactionPrice": 195,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-16",
        "code": "S",
        "filingId": "0001596532-26-000332"
      },
      {
        "name": "Nightingale Todd",
        "share": 1000,
        "transactionPrice": 187.33,
        "transactionDate": "2026-12-11",
        "filingDate": "2026-12-15",
        "code": "S",
        "filingId": "0001596532-26-000330"
      },
      {
        "name": "Ullal Jayshree",
        "share": 27412,
        "transactionPrice": 204.3023,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 157379,
        "transactionPrice": 203.5863,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 95321,
        "transactionPrice": 202.4352,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 311277,
        "transactionPrice": 201.5501,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 101450,
        "transactionPrice": 200.6494,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 229424,
        "transactionPrice": 199.2102,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 121,
        "transactionPrice": 204.3023,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 695,
        "transactionPrice": 203.5863,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 421,
        "transactionPrice": 202.4352,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 1374,
        "transactionPrice": 201.5501,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 448,
        "transactionPrice": 200.6494,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 1012,
        "transactionPrice": 199.2102,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 121,
        "transactionPrice": 204.3023,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 695,
        "transactionPrice": 203.5863,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 421,
        "transactionPrice": 202.4352,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 1374,
        "transactionPrice": 201.5501,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 448,
        "transactionPrice": 200.6494,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 1012,
        "transactionPrice": 199.2102,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 5772,
        "transactionPrice": 204.3023,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 33141,
        "transactionPrice": 203.5863,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 20073,
        "transactionPrice": 202.4352,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 65549,
        "transactionPrice": 201.5501,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 21363,
        "transactionPrice": 200.6494,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 48314,
        "transactionPrice": 199.2102,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 5772,
        "transactionPrice": 204.3023,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 33141,
        "transactionPrice": 203.5863,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 20073,
        "transactionPrice": 202.4352,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 65549,
        "transactionPrice": 201.5501,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 21363,
        "transactionPrice": 200.6494,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Ullal Jayshree",
        "share": 48314,
        "transactionPrice": 199.2102,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000323"
      },
      {
        "name": "Scheinman Daniel",
        "share": 8000,
        "transactionPrice": 200.0441,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000322"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 8366,
        "transactionPrice": 203.8565,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 11457,
        "transactionPrice": 202.8287,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 23214,
        "transactionPrice": 201.9957,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 31688,
        "transactionPrice": 200.9606,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 38895,
        "transactionPrice": 199.9686,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 55632,
        "transactionPrice": 198.9851,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 27822,
        "transactionPrice": 198.0974,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 10693,
        "transactionPrice": 197.0969,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 24728,
        "transactionPrice": 196.11,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 25700,
        "transactionPrice": 195.1046,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 22482,
        "transactionPrice": 193.9487,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "BECHTOLSHEIM ANDREAS",
        "share": 19323,
        "transactionPrice": 193.011,
        "transactionDate": "2026-12-03",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001596532-26-000321"
      },
      {
        "name": "Ullal Jayshree",
        "share": 210234,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S",
        "filingId": "0001596532-26-000316"
      },
      {
        "name": "Ullal Jayshree",
        "share": 929,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S",
        "filingId": "0001596532-26-000316"
      },
      {
        "name": "Ullal Jayshree",
        "share": 929,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S",
        "filingId": "0001596532-26-000316"
      },
      {
        "name": "Ullal Jayshree",
        "share": 44272,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S",
        "filingId": "0001596532-26-000316"
      },
      {
        "name": "Ullal Jayshree",
        "share": 44272,
        "transactionPrice": 199.2351,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-04",
        "code": "S",
        "filingId": "0001596532-26-000316"
      },
      {
        "name": "Breithaupt Chantelle Yvette",
        "share": 612,
        "transactionPrice": 187.5,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000313"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 1025,
        "transactionPrice": 196.4902,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000314"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 875,
        "transactionPrice": 195.464,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000314"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 400,
        "transactionPrice": 193.1108,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000314"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 300,
        "transactionPrice": 191.96,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000314"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 700,
        "transactionPrice": 190.9731,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000314"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 300,
        "transactionPrice": 189.56,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000314"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 203,
        "transactionPrice": 188.0726,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000314"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 540,
        "transactionPrice": 187.2066,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000314"
      },
      {
        "name": "TEMPLETON MARK B",
        "share": 657,
        "transactionPrice": 186.0784,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001596532-26-000314"
      },
      {
        "name": "Ullal Jayshree",
        "share": 330,
        "transactionPrice": 160.4606,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S",
        "filingId": "0001596532-26-000299"
      },
      {
        "name": "Ullal Jayshree",
        "share": 2058,
        "transactionPrice": 159.7418,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S",
        "filingId": "0001596532-26-000299"
      },
      {
        "name": "Ullal Jayshree",
        "share": 3347,
        "transactionPrice": 158.6183,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S",
        "filingId": "0001596532-26-000299"
      },
      {
        "name": "Ullal Jayshree",
        "share": 4266,
        "transactionPrice": 157.6951,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S",
        "filingId": "0001596532-26-000299"
      },
      {
        "name": "Ullal Jayshree",
        "share": 3810,
        "transactionPrice": 156.7725,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-27",
        "code": "S",
        "filingId": "0001596532-26-000299"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 1800,
        "transactionPrice": 185.9465,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0001596532-26-000295"
      },
      {
        "name": "Giancarlo Charles H",
        "share": 3200,
        "transactionPrice": 184.8983,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0001596532-26-000295"
      },
      {
        "name": "Duda Kenneth",
        "share": 115,
        "transactionPrice": 182.0164,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 46,
        "transactionPrice": 180.56,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 231,
        "transactionPrice": 178.5987,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 415,
        "transactionPrice": 177.7689,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 646,
        "transactionPrice": 176.7064,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 397,
        "transactionPrice": 175.1122,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 203,
        "transactionPrice": 174.2682,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 190,
        "transactionPrice": 173.1601,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 508,
        "transactionPrice": 172.1493,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 456,
        "transactionPrice": 171.0208,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 715,
        "transactionPrice": 170.2004,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 865,
        "transactionPrice": 169.0564,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      },
      {
        "name": "Duda Kenneth",
        "share": 1999,
        "transactionPrice": 168.154,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001596532-26-000291"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20",
    "_truncated": true,
    "_rows_total": 239
  },
  "COHR": {
    "transactions": [
      {
        "name": "Beard Robert P",
        "share": 1000,
        "transactionPrice": 250.165,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000899140-26-001438"
      },
      {
        "name": "Luther Sherri R",
        "share": 2608,
        "transactionPrice": 263.48,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0000899140-26-001437"
      },
      {
        "name": "Eng Julie Sheridan",
        "share": 607,
        "transactionPrice": 250,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-02",
        "code": "S",
        "filingId": "0000899140-26-001431"
      },
      {
        "name": "Beard Robert P",
        "share": 2000,
        "transactionPrice": 242.995,
        "transactionDate": "2026-11-30",
        "filingDate": "2026-12-01",
        "code": "S",
        "filingId": "0000899140-26-001425"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 240,
        "transactionPrice": 199.4067,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0000899140-26-001416"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1320,
        "transactionPrice": 198.4091,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0000899140-26-001416"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1600,
        "transactionPrice": 197.355,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0000899140-26-001416"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1935,
        "transactionPrice": 196.418,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0000899140-26-001416"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 2134,
        "transactionPrice": 195.6062,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0000899140-26-001416"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1460,
        "transactionPrice": 194.3099,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0000899140-26-001416"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1601,
        "transactionPrice": 193.6799,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0000899140-26-001416"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 720,
        "transactionPrice": 192.4183,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0000899140-26-001416"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 240,
        "transactionPrice": 191.5017,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0000899140-26-001416"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 3342,
        "transactionPrice": 198.2467,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 17752,
        "transactionPrice": 197.4077,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 19642,
        "transactionPrice": 196.456,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 22922,
        "transactionPrice": 195.5027,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 13751,
        "transactionPrice": 194.5536,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 16734,
        "transactionPrice": 193.5215,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 6577,
        "transactionPrice": 192.3538,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1320,
        "transactionPrice": 191.3524,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1368,
        "transactionPrice": 221.5153,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 2962,
        "transactionPrice": 220.2396,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 5324,
        "transactionPrice": 219.349,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 11956,
        "transactionPrice": 218.401,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 6648,
        "transactionPrice": 217.5614,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 13597,
        "transactionPrice": 216.5009,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 13647,
        "transactionPrice": 215.5179,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 8460,
        "transactionPrice": 214.4491,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 3908,
        "transactionPrice": 213.5499,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "P",
        "filingId": "0000899140-26-001413"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 1150,
        "transactionPrice": 190.05,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "P",
        "filingId": "0000899140-26-001411"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 320,
        "transactionPrice": 189.65,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "P",
        "filingId": "0000899140-26-001411"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 2114,
        "transactionPrice": 188.5922,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "P",
        "filingId": "0000899140-26-001411"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 12387,
        "transactionPrice": 187.2186,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "P",
        "filingId": "0000899140-26-001411"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 10403,
        "transactionPrice": 186.4701,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "P",
        "filingId": "0000899140-26-001411"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 28783,
        "transactionPrice": 185.5055,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "P",
        "filingId": "0000899140-26-001411"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 14705,
        "transactionPrice": 184.4751,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "P",
        "filingId": "0000899140-26-001411"
      },
      {
        "name": "PAGLIUCA STEPHEN G",
        "share": 12138,
        "transactionPrice": 183.6973,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "P",
        "filingId": "0000899140-26-001411"
      },
      {
        "name": "Digirolomo Enrico",
        "share": 1000,
        "transactionPrice": 222.885,
        "transactionDate": "2026-11-10",
        "filingDate": "2026-11-12",
        "code": "P",
        "filingId": "0000899140-26-001275"
      },
      {
        "name": "ANDERSON JAMES ROBERT",
        "share": 5000,
        "transactionPrice": 199.48,
        "transactionDate": "2026-11-09",
        "filingDate": "2026-11-12",
        "code": "P",
        "filingId": "0000899140-26-001276"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "LITE": {
    "transactions": [
      {
        "name": "Wupen Yuen",
        "share": 115,
        "transactionPrice": 447.65,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0001489550-26-000018"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 527.49,
        "transactionDate": "2026-11-24",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0001489550-26-000018"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 563.07,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-25",
        "code": "S",
        "filingId": "0001489550-26-000018"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 513.62,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-20",
        "code": "S",
        "filingId": "0001489550-26-000017"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 573.86,
        "transactionDate": "2026-11-19",
        "filingDate": "2026-11-20",
        "code": "S",
        "filingId": "0001489550-26-000017"
      },
      {
        "name": "Lundstrom Paul",
        "share": 1000,
        "transactionPrice": 578.92,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-20",
        "code": "S",
        "filingId": "0001688179-26-000001"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 578.92,
        "transactionDate": "2026-11-18",
        "filingDate": "2026-11-20",
        "code": "S",
        "filingId": "0001489550-26-000017"
      },
      {
        "name": "HURLSTON MICHAEL E.",
        "share": 548,
        "transactionPrice": 566.38,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001573338-26-000022"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 566.38,
        "transactionDate": "2026-11-17",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001489550-26-000016"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 553.93,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001489550-26-000016"
      },
      {
        "name": "Ali Wajid",
        "share": 24542,
        "transactionPrice": 1048.5,
        "transactionDate": "2026-10-01",
        "filingDate": "2026-10-02",
        "code": "S",
        "filingId": "0001561100-26-000008"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 935.75,
        "transactionDate": "2026-09-25",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001489550-26-000014"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 921.07,
        "transactionDate": "2026-09-24",
        "filingDate": "2026-09-25",
        "code": "S",
        "filingId": "0001489550-26-000014"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 946.56,
        "transactionDate": "2026-09-23",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0001489550-26-000013"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 935.55,
        "transactionDate": "2026-09-22",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0001489550-26-000013"
      },
      {
        "name": "Wupen Yuen",
        "share": 500,
        "transactionPrice": 959.27,
        "transactionDate": "2026-09-21",
        "filingDate": "2026-09-23",
        "code": "S",
        "filingId": "0001489550-26-000013"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "GEV": {
    "transactions": [
      {
        "name": "ANGEL STEPHEN F",
        "share": 1008,
        "transactionPrice": 696.25,
        "transactionDate": "2026-12-11",
        "filingDate": "2026-12-15",
        "code": "P",
        "filingId": "0001628280-26-079346"
      },
      {
        "name": "ANGEL STEPHEN F",
        "share": 412,
        "transactionPrice": 694.25,
        "transactionDate": "2026-12-11",
        "filingDate": "2026-12-15",
        "code": "P",
        "filingId": "0001628280-26-079346"
      },
      {
        "name": "ANGEL STEPHEN F",
        "share": 80,
        "transactionPrice": 690.56,
        "transactionDate": "2026-12-11",
        "filingDate": "2026-12-15",
        "code": "P",
        "filingId": "0001628280-26-079346"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "CEG": {
    "transactions": [],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "VST": {
    "transactions": [
      {
        "name": "Moldovan Kristopher E.",
        "share": 20000,
        "transactionPrice": 165,
        "transactionDate": "2026-10-07",
        "filingDate": "2026-10-08",
        "code": "S",
        "filingId": "0001940494-26-000008"
      },
      {
        "name": "HUDSON SCOTT A",
        "share": 22222,
        "transactionPrice": 160.14,
        "transactionDate": "2026-10-06",
        "filingDate": "2026-10-07",
        "code": "S",
        "filingId": "0001728553-26-000008"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "ETN": {
    "transactions": [
      {
        "name": "Trabacchin Andrea",
        "share": 1650,
        "transactionPrice": 305.61,
        "transactionDate": "2026-11-25",
        "filingDate": "2026-11-30",
        "code": "P",
        "filingId": "0001104659-26-132815"
      },
      {
        "name": "RUIZ STERNADT PAULO",
        "share": 300,
        "transactionPrice": 322.63,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-23",
        "code": "P",
        "filingId": "0001104659-26-131076"
      },
      {
        "name": "Foster David B",
        "share": 150,
        "transactionPrice": 323.6,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-23",
        "code": "P",
        "filingId": "0001104659-26-131074"
      },
      {
        "name": "Johnson Gerald",
        "share": 300,
        "transactionPrice": 338.819,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "P",
        "filingId": "0001104659-26-129068"
      },
      {
        "name": "Foster David B",
        "share": 200,
        "transactionPrice": 346.24,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "P",
        "filingId": "0001104659-26-129065"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "PWR": {
    "transactions": [],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "HUBB": {
    "transactions": [
      {
        "name": "CARDOSO CARLOS M.",
        "share": 727,
        "transactionPrice": 430.561,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-15",
        "code": "S",
        "filingId": "0001628280-26-079332"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "VRT": {
    "transactions": [
      {
        "name": "MONSER EDWARD L",
        "share": 15287,
        "transactionPrice": 200,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001628280-26-077115"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "MOD": {
    "transactions": [],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "STX": {
    "transactions": [
      {
        "name": "Morris John Christopher",
        "share": 470,
        "transactionPrice": 522.2526,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-15",
        "code": "S",
        "filingId": "0001137789-26-000356"
      },
      {
        "name": "Romano Gianluca",
        "share": 910,
        "transactionPrice": 522.2526,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-15",
        "code": "S",
        "filingId": "0001137789-26-000353"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1782,
        "transactionPrice": 522.2526,
        "transactionDate": "2026-12-14",
        "filingDate": "2026-12-15",
        "code": "S",
        "filingId": "0001137789-26-000352"
      },
      {
        "name": "Romano Gianluca",
        "share": 825,
        "transactionPrice": 524.4973,
        "transactionDate": "2026-12-10",
        "filingDate": "2026-12-11",
        "code": "S",
        "filingId": "0001137789-26-000344"
      },
      {
        "name": "Morris John Christopher",
        "share": 318,
        "transactionPrice": 524.5832,
        "transactionDate": "2026-12-10",
        "filingDate": "2026-12-11",
        "code": "S",
        "filingId": "0001137789-26-000343"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1314,
        "transactionPrice": 524.5234,
        "transactionDate": "2026-12-10",
        "filingDate": "2026-12-11",
        "code": "S",
        "filingId": "0001137789-26-000342"
      },
      {
        "name": "Lee James CI",
        "share": 450,
        "transactionPrice": 600,
        "transactionDate": "2026-12-02",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000336"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 2481,
        "transactionPrice": 593.4809,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000335"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1888,
        "transactionPrice": 592.616,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000335"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1191,
        "transactionPrice": 591.6096,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000335"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1241,
        "transactionPrice": 590.5063,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000335"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 930,
        "transactionPrice": 589.7265,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000335"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 510,
        "transactionPrice": 588.7749,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1080,
        "transactionPrice": 587.4996,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1282,
        "transactionPrice": 586.6566,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 719,
        "transactionPrice": 585.5201,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 638,
        "transactionPrice": 584.4223,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 436,
        "transactionPrice": 583.266,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 204,
        "transactionPrice": 582.0151,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 160,
        "transactionPrice": 580.2875,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 200,
        "transactionPrice": 578.732,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1299,
        "transactionPrice": 578.0418,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1061,
        "transactionPrice": 577.1163,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 440,
        "transactionPrice": 576.1086,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 280,
        "transactionPrice": 575.21,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 720,
        "transactionPrice": 573.7739,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1520,
        "transactionPrice": 572.8529,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1202,
        "transactionPrice": 571.6795,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1358,
        "transactionPrice": 570.6774,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 640,
        "transactionPrice": 569.4406,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 840,
        "transactionPrice": 568.4057,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 847,
        "transactionPrice": 566.9121,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 953,
        "transactionPrice": 565.6347,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1128,
        "transactionPrice": 564.73,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 912,
        "transactionPrice": 563.6499,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 600,
        "transactionPrice": 562.563,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1400,
        "transactionPrice": 561.4564,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1240,
        "transactionPrice": 560.6758,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 600,
        "transactionPrice": 559.2933,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-03",
        "code": "S",
        "filingId": "0001137789-26-000334"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 853,
        "transactionPrice": 551.01,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001137789-26-000330"
      },
      {
        "name": "Lee James CI",
        "share": 166,
        "transactionPrice": 550.9928,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001137789-26-000328"
      },
      {
        "name": "Morris John Christopher",
        "share": 218,
        "transactionPrice": 551.0108,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001137789-26-000326"
      },
      {
        "name": "Romano Gianluca",
        "share": 671,
        "transactionPrice": 551.01,
        "transactionDate": "2026-11-23",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001137789-26-000325"
      },
      {
        "name": "Morris John Christopher",
        "share": 2820,
        "transactionPrice": 506.09,
        "transactionDate": "2026-11-20",
        "filingDate": "2026-11-24",
        "code": "S",
        "filingId": "0001137789-26-000326"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 80,
        "transactionPrice": 644.43,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 160,
        "transactionPrice": 642.78,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 120,
        "transactionPrice": 640.46,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 160,
        "transactionPrice": 636.08,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 240,
        "transactionPrice": 633.6367,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 80,
        "transactionPrice": 632.55,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 320,
        "transactionPrice": 625.6788,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 640,
        "transactionPrice": 623.9094,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 240,
        "transactionPrice": 623.0083,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1080,
        "transactionPrice": 621.8948,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 720,
        "transactionPrice": 620.8028,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1160,
        "transactionPrice": 619.5962,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 760,
        "transactionPrice": 618.7973,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 960,
        "transactionPrice": 617.6681,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000318"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 760,
        "transactionPrice": 616.6621,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 800,
        "transactionPrice": 615.309,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 280,
        "transactionPrice": 614.5364,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 920,
        "transactionPrice": 613.4389,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 520,
        "transactionPrice": 612.3492,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 560,
        "transactionPrice": 611.3,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 680,
        "transactionPrice": 610.1741,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1177,
        "transactionPrice": 609.409,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 891,
        "transactionPrice": 608.3983,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 2372,
        "transactionPrice": 607.2785,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1082,
        "transactionPrice": 606.246,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1600,
        "transactionPrice": 605.2982,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 600,
        "transactionPrice": 603.665,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 560,
        "transactionPrice": 602.4804,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 400,
        "transactionPrice": 601.256,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1200,
        "transactionPrice": 600.0727,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 560,
        "transactionPrice": 599.0143,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 481,
        "transactionPrice": 597.9054,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 240,
        "transactionPrice": 596.7348,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 678,
        "transactionPrice": 595.678,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1480,
        "transactionPrice": 594.5465,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1639,
        "transactionPrice": 593.4666,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 1400,
        "transactionPrice": 592.7103,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 280,
        "transactionPrice": 591.2314,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 800,
        "transactionPrice": 590.3971,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 600,
        "transactionPrice": 589.268,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "MOSLEY WILLIAM D",
        "share": 720,
        "transactionPrice": 587.9911,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000317"
      },
      {
        "name": "Morris John Christopher",
        "share": 6,
        "transactionPrice": 678.44,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 34,
        "transactionPrice": 677.05,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 120,
        "transactionPrice": 670.1833,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 80,
        "transactionPrice": 665.055,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 40,
        "transactionPrice": 663.14,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 132,
        "transactionPrice": 660.6391,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 68,
        "transactionPrice": 659.56,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 80,
        "transactionPrice": 658.56,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 160,
        "transactionPrice": 656.99,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 40,
        "transactionPrice": 655.51,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 995,
        "transactionPrice": 653.7794,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 40,
        "transactionPrice": 648.57,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 80,
        "transactionPrice": 646.955,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 40,
        "transactionPrice": 645.45,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      },
      {
        "name": "Morris John Christopher",
        "share": 80,
        "transactionPrice": 643.35,
        "transactionDate": "2026-10-30",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001137789-26-000316"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20",
    "_truncated": true,
    "_rows_total": 180
  },
  "EME": {
    "transactions": [],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "FIX": {
    "transactions": [
      {
        "name": "SANDBROOK WILLIAM J",
        "share": 1500,
        "transactionPrice": 1144.013,
        "transactionDate": "2026-12-09",
        "filingDate": "2026-12-10",
        "code": "S",
        "filingId": "0001527678-26-000010"
      },
      {
        "name": "Lane Brian E.",
        "share": 5000,
        "transactionPrice": 1131.2865,
        "transactionDate": "2026-12-07",
        "filingDate": "2026-12-08",
        "code": "S",
        "filingId": "0001448240-26-000025"
      },
      {
        "name": "SANDBROOK WILLIAM J",
        "share": 1000,
        "transactionPrice": 1185.8774,
        "transactionDate": "2026-12-04",
        "filingDate": "2026-12-07",
        "code": "S",
        "filingId": "0001527678-26-000008"
      },
      {
        "name": "Sasser Craig",
        "share": 190,
        "transactionPrice": 1166.2771,
        "transactionDate": "2026-12-01",
        "filingDate": "2026-12-02",
        "code": "S",
        "filingId": "0002141345-26-000006"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  },
  "BE": {
    "transactions": [
      {
        "name": "Joshi Aman",
        "share": 3551,
        "transactionPrice": 188.05,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001193125-26-501851"
      },
      {
        "name": "Chitoori Satish",
        "share": 2851,
        "transactionPrice": 186.71,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001193125-26-501849"
      },
      {
        "name": "Kurzymski Maciej",
        "share": 8036,
        "transactionPrice": 188.06,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001193125-26-501844"
      },
      {
        "name": "SODERBERG SHAWN MARIE",
        "share": 2851,
        "transactionPrice": 186.76,
        "transactionDate": "2026-12-16",
        "filingDate": "2026-12-17",
        "code": "S",
        "filingId": "0001193125-26-501845"
      },
      {
        "name": "Joshi Aman",
        "share": 5148,
        "transactionPrice": 178.53,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001193125-26-465823"
      },
      {
        "name": "Chitoori Satish",
        "share": 2260,
        "transactionPrice": 178.38,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001193125-26-465814"
      },
      {
        "name": "SODERBERG SHAWN MARIE",
        "share": 3081,
        "transactionPrice": 178.39,
        "transactionDate": "2026-11-16",
        "filingDate": "2026-11-17",
        "code": "S",
        "filingId": "0001193125-26-465821"
      },
      {
        "name": "Burger Barbara J",
        "share": 2333,
        "transactionPrice": 215.05,
        "transactionDate": "2026-11-03",
        "filingDate": "2026-11-05",
        "code": "S",
        "filingId": "0001193125-26-450213"
      },
      {
        "name": "CHAMBERS JOHN T",
        "share": 8828,
        "transactionPrice": 203.43,
        "transactionDate": "2026-11-02",
        "filingDate": "2026-11-03",
        "code": "S",
        "filingId": "0001193125-26-445581"
      },
      {
        "name": "Joshi Aman",
        "share": 8437,
        "transactionPrice": 277.17,
        "transactionDate": "2026-10-01",
        "filingDate": "2026-10-02",
        "code": "S",
        "filingId": "0001193125-26-412560"
      }
    ],
    "_fetched_at": 1797735737.1964326,
    "_updated_label": "2026-12-20"
  }
};
