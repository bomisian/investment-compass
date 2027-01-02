// 자동 생성 파일 - buy_signal_telegram.py 실행 시마다 갱신됨. 직접 수정하지 마세요.
// 티커별 {date: 'YYYY-MM-DD', roeTTM, roicTTM, psTTM, pb, evEbitdaTTM} 하루 1건씩 누적.
const FUNDAMENTALS_HISTORY_DATA = {
  "MSFT": [
    {
      "date": "2026-09-02",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1493,
      "pb": 8.3632,
      "evEbitdaTTM": 19.5551
    },
    {
      "date": "2026-09-03",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1493,
      "pb": 8.3632,
      "evEbitdaTTM": 19.5551
    },
    {
      "date": "2026-09-04",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1493,
      "pb": 8.3632,
      "evEbitdaTTM": 19.5551
    },
    {
      "date": "2026-09-05",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1173,
      "pb": 8.3392,
      "evEbitdaTTM": 19.5003
    },
    {
      "date": "2026-09-06",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1173,
      "pb": 8.3392,
      "evEbitdaTTM": 19.5003
    },
    {
      "date": "2026-09-07",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1818,
      "pb": 8.3876,
      "evEbitdaTTM": 19.6107
    },
    {
      "date": "2026-09-08",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1818,
      "pb": 8.3876,
      "evEbitdaTTM": 19.6107
    },
    {
      "date": "2026-09-09",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1818,
      "pb": 8.3876,
      "evEbitdaTTM": 19.6107
    },
    {
      "date": "2026-09-10",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1818,
      "pb": 8.3876,
      "evEbitdaTTM": 19.6107
    },
    {
      "date": "2026-09-11",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.0265,
      "pb": 8.2711,
      "evEbitdaTTM": 19.3445
    },
    {
      "date": "2026-09-12",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.0823,
      "pb": 8.3129,
      "evEbitdaTTM": 19.4402
    },
    {
      "date": "2026-09-13",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.0823,
      "pb": 8.3129,
      "evEbitdaTTM": 19.4402
    },
    {
      "date": "2026-09-14",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.0907,
      "pb": 8.3192,
      "evEbitdaTTM": 19.4546
    },
    {
      "date": "2026-09-15",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.0907,
      "pb": 8.3192,
      "evEbitdaTTM": 19.4546
    },
    {
      "date": "2026-09-16",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1285,
      "pb": 8.3476,
      "evEbitdaTTM": 19.5194
    },
    {
      "date": "2026-09-17",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1811,
      "pb": 8.3871,
      "evEbitdaTTM": 19.6096
    },
    {
      "date": "2026-09-18",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1811,
      "pb": 8.3871,
      "evEbitdaTTM": 19.6096
    },
    {
      "date": "2026-09-19",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.1811,
      "pb": 8.3871,
      "evEbitdaTTM": 19.6096
    },
    {
      "date": "2026-09-20",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.086,
      "pb": 8.3157,
      "evEbitdaTTM": 19.4466
    },
    {
      "date": "2026-09-21",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.0493,
      "pb": 8.2882,
      "evEbitdaTTM": 19.3836
    },
    {
      "date": "2026-09-22",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.0493,
      "pb": 8.2882,
      "evEbitdaTTM": 19.3836
    },
    {
      "date": "2026-09-23",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.039,
      "pb": 8.2805,
      "evEbitdaTTM": 19.366
    },
    {
      "date": "2026-09-24",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.039,
      "pb": 8.2805,
      "evEbitdaTTM": 19.366
    },
    {
      "date": "2026-09-25",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.3753,
      "pb": 8.5327,
      "evEbitdaTTM": 19.9425
    },
    {
      "date": "2026-09-26",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.0412,
      "pb": 8.2821,
      "evEbitdaTTM": 19.3698
    },
    {
      "date": "2026-09-27",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.4805,
      "pb": 8.6116,
      "evEbitdaTTM": 20.1228
    },
    {
      "date": "2026-09-28",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.5503,
      "pb": 8.664,
      "evEbitdaTTM": 20.2425
    },
    {
      "date": "2026-09-29",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.5503,
      "pb": 8.664,
      "evEbitdaTTM": 20.2425
    },
    {
      "date": "2026-09-30",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.2863,
      "pb": 8.4659,
      "evEbitdaTTM": 19.7898
    },
    {
      "date": "2026-10-01",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.2518,
      "pb": 8.4401,
      "evEbitdaTTM": 19.7308
    },
    {
      "date": "2026-10-02",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.5222,
      "pb": 8.6429,
      "evEbitdaTTM": 20.1943
    },
    {
      "date": "2026-10-03",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.5913,
      "pb": 8.6947,
      "evEbitdaTTM": 20.3126
    },
    {
      "date": "2026-10-04",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.5624,
      "pb": 8.6731,
      "evEbitdaTTM": 20.2632
    },
    {
      "date": "2026-10-05",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.5624,
      "pb": 8.6731,
      "evEbitdaTTM": 20.2632
    },
    {
      "date": "2026-10-06",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.5807,
      "pb": 8.6868,
      "evEbitdaTTM": 20.2946
    },
    {
      "date": "2026-10-07",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.888,
      "pb": 8.9173,
      "evEbitdaTTM": 20.8213
    },
    {
      "date": "2026-10-08",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.8921,
      "pb": 8.9204,
      "evEbitdaTTM": 20.8283
    },
    {
      "date": "2026-10-09",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.793,
      "pb": 8.846,
      "evEbitdaTTM": 20.6584
    },
    {
      "date": "2026-10-10",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.793,
      "pb": 8.846,
      "evEbitdaTTM": 20.6584
    },
    {
      "date": "2026-10-11",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.7958,
      "pb": 8.8481,
      "evEbitdaTTM": 20.6632
    },
    {
      "date": "2026-10-12",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.9732,
      "pb": 8.9812,
      "evEbitdaTTM": 20.9674
    },
    {
      "date": "2026-10-13",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.9732,
      "pb": 8.9812,
      "evEbitdaTTM": 20.9674
    },
    {
      "date": "2026-10-14",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 12.0876,
      "pb": 9.067,
      "evEbitdaTTM": 21.1634
    },
    {
      "date": "2026-10-15",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 12.0876,
      "pb": 9.067,
      "evEbitdaTTM": 21.1634
    },
    {
      "date": "2026-10-16",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 12.16,
      "pb": 9.1213,
      "evEbitdaTTM": 21.2875
    },
    {
      "date": "2026-10-17",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.995,
      "pb": 8.9976,
      "evEbitdaTTM": 21.0047
    },
    {
      "date": "2026-10-18",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.995,
      "pb": 8.9976,
      "evEbitdaTTM": 21.0047
    },
    {
      "date": "2026-10-19",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.8385,
      "pb": 8.8802,
      "evEbitdaTTM": 20.7365
    },
    {
      "date": "2026-10-20",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.8385,
      "pb": 8.8802,
      "evEbitdaTTM": 20.7365
    },
    {
      "date": "2026-10-21",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.8385,
      "pb": 8.8802,
      "evEbitdaTTM": 20.7365
    },
    {
      "date": "2026-10-22",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.7803,
      "pb": 8.8366,
      "evEbitdaTTM": 20.6368
    },
    {
      "date": "2026-10-23",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.8459,
      "pb": 8.8857,
      "evEbitdaTTM": 20.7491
    },
    {
      "date": "2026-10-24",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.8518,
      "pb": 8.8902,
      "evEbitdaTTM": 20.7593
    },
    {
      "date": "2026-10-25",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.5886,
      "pb": 8.6927,
      "evEbitdaTTM": 20.3081
    },
    {
      "date": "2026-10-26",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.5886,
      "pb": 8.6927,
      "evEbitdaTTM": 20.3081
    },
    {
      "date": "2026-10-27",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.7383,
      "pb": 8.805,
      "evEbitdaTTM": 20.5647
    },
    {
      "date": "2026-10-28",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.7041,
      "pb": 8.7794,
      "evEbitdaTTM": 20.506
    },
    {
      "date": "2026-10-29",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.8773,
      "pb": 8.9093,
      "evEbitdaTTM": 20.803
    },
    {
      "date": "2026-10-30",
      "roeTTM": 33.22,
      "roicTTM": 26.5,
      "psTTM": 11.8936,
      "pb": 8.9215,
      "evEbitdaTTM": 20.831
    },
    {
      "date": "2026-10-31",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.5499,
      "pb": 8.5044,
      "evEbitdaTTM": 20.4184
    },
    {
      "date": "2026-11-01",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.1893,
      "pb": 8.2389,
      "evEbitdaTTM": 19.7944
    },
    {
      "date": "2026-11-02",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.1874,
      "pb": 8.2375,
      "evEbitdaTTM": 19.7911
    },
    {
      "date": "2026-11-03",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.1874,
      "pb": 8.2375,
      "evEbitdaTTM": 19.7911
    },
    {
      "date": "2026-11-04",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.1874,
      "pb": 8.2375,
      "evEbitdaTTM": 19.7911
    },
    {
      "date": "2026-11-05",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.8703,
      "pb": 8.004,
      "evEbitdaTTM": 19.2424
    },
    {
      "date": "2026-11-06",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.1676,
      "pb": 8.223,
      "evEbitdaTTM": 19.757
    },
    {
      "date": "2026-11-07",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.9138,
      "pb": 8.7724,
      "evEbitdaTTM": 21.0483
    },
    {
      "date": "2026-11-08",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.4879,
      "pb": 8.4588,
      "evEbitdaTTM": 20.3112
    },
    {
      "date": "2026-11-09",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.3738,
      "pb": 8.3748,
      "evEbitdaTTM": 20.1138
    },
    {
      "date": "2026-11-10",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.3738,
      "pb": 8.3748,
      "evEbitdaTTM": 20.1138
    },
    {
      "date": "2026-11-11",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.3738,
      "pb": 8.3748,
      "evEbitdaTTM": 20.1138
    },
    {
      "date": "2026-11-12",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.6862,
      "pb": 8.6048,
      "evEbitdaTTM": 20.6543
    },
    {
      "date": "2026-11-13",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.6862,
      "pb": 8.6048,
      "evEbitdaTTM": 20.6543
    },
    {
      "date": "2026-11-14",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.1705,
      "pb": 8.2251,
      "evEbitdaTTM": 19.762
    },
    {
      "date": "2026-11-15",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.2107,
      "pb": 8.2547,
      "evEbitdaTTM": 19.8315
    },
    {
      "date": "2026-11-16",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.2296,
      "pb": 8.2686,
      "evEbitdaTTM": 19.8642
    },
    {
      "date": "2026-11-17",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.2296,
      "pb": 8.2686,
      "evEbitdaTTM": 19.8642
    },
    {
      "date": "2026-11-18",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.2296,
      "pb": 8.2686,
      "evEbitdaTTM": 19.8642
    },
    {
      "date": "2026-11-19",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 11.1033,
      "pb": 8.1756,
      "evEbitdaTTM": 19.6457
    },
    {
      "date": "2026-11-20",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.8515,
      "pb": 7.9901,
      "evEbitdaTTM": 19.2098
    },
    {
      "date": "2026-11-21",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.8744,
      "pb": 8.007,
      "evEbitdaTTM": 19.2495
    },
    {
      "date": "2026-11-22",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.6813,
      "pb": 7.8648,
      "evEbitdaTTM": 18.9153
    },
    {
      "date": "2026-11-23",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.6813,
      "pb": 7.8648,
      "evEbitdaTTM": 18.9153
    },
    {
      "date": "2026-11-24",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.3859,
      "pb": 7.6473,
      "evEbitdaTTM": 18.4041
    },
    {
      "date": "2026-11-25",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.3859,
      "pb": 7.6473,
      "evEbitdaTTM": 18.4041
    },
    {
      "date": "2026-11-26",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.5569,
      "pb": 7.7733,
      "evEbitdaTTM": 18.7001
    },
    {
      "date": "2026-11-27",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.6348,
      "pb": 7.8306,
      "evEbitdaTTM": 18.8348
    },
    {
      "date": "2026-11-28",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.6348,
      "pb": 7.8306,
      "evEbitdaTTM": 18.8348
    },
    {
      "date": "2026-11-29",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.5019,
      "pb": 7.7327,
      "evEbitdaTTM": 18.6048
    },
    {
      "date": "2026-11-30",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.5644,
      "pb": 7.7788,
      "evEbitdaTTM": 18.7131
    },
    {
      "date": "2026-12-01",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.5644,
      "pb": 7.7788,
      "evEbitdaTTM": 18.7131
    },
    {
      "date": "2026-12-02",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.5644,
      "pb": 7.7788,
      "evEbitdaTTM": 18.7131
    },
    {
      "date": "2026-12-03",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.4433,
      "pb": 7.6896,
      "evEbitdaTTM": 18.5035
    },
    {
      "date": "2026-12-04",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.1917,
      "pb": 7.5043,
      "evEbitdaTTM": 18.068
    },
    {
      "date": "2026-12-05",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.2148,
      "pb": 7.5214,
      "evEbitdaTTM": 18.1081
    },
    {
      "date": "2026-12-06",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.0127,
      "pb": 7.3725,
      "evEbitdaTTM": 17.7582
    },
    {
      "date": "2026-12-07",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.6459,
      "pb": 7.1025,
      "evEbitdaTTM": 17.1235
    },
    {
      "date": "2026-12-08",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.6459,
      "pb": 7.1025,
      "evEbitdaTTM": 17.1235
    },
    {
      "date": "2026-12-09",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.6459,
      "pb": 7.1025,
      "evEbitdaTTM": 17.1235
    },
    {
      "date": "2026-12-10",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.8296,
      "pb": 7.2378,
      "evEbitdaTTM": 17.4414
    },
    {
      "date": "2026-12-11",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.2221,
      "pb": 7.5267,
      "evEbitdaTTM": 18.1207
    },
    {
      "date": "2026-12-12",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.8151,
      "pb": 7.227,
      "evEbitdaTTM": 17.4162
    },
    {
      "date": "2026-12-13",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.4659,
      "pb": 6.9699,
      "evEbitdaTTM": 16.8119
    },
    {
      "date": "2026-12-14",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.4297,
      "pb": 6.9432,
      "evEbitdaTTM": 16.7492
    },
    {
      "date": "2026-12-15",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.4297,
      "pb": 6.9432,
      "evEbitdaTTM": 16.7492
    },
    {
      "date": "2026-12-16",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.4297,
      "pb": 6.9432,
      "evEbitdaTTM": 16.7492
    },
    {
      "date": "2026-12-17",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.1784,
      "pb": 6.7583,
      "evEbitdaTTM": 16.3145
    },
    {
      "date": "2026-12-18",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.0517,
      "pb": 6.665,
      "evEbitdaTTM": 16.0952
    },
    {
      "date": "2026-12-19",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.052,
      "pb": 6.6651,
      "evEbitdaTTM": 16.0956
    },
    {
      "date": "2026-12-20",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.4144,
      "pb": 6.932,
      "evEbitdaTTM": 16.7229
    },
    {
      "date": "2026-12-21",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.692,
      "pb": 7.1364,
      "evEbitdaTTM": 17.2033
    },
    {
      "date": "2026-12-22",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.692,
      "pb": 7.1364,
      "evEbitdaTTM": 17.2033
    },
    {
      "date": "2026-12-23",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.692,
      "pb": 7.1364,
      "evEbitdaTTM": 17.2033
    },
    {
      "date": "2026-12-24",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.8337,
      "pb": 7.2408,
      "evEbitdaTTM": 17.4485
    },
    {
      "date": "2026-12-25",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.8369,
      "pb": 7.2431,
      "evEbitdaTTM": 17.4541
    },
    {
      "date": "2026-12-26",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.8648,
      "pb": 7.2636,
      "evEbitdaTTM": 17.5023
    },
    {
      "date": "2026-12-27",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.0024,
      "pb": 7.365,
      "evEbitdaTTM": 17.7404
    },
    {
      "date": "2026-12-28",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.0024,
      "pb": 7.365,
      "evEbitdaTTM": 17.7404
    },
    {
      "date": "2026-12-29",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.0024,
      "pb": 7.365,
      "evEbitdaTTM": 17.7404
    },
    {
      "date": "2026-12-30",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 10.0024,
      "pb": 7.365,
      "evEbitdaTTM": 17.7404
    },
    {
      "date": "2026-12-31",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.9402,
      "pb": 7.3192,
      "evEbitdaTTM": 17.6329
    },
    {
      "date": "2027-01-01",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.8997,
      "pb": 7.2894,
      "evEbitdaTTM": 17.5627
    },
    {
      "date": "2027-01-02",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.8997,
      "pb": 7.2894,
      "evEbitdaTTM": 17.5627
    },
    {
      "date": "2027-01-03",
      "roeTTM": 33.21,
      "roicTTM": 26.72,
      "psTTM": 9.9068,
      "pb": 7.2946,
      "evEbitdaTTM": 17.575
    }
  ],
  "GOOGL": [
    {
      "date": "2026-09-02",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4805,
      "pb": 6.5998,
      "evEbitdaTTM": 27.263
    },
    {
      "date": "2026-09-03",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4805,
      "pb": 6.5998,
      "evEbitdaTTM": 27.263
    },
    {
      "date": "2026-09-04",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4805,
      "pb": 6.5998,
      "evEbitdaTTM": 27.263
    },
    {
      "date": "2026-09-05",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.401,
      "pb": 6.5444,
      "evEbitdaTTM": 27.0365
    },
    {
      "date": "2026-09-06",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.401,
      "pb": 6.5444,
      "evEbitdaTTM": 27.0365
    },
    {
      "date": "2026-09-07",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.2839,
      "pb": 6.4629,
      "evEbitdaTTM": 26.7031
    },
    {
      "date": "2026-09-08",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.2839,
      "pb": 6.4629,
      "evEbitdaTTM": 26.7031
    },
    {
      "date": "2026-09-09",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.2839,
      "pb": 6.4629,
      "evEbitdaTTM": 26.7031
    },
    {
      "date": "2026-09-10",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.2839,
      "pb": 6.4629,
      "evEbitdaTTM": 26.7031
    },
    {
      "date": "2026-09-11",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.0754,
      "pb": 6.3178,
      "evEbitdaTTM": 26.1095
    },
    {
      "date": "2026-09-12",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.3417,
      "pb": 6.5032,
      "evEbitdaTTM": 26.8679
    },
    {
      "date": "2026-09-13",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.3417,
      "pb": 6.5032,
      "evEbitdaTTM": 26.8679
    },
    {
      "date": "2026-09-14",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.285,
      "pb": 6.4637,
      "evEbitdaTTM": 26.7062
    },
    {
      "date": "2026-09-15",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.285,
      "pb": 6.4637,
      "evEbitdaTTM": 26.7062
    },
    {
      "date": "2026-09-16",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.285,
      "pb": 6.4637,
      "evEbitdaTTM": 26.7062
    },
    {
      "date": "2026-09-17",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4627,
      "pb": 6.5874,
      "evEbitdaTTM": 27.2123
    },
    {
      "date": "2026-09-18",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4627,
      "pb": 6.5874,
      "evEbitdaTTM": 27.2123
    },
    {
      "date": "2026-09-19",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4627,
      "pb": 6.5874,
      "evEbitdaTTM": 27.2123
    },
    {
      "date": "2026-09-20",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.5272,
      "pb": 6.6323,
      "evEbitdaTTM": 27.3958
    },
    {
      "date": "2026-09-21",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.5878,
      "pb": 6.6745,
      "evEbitdaTTM": 27.5684
    },
    {
      "date": "2026-09-22",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.5878,
      "pb": 6.6745,
      "evEbitdaTTM": 27.5684
    },
    {
      "date": "2026-09-23",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.7732,
      "pb": 6.8036,
      "evEbitdaTTM": 28.0963
    },
    {
      "date": "2026-09-24",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.7732,
      "pb": 6.8036,
      "evEbitdaTTM": 28.0963
    },
    {
      "date": "2026-09-25",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.29,
      "pb": 6.4672,
      "evEbitdaTTM": 26.7204
    },
    {
      "date": "2026-09-26",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.3563,
      "pb": 6.5133,
      "evEbitdaTTM": 26.9092
    },
    {
      "date": "2026-09-27",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4397,
      "pb": 6.5714,
      "evEbitdaTTM": 27.1467
    },
    {
      "date": "2026-09-28",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4336,
      "pb": 6.5672,
      "evEbitdaTTM": 27.1295
    },
    {
      "date": "2026-09-29",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4336,
      "pb": 6.5672,
      "evEbitdaTTM": 27.1295
    },
    {
      "date": "2026-09-30",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4013,
      "pb": 6.5446,
      "evEbitdaTTM": 27.0373
    },
    {
      "date": "2026-10-01",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.2992,
      "pb": 6.4736,
      "evEbitdaTTM": 26.7468
    },
    {
      "date": "2026-10-02",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.5993,
      "pb": 6.6825,
      "evEbitdaTTM": 27.6012
    },
    {
      "date": "2026-10-03",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.3076,
      "pb": 6.4794,
      "evEbitdaTTM": 26.7706
    },
    {
      "date": "2026-10-04",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4221,
      "pb": 6.5592,
      "evEbitdaTTM": 27.0967
    },
    {
      "date": "2026-10-05",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4221,
      "pb": 6.5592,
      "evEbitdaTTM": 27.0967
    },
    {
      "date": "2026-10-06",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.4221,
      "pb": 6.5592,
      "evEbitdaTTM": 27.0967
    },
    {
      "date": "2026-10-07",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.5148,
      "pb": 6.6237,
      "evEbitdaTTM": 27.3607
    },
    {
      "date": "2026-10-08",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.5213,
      "pb": 6.6282,
      "evEbitdaTTM": 27.379
    },
    {
      "date": "2026-10-09",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.5351,
      "pb": 6.6378,
      "evEbitdaTTM": 27.4184
    },
    {
      "date": "2026-10-10",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.5351,
      "pb": 6.6378,
      "evEbitdaTTM": 27.4184
    },
    {
      "date": "2026-10-11",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.6577,
      "pb": 6.7232,
      "evEbitdaTTM": 27.7675
    },
    {
      "date": "2026-10-12",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.6459,
      "pb": 6.715,
      "evEbitdaTTM": 27.734
    },
    {
      "date": "2026-10-13",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.6459,
      "pb": 6.715,
      "evEbitdaTTM": 27.734
    },
    {
      "date": "2026-10-14",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.6678,
      "pb": 6.7302,
      "evEbitdaTTM": 27.7963
    },
    {
      "date": "2026-10-15",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.6678,
      "pb": 6.7302,
      "evEbitdaTTM": 27.7963
    },
    {
      "date": "2026-10-16",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.554,
      "pb": 6.651,
      "evEbitdaTTM": 27.4723
    },
    {
      "date": "2026-10-17",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.6136,
      "pb": 6.6924,
      "evEbitdaTTM": 27.6418
    },
    {
      "date": "2026-10-18",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.6136,
      "pb": 6.6924,
      "evEbitdaTTM": 27.6418
    },
    {
      "date": "2026-10-19",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.3423,
      "pb": 6.5036,
      "evEbitdaTTM": 26.8694
    },
    {
      "date": "2026-10-20",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.3423,
      "pb": 6.5036,
      "evEbitdaTTM": 26.8694
    },
    {
      "date": "2026-10-21",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.3423,
      "pb": 6.5036,
      "evEbitdaTTM": 26.8694
    },
    {
      "date": "2026-10-22",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.3593,
      "pb": 6.5154,
      "evEbitdaTTM": 26.9178
    },
    {
      "date": "2026-10-23",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 9.1778,
      "pb": 6.3891,
      "evEbitdaTTM": 26.4011
    },
    {
      "date": "2026-10-24",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 8.9402,
      "pb": 6.2237,
      "evEbitdaTTM": 25.7245
    },
    {
      "date": "2026-10-25",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 8.8439,
      "pb": 6.1566,
      "evEbitdaTTM": 25.4504
    },
    {
      "date": "2026-10-26",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 8.8439,
      "pb": 6.1566,
      "evEbitdaTTM": 25.4504
    },
    {
      "date": "2026-10-27",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 8.7833,
      "pb": 6.1144,
      "evEbitdaTTM": 25.2778
    },
    {
      "date": "2026-10-28",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 8.7251,
      "pb": 6.0739,
      "evEbitdaTTM": 25.1122
    },
    {
      "date": "2026-10-29",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 8.8343,
      "pb": 6.1499,
      "evEbitdaTTM": 25.423
    },
    {
      "date": "2026-10-30",
      "roeTTM": 50.839999999999996,
      "roicTTM": 44.84,
      "psTTM": 8.9171,
      "pb": 6.2076,
      "evEbitdaTTM": 25.6589
    },
    {
      "date": "2026-10-31",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.3461,
      "pb": 5.1077,
      "evEbitdaTTM": 21.1903
    },
    {
      "date": "2026-11-01",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.2469,
      "pb": 5.0388,
      "evEbitdaTTM": 20.9098
    },
    {
      "date": "2026-11-02",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.2648,
      "pb": 5.0512,
      "evEbitdaTTM": 20.9604
    },
    {
      "date": "2026-11-03",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.2648,
      "pb": 5.0512,
      "evEbitdaTTM": 20.9604
    },
    {
      "date": "2026-11-04",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.371,
      "pb": 5.125,
      "evEbitdaTTM": 21.2606
    },
    {
      "date": "2026-11-05",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.3151,
      "pb": 5.0862,
      "evEbitdaTTM": 21.1026
    },
    {
      "date": "2026-11-06",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.6156,
      "pb": 5.2951,
      "evEbitdaTTM": 21.9526
    },
    {
      "date": "2026-11-07",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.6156,
      "pb": 5.2951,
      "evEbitdaTTM": 21.9526
    },
    {
      "date": "2026-11-08",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4494,
      "pb": 5.1795,
      "evEbitdaTTM": 21.4824
    },
    {
      "date": "2026-11-09",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4318,
      "pb": 5.1673,
      "evEbitdaTTM": 21.4326
    },
    {
      "date": "2026-11-10",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4217,
      "pb": 5.1603,
      "evEbitdaTTM": 21.4041
    },
    {
      "date": "2026-11-11",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.5853,
      "pb": 5.2741,
      "evEbitdaTTM": 21.867
    },
    {
      "date": "2026-11-12",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4699,
      "pb": 5.1938,
      "evEbitdaTTM": 21.5403
    },
    {
      "date": "2026-11-13",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4699,
      "pb": 5.1938,
      "evEbitdaTTM": 21.5403
    },
    {
      "date": "2026-11-14",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.8712,
      "pb": 5.4728,
      "evEbitdaTTM": 22.6755
    },
    {
      "date": "2026-11-15",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.7055,
      "pb": 5.3576,
      "evEbitdaTTM": 22.2069
    },
    {
      "date": "2026-11-16",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.7186,
      "pb": 5.3667,
      "evEbitdaTTM": 22.2438
    },
    {
      "date": "2026-11-17",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.7186,
      "pb": 5.3667,
      "evEbitdaTTM": 22.2438
    },
    {
      "date": "2026-11-18",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.7186,
      "pb": 5.3667,
      "evEbitdaTTM": 22.2438
    },
    {
      "date": "2026-11-19",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.364,
      "pb": 5.1202,
      "evEbitdaTTM": 21.241
    },
    {
      "date": "2026-11-20",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.3424,
      "pb": 5.1051,
      "evEbitdaTTM": 21.1798
    },
    {
      "date": "2026-11-21",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.3854,
      "pb": 5.1351,
      "evEbitdaTTM": 21.3016
    },
    {
      "date": "2026-11-22",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.1236,
      "pb": 4.953,
      "evEbitdaTTM": 20.5609
    },
    {
      "date": "2026-11-23",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.1236,
      "pb": 4.953,
      "evEbitdaTTM": 20.5609
    },
    {
      "date": "2026-11-24",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 6.9079,
      "pb": 4.803,
      "evEbitdaTTM": 19.9508
    },
    {
      "date": "2026-11-25",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.396,
      "pb": 5.1424,
      "evEbitdaTTM": 21.3315
    },
    {
      "date": "2026-11-26",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.2866,
      "pb": 5.0664,
      "evEbitdaTTM": 21.0221
    },
    {
      "date": "2026-11-27",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.0596,
      "pb": 4.9085,
      "evEbitdaTTM": 20.38
    },
    {
      "date": "2026-11-28",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.0596,
      "pb": 4.9085,
      "evEbitdaTTM": 20.38
    },
    {
      "date": "2026-11-29",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.1269,
      "pb": 4.9553,
      "evEbitdaTTM": 20.5705
    },
    {
      "date": "2026-11-30",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.1755,
      "pb": 4.9891,
      "evEbitdaTTM": 20.7078
    },
    {
      "date": "2026-12-01",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.1755,
      "pb": 4.9891,
      "evEbitdaTTM": 20.7078
    },
    {
      "date": "2026-12-02",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.6063,
      "pb": 5.2887,
      "evEbitdaTTM": 21.9264
    },
    {
      "date": "2026-12-03",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.8211,
      "pb": 5.438,
      "evEbitdaTTM": 22.5338
    },
    {
      "date": "2026-12-04",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.6664,
      "pb": 5.3304,
      "evEbitdaTTM": 22.0961
    },
    {
      "date": "2026-12-05",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.6126,
      "pb": 5.293,
      "evEbitdaTTM": 21.9441
    },
    {
      "date": "2026-12-06",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4825,
      "pb": 5.2026,
      "evEbitdaTTM": 21.5761
    },
    {
      "date": "2026-12-07",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4477,
      "pb": 5.1783,
      "evEbitdaTTM": 21.4776
    },
    {
      "date": "2026-12-08",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4477,
      "pb": 5.1783,
      "evEbitdaTTM": 21.4776
    },
    {
      "date": "2026-12-09",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.55,
      "pb": 5.2495,
      "evEbitdaTTM": 21.7669
    },
    {
      "date": "2026-12-10",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4884,
      "pb": 5.2067,
      "evEbitdaTTM": 21.5927
    },
    {
      "date": "2026-12-11",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.3279,
      "pb": 5.0951,
      "evEbitdaTTM": 21.1388
    },
    {
      "date": "2026-12-12",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.1353,
      "pb": 4.9612,
      "evEbitdaTTM": 20.5941
    },
    {
      "date": "2026-12-13",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.0069,
      "pb": 4.8719,
      "evEbitdaTTM": 20.2309
    },
    {
      "date": "2026-12-14",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.016,
      "pb": 4.8782,
      "evEbitdaTTM": 20.2568
    },
    {
      "date": "2026-12-15",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.016,
      "pb": 4.8782,
      "evEbitdaTTM": 20.2568
    },
    {
      "date": "2026-12-16",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.0267,
      "pb": 4.8857,
      "evEbitdaTTM": 20.287
    },
    {
      "date": "2026-12-17",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.0267,
      "pb": 4.8857,
      "evEbitdaTTM": 20.287
    },
    {
      "date": "2026-12-18",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 6.8815,
      "pb": 4.7847,
      "evEbitdaTTM": 19.8763
    },
    {
      "date": "2026-12-19",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.2467,
      "pb": 5.0386,
      "evEbitdaTTM": 20.9093
    },
    {
      "date": "2026-12-20",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.3733,
      "pb": 5.1266,
      "evEbitdaTTM": 21.2672
    },
    {
      "date": "2026-12-21",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.372,
      "pb": 5.1257,
      "evEbitdaTTM": 21.2636
    },
    {
      "date": "2026-12-22",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.372,
      "pb": 5.1257,
      "evEbitdaTTM": 21.2636
    },
    {
      "date": "2026-12-23",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.372,
      "pb": 5.1257,
      "evEbitdaTTM": 21.2636
    },
    {
      "date": "2026-12-24",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.5067,
      "pb": 5.2194,
      "evEbitdaTTM": 21.6444
    },
    {
      "date": "2026-12-25",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.5333,
      "pb": 5.2379,
      "evEbitdaTTM": 21.7197
    },
    {
      "date": "2026-12-26",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.6345,
      "pb": 5.3083,
      "evEbitdaTTM": 22.0061
    },
    {
      "date": "2026-12-27",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.6439,
      "pb": 5.3148,
      "evEbitdaTTM": 22.0327
    },
    {
      "date": "2026-12-28",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.6439,
      "pb": 5.3148,
      "evEbitdaTTM": 22.0327
    },
    {
      "date": "2026-12-29",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.6439,
      "pb": 5.3148,
      "evEbitdaTTM": 22.0327
    },
    {
      "date": "2026-12-30",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.557,
      "pb": 5.2544,
      "evEbitdaTTM": 21.7869
    },
    {
      "date": "2026-12-31",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.4823,
      "pb": 5.2024,
      "evEbitdaTTM": 21.5754
    },
    {
      "date": "2027-01-01",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.3556,
      "pb": 5.1143,
      "evEbitdaTTM": 21.2171
    },
    {
      "date": "2027-01-02",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.3556,
      "pb": 5.1143,
      "evEbitdaTTM": 21.2171
    },
    {
      "date": "2027-01-03",
      "roeTTM": 42.620000000000005,
      "roicTTM": 36.65,
      "psTTM": 7.2627,
      "pb": 5.0497,
      "evEbitdaTTM": 20.9543
    }
  ],
  "AMZN": [
    {
      "date": "2026-09-02",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.6868,
      "pb": 5.1843,
      "evEbitdaTTM": 17.387
    },
    {
      "date": "2026-09-03",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.6868,
      "pb": 5.1843,
      "evEbitdaTTM": 17.387
    },
    {
      "date": "2026-09-04",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.6868,
      "pb": 5.1843,
      "evEbitdaTTM": 17.387
    },
    {
      "date": "2026-09-05",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5457,
      "pb": 4.9858,
      "evEbitdaTTM": 16.7389
    },
    {
      "date": "2026-09-06",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5457,
      "pb": 4.9858,
      "evEbitdaTTM": 16.7389
    },
    {
      "date": "2026-09-07",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5947,
      "pb": 5.0549,
      "evEbitdaTTM": 16.9643
    },
    {
      "date": "2026-09-08",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5947,
      "pb": 5.0549,
      "evEbitdaTTM": 16.9643
    },
    {
      "date": "2026-09-09",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5947,
      "pb": 5.0549,
      "evEbitdaTTM": 16.9643
    },
    {
      "date": "2026-09-10",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5947,
      "pb": 5.0549,
      "evEbitdaTTM": 16.9643
    },
    {
      "date": "2026-09-11",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5077,
      "pb": 4.9325,
      "evEbitdaTTM": 16.5645
    },
    {
      "date": "2026-09-12",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5027,
      "pb": 4.9254,
      "evEbitdaTTM": 16.5416
    },
    {
      "date": "2026-09-13",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5027,
      "pb": 4.9254,
      "evEbitdaTTM": 16.5416
    },
    {
      "date": "2026-09-14",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5707,
      "pb": 5.021,
      "evEbitdaTTM": 16.8538
    },
    {
      "date": "2026-09-15",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5707,
      "pb": 5.021,
      "evEbitdaTTM": 16.8538
    },
    {
      "date": "2026-09-16",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5455,
      "pb": 4.9857,
      "evEbitdaTTM": 16.7382
    },
    {
      "date": "2026-09-17",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.464,
      "pb": 4.8711,
      "evEbitdaTTM": 16.364
    },
    {
      "date": "2026-09-18",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4426,
      "pb": 4.841,
      "evEbitdaTTM": 16.2657
    },
    {
      "date": "2026-09-19",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4426,
      "pb": 4.841,
      "evEbitdaTTM": 16.2657
    },
    {
      "date": "2026-09-20",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4918,
      "pb": 4.9102,
      "evEbitdaTTM": 16.4917
    },
    {
      "date": "2026-09-21",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.528,
      "pb": 4.961,
      "evEbitdaTTM": 16.6578
    },
    {
      "date": "2026-09-22",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.528,
      "pb": 4.961,
      "evEbitdaTTM": 16.6578
    },
    {
      "date": "2026-09-23",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5536,
      "pb": 4.997,
      "evEbitdaTTM": 16.7753
    },
    {
      "date": "2026-09-24",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5536,
      "pb": 4.997,
      "evEbitdaTTM": 16.7753
    },
    {
      "date": "2026-09-25",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5457,
      "pb": 4.9858,
      "evEbitdaTTM": 16.7389
    },
    {
      "date": "2026-09-26",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.428,
      "pb": 4.8204,
      "evEbitdaTTM": 16.1986
    },
    {
      "date": "2026-09-27",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4525,
      "pb": 4.8548,
      "evEbitdaTTM": 16.3109
    },
    {
      "date": "2026-09-28",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4718,
      "pb": 4.882,
      "evEbitdaTTM": 16.3998
    },
    {
      "date": "2026-09-29",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4718,
      "pb": 4.882,
      "evEbitdaTTM": 16.3998
    },
    {
      "date": "2026-09-30",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4168,
      "pb": 4.8046,
      "evEbitdaTTM": 16.1469
    },
    {
      "date": "2026-10-01",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4225,
      "pb": 4.8127,
      "evEbitdaTTM": 16.1734
    },
    {
      "date": "2026-10-02",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4357,
      "pb": 4.8313,
      "evEbitdaTTM": 16.2341
    },
    {
      "date": "2026-10-03",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4639,
      "pb": 4.8709,
      "evEbitdaTTM": 16.3634
    },
    {
      "date": "2026-10-04",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5119,
      "pb": 4.9384,
      "evEbitdaTTM": 16.584
    },
    {
      "date": "2026-10-05",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5119,
      "pb": 4.9384,
      "evEbitdaTTM": 16.584
    },
    {
      "date": "2026-10-06",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4975,
      "pb": 4.9182,
      "evEbitdaTTM": 16.5179
    },
    {
      "date": "2026-10-07",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4909,
      "pb": 4.9089,
      "evEbitdaTTM": 16.4876
    },
    {
      "date": "2026-10-08",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4959,
      "pb": 4.9158,
      "evEbitdaTTM": 16.5103
    },
    {
      "date": "2026-10-09",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5258,
      "pb": 4.9579,
      "evEbitdaTTM": 16.6476
    },
    {
      "date": "2026-10-10",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5258,
      "pb": 4.9579,
      "evEbitdaTTM": 16.6476
    },
    {
      "date": "2026-10-11",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5329,
      "pb": 4.9679,
      "evEbitdaTTM": 16.6801
    },
    {
      "date": "2026-10-12",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.6493,
      "pb": 5.1315,
      "evEbitdaTTM": 17.2146
    },
    {
      "date": "2026-10-13",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.6493,
      "pb": 5.1315,
      "evEbitdaTTM": 17.2146
    },
    {
      "date": "2026-10-14",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.6493,
      "pb": 5.1315,
      "evEbitdaTTM": 17.2146
    },
    {
      "date": "2026-10-15",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.6493,
      "pb": 5.1315,
      "evEbitdaTTM": 17.2146
    },
    {
      "date": "2026-10-16",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.606,
      "pb": 5.0707,
      "evEbitdaTTM": 17.016
    },
    {
      "date": "2026-10-17",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5331,
      "pb": 4.9683,
      "evEbitdaTTM": 16.6814
    },
    {
      "date": "2026-10-18",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5331,
      "pb": 4.9683,
      "evEbitdaTTM": 16.6814
    },
    {
      "date": "2026-10-19",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4764,
      "pb": 4.8885,
      "evEbitdaTTM": 16.4209
    },
    {
      "date": "2026-10-20",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4764,
      "pb": 4.8885,
      "evEbitdaTTM": 16.4209
    },
    {
      "date": "2026-10-21",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4764,
      "pb": 4.8885,
      "evEbitdaTTM": 16.4209
    },
    {
      "date": "2026-10-22",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.6495,
      "pb": 5.1319,
      "evEbitdaTTM": 17.2159
    },
    {
      "date": "2026-10-23",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.627,
      "pb": 5.1002,
      "evEbitdaTTM": 17.1124
    },
    {
      "date": "2026-10-24",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.6484,
      "pb": 5.1304,
      "evEbitdaTTM": 17.2108
    },
    {
      "date": "2026-10-25",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.446,
      "pb": 4.8457,
      "evEbitdaTTM": 16.2811
    },
    {
      "date": "2026-10-26",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.446,
      "pb": 4.8457,
      "evEbitdaTTM": 16.2811
    },
    {
      "date": "2026-10-27",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4486,
      "pb": 4.8494,
      "evEbitdaTTM": 16.2931
    },
    {
      "date": "2026-10-28",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4408,
      "pb": 4.8384,
      "evEbitdaTTM": 16.2572
    },
    {
      "date": "2026-10-29",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4843,
      "pb": 4.8996,
      "evEbitdaTTM": 16.4573
    },
    {
      "date": "2026-10-30",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.5275,
      "pb": 4.9603,
      "evEbitdaTTM": 16.6555
    },
    {
      "date": "2026-10-31",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.4019,
      "pb": 4.7837,
      "evEbitdaTTM": 16.0786
    },
    {
      "date": "2026-11-01",
      "roeTTM": 30.5,
      "roicTTM": 24.19,
      "psTTM": 3.3901,
      "pb": 4.767,
      "evEbitdaTTM": 16.0243
    },
    {
      "date": "2026-11-02",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.251,
      "pb": 4.225,
      "evEbitdaTTM": 14.7499
    },
    {
      "date": "2026-11-03",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.251,
      "pb": 4.225,
      "evEbitdaTTM": 14.7499
    },
    {
      "date": "2026-11-04",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.251,
      "pb": 4.225,
      "evEbitdaTTM": 14.7499
    },
    {
      "date": "2026-11-05",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.3306,
      "pb": 4.3286,
      "evEbitdaTTM": 15.0957
    },
    {
      "date": "2026-11-06",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.3992,
      "pb": 4.4178,
      "evEbitdaTTM": 15.3935
    },
    {
      "date": "2026-11-07",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6072,
      "pb": 4.6881,
      "evEbitdaTTM": 16.2964
    },
    {
      "date": "2026-11-08",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.5283,
      "pb": 4.5855,
      "evEbitdaTTM": 15.9539
    },
    {
      "date": "2026-11-09",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.516,
      "pb": 4.5695,
      "evEbitdaTTM": 15.9003
    },
    {
      "date": "2026-11-10",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.516,
      "pb": 4.5695,
      "evEbitdaTTM": 15.9003
    },
    {
      "date": "2026-11-11",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.516,
      "pb": 4.5695,
      "evEbitdaTTM": 15.9003
    },
    {
      "date": "2026-11-12",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6195,
      "pb": 4.704,
      "evEbitdaTTM": 16.3494
    },
    {
      "date": "2026-11-13",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6195,
      "pb": 4.704,
      "evEbitdaTTM": 16.3494
    },
    {
      "date": "2026-11-14",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6091,
      "pb": 4.6906,
      "evEbitdaTTM": 16.3047
    },
    {
      "date": "2026-11-15",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6264,
      "pb": 4.7129,
      "evEbitdaTTM": 16.3794
    },
    {
      "date": "2026-11-16",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6158,
      "pb": 4.6992,
      "evEbitdaTTM": 16.3335
    },
    {
      "date": "2026-11-17",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6158,
      "pb": 4.6992,
      "evEbitdaTTM": 16.3335
    },
    {
      "date": "2026-11-18",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6158,
      "pb": 4.6992,
      "evEbitdaTTM": 16.3335
    },
    {
      "date": "2026-11-19",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.495,
      "pb": 4.5422,
      "evEbitdaTTM": 15.8091
    },
    {
      "date": "2026-11-20",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4969,
      "pb": 4.5446,
      "evEbitdaTTM": 15.8173
    },
    {
      "date": "2026-11-21",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6304,
      "pb": 4.7182,
      "evEbitdaTTM": 16.3971
    },
    {
      "date": "2026-11-22",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4898,
      "pb": 4.5355,
      "evEbitdaTTM": 15.7867
    },
    {
      "date": "2026-11-23",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4898,
      "pb": 4.5355,
      "evEbitdaTTM": 15.7867
    },
    {
      "date": "2026-11-24",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.3468,
      "pb": 4.3496,
      "evEbitdaTTM": 15.1658
    },
    {
      "date": "2026-11-25",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.3468,
      "pb": 4.3496,
      "evEbitdaTTM": 15.1658
    },
    {
      "date": "2026-11-26",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.463,
      "pb": 4.5006,
      "evEbitdaTTM": 15.6702
    },
    {
      "date": "2026-11-27",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4209,
      "pb": 4.446,
      "evEbitdaTTM": 15.4877
    },
    {
      "date": "2026-11-28",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4209,
      "pb": 4.446,
      "evEbitdaTTM": 15.4877
    },
    {
      "date": "2026-11-29",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.3144,
      "pb": 4.3074,
      "evEbitdaTTM": 15.0251
    },
    {
      "date": "2026-11-30",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4458,
      "pb": 4.4782,
      "evEbitdaTTM": 15.5954
    },
    {
      "date": "2026-12-01",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4458,
      "pb": 4.4782,
      "evEbitdaTTM": 15.5954
    },
    {
      "date": "2026-12-02",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4458,
      "pb": 4.4782,
      "evEbitdaTTM": 15.5954
    },
    {
      "date": "2026-12-03",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.5084,
      "pb": 4.5596,
      "evEbitdaTTM": 15.8673
    },
    {
      "date": "2026-12-04",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.5591,
      "pb": 4.6255,
      "evEbitdaTTM": 16.0875
    },
    {
      "date": "2026-12-05",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.559,
      "pb": 4.6254,
      "evEbitdaTTM": 16.0869
    },
    {
      "date": "2026-12-06",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.5089,
      "pb": 4.5603,
      "evEbitdaTTM": 15.8697
    },
    {
      "date": "2026-12-07",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4512,
      "pb": 4.4853,
      "evEbitdaTTM": 15.619
    },
    {
      "date": "2026-12-08",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4512,
      "pb": 4.4853,
      "evEbitdaTTM": 15.619
    },
    {
      "date": "2026-12-09",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4512,
      "pb": 4.4853,
      "evEbitdaTTM": 15.619
    },
    {
      "date": "2026-12-10",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4612,
      "pb": 4.4983,
      "evEbitdaTTM": 15.6625
    },
    {
      "date": "2026-12-11",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.5178,
      "pb": 4.5718,
      "evEbitdaTTM": 15.908
    },
    {
      "date": "2026-12-12",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4923,
      "pb": 4.5387,
      "evEbitdaTTM": 15.7973
    },
    {
      "date": "2026-12-13",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.3884,
      "pb": 4.4037,
      "evEbitdaTTM": 15.3465
    },
    {
      "date": "2026-12-14",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4223,
      "pb": 4.4477,
      "evEbitdaTTM": 15.4936
    },
    {
      "date": "2026-12-15",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4223,
      "pb": 4.4477,
      "evEbitdaTTM": 15.4936
    },
    {
      "date": "2026-12-16",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4223,
      "pb": 4.4477,
      "evEbitdaTTM": 15.4936
    },
    {
      "date": "2026-12-17",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4344,
      "pb": 4.4634,
      "evEbitdaTTM": 15.5459
    },
    {
      "date": "2026-12-18",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.4017,
      "pb": 4.4209,
      "evEbitdaTTM": 15.4041
    },
    {
      "date": "2026-12-19",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.3938,
      "pb": 4.4107,
      "evEbitdaTTM": 15.37
    },
    {
      "date": "2026-12-20",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.5178,
      "pb": 4.5718,
      "evEbitdaTTM": 15.908
    },
    {
      "date": "2026-12-21",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.5849,
      "pb": 4.659,
      "evEbitdaTTM": 16.1993
    },
    {
      "date": "2026-12-22",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.5849,
      "pb": 4.659,
      "evEbitdaTTM": 16.1993
    },
    {
      "date": "2026-12-23",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.5849,
      "pb": 4.659,
      "evEbitdaTTM": 16.1993
    },
    {
      "date": "2026-12-24",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6559,
      "pb": 4.7514,
      "evEbitdaTTM": 16.5077
    },
    {
      "date": "2026-12-25",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.6995,
      "pb": 4.8079,
      "evEbitdaTTM": 16.6966
    },
    {
      "date": "2026-12-26",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.705,
      "pb": 4.8152,
      "evEbitdaTTM": 16.7208
    },
    {
      "date": "2026-12-27",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.7182,
      "pb": 4.8322,
      "evEbitdaTTM": 16.7779
    },
    {
      "date": "2026-12-28",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.7182,
      "pb": 4.8322,
      "evEbitdaTTM": 16.7779
    },
    {
      "date": "2026-12-29",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.7182,
      "pb": 4.8322,
      "evEbitdaTTM": 16.7779
    },
    {
      "date": "2026-12-30",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.7182,
      "pb": 4.8322,
      "evEbitdaTTM": 16.7779
    },
    {
      "date": "2026-12-31",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.7159,
      "pb": 4.8292,
      "evEbitdaTTM": 16.7679
    },
    {
      "date": "2027-01-01",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.7152,
      "pb": 4.8284,
      "evEbitdaTTM": 16.7649
    },
    {
      "date": "2027-01-02",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.7152,
      "pb": 4.8284,
      "evEbitdaTTM": 16.7649
    },
    {
      "date": "2027-01-03",
      "roeTTM": 26.71,
      "roicTTM": 20.9,
      "psTTM": 3.686,
      "pb": 4.7905,
      "evEbitdaTTM": 16.6384
    }
  ],
  "META": [
    {
      "date": "2026-09-02",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.6406,
      "pb": 5.8023,
      "evEbitdaTTM": 14.4442
    },
    {
      "date": "2026-09-03",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.6406,
      "pb": 5.8023,
      "evEbitdaTTM": 14.4442
    },
    {
      "date": "2026-09-04",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.6406,
      "pb": 5.8023,
      "evEbitdaTTM": 14.4442
    },
    {
      "date": "2026-09-05",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.6169,
      "pb": 5.7817,
      "evEbitdaTTM": 14.3949
    },
    {
      "date": "2026-09-06",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.6169,
      "pb": 5.7817,
      "evEbitdaTTM": 14.3949
    },
    {
      "date": "2026-09-07",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.8839,
      "pb": 6.0149,
      "evEbitdaTTM": 14.9506
    },
    {
      "date": "2026-09-08",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.8839,
      "pb": 6.0149,
      "evEbitdaTTM": 14.9506
    },
    {
      "date": "2026-09-09",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.8839,
      "pb": 6.0149,
      "evEbitdaTTM": 14.9506
    },
    {
      "date": "2026-09-10",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.8839,
      "pb": 6.0149,
      "evEbitdaTTM": 14.9506
    },
    {
      "date": "2026-09-11",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 6.8839,
      "pb": 6.0149,
      "evEbitdaTTM": 14.9506
    },
    {
      "date": "2026-09-12",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.192,
      "pb": 6.2842,
      "evEbitdaTTM": 15.5921
    },
    {
      "date": "2026-09-13",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.192,
      "pb": 6.2842,
      "evEbitdaTTM": 15.5921
    },
    {
      "date": "2026-09-14",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.2328,
      "pb": 6.3198,
      "evEbitdaTTM": 15.6769
    },
    {
      "date": "2026-09-15",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.2328,
      "pb": 6.3198,
      "evEbitdaTTM": 15.6769
    },
    {
      "date": "2026-09-16",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.2328,
      "pb": 6.3198,
      "evEbitdaTTM": 15.6769
    },
    {
      "date": "2026-09-17",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.2328,
      "pb": 6.3198,
      "evEbitdaTTM": 15.6769
    },
    {
      "date": "2026-09-18",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.2328,
      "pb": 6.3198,
      "evEbitdaTTM": 15.6769
    },
    {
      "date": "2026-09-19",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.2328,
      "pb": 6.3198,
      "evEbitdaTTM": 15.6769
    },
    {
      "date": "2026-09-20",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.5065,
      "pb": 6.559,
      "evEbitdaTTM": 16.2466
    },
    {
      "date": "2026-09-21",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.4306,
      "pb": 6.4926,
      "evEbitdaTTM": 16.0885
    },
    {
      "date": "2026-09-22",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.4306,
      "pb": 6.4926,
      "evEbitdaTTM": 16.0885
    },
    {
      "date": "2026-09-23",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.4247,
      "pb": 6.4875,
      "evEbitdaTTM": 16.0763
    },
    {
      "date": "2026-09-24",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.4247,
      "pb": 6.4875,
      "evEbitdaTTM": 16.0763
    },
    {
      "date": "2026-09-25",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.2213,
      "pb": 7.1835,
      "evEbitdaTTM": 17.7344
    },
    {
      "date": "2026-09-26",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.305,
      "pb": 7.2567,
      "evEbitdaTTM": 17.9087
    },
    {
      "date": "2026-09-27",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.6788,
      "pb": 7.5833,
      "evEbitdaTTM": 18.6868
    },
    {
      "date": "2026-09-28",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.3894,
      "pb": 7.3304,
      "evEbitdaTTM": 18.0844
    },
    {
      "date": "2026-09-29",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.3894,
      "pb": 7.3304,
      "evEbitdaTTM": 18.0844
    },
    {
      "date": "2026-09-30",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.3894,
      "pb": 7.3304,
      "evEbitdaTTM": 18.0844
    },
    {
      "date": "2026-10-01",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.9872,
      "pb": 6.9789,
      "evEbitdaTTM": 17.2471
    },
    {
      "date": "2026-10-02",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.2458,
      "pb": 7.2049,
      "evEbitdaTTM": 17.7854
    },
    {
      "date": "2026-10-03",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.0939,
      "pb": 7.0722,
      "evEbitdaTTM": 17.4692
    },
    {
      "date": "2026-10-04",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.1022,
      "pb": 7.0795,
      "evEbitdaTTM": 17.4866
    },
    {
      "date": "2026-10-05",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.1022,
      "pb": 7.0795,
      "evEbitdaTTM": 17.4866
    },
    {
      "date": "2026-10-06",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.1262,
      "pb": 7.1005,
      "evEbitdaTTM": 17.5366
    },
    {
      "date": "2026-10-07",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.1262,
      "pb": 7.1005,
      "evEbitdaTTM": 17.5366
    },
    {
      "date": "2026-10-08",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.2805,
      "pb": 7.2352,
      "evEbitdaTTM": 17.8576
    },
    {
      "date": "2026-10-09",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.2468,
      "pb": 7.2058,
      "evEbitdaTTM": 17.7875
    },
    {
      "date": "2026-10-10",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.2468,
      "pb": 7.2058,
      "evEbitdaTTM": 17.7875
    },
    {
      "date": "2026-10-11",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.046,
      "pb": 7.0303,
      "evEbitdaTTM": 17.3695
    },
    {
      "date": "2026-10-12",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.0212,
      "pb": 7.0087,
      "evEbitdaTTM": 17.318
    },
    {
      "date": "2026-10-13",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.0212,
      "pb": 7.0087,
      "evEbitdaTTM": 17.318
    },
    {
      "date": "2026-10-14",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.0212,
      "pb": 7.0087,
      "evEbitdaTTM": 17.318
    },
    {
      "date": "2026-10-15",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.0212,
      "pb": 7.0087,
      "evEbitdaTTM": 17.318
    },
    {
      "date": "2026-10-16",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.5104,
      "pb": 7.4361,
      "evEbitdaTTM": 18.3362
    },
    {
      "date": "2026-10-17",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.2318,
      "pb": 7.1927,
      "evEbitdaTTM": 17.7563
    },
    {
      "date": "2026-10-18",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 8.2227,
      "pb": 7.1847,
      "evEbitdaTTM": 17.7373
    },
    {
      "date": "2026-10-19",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.9169,
      "pb": 6.9176,
      "evEbitdaTTM": 17.1009
    },
    {
      "date": "2026-10-20",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.9169,
      "pb": 6.9176,
      "evEbitdaTTM": 17.1009
    },
    {
      "date": "2026-10-21",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.9169,
      "pb": 6.9176,
      "evEbitdaTTM": 17.1009
    },
    {
      "date": "2026-10-22",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.8735,
      "pb": 6.8797,
      "evEbitdaTTM": 17.0106
    },
    {
      "date": "2026-10-23",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.7486,
      "pb": 6.7705,
      "evEbitdaTTM": 16.7506
    },
    {
      "date": "2026-10-24",
      "roeTTM": 29.73,
      "roicTTM": 23.74,
      "psTTM": 7.7851,
      "pb": 6.8024,
      "evEbitdaTTM": 16.8266
    },
    {
      "date": "2026-10-25",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.8399,
      "pb": 6.067,
      "evEbitdaTTM": 16.5125
    },
    {
      "date": "2026-10-26",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.8399,
      "pb": 6.067,
      "evEbitdaTTM": 16.5125
    },
    {
      "date": "2026-10-27",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.7742,
      "pb": 6.0087,
      "evEbitdaTTM": 16.3604
    },
    {
      "date": "2026-10-28",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.7742,
      "pb": 6.0087,
      "evEbitdaTTM": 16.3604
    },
    {
      "date": "2026-10-29",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.6715,
      "pb": 5.9176,
      "evEbitdaTTM": 16.1224
    },
    {
      "date": "2026-10-30",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.5617,
      "pb": 5.8203,
      "evEbitdaTTM": 15.8682
    },
    {
      "date": "2026-10-31",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.4803,
      "pb": 5.748,
      "evEbitdaTTM": 15.6795
    },
    {
      "date": "2026-11-01",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.6076,
      "pb": 5.8609,
      "evEbitdaTTM": 15.9743
    },
    {
      "date": "2026-11-02",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.5067,
      "pb": 5.7715,
      "evEbitdaTTM": 15.7408
    },
    {
      "date": "2026-11-03",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.5067,
      "pb": 5.7715,
      "evEbitdaTTM": 15.7408
    },
    {
      "date": "2026-11-04",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.5067,
      "pb": 5.7715,
      "evEbitdaTTM": 15.7408
    },
    {
      "date": "2026-11-05",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.4193,
      "pb": 5.6939,
      "evEbitdaTTM": 15.5383
    },
    {
      "date": "2026-11-06",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.5706,
      "pb": 5.8281,
      "evEbitdaTTM": 15.8888
    },
    {
      "date": "2026-11-07",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.6655,
      "pb": 5.9123,
      "evEbitdaTTM": 16.1086
    },
    {
      "date": "2026-11-08",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.4019,
      "pb": 5.6785,
      "evEbitdaTTM": 15.4979
    },
    {
      "date": "2026-11-09",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.4555,
      "pb": 5.726,
      "evEbitdaTTM": 15.6222
    },
    {
      "date": "2026-11-10",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.4555,
      "pb": 5.726,
      "evEbitdaTTM": 15.6222
    },
    {
      "date": "2026-11-11",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.4555,
      "pb": 5.726,
      "evEbitdaTTM": 15.6222
    },
    {
      "date": "2026-11-12",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.7858,
      "pb": 6.019,
      "evEbitdaTTM": 16.3873
    },
    {
      "date": "2026-11-13",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.7858,
      "pb": 6.019,
      "evEbitdaTTM": 16.3873
    },
    {
      "date": "2026-11-14",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.6525,
      "pb": 5.9008,
      "evEbitdaTTM": 16.0785
    },
    {
      "date": "2026-11-15",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.5979,
      "pb": 5.8523,
      "evEbitdaTTM": 15.952
    },
    {
      "date": "2026-11-16",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.7892,
      "pb": 6.022,
      "evEbitdaTTM": 16.3952
    },
    {
      "date": "2026-11-17",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.7892,
      "pb": 6.022,
      "evEbitdaTTM": 16.3952
    },
    {
      "date": "2026-11-18",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.7892,
      "pb": 6.022,
      "evEbitdaTTM": 16.3952
    },
    {
      "date": "2026-11-19",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.6275,
      "pb": 5.8786,
      "evEbitdaTTM": 16.0207
    },
    {
      "date": "2026-11-20",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.5478,
      "pb": 5.8079,
      "evEbitdaTTM": 15.8359
    },
    {
      "date": "2026-11-21",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.5214,
      "pb": 5.7845,
      "evEbitdaTTM": 15.7748
    },
    {
      "date": "2026-11-22",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.3081,
      "pb": 5.5953,
      "evEbitdaTTM": 15.2807
    },
    {
      "date": "2026-11-23",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.3081,
      "pb": 5.5953,
      "evEbitdaTTM": 15.2807
    },
    {
      "date": "2026-11-24",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.0266,
      "pb": 5.3456,
      "evEbitdaTTM": 14.6286
    },
    {
      "date": "2026-11-25",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 5.9338,
      "pb": 5.2633,
      "evEbitdaTTM": 14.4136
    },
    {
      "date": "2026-11-26",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.3227,
      "pb": 5.6083,
      "evEbitdaTTM": 15.3146
    },
    {
      "date": "2026-11-27",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.2404,
      "pb": 5.5352,
      "evEbitdaTTM": 15.1239
    },
    {
      "date": "2026-11-28",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.2404,
      "pb": 5.5352,
      "evEbitdaTTM": 15.1239
    },
    {
      "date": "2026-11-29",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.4528,
      "pb": 5.7236,
      "evEbitdaTTM": 15.6158
    },
    {
      "date": "2026-11-30",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.6545,
      "pb": 5.9026,
      "evEbitdaTTM": 16.0832
    },
    {
      "date": "2026-12-01",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.6545,
      "pb": 5.9026,
      "evEbitdaTTM": 16.0832
    },
    {
      "date": "2026-12-02",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.6545,
      "pb": 5.9026,
      "evEbitdaTTM": 16.0832
    },
    {
      "date": "2026-12-03",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.7022,
      "pb": 5.9449,
      "evEbitdaTTM": 16.1937
    },
    {
      "date": "2026-12-04",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.8557,
      "pb": 6.081,
      "evEbitdaTTM": 16.5491
    },
    {
      "date": "2026-12-05",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.838,
      "pb": 6.0653,
      "evEbitdaTTM": 16.5081
    },
    {
      "date": "2026-12-06",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.6392,
      "pb": 5.8889,
      "evEbitdaTTM": 16.0476
    },
    {
      "date": "2026-12-07",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.62,
      "pb": 5.872,
      "evEbitdaTTM": 16.0033
    },
    {
      "date": "2026-12-08",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.62,
      "pb": 5.872,
      "evEbitdaTTM": 16.0033
    },
    {
      "date": "2026-12-09",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.62,
      "pb": 5.872,
      "evEbitdaTTM": 16.0033
    },
    {
      "date": "2026-12-10",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.8835,
      "pb": 6.1056,
      "evEbitdaTTM": 16.6135
    },
    {
      "date": "2026-12-11",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.9895,
      "pb": 6.1997,
      "evEbitdaTTM": 16.8591
    },
    {
      "date": "2026-12-12",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.8895,
      "pb": 6.111,
      "evEbitdaTTM": 16.6275
    },
    {
      "date": "2026-12-13",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.8702,
      "pb": 6.0938,
      "evEbitdaTTM": 16.5826
    },
    {
      "date": "2026-12-14",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.2722,
      "pb": 6.4504,
      "evEbitdaTTM": 17.514
    },
    {
      "date": "2026-12-15",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.2722,
      "pb": 6.4504,
      "evEbitdaTTM": 17.514
    },
    {
      "date": "2026-12-16",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.2666,
      "pb": 6.4455,
      "evEbitdaTTM": 17.5011
    },
    {
      "date": "2026-12-17",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.9738,
      "pb": 6.1858,
      "evEbitdaTTM": 16.8228
    },
    {
      "date": "2026-12-18",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 6.9588,
      "pb": 6.1725,
      "evEbitdaTTM": 16.788
    },
    {
      "date": "2026-12-19",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.1724,
      "pb": 6.3619,
      "evEbitdaTTM": 17.2828
    },
    {
      "date": "2026-12-20",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.4463,
      "pb": 6.6049,
      "evEbitdaTTM": 17.9174
    },
    {
      "date": "2026-12-21",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.538,
      "pb": 6.6862,
      "evEbitdaTTM": 18.1296
    },
    {
      "date": "2026-12-22",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.538,
      "pb": 6.6862,
      "evEbitdaTTM": 18.1296
    },
    {
      "date": "2026-12-23",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.538,
      "pb": 6.6862,
      "evEbitdaTTM": 18.1296
    },
    {
      "date": "2026-12-24",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.6441,
      "pb": 6.7803,
      "evEbitdaTTM": 18.3754
    },
    {
      "date": "2026-12-25",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.7451,
      "pb": 6.8699,
      "evEbitdaTTM": 18.6095
    },
    {
      "date": "2026-12-26",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.7259,
      "pb": 6.8528,
      "evEbitdaTTM": 18.5649
    },
    {
      "date": "2026-12-27",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.7964,
      "pb": 6.9154,
      "evEbitdaTTM": 18.7284
    },
    {
      "date": "2026-12-28",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.7964,
      "pb": 6.9154,
      "evEbitdaTTM": 18.7284
    },
    {
      "date": "2026-12-29",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.7964,
      "pb": 6.9154,
      "evEbitdaTTM": 18.7284
    },
    {
      "date": "2026-12-30",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.7964,
      "pb": 6.9154,
      "evEbitdaTTM": 18.7284
    },
    {
      "date": "2026-12-31",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.7141,
      "pb": 6.8424,
      "evEbitdaTTM": 18.5377
    },
    {
      "date": "2027-01-01",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.6396,
      "pb": 6.7764,
      "evEbitdaTTM": 18.3651
    },
    {
      "date": "2027-01-02",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.6396,
      "pb": 6.7764,
      "evEbitdaTTM": 18.3651
    },
    {
      "date": "2027-01-03",
      "roeTTM": 30.270000000000003,
      "roicTTM": 23.56,
      "psTTM": 7.4611,
      "pb": 6.6179,
      "evEbitdaTTM": 17.9514
    }
  ],
  "AAPL": [
    {
      "date": "2026-09-02",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 9.49,
      "pb": 41.2029,
      "evEbitdaTTM": 26.643
    },
    {
      "date": "2026-09-03",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 9.49,
      "pb": 41.2029,
      "evEbitdaTTM": 26.643
    },
    {
      "date": "2026-09-04",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 9.49,
      "pb": 41.2029,
      "evEbitdaTTM": 26.643
    },
    {
      "date": "2026-09-05",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3064,
      "pb": 44.7476,
      "evEbitdaTTM": 28.9122
    },
    {
      "date": "2026-09-06",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3064,
      "pb": 44.7476,
      "evEbitdaTTM": 28.9122
    },
    {
      "date": "2026-09-07",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.0031,
      "pb": 43.431,
      "evEbitdaTTM": 28.0693
    },
    {
      "date": "2026-09-08",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.0031,
      "pb": 43.431,
      "evEbitdaTTM": 28.0693
    },
    {
      "date": "2026-09-09",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.0031,
      "pb": 43.431,
      "evEbitdaTTM": 28.0693
    },
    {
      "date": "2026-09-10",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.0031,
      "pb": 43.431,
      "evEbitdaTTM": 28.0693
    },
    {
      "date": "2026-09-11",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 9.7709,
      "pb": 42.4225,
      "evEbitdaTTM": 27.4237
    },
    {
      "date": "2026-09-12",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.469,
      "pb": 45.4534,
      "evEbitdaTTM": 29.364
    },
    {
      "date": "2026-09-13",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.469,
      "pb": 45.4534,
      "evEbitdaTTM": 29.364
    },
    {
      "date": "2026-09-14",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3877,
      "pb": 45.1005,
      "evEbitdaTTM": 29.1381
    },
    {
      "date": "2026-09-15",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3877,
      "pb": 45.1005,
      "evEbitdaTTM": 29.1381
    },
    {
      "date": "2026-09-16",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3877,
      "pb": 45.1005,
      "evEbitdaTTM": 29.1381
    },
    {
      "date": "2026-09-17",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3586,
      "pb": 44.9743,
      "evEbitdaTTM": 29.0573
    },
    {
      "date": "2026-09-18",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3586,
      "pb": 44.9743,
      "evEbitdaTTM": 29.0573
    },
    {
      "date": "2026-09-19",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3586,
      "pb": 44.9743,
      "evEbitdaTTM": 29.0573
    },
    {
      "date": "2026-09-20",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3921,
      "pb": 45.1195,
      "evEbitdaTTM": 29.1503
    },
    {
      "date": "2026-09-21",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5084,
      "pb": 45.6245,
      "evEbitdaTTM": 29.4735
    },
    {
      "date": "2026-09-22",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5084,
      "pb": 45.6245,
      "evEbitdaTTM": 29.4735
    },
    {
      "date": "2026-09-23",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5806,
      "pb": 45.938,
      "evEbitdaTTM": 29.6742
    },
    {
      "date": "2026-09-24",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5806,
      "pb": 45.938,
      "evEbitdaTTM": 29.6742
    },
    {
      "date": "2026-09-25",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5473,
      "pb": 45.7934,
      "evEbitdaTTM": 29.5817
    },
    {
      "date": "2026-09-26",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5349,
      "pb": 45.7398,
      "evEbitdaTTM": 29.5474
    },
    {
      "date": "2026-09-27",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.6315,
      "pb": 46.1593,
      "evEbitdaTTM": 29.8159
    },
    {
      "date": "2026-09-28",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.6628,
      "pb": 46.295,
      "evEbitdaTTM": 29.9028
    },
    {
      "date": "2026-09-29",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.6628,
      "pb": 46.295,
      "evEbitdaTTM": 29.9028
    },
    {
      "date": "2026-09-30",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.6281,
      "pb": 46.1443,
      "evEbitdaTTM": 29.8063
    },
    {
      "date": "2026-10-01",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3821,
      "pb": 45.0761,
      "evEbitdaTTM": 29.1225
    },
    {
      "date": "2026-10-02",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5108,
      "pb": 45.6353,
      "evEbitdaTTM": 29.4804
    },
    {
      "date": "2026-10-03",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.3011,
      "pb": 44.7245,
      "evEbitdaTTM": 28.8974
    },
    {
      "date": "2026-10-04",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.4229,
      "pb": 45.2533,
      "evEbitdaTTM": 29.2359
    },
    {
      "date": "2026-10-05",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.4229,
      "pb": 45.2533,
      "evEbitdaTTM": 29.2359
    },
    {
      "date": "2026-10-06",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.4321,
      "pb": 45.2933,
      "evEbitdaTTM": 29.2615
    },
    {
      "date": "2026-10-07",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.4293,
      "pb": 45.2811,
      "evEbitdaTTM": 29.2537
    },
    {
      "date": "2026-10-08",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.4118,
      "pb": 45.205,
      "evEbitdaTTM": 29.205
    },
    {
      "date": "2026-10-09",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.4905,
      "pb": 45.5471,
      "evEbitdaTTM": 29.424
    },
    {
      "date": "2026-10-10",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.4905,
      "pb": 45.5471,
      "evEbitdaTTM": 29.424
    },
    {
      "date": "2026-10-11",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.4496,
      "pb": 45.3693,
      "evEbitdaTTM": 29.3102
    },
    {
      "date": "2026-10-12",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5243,
      "pb": 45.6937,
      "evEbitdaTTM": 29.5178
    },
    {
      "date": "2026-10-13",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5243,
      "pb": 45.6937,
      "evEbitdaTTM": 29.5178
    },
    {
      "date": "2026-10-14",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.6178,
      "pb": 46.0995,
      "evEbitdaTTM": 29.7776
    },
    {
      "date": "2026-10-15",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.6178,
      "pb": 46.0995,
      "evEbitdaTTM": 29.7776
    },
    {
      "date": "2026-10-16",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.6958,
      "pb": 46.4382,
      "evEbitdaTTM": 29.9944
    },
    {
      "date": "2026-10-17",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7234,
      "pb": 46.5583,
      "evEbitdaTTM": 30.0713
    },
    {
      "date": "2026-10-18",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7234,
      "pb": 46.5583,
      "evEbitdaTTM": 30.0713
    },
    {
      "date": "2026-10-19",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7375,
      "pb": 46.6194,
      "evEbitdaTTM": 30.1104
    },
    {
      "date": "2026-10-20",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7375,
      "pb": 46.6194,
      "evEbitdaTTM": 30.1104
    },
    {
      "date": "2026-10-21",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7375,
      "pb": 46.6194,
      "evEbitdaTTM": 30.1104
    },
    {
      "date": "2026-10-22",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.6425,
      "pb": 46.2068,
      "evEbitdaTTM": 29.8463
    },
    {
      "date": "2026-10-23",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7755,
      "pb": 46.7841,
      "evEbitdaTTM": 30.2159
    },
    {
      "date": "2026-10-24",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7924,
      "pb": 46.8576,
      "evEbitdaTTM": 30.2629
    },
    {
      "date": "2026-10-25",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.8194,
      "pb": 46.975,
      "evEbitdaTTM": 30.3381
    },
    {
      "date": "2026-10-26",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.8194,
      "pb": 46.975,
      "evEbitdaTTM": 30.3381
    },
    {
      "date": "2026-10-27",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.8708,
      "pb": 47.1983,
      "evEbitdaTTM": 30.481
    },
    {
      "date": "2026-10-28",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7219,
      "pb": 46.5515,
      "evEbitdaTTM": 30.067
    },
    {
      "date": "2026-10-29",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.8174,
      "pb": 46.9662,
      "evEbitdaTTM": 30.3324
    },
    {
      "date": "2026-10-30",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.8069,
      "pb": 46.9207,
      "evEbitdaTTM": 30.3033
    },
    {
      "date": "2026-10-31",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.9272,
      "pb": 47.443,
      "evEbitdaTTM": 30.6377
    },
    {
      "date": "2026-11-01",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.8574,
      "pb": 47.1399,
      "evEbitdaTTM": 30.4437
    },
    {
      "date": "2026-11-02",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7741,
      "pb": 46.7782,
      "evEbitdaTTM": 30.2121
    },
    {
      "date": "2026-11-03",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.7741,
      "pb": 46.7782,
      "evEbitdaTTM": 30.2121
    },
    {
      "date": "2026-11-04",
      "roeTTM": 137.17999999999998,
      "roicTTM": 70.25,
      "psTTM": 10.5493,
      "pb": 45.8023,
      "evEbitdaTTM": 29.5873
    },
    {
      "date": "2026-11-05",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.1254,
      "pb": 43.2534,
      "evEbitdaTTM": 28.5283
    },
    {
      "date": "2026-11-06",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.7627,
      "pb": 45.9758,
      "evEbitdaTTM": 30.3079
    },
    {
      "date": "2026-11-07",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.7627,
      "pb": 45.9758,
      "evEbitdaTTM": 30.3079
    },
    {
      "date": "2026-11-08",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4462,
      "pb": 44.6235,
      "evEbitdaTTM": 29.4239
    },
    {
      "date": "2026-11-09",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.3906,
      "pb": 44.3862,
      "evEbitdaTTM": 29.2688
    },
    {
      "date": "2026-11-10",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.3906,
      "pb": 44.3862,
      "evEbitdaTTM": 29.2688
    },
    {
      "date": "2026-11-11",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.5918,
      "pb": 45.2457,
      "evEbitdaTTM": 29.8306
    },
    {
      "date": "2026-11-12",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.5563,
      "pb": 45.0941,
      "evEbitdaTTM": 29.7315
    },
    {
      "date": "2026-11-13",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.5563,
      "pb": 45.0941,
      "evEbitdaTTM": 29.7315
    },
    {
      "date": "2026-11-14",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.7794,
      "pb": 46.0469,
      "evEbitdaTTM": 30.3544
    },
    {
      "date": "2026-11-15",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.867,
      "pb": 46.421,
      "evEbitdaTTM": 30.5988
    },
    {
      "date": "2026-11-16",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.8125,
      "pb": 46.1883,
      "evEbitdaTTM": 30.4467
    },
    {
      "date": "2026-11-17",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.8125,
      "pb": 46.1883,
      "evEbitdaTTM": 30.4467
    },
    {
      "date": "2026-11-18",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.8125,
      "pb": 46.1883,
      "evEbitdaTTM": 30.4467
    },
    {
      "date": "2026-11-19",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.6802,
      "pb": 45.623,
      "evEbitdaTTM": 30.0772
    },
    {
      "date": "2026-11-20",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.7117,
      "pb": 45.7578,
      "evEbitdaTTM": 30.1654
    },
    {
      "date": "2026-11-21",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.6164,
      "pb": 45.3508,
      "evEbitdaTTM": 29.8993
    },
    {
      "date": "2026-11-22",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4899,
      "pb": 44.8101,
      "evEbitdaTTM": 29.5459
    },
    {
      "date": "2026-11-23",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4899,
      "pb": 44.8101,
      "evEbitdaTTM": 29.5459
    },
    {
      "date": "2026-11-24",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.3964,
      "pb": 44.4108,
      "evEbitdaTTM": 29.2849
    },
    {
      "date": "2026-11-25",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.5736,
      "pb": 45.168,
      "evEbitdaTTM": 29.7798
    },
    {
      "date": "2026-11-26",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.7275,
      "pb": 45.8253,
      "evEbitdaTTM": 30.2094
    },
    {
      "date": "2026-11-27",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.5132,
      "pb": 44.91,
      "evEbitdaTTM": 29.6112
    },
    {
      "date": "2026-11-28",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.7915,
      "pb": 46.0988,
      "evEbitdaTTM": 30.3882
    },
    {
      "date": "2026-11-29",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.7915,
      "pb": 46.0988,
      "evEbitdaTTM": 30.3882
    },
    {
      "date": "2026-11-30",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.8814,
      "pb": 46.4825,
      "evEbitdaTTM": 30.6391
    },
    {
      "date": "2026-12-01",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.8814,
      "pb": 46.4825,
      "evEbitdaTTM": 30.6391
    },
    {
      "date": "2026-12-02",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.7339,
      "pb": 45.8525,
      "evEbitdaTTM": 30.2273
    },
    {
      "date": "2026-12-03",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.6477,
      "pb": 45.4843,
      "evEbitdaTTM": 29.9866
    },
    {
      "date": "2026-12-04",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.6714,
      "pb": 45.5854,
      "evEbitdaTTM": 30.0527
    },
    {
      "date": "2026-12-05",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4853,
      "pb": 44.7907,
      "evEbitdaTTM": 29.5332
    },
    {
      "date": "2026-12-06",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.5407,
      "pb": 45.0273,
      "evEbitdaTTM": 29.6879
    },
    {
      "date": "2026-12-07",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4968,
      "pb": 44.84,
      "evEbitdaTTM": 29.5654
    },
    {
      "date": "2026-12-08",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4968,
      "pb": 44.84,
      "evEbitdaTTM": 29.5654
    },
    {
      "date": "2026-12-09",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.5151,
      "pb": 44.9177,
      "evEbitdaTTM": 29.6162
    },
    {
      "date": "2026-12-10",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.688,
      "pb": 45.6567,
      "evEbitdaTTM": 30.0993
    },
    {
      "date": "2026-12-11",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.6706,
      "pb": 45.582,
      "evEbitdaTTM": 30.0504
    },
    {
      "date": "2026-12-12",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4507,
      "pb": 44.6429,
      "evEbitdaTTM": 29.4366
    },
    {
      "date": "2026-12-13",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.356,
      "pb": 44.2384,
      "evEbitdaTTM": 29.1722
    },
    {
      "date": "2026-12-14",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.2777,
      "pb": 43.9039,
      "evEbitdaTTM": 28.9536
    },
    {
      "date": "2026-12-15",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.2777,
      "pb": 43.9039,
      "evEbitdaTTM": 28.9536
    },
    {
      "date": "2026-12-16",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.1172,
      "pb": 43.2181,
      "evEbitdaTTM": 28.5053
    },
    {
      "date": "2026-12-17",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 9.9885,
      "pb": 42.6684,
      "evEbitdaTTM": 28.146
    },
    {
      "date": "2026-12-18",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 9.8821,
      "pb": 42.214,
      "evEbitdaTTM": 27.8489
    },
    {
      "date": "2026-12-19",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 9.9888,
      "pb": 42.6697,
      "evEbitdaTTM": 28.1468
    },
    {
      "date": "2026-12-20",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.2289,
      "pb": 43.6952,
      "evEbitdaTTM": 28.8171
    },
    {
      "date": "2026-12-21",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.2507,
      "pb": 43.7886,
      "evEbitdaTTM": 28.8781
    },
    {
      "date": "2026-12-22",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.2507,
      "pb": 43.7886,
      "evEbitdaTTM": 28.8781
    },
    {
      "date": "2026-12-23",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.2507,
      "pb": 43.7886,
      "evEbitdaTTM": 28.8781
    },
    {
      "date": "2026-12-24",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.3797,
      "pb": 44.3395,
      "evEbitdaTTM": 29.2383
    },
    {
      "date": "2026-12-25",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.3654,
      "pb": 44.2786,
      "evEbitdaTTM": 29.1985
    },
    {
      "date": "2026-12-26",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.3924,
      "pb": 44.394,
      "evEbitdaTTM": 29.2739
    },
    {
      "date": "2026-12-27",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4908,
      "pb": 44.814,
      "evEbitdaTTM": 29.5485
    },
    {
      "date": "2026-12-28",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4908,
      "pb": 44.814,
      "evEbitdaTTM": 29.5485
    },
    {
      "date": "2026-12-29",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4908,
      "pb": 44.814,
      "evEbitdaTTM": 29.5485
    },
    {
      "date": "2026-12-30",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4908,
      "pb": 44.814,
      "evEbitdaTTM": 29.5485
    },
    {
      "date": "2026-12-31",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4328,
      "pb": 44.5664,
      "evEbitdaTTM": 29.3866
    },
    {
      "date": "2027-01-01",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4219,
      "pb": 44.5197,
      "evEbitdaTTM": 29.3561
    },
    {
      "date": "2027-01-02",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.4219,
      "pb": 44.5197,
      "evEbitdaTTM": 29.3561
    },
    {
      "date": "2027-01-03",
      "roeTTM": 127.61,
      "roicTTM": 70.12,
      "psTTM": 10.3181,
      "pb": 44.0764,
      "evEbitdaTTM": 29.0663
    }
  ],
  "TSLA": [
    {
      "date": "2026-09-02",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 12.9579,
      "pb": 15.4584,
      "evEbitdaTTM": 120.6108
    },
    {
      "date": "2026-09-03",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 12.9579,
      "pb": 15.4584,
      "evEbitdaTTM": 120.6108
    },
    {
      "date": "2026-09-04",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 12.9579,
      "pb": 15.4584,
      "evEbitdaTTM": 120.6108
    },
    {
      "date": "2026-09-05",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 12.9579,
      "pb": 15.4584,
      "evEbitdaTTM": 120.6108
    },
    {
      "date": "2026-09-06",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.3455,
      "pb": 17.1138,
      "evEbitdaTTM": 133.8639
    },
    {
      "date": "2026-09-07",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.3455,
      "pb": 17.1138,
      "evEbitdaTTM": 133.8639
    },
    {
      "date": "2026-09-08",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.4961,
      "pb": 16.1005,
      "evEbitdaTTM": 125.7511
    },
    {
      "date": "2026-09-09",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.4961,
      "pb": 16.1005,
      "evEbitdaTTM": 125.7511
    },
    {
      "date": "2026-09-10",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.4961,
      "pb": 16.1005,
      "evEbitdaTTM": 125.7511
    },
    {
      "date": "2026-09-11",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.4961,
      "pb": 16.1005,
      "evEbitdaTTM": 125.7511
    },
    {
      "date": "2026-09-12",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.9291,
      "pb": 16.617,
      "evEbitdaTTM": 129.8867
    },
    {
      "date": "2026-09-13",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.9291,
      "pb": 16.617,
      "evEbitdaTTM": 129.8867
    },
    {
      "date": "2026-09-14",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.9291,
      "pb": 16.617,
      "evEbitdaTTM": 129.8867
    },
    {
      "date": "2026-09-15",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.9291,
      "pb": 16.617,
      "evEbitdaTTM": 129.8867
    },
    {
      "date": "2026-09-16",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.9291,
      "pb": 16.617,
      "evEbitdaTTM": 129.8867
    },
    {
      "date": "2026-09-17",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.6825,
      "pb": 16.3228,
      "evEbitdaTTM": 127.5313
    },
    {
      "date": "2026-09-18",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.5914,
      "pb": 16.2142,
      "evEbitdaTTM": 126.6612
    },
    {
      "date": "2026-09-19",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.5914,
      "pb": 16.2142,
      "evEbitdaTTM": 126.6612
    },
    {
      "date": "2026-09-20",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.8845,
      "pb": 16.5638,
      "evEbitdaTTM": 129.4608
    },
    {
      "date": "2026-09-21",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.8845,
      "pb": 16.5638,
      "evEbitdaTTM": 129.4608
    },
    {
      "date": "2026-09-22",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.8845,
      "pb": 16.5638,
      "evEbitdaTTM": 129.4608
    },
    {
      "date": "2026-09-23",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.305,
      "pb": 17.0654,
      "evEbitdaTTM": 133.4762
    },
    {
      "date": "2026-09-24",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.305,
      "pb": 17.0654,
      "evEbitdaTTM": 133.4762
    },
    {
      "date": "2026-09-25",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.4422,
      "pb": 17.2291,
      "evEbitdaTTM": 134.7868
    },
    {
      "date": "2026-09-26",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.4887,
      "pb": 17.2846,
      "evEbitdaTTM": 135.2309
    },
    {
      "date": "2026-09-27",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.4056,
      "pb": 17.1854,
      "evEbitdaTTM": 134.4373
    },
    {
      "date": "2026-09-28",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.1834,
      "pb": 16.9203,
      "evEbitdaTTM": 132.3149
    },
    {
      "date": "2026-09-29",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.1834,
      "pb": 16.9203,
      "evEbitdaTTM": 132.3149
    },
    {
      "date": "2026-09-30",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.1834,
      "pb": 16.9203,
      "evEbitdaTTM": 132.3149
    },
    {
      "date": "2026-10-01",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.6246,
      "pb": 16.2537,
      "evEbitdaTTM": 126.978
    },
    {
      "date": "2026-10-02",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.4489,
      "pb": 16.0441,
      "evEbitdaTTM": 125.2997
    },
    {
      "date": "2026-10-03",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.524,
      "pb": 16.1337,
      "evEbitdaTTM": 126.0169
    },
    {
      "date": "2026-10-04",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.1254,
      "pb": 16.8512,
      "evEbitdaTTM": 131.7615
    },
    {
      "date": "2026-10-05",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.1254,
      "pb": 16.8512,
      "evEbitdaTTM": 131.7615
    },
    {
      "date": "2026-10-06",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.1254,
      "pb": 16.8512,
      "evEbitdaTTM": 131.7615
    },
    {
      "date": "2026-10-07",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.4357,
      "pb": 17.2214,
      "evEbitdaTTM": 134.7249
    },
    {
      "date": "2026-10-08",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.51,
      "pb": 17.31,
      "evEbitdaTTM": 135.4348
    },
    {
      "date": "2026-10-09",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.4006,
      "pb": 17.1795,
      "evEbitdaTTM": 134.3899
    },
    {
      "date": "2026-10-10",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.4006,
      "pb": 17.1795,
      "evEbitdaTTM": 134.3899
    },
    {
      "date": "2026-10-11",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.587,
      "pb": 17.4019,
      "evEbitdaTTM": 136.1701
    },
    {
      "date": "2026-10-12",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.587,
      "pb": 17.4019,
      "evEbitdaTTM": 136.1701
    },
    {
      "date": "2026-10-13",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.587,
      "pb": 17.4019,
      "evEbitdaTTM": 136.1701
    },
    {
      "date": "2026-10-14",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.409,
      "pb": 17.1895,
      "evEbitdaTTM": 134.47
    },
    {
      "date": "2026-10-15",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.409,
      "pb": 17.1895,
      "evEbitdaTTM": 134.47
    },
    {
      "date": "2026-10-16",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.3023,
      "pb": 17.0622,
      "evEbitdaTTM": 133.4507
    },
    {
      "date": "2026-10-17",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.8148,
      "pb": 16.4806,
      "evEbitdaTTM": 128.7945
    },
    {
      "date": "2026-10-18",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.8148,
      "pb": 16.4806,
      "evEbitdaTTM": 128.7945
    },
    {
      "date": "2026-10-19",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.5205,
      "pb": 16.1296,
      "evEbitdaTTM": 125.9841
    },
    {
      "date": "2026-10-20",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.5205,
      "pb": 16.1296,
      "evEbitdaTTM": 125.9841
    },
    {
      "date": "2026-10-21",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 13.5205,
      "pb": 16.1296,
      "evEbitdaTTM": 125.9841
    },
    {
      "date": "2026-10-22",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.029,
      "pb": 16.7362,
      "evEbitdaTTM": 130.8405
    },
    {
      "date": "2026-10-23",
      "roeTTM": 4.569999999999999,
      "roicTTM": 4.14,
      "psTTM": 14.7426,
      "pb": 17.5875,
      "evEbitdaTTM": 137.656
    },
    {
      "date": "2026-10-24",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.2958,
      "pb": 16.5823,
      "evEbitdaTTM": 142.0541
    },
    {
      "date": "2026-10-25",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.2958,
      "pb": 16.5823,
      "evEbitdaTTM": 142.0541
    },
    {
      "date": "2026-10-26",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.2958,
      "pb": 16.5823,
      "evEbitdaTTM": 142.0541
    },
    {
      "date": "2026-10-27",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.2057,
      "pb": 16.4778,
      "evEbitdaTTM": 141.1368
    },
    {
      "date": "2026-10-28",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.2057,
      "pb": 16.4778,
      "evEbitdaTTM": 141.1368
    },
    {
      "date": "2026-10-29",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.9462,
      "pb": 17.3367,
      "evEbitdaTTM": 148.678
    },
    {
      "date": "2026-10-30",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.5507,
      "pb": 18.038,
      "evEbitdaTTM": 154.8345
    },
    {
      "date": "2026-10-31",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.4271,
      "pb": 17.8945,
      "evEbitdaTTM": 153.5752
    },
    {
      "date": "2026-11-01",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.392,
      "pb": 17.8538,
      "evEbitdaTTM": 153.2176
    },
    {
      "date": "2026-11-02",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.2588,
      "pb": 17.6993,
      "evEbitdaTTM": 151.8612
    },
    {
      "date": "2026-11-03",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.2588,
      "pb": 17.6993,
      "evEbitdaTTM": 151.8612
    },
    {
      "date": "2026-11-04",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.2588,
      "pb": 17.6993,
      "evEbitdaTTM": 151.8612
    },
    {
      "date": "2026-11-05",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.4118,
      "pb": 17.8768,
      "evEbitdaTTM": 153.4197
    },
    {
      "date": "2026-11-06",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.2088,
      "pb": 17.6413,
      "evEbitdaTTM": 151.352
    },
    {
      "date": "2026-11-07",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.7008,
      "pb": 17.0521,
      "evEbitdaTTM": 146.1788
    },
    {
      "date": "2026-11-08",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.2977,
      "pb": 15.4245,
      "evEbitdaTTM": 131.8895
    },
    {
      "date": "2026-11-09",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.7558,
      "pb": 15.956,
      "evEbitdaTTM": 136.5554
    },
    {
      "date": "2026-11-10",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.6715,
      "pb": 15.8581,
      "evEbitdaTTM": 135.6965
    },
    {
      "date": "2026-11-11",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.6715,
      "pb": 15.8581,
      "evEbitdaTTM": 135.6965
    },
    {
      "date": "2026-11-12",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.5164,
      "pb": 16.8381,
      "evEbitdaTTM": 144.3006
    },
    {
      "date": "2026-11-13",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.5164,
      "pb": 16.8381,
      "evEbitdaTTM": 144.3006
    },
    {
      "date": "2026-11-14",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.4943,
      "pb": 16.8126,
      "evEbitdaTTM": 144.0761
    },
    {
      "date": "2026-11-15",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.5238,
      "pb": 16.8468,
      "evEbitdaTTM": 144.3764
    },
    {
      "date": "2026-11-16",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.2589,
      "pb": 16.5395,
      "evEbitdaTTM": 141.6783
    },
    {
      "date": "2026-11-17",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.2589,
      "pb": 16.5395,
      "evEbitdaTTM": 141.6783
    },
    {
      "date": "2026-11-18",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.2589,
      "pb": 16.5395,
      "evEbitdaTTM": 141.6783
    },
    {
      "date": "2026-11-19",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.8608,
      "pb": 16.0777,
      "evEbitdaTTM": 137.624
    },
    {
      "date": "2026-11-20",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.8608,
      "pb": 16.0777,
      "evEbitdaTTM": 137.624
    },
    {
      "date": "2026-11-21",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.8608,
      "pb": 16.0777,
      "evEbitdaTTM": 137.624
    },
    {
      "date": "2026-11-22",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.9036,
      "pb": 16.1274,
      "evEbitdaTTM": 138.0604
    },
    {
      "date": "2026-11-23",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.9036,
      "pb": 16.1274,
      "evEbitdaTTM": 138.0604
    },
    {
      "date": "2026-11-24",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.1983,
      "pb": 15.3092,
      "evEbitdaTTM": 130.877
    },
    {
      "date": "2026-11-25",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.9414,
      "pb": 17.3312,
      "evEbitdaTTM": 148.6294
    },
    {
      "date": "2026-11-26",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.9414,
      "pb": 17.3312,
      "evEbitdaTTM": 148.6294
    },
    {
      "date": "2026-11-27",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.7133,
      "pb": 17.0666,
      "evEbitdaTTM": 146.3063
    },
    {
      "date": "2026-11-28",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.7133,
      "pb": 17.0666,
      "evEbitdaTTM": 146.3063
    },
    {
      "date": "2026-11-29",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.8137,
      "pb": 16.0231,
      "evEbitdaTTM": 137.1449
    },
    {
      "date": "2026-11-30",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.4869,
      "pb": 16.804,
      "evEbitdaTTM": 144.0004
    },
    {
      "date": "2026-12-01",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.4869,
      "pb": 16.804,
      "evEbitdaTTM": 144.0004
    },
    {
      "date": "2026-12-02",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.4869,
      "pb": 16.804,
      "evEbitdaTTM": 144.0004
    },
    {
      "date": "2026-12-03",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.79,
      "pb": 18.3155,
      "evEbitdaTTM": 157.2714
    },
    {
      "date": "2026-12-04",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 16.1996,
      "pb": 18.7905,
      "evEbitdaTTM": 161.4419
    },
    {
      "date": "2026-12-05",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 16.2045,
      "pb": 18.7963,
      "evEbitdaTTM": 161.4924
    },
    {
      "date": "2026-12-06",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 16.211,
      "pb": 18.8038,
      "evEbitdaTTM": 161.5585
    },
    {
      "date": "2026-12-07",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.6725,
      "pb": 18.1792,
      "evEbitdaTTM": 156.0743
    },
    {
      "date": "2026-12-08",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.6725,
      "pb": 18.1792,
      "evEbitdaTTM": 156.0743
    },
    {
      "date": "2026-12-09",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.6725,
      "pb": 18.1792,
      "evEbitdaTTM": 156.0743
    },
    {
      "date": "2026-12-10",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.0493,
      "pb": 16.2964,
      "evEbitdaTTM": 139.5443
    },
    {
      "date": "2026-12-11",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.9188,
      "pb": 16.145,
      "evEbitdaTTM": 138.215
    },
    {
      "date": "2026-12-12",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.3204,
      "pb": 15.4509,
      "evEbitdaTTM": 132.1207
    },
    {
      "date": "2026-12-13",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.2765,
      "pb": 15.3999,
      "evEbitdaTTM": 131.6737
    },
    {
      "date": "2026-12-14",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.3261,
      "pb": 15.4575,
      "evEbitdaTTM": 132.179
    },
    {
      "date": "2026-12-15",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.3261,
      "pb": 15.4575,
      "evEbitdaTTM": 132.179
    },
    {
      "date": "2026-12-16",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.3261,
      "pb": 15.4575,
      "evEbitdaTTM": 132.179
    },
    {
      "date": "2026-12-17",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.8375,
      "pb": 16.0507,
      "evEbitdaTTM": 137.3872
    },
    {
      "date": "2026-12-18",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.9753,
      "pb": 16.2105,
      "evEbitdaTTM": 138.7903
    },
    {
      "date": "2026-12-19",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 13.8753,
      "pb": 16.0945,
      "evEbitdaTTM": 137.772
    },
    {
      "date": "2026-12-20",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.3512,
      "pb": 16.6466,
      "evEbitdaTTM": 142.6186
    },
    {
      "date": "2026-12-21",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.0115,
      "pb": 17.4124,
      "evEbitdaTTM": 149.3426
    },
    {
      "date": "2026-12-22",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.0115,
      "pb": 17.4124,
      "evEbitdaTTM": 149.3426
    },
    {
      "date": "2026-12-23",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.0115,
      "pb": 17.4124,
      "evEbitdaTTM": 149.3426
    },
    {
      "date": "2026-12-24",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.9432,
      "pb": 17.3332,
      "evEbitdaTTM": 148.6469
    },
    {
      "date": "2026-12-25",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.9432,
      "pb": 17.3332,
      "evEbitdaTTM": 148.6469
    },
    {
      "date": "2026-12-26",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.9668,
      "pb": 17.3606,
      "evEbitdaTTM": 148.8879
    },
    {
      "date": "2026-12-27",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.0187,
      "pb": 17.4208,
      "evEbitdaTTM": 149.4164
    },
    {
      "date": "2026-12-28",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.0187,
      "pb": 17.4208,
      "evEbitdaTTM": 149.4164
    },
    {
      "date": "2026-12-29",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.0187,
      "pb": 17.4208,
      "evEbitdaTTM": 149.4164
    },
    {
      "date": "2026-12-30",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.0187,
      "pb": 17.4208,
      "evEbitdaTTM": 149.4164
    },
    {
      "date": "2026-12-31",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 15.0187,
      "pb": 17.4208,
      "evEbitdaTTM": 149.4164
    },
    {
      "date": "2027-01-01",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.7252,
      "pb": 17.0804,
      "evEbitdaTTM": 146.4276
    },
    {
      "date": "2027-01-02",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.7252,
      "pb": 17.0804,
      "evEbitdaTTM": 146.4276
    },
    {
      "date": "2027-01-03",
      "roeTTM": 3.7600000000000002,
      "roicTTM": 3.4000000000000004,
      "psTTM": 14.6646,
      "pb": 17.01,
      "evEbitdaTTM": 145.8096
    }
  ],
  "ORCL": [
    {
      "date": "2026-09-02",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.7096,
      "pb": 10.4967,
      "evEbitdaTTM": 24.6991
    },
    {
      "date": "2026-09-03",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.7096,
      "pb": 10.4967,
      "evEbitdaTTM": 24.6991
    },
    {
      "date": "2026-09-04",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.7096,
      "pb": 10.4967,
      "evEbitdaTTM": 24.6991
    },
    {
      "date": "2026-09-05",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.2328,
      "pb": 9.7508,
      "evEbitdaTTM": 23.2573
    },
    {
      "date": "2026-09-06",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.2328,
      "pb": 9.7508,
      "evEbitdaTTM": 23.2573
    },
    {
      "date": "2026-09-07",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.79,
      "pb": 10.6225,
      "evEbitdaTTM": 24.9422
    },
    {
      "date": "2026-09-08",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.79,
      "pb": 10.6225,
      "evEbitdaTTM": 24.9422
    },
    {
      "date": "2026-09-09",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.79,
      "pb": 10.6225,
      "evEbitdaTTM": 24.9422
    },
    {
      "date": "2026-09-10",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.79,
      "pb": 10.6225,
      "evEbitdaTTM": 24.9422
    },
    {
      "date": "2026-09-11",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 7.0098,
      "pb": 10.9663,
      "evEbitdaTTM": 25.6069
    },
    {
      "date": "2026-09-12",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.6891,
      "pb": 10.4646,
      "evEbitdaTTM": 24.6371
    },
    {
      "date": "2026-09-13",
      "roeTTM": 50.38,
      "roicTTM": 11.200000000000001,
      "psTTM": 6.6891,
      "pb": 10.4646,
      "evEbitdaTTM": 24.6371
    },
    {
      "date": "2026-09-14",
      "roeTTM": 50.59,
      "roicTTM": 11.07,
      "psTTM": 6.4265,
      "pb": 10.1834,
      "evEbitdaTTM": 24.1877
    },
    {
      "date": "2026-09-15",
      "roeTTM": 42.480000000000004,
      "roicTTM": 10.89,
      "psTTM": 6.0309,
      "pb": 6.442,
      "evEbitdaTTM": 21.2911
    },
    {
      "date": "2026-09-16",
      "roeTTM": 42.480000000000004,
      "roicTTM": 10.89,
      "psTTM": 5.7253,
      "pb": 6.1156,
      "evEbitdaTTM": 20.3962
    },
    {
      "date": "2026-09-17",
      "roeTTM": 42.480000000000004,
      "roicTTM": 10.89,
      "psTTM": 5.7253,
      "pb": 6.1156,
      "evEbitdaTTM": 20.3962
    },
    {
      "date": "2026-09-18",
      "roeTTM": 42.480000000000004,
      "roicTTM": 10.89,
      "psTTM": 6.0212,
      "pb": 6.4317,
      "evEbitdaTTM": 21.2628
    },
    {
      "date": "2026-09-19",
      "roeTTM": 42.480000000000004,
      "roicTTM": 10.89,
      "psTTM": 6.0212,
      "pb": 6.4317,
      "evEbitdaTTM": 21.2628
    },
    {
      "date": "2026-09-20",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.1632,
      "pb": 6.6251,
      "evEbitdaTTM": 22.0533
    },
    {
      "date": "2026-09-21",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.2183,
      "pb": 6.6844,
      "evEbitdaTTM": 22.2149
    },
    {
      "date": "2026-09-22",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.2183,
      "pb": 6.6844,
      "evEbitdaTTM": 22.2149
    },
    {
      "date": "2026-09-23",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.192,
      "pb": 6.6561,
      "evEbitdaTTM": 22.1378
    },
    {
      "date": "2026-09-24",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.192,
      "pb": 6.6561,
      "evEbitdaTTM": 22.1378
    },
    {
      "date": "2026-09-25",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.1983,
      "pb": 6.6629,
      "evEbitdaTTM": 22.1563
    },
    {
      "date": "2026-09-26",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.7773,
      "pb": 6.2103,
      "evEbitdaTTM": 20.9232
    },
    {
      "date": "2026-09-27",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.8746,
      "pb": 6.3149,
      "evEbitdaTTM": 21.2082
    },
    {
      "date": "2026-09-28",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.7756,
      "pb": 6.2085,
      "evEbitdaTTM": 20.9183
    },
    {
      "date": "2026-09-29",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.7756,
      "pb": 6.2085,
      "evEbitdaTTM": 20.9183
    },
    {
      "date": "2026-09-30",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.6281,
      "pb": 6.05,
      "evEbitdaTTM": 20.4865
    },
    {
      "date": "2026-10-01",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.6476,
      "pb": 6.0709,
      "evEbitdaTTM": 20.5434
    },
    {
      "date": "2026-10-02",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.7217,
      "pb": 6.1505,
      "evEbitdaTTM": 20.7604
    },
    {
      "date": "2026-10-03",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.8013,
      "pb": 6.2361,
      "evEbitdaTTM": 20.9935
    },
    {
      "date": "2026-10-04",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.982,
      "pb": 6.4304,
      "evEbitdaTTM": 21.5228
    },
    {
      "date": "2026-10-05",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.982,
      "pb": 6.4304,
      "evEbitdaTTM": 21.5228
    },
    {
      "date": "2026-10-06",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.9946,
      "pb": 6.444,
      "evEbitdaTTM": 21.5598
    },
    {
      "date": "2026-10-07",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.1581,
      "pb": 6.6197,
      "evEbitdaTTM": 22.0385
    },
    {
      "date": "2026-10-08",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.1027,
      "pb": 6.5601,
      "evEbitdaTTM": 21.8762
    },
    {
      "date": "2026-10-09",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.0399,
      "pb": 6.4927,
      "evEbitdaTTM": 21.6924
    },
    {
      "date": "2026-10-10",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 6.0399,
      "pb": 6.4927,
      "evEbitdaTTM": 21.6924
    },
    {
      "date": "2026-10-11",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.7162,
      "pb": 6.1447,
      "evEbitdaTTM": 20.7443
    },
    {
      "date": "2026-10-12",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.9567,
      "pb": 6.4032,
      "evEbitdaTTM": 21.4488
    },
    {
      "date": "2026-10-13",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.9567,
      "pb": 6.4032,
      "evEbitdaTTM": 21.4488
    },
    {
      "date": "2026-10-14",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.8455,
      "pb": 6.2837,
      "evEbitdaTTM": 21.1231
    },
    {
      "date": "2026-10-15",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.8455,
      "pb": 6.2837,
      "evEbitdaTTM": 21.1231
    },
    {
      "date": "2026-10-16",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.6117,
      "pb": 6.0323,
      "evEbitdaTTM": 20.4384
    },
    {
      "date": "2026-10-17",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.4791,
      "pb": 5.8898,
      "evEbitdaTTM": 20.05
    },
    {
      "date": "2026-10-18",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.4791,
      "pb": 5.8898,
      "evEbitdaTTM": 20.05
    },
    {
      "date": "2026-10-19",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.4019,
      "pb": 5.8068,
      "evEbitdaTTM": 19.824
    },
    {
      "date": "2026-10-20",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.4019,
      "pb": 5.8068,
      "evEbitdaTTM": 19.824
    },
    {
      "date": "2026-10-21",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.4019,
      "pb": 5.8068,
      "evEbitdaTTM": 19.824
    },
    {
      "date": "2026-10-22",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.3804,
      "pb": 5.7837,
      "evEbitdaTTM": 19.7611
    },
    {
      "date": "2026-10-23",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.4146,
      "pb": 5.8204,
      "evEbitdaTTM": 19.861
    },
    {
      "date": "2026-10-24",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.3303,
      "pb": 5.7298,
      "evEbitdaTTM": 19.6143
    },
    {
      "date": "2026-10-25",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.2768,
      "pb": 5.6723,
      "evEbitdaTTM": 19.4576
    },
    {
      "date": "2026-10-26",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.2768,
      "pb": 5.6723,
      "evEbitdaTTM": 19.4576
    },
    {
      "date": "2026-10-27",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.3147,
      "pb": 5.7131,
      "evEbitdaTTM": 19.5686
    },
    {
      "date": "2026-10-28",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.2522,
      "pb": 5.6458,
      "evEbitdaTTM": 19.3854
    },
    {
      "date": "2026-10-29",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.4992,
      "pb": 5.9114,
      "evEbitdaTTM": 20.109
    },
    {
      "date": "2026-10-30",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.4725,
      "pb": 5.8827,
      "evEbitdaTTM": 20.0307
    },
    {
      "date": "2026-10-31",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.9609,
      "pb": 6.4078,
      "evEbitdaTTM": 21.4611
    },
    {
      "date": "2026-11-01",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.6559,
      "pb": 6.0799,
      "evEbitdaTTM": 20.5679
    },
    {
      "date": "2026-11-02",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.5047,
      "pb": 5.9173,
      "evEbitdaTTM": 20.125
    },
    {
      "date": "2026-11-03",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.5047,
      "pb": 5.9173,
      "evEbitdaTTM": 20.125
    },
    {
      "date": "2026-11-04",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.5047,
      "pb": 5.9173,
      "evEbitdaTTM": 20.125
    },
    {
      "date": "2026-11-05",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.0224,
      "pb": 5.3988,
      "evEbitdaTTM": 18.7125
    },
    {
      "date": "2026-11-06",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.316,
      "pb": 5.7144,
      "evEbitdaTTM": 19.5723
    },
    {
      "date": "2026-11-07",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.2124,
      "pb": 5.6031,
      "evEbitdaTTM": 19.2689
    },
    {
      "date": "2026-11-08",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.8513,
      "pb": 5.215,
      "evEbitdaTTM": 18.2116
    },
    {
      "date": "2026-11-09",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.8909,
      "pb": 5.2575,
      "evEbitdaTTM": 18.3276
    },
    {
      "date": "2026-11-10",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.8909,
      "pb": 5.2575,
      "evEbitdaTTM": 18.3276
    },
    {
      "date": "2026-11-11",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.8909,
      "pb": 5.2575,
      "evEbitdaTTM": 18.3276
    },
    {
      "date": "2026-11-12",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.0464,
      "pb": 5.4246,
      "evEbitdaTTM": 18.7828
    },
    {
      "date": "2026-11-13",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.0464,
      "pb": 5.4246,
      "evEbitdaTTM": 18.7828
    },
    {
      "date": "2026-11-14",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.4082,
      "pb": 5.8136,
      "evEbitdaTTM": 19.8425
    },
    {
      "date": "2026-11-15",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.3547,
      "pb": 5.7561,
      "evEbitdaTTM": 19.6858
    },
    {
      "date": "2026-11-16",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.2806,
      "pb": 5.6764,
      "evEbitdaTTM": 19.4687
    },
    {
      "date": "2026-11-17",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.2806,
      "pb": 5.6764,
      "evEbitdaTTM": 19.4687
    },
    {
      "date": "2026-11-18",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.2806,
      "pb": 5.6764,
      "evEbitdaTTM": 19.4687
    },
    {
      "date": "2026-11-19",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 5.0169,
      "pb": 5.3929,
      "evEbitdaTTM": 18.6964
    },
    {
      "date": "2026-11-20",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.8446,
      "pb": 5.2077,
      "evEbitdaTTM": 18.1919
    },
    {
      "date": "2026-11-21",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.7978,
      "pb": 5.1575,
      "evEbitdaTTM": 18.0549
    },
    {
      "date": "2026-11-22",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.658,
      "pb": 5.0071,
      "evEbitdaTTM": 17.6453
    },
    {
      "date": "2026-11-23",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.658,
      "pb": 5.0071,
      "evEbitdaTTM": 17.6453
    },
    {
      "date": "2026-11-24",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.3843,
      "pb": 4.713,
      "evEbitdaTTM": 16.844
    },
    {
      "date": "2026-11-25",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.2628,
      "pb": 4.5823,
      "evEbitdaTTM": 16.4882
    },
    {
      "date": "2026-11-26",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.789,
      "pb": 5.1479,
      "evEbitdaTTM": 18.029
    },
    {
      "date": "2026-11-27",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.6129,
      "pb": 4.9587,
      "evEbitdaTTM": 17.5133
    },
    {
      "date": "2026-11-28",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.6129,
      "pb": 4.9587,
      "evEbitdaTTM": 17.5133
    },
    {
      "date": "2026-11-29",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.3761,
      "pb": 4.7042,
      "evEbitdaTTM": 16.82
    },
    {
      "date": "2026-11-30",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.513,
      "pb": 4.8513,
      "evEbitdaTTM": 17.221
    },
    {
      "date": "2026-12-01",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.513,
      "pb": 4.8513,
      "evEbitdaTTM": 17.221
    },
    {
      "date": "2026-12-02",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.6417,
      "pb": 4.9896,
      "evEbitdaTTM": 17.5977
    },
    {
      "date": "2026-12-03",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.7851,
      "pb": 5.1438,
      "evEbitdaTTM": 18.0177
    },
    {
      "date": "2026-12-04",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.7327,
      "pb": 5.0874,
      "evEbitdaTTM": 17.8642
    },
    {
      "date": "2026-12-05",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.6443,
      "pb": 4.9924,
      "evEbitdaTTM": 17.6053
    },
    {
      "date": "2026-12-06",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.666,
      "pb": 5.0157,
      "evEbitdaTTM": 17.6688
    },
    {
      "date": "2026-12-07",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.2253,
      "pb": 4.542,
      "evEbitdaTTM": 16.3784
    },
    {
      "date": "2026-12-08",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.2253,
      "pb": 4.542,
      "evEbitdaTTM": 16.3784
    },
    {
      "date": "2026-12-09",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.2253,
      "pb": 4.542,
      "evEbitdaTTM": 16.3784
    },
    {
      "date": "2026-12-10",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.1075,
      "pb": 4.4153,
      "evEbitdaTTM": 16.0332
    },
    {
      "date": "2026-12-11",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.2106,
      "pb": 4.5262,
      "evEbitdaTTM": 16.3352
    },
    {
      "date": "2026-12-12",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.3046,
      "pb": 4.6273,
      "evEbitdaTTM": 16.6106
    },
    {
      "date": "2026-12-13",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.1924,
      "pb": 4.5066,
      "evEbitdaTTM": 16.2819
    },
    {
      "date": "2026-12-14",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.2106,
      "pb": 4.5262,
      "evEbitdaTTM": 16.3352
    },
    {
      "date": "2026-12-15",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.2106,
      "pb": 4.5262,
      "evEbitdaTTM": 16.3352
    },
    {
      "date": "2026-12-16",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.2106,
      "pb": 4.5262,
      "evEbitdaTTM": 16.3352
    },
    {
      "date": "2026-12-17",
      "roeTTM": 42.58,
      "roicTTM": 10.76,
      "psTTM": 4.2721,
      "pb": 4.5923,
      "evEbitdaTTM": 16.5154
    },
    {
      "date": "2026-12-18",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.4269,
      "pb": 4.2153,
      "evEbitdaTTM": 14.2068
    },
    {
      "date": "2026-12-19",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.536,
      "pb": 4.3192,
      "evEbitdaTTM": 14.4777
    },
    {
      "date": "2026-12-20",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.8422,
      "pb": 4.6108,
      "evEbitdaTTM": 15.2377
    },
    {
      "date": "2026-12-21",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.8604,
      "pb": 4.6281,
      "evEbitdaTTM": 15.2828
    },
    {
      "date": "2026-12-22",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.8604,
      "pb": 4.6281,
      "evEbitdaTTM": 15.2828
    },
    {
      "date": "2026-12-23",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.8604,
      "pb": 4.6281,
      "evEbitdaTTM": 15.2828
    },
    {
      "date": "2026-12-24",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.8814,
      "pb": 4.6481,
      "evEbitdaTTM": 15.3348
    },
    {
      "date": "2026-12-25",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.7636,
      "pb": 4.5359,
      "evEbitdaTTM": 15.0424
    },
    {
      "date": "2026-12-26",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.7539,
      "pb": 4.5267,
      "evEbitdaTTM": 15.0184
    },
    {
      "date": "2026-12-27",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.8435,
      "pb": 4.612,
      "evEbitdaTTM": 15.2407
    },
    {
      "date": "2026-12-28",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.8435,
      "pb": 4.612,
      "evEbitdaTTM": 15.2407
    },
    {
      "date": "2026-12-29",
      "roeTTM": 30.79,
      "roicTTM": 9.09,
      "psTTM": 4.8435,
      "pb": 4.612,
      "evEbitdaTTM": 15.2407
    },
    {
      "date": "2026-12-30",
      "roeTTM": 30.990000000000002,
      "roicTTM": 9.02,
      "psTTM": 4.8435,
      "pb": 4.6391,
      "evEbitdaTTM": 18.0994
    },
    {
      "date": "2026-12-31",
      "roeTTM": 30.990000000000002,
      "roicTTM": 9.02,
      "psTTM": 4.7494,
      "pb": 4.5491,
      "evEbitdaTTM": 17.8283
    },
    {
      "date": "2027-01-01",
      "roeTTM": 30.990000000000002,
      "roicTTM": 9.02,
      "psTTM": 4.6506,
      "pb": 4.4544,
      "evEbitdaTTM": 17.5433
    },
    {
      "date": "2027-01-02",
      "roeTTM": 30.990000000000002,
      "roicTTM": 9.02,
      "psTTM": 4.6506,
      "pb": 4.4544,
      "evEbitdaTTM": 17.5433
    },
    {
      "date": "2027-01-03",
      "roeTTM": 30.990000000000002,
      "roicTTM": 9.02,
      "psTTM": 4.5763,
      "pb": 4.3833,
      "evEbitdaTTM": 17.3292
    }
  ],
  "CRM": [
    {
      "date": "2026-09-02",
      "roeTTM": 14.95,
      "roicTTM": 11.25,
      "psTTM": 3.7258,
      "pb": 4.6611,
      "evEbitdaTTM": 20.5384
    },
    {
      "date": "2026-09-03",
      "roeTTM": 14.95,
      "roicTTM": 11.25,
      "psTTM": 3.7258,
      "pb": 4.6611,
      "evEbitdaTTM": 20.5384
    },
    {
      "date": "2026-09-04",
      "roeTTM": 14.95,
      "roicTTM": 11.25,
      "psTTM": 3.7258,
      "pb": 4.6611,
      "evEbitdaTTM": 20.5384
    },
    {
      "date": "2026-09-05",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.9838,
      "pb": 5.7059,
      "evEbitdaTTM": 26.6196
    },
    {
      "date": "2026-09-06",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.9838,
      "pb": 5.7059,
      "evEbitdaTTM": 26.6196
    },
    {
      "date": "2026-09-07",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.8556,
      "pb": 5.5591,
      "evEbitdaTTM": 26.0196
    },
    {
      "date": "2026-09-08",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.8556,
      "pb": 5.5591,
      "evEbitdaTTM": 26.0196
    },
    {
      "date": "2026-09-09",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.8556,
      "pb": 5.5591,
      "evEbitdaTTM": 26.0196
    },
    {
      "date": "2026-09-10",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.8556,
      "pb": 5.5591,
      "evEbitdaTTM": 26.0196
    },
    {
      "date": "2026-09-11",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.738,
      "pb": 5.4244,
      "evEbitdaTTM": 25.4692
    },
    {
      "date": "2026-09-12",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.6161,
      "pb": 5.2848,
      "evEbitdaTTM": 24.8986
    },
    {
      "date": "2026-09-13",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.6161,
      "pb": 5.2848,
      "evEbitdaTTM": 24.8986
    },
    {
      "date": "2026-09-14",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.64,
      "pb": 5.3123,
      "evEbitdaTTM": 25.0108
    },
    {
      "date": "2026-09-15",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.64,
      "pb": 5.3123,
      "evEbitdaTTM": 25.0108
    },
    {
      "date": "2026-09-16",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.7761,
      "pb": 5.468,
      "evEbitdaTTM": 25.6476
    },
    {
      "date": "2026-09-17",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.8712,
      "pb": 5.5769,
      "evEbitdaTTM": 26.0924
    },
    {
      "date": "2026-09-18",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.7061,
      "pb": 5.388,
      "evEbitdaTTM": 25.3202
    },
    {
      "date": "2026-09-19",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.7061,
      "pb": 5.388,
      "evEbitdaTTM": 25.3202
    },
    {
      "date": "2026-09-20",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5625,
      "pb": 5.2235,
      "evEbitdaTTM": 24.648
    },
    {
      "date": "2026-09-21",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4565,
      "pb": 5.1021,
      "evEbitdaTTM": 24.1519
    },
    {
      "date": "2026-09-22",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4565,
      "pb": 5.1021,
      "evEbitdaTTM": 24.1519
    },
    {
      "date": "2026-09-23",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4554,
      "pb": 5.1009,
      "evEbitdaTTM": 24.1471
    },
    {
      "date": "2026-09-24",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4554,
      "pb": 5.1009,
      "evEbitdaTTM": 24.1471
    },
    {
      "date": "2026-09-25",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4546,
      "pb": 5.0999,
      "evEbitdaTTM": 24.1431
    },
    {
      "date": "2026-09-26",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4513,
      "pb": 5.0962,
      "evEbitdaTTM": 24.1278
    },
    {
      "date": "2026-09-27",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4596,
      "pb": 5.1057,
      "evEbitdaTTM": 24.1668
    },
    {
      "date": "2026-09-28",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.3834,
      "pb": 5.0185,
      "evEbitdaTTM": 23.8101
    },
    {
      "date": "2026-09-29",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.3834,
      "pb": 5.0185,
      "evEbitdaTTM": 23.8101
    },
    {
      "date": "2026-09-30",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.172,
      "pb": 4.7765,
      "evEbitdaTTM": 22.821
    },
    {
      "date": "2026-10-01",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.1909,
      "pb": 4.798,
      "evEbitdaTTM": 22.9091
    },
    {
      "date": "2026-10-02",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.3231,
      "pb": 4.9494,
      "evEbitdaTTM": 23.5278
    },
    {
      "date": "2026-10-03",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4156,
      "pb": 5.0553,
      "evEbitdaTTM": 23.9608
    },
    {
      "date": "2026-10-04",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4214,
      "pb": 5.062,
      "evEbitdaTTM": 23.988
    },
    {
      "date": "2026-10-05",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4214,
      "pb": 5.062,
      "evEbitdaTTM": 23.988
    },
    {
      "date": "2026-10-06",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.396,
      "pb": 5.0328,
      "evEbitdaTTM": 23.8688
    },
    {
      "date": "2026-10-07",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.3767,
      "pb": 5.0107,
      "evEbitdaTTM": 23.7785
    },
    {
      "date": "2026-10-08",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2938,
      "pb": 4.9158,
      "evEbitdaTTM": 23.3907
    },
    {
      "date": "2026-10-09",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2045,
      "pb": 4.8137,
      "evEbitdaTTM": 22.973
    },
    {
      "date": "2026-10-10",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2045,
      "pb": 4.8137,
      "evEbitdaTTM": 22.973
    },
    {
      "date": "2026-10-11",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2742,
      "pb": 4.8934,
      "evEbitdaTTM": 23.2991
    },
    {
      "date": "2026-10-12",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2918,
      "pb": 4.9136,
      "evEbitdaTTM": 23.3815
    },
    {
      "date": "2026-10-13",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2918,
      "pb": 4.9136,
      "evEbitdaTTM": 23.3815
    },
    {
      "date": "2026-10-14",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4153,
      "pb": 5.0549,
      "evEbitdaTTM": 23.9591
    },
    {
      "date": "2026-10-15",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.4153,
      "pb": 5.0549,
      "evEbitdaTTM": 23.9591
    },
    {
      "date": "2026-10-16",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.482,
      "pb": 5.1314,
      "evEbitdaTTM": 24.2715
    },
    {
      "date": "2026-10-17",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5026,
      "pb": 5.155,
      "evEbitdaTTM": 24.3679
    },
    {
      "date": "2026-10-18",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5026,
      "pb": 5.155,
      "evEbitdaTTM": 24.3679
    },
    {
      "date": "2026-10-19",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5085,
      "pb": 5.1617,
      "evEbitdaTTM": 24.3955
    },
    {
      "date": "2026-10-20",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5085,
      "pb": 5.1617,
      "evEbitdaTTM": 24.3955
    },
    {
      "date": "2026-10-21",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5085,
      "pb": 5.1617,
      "evEbitdaTTM": 24.3955
    },
    {
      "date": "2026-10-22",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5124,
      "pb": 5.1661,
      "evEbitdaTTM": 24.4135
    },
    {
      "date": "2026-10-23",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5423,
      "pb": 5.2004,
      "evEbitdaTTM": 24.5537
    },
    {
      "date": "2026-10-24",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.6322,
      "pb": 5.3032,
      "evEbitdaTTM": 24.974
    },
    {
      "date": "2026-10-25",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5732,
      "pb": 5.2357,
      "evEbitdaTTM": 24.6979
    },
    {
      "date": "2026-10-26",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5732,
      "pb": 5.2357,
      "evEbitdaTTM": 24.6979
    },
    {
      "date": "2026-10-27",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.6559,
      "pb": 5.3305,
      "evEbitdaTTM": 25.0853
    },
    {
      "date": "2026-10-28",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.6419,
      "pb": 5.3144,
      "evEbitdaTTM": 25.0196
    },
    {
      "date": "2026-10-29",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5533,
      "pb": 5.213,
      "evEbitdaTTM": 24.605
    },
    {
      "date": "2026-10-30",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.5334,
      "pb": 5.1901,
      "evEbitdaTTM": 24.5117
    },
    {
      "date": "2026-10-31",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.3214,
      "pb": 4.9475,
      "evEbitdaTTM": 23.5199
    },
    {
      "date": "2026-11-01",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.3688,
      "pb": 5.0017,
      "evEbitdaTTM": 23.7417
    },
    {
      "date": "2026-11-02",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2926,
      "pb": 4.9145,
      "evEbitdaTTM": 23.385
    },
    {
      "date": "2026-11-03",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2926,
      "pb": 4.9145,
      "evEbitdaTTM": 23.385
    },
    {
      "date": "2026-11-04",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2926,
      "pb": 4.9145,
      "evEbitdaTTM": 23.385
    },
    {
      "date": "2026-11-05",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.2366,
      "pb": 4.8503,
      "evEbitdaTTM": 23.1229
    },
    {
      "date": "2026-11-06",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.162,
      "pb": 4.765,
      "evEbitdaTTM": 22.7741
    },
    {
      "date": "2026-11-07",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.254,
      "pb": 4.8703,
      "evEbitdaTTM": 23.2044
    },
    {
      "date": "2026-11-08",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.1659,
      "pb": 4.7695,
      "evEbitdaTTM": 22.7925
    },
    {
      "date": "2026-11-09",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.0019,
      "pb": 4.5816,
      "evEbitdaTTM": 22.0247
    },
    {
      "date": "2026-11-10",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.0019,
      "pb": 4.5816,
      "evEbitdaTTM": 22.0247
    },
    {
      "date": "2026-11-11",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.0019,
      "pb": 4.5816,
      "evEbitdaTTM": 22.0247
    },
    {
      "date": "2026-11-12",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.026,
      "pb": 4.6093,
      "evEbitdaTTM": 22.1378
    },
    {
      "date": "2026-11-13",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.026,
      "pb": 4.6093,
      "evEbitdaTTM": 22.1378
    },
    {
      "date": "2026-11-14",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.0835,
      "pb": 4.6751,
      "evEbitdaTTM": 22.4068
    },
    {
      "date": "2026-11-15",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.0753,
      "pb": 4.6657,
      "evEbitdaTTM": 22.3683
    },
    {
      "date": "2026-11-16",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.0803,
      "pb": 4.6715,
      "evEbitdaTTM": 22.3919
    },
    {
      "date": "2026-11-17",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.0803,
      "pb": 4.6715,
      "evEbitdaTTM": 22.3919
    },
    {
      "date": "2026-11-18",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.0803,
      "pb": 4.6715,
      "evEbitdaTTM": 22.3919
    },
    {
      "date": "2026-11-19",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 4.024,
      "pb": 4.6069,
      "evEbitdaTTM": 22.1281
    },
    {
      "date": "2026-11-20",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.6435,
      "pb": 4.1714,
      "evEbitdaTTM": 20.348
    },
    {
      "date": "2026-11-21",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.5664,
      "pb": 4.083,
      "evEbitdaTTM": 19.9869
    },
    {
      "date": "2026-11-22",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.4336,
      "pb": 3.931,
      "evEbitdaTTM": 19.3655
    },
    {
      "date": "2026-11-23",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.4336,
      "pb": 3.931,
      "evEbitdaTTM": 19.3655
    },
    {
      "date": "2026-11-24",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.3832,
      "pb": 3.8733,
      "evEbitdaTTM": 19.1297
    },
    {
      "date": "2026-11-25",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.3842,
      "pb": 3.8745,
      "evEbitdaTTM": 19.1346
    },
    {
      "date": "2026-11-26",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.4738,
      "pb": 3.9771,
      "evEbitdaTTM": 19.5539
    },
    {
      "date": "2026-11-27",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.6199,
      "pb": 4.1444,
      "evEbitdaTTM": 20.2376
    },
    {
      "date": "2026-11-28",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.6199,
      "pb": 4.1444,
      "evEbitdaTTM": 20.2376
    },
    {
      "date": "2026-11-29",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.6939,
      "pb": 4.2291,
      "evEbitdaTTM": 20.5838
    },
    {
      "date": "2026-11-30",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.7127,
      "pb": 4.2505,
      "evEbitdaTTM": 20.6714
    },
    {
      "date": "2026-12-01",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.7127,
      "pb": 4.2505,
      "evEbitdaTTM": 20.6714
    },
    {
      "date": "2026-12-02",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.7127,
      "pb": 4.2505,
      "evEbitdaTTM": 20.6714
    },
    {
      "date": "2026-12-03",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.6256,
      "pb": 4.1508,
      "evEbitdaTTM": 20.2639
    },
    {
      "date": "2026-12-04",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.643,
      "pb": 4.1708,
      "evEbitdaTTM": 20.3454
    },
    {
      "date": "2026-12-05",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.6033,
      "pb": 4.1253,
      "evEbitdaTTM": 20.1596
    },
    {
      "date": "2026-12-06",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.4255,
      "pb": 3.9218,
      "evEbitdaTTM": 19.3278
    },
    {
      "date": "2026-12-07",
      "roeTTM": 20.150000000000002,
      "roicTTM": 13.18,
      "psTTM": 3.3759,
      "pb": 3.865,
      "evEbitdaTTM": 19.0956
    },
    {
      "date": "2026-12-08",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 3.2737,
      "pb": 3.6211,
      "evEbitdaTTM": 18.6214
    },
    {
      "date": "2026-12-09",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 3.1663,
      "pb": 3.5023,
      "evEbitdaTTM": 18.1208
    },
    {
      "date": "2026-12-10",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 3.166,
      "pb": 3.5019,
      "evEbitdaTTM": 18.1192
    },
    {
      "date": "2026-12-11",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 3.2217,
      "pb": 3.5635,
      "evEbitdaTTM": 18.3788
    },
    {
      "date": "2026-12-12",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 3.0704,
      "pb": 3.3962,
      "evEbitdaTTM": 17.6737
    },
    {
      "date": "2026-12-13",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.9764,
      "pb": 3.2922,
      "evEbitdaTTM": 17.2355
    },
    {
      "date": "2026-12-14",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.8909,
      "pb": 3.1976,
      "evEbitdaTTM": 16.8367
    },
    {
      "date": "2026-12-15",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.8909,
      "pb": 3.1976,
      "evEbitdaTTM": 16.8367
    },
    {
      "date": "2026-12-16",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.8909,
      "pb": 3.1976,
      "evEbitdaTTM": 16.8367
    },
    {
      "date": "2026-12-17",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.89,
      "pb": 3.1966,
      "evEbitdaTTM": 16.8326
    },
    {
      "date": "2026-12-18",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.8302,
      "pb": 3.1305,
      "evEbitdaTTM": 16.5542
    },
    {
      "date": "2026-12-19",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7542,
      "pb": 3.0464,
      "evEbitdaTTM": 16.1996
    },
    {
      "date": "2026-12-20",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7976,
      "pb": 3.0944,
      "evEbitdaTTM": 16.4019
    },
    {
      "date": "2026-12-21",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7698,
      "pb": 3.0637,
      "evEbitdaTTM": 16.2725
    },
    {
      "date": "2026-12-22",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7698,
      "pb": 3.0637,
      "evEbitdaTTM": 16.2725
    },
    {
      "date": "2026-12-23",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7698,
      "pb": 3.0637,
      "evEbitdaTTM": 16.2725
    },
    {
      "date": "2026-12-24",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7292,
      "pb": 3.0188,
      "evEbitdaTTM": 16.0833
    },
    {
      "date": "2026-12-25",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7176,
      "pb": 3.006,
      "evEbitdaTTM": 16.0292
    },
    {
      "date": "2026-12-26",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.702,
      "pb": 2.9887,
      "evEbitdaTTM": 15.9564
    },
    {
      "date": "2026-12-27",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7524,
      "pb": 3.0444,
      "evEbitdaTTM": 16.1914
    },
    {
      "date": "2026-12-28",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7524,
      "pb": 3.0444,
      "evEbitdaTTM": 16.1914
    },
    {
      "date": "2026-12-29",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7524,
      "pb": 3.0444,
      "evEbitdaTTM": 16.1914
    },
    {
      "date": "2026-12-30",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7524,
      "pb": 3.0444,
      "evEbitdaTTM": 16.1914
    },
    {
      "date": "2026-12-31",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7412,
      "pb": 3.032,
      "evEbitdaTTM": 16.139
    },
    {
      "date": "2027-01-01",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7457,
      "pb": 3.0371,
      "evEbitdaTTM": 16.1603
    },
    {
      "date": "2027-01-02",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.7457,
      "pb": 3.0371,
      "evEbitdaTTM": 16.1603
    },
    {
      "date": "2027-01-03",
      "roeTTM": 22.259999999999998,
      "roicTTM": 12.6,
      "psTTM": 2.6871,
      "pb": 2.9722,
      "evEbitdaTTM": 15.8867
    }
  ],
  "PLTR": [
    {
      "date": "2026-09-02",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 70.1865,
      "pb": 44.2046,
      "evEbitdaTTM": 161.5073
    },
    {
      "date": "2026-09-03",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 70.1865,
      "pb": 44.2046,
      "evEbitdaTTM": 161.5073
    },
    {
      "date": "2026-09-04",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 70.1865,
      "pb": 44.2046,
      "evEbitdaTTM": 161.5073
    },
    {
      "date": "2026-09-05",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 71.2542,
      "pb": 44.877,
      "evEbitdaTTM": 163.9757
    },
    {
      "date": "2026-09-06",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 71.2542,
      "pb": 44.877,
      "evEbitdaTTM": 163.9757
    },
    {
      "date": "2026-09-07",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 68.0532,
      "pb": 42.8609,
      "evEbitdaTTM": 156.575
    },
    {
      "date": "2026-09-08",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 68.0532,
      "pb": 42.8609,
      "evEbitdaTTM": 156.575
    },
    {
      "date": "2026-09-09",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 68.0532,
      "pb": 42.8609,
      "evEbitdaTTM": 156.575
    },
    {
      "date": "2026-09-10",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 68.0532,
      "pb": 42.8609,
      "evEbitdaTTM": 156.575
    },
    {
      "date": "2026-09-11",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 66.375,
      "pb": 41.804,
      "evEbitdaTTM": 152.695
    },
    {
      "date": "2026-09-12",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 65.467,
      "pb": 41.2321,
      "evEbitdaTTM": 150.5957
    },
    {
      "date": "2026-09-13",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 65.467,
      "pb": 41.2321,
      "evEbitdaTTM": 150.5957
    },
    {
      "date": "2026-09-14",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 65.2815,
      "pb": 41.1153,
      "evEbitdaTTM": 150.167
    },
    {
      "date": "2026-09-15",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 65.2815,
      "pb": 41.1153,
      "evEbitdaTTM": 150.167
    },
    {
      "date": "2026-09-16",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 65.2815,
      "pb": 41.1153,
      "evEbitdaTTM": 150.167
    },
    {
      "date": "2026-09-17",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 67.655,
      "pb": 42.6102,
      "evEbitdaTTM": 155.6544
    },
    {
      "date": "2026-09-18",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 67.3612,
      "pb": 42.4252,
      "evEbitdaTTM": 154.9752
    },
    {
      "date": "2026-09-19",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 67.3612,
      "pb": 42.4252,
      "evEbitdaTTM": 154.9752
    },
    {
      "date": "2026-09-20",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 68.7978,
      "pb": 43.3299,
      "evEbitdaTTM": 158.2965
    },
    {
      "date": "2026-09-21",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 69.3443,
      "pb": 43.6741,
      "evEbitdaTTM": 159.56
    },
    {
      "date": "2026-09-22",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 69.3443,
      "pb": 43.6741,
      "evEbitdaTTM": 159.56
    },
    {
      "date": "2026-09-23",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 71.1908,
      "pb": 44.8371,
      "evEbitdaTTM": 163.8291
    },
    {
      "date": "2026-09-24",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 71.1908,
      "pb": 44.8371,
      "evEbitdaTTM": 163.8291
    },
    {
      "date": "2026-09-25",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 74.7781,
      "pb": 47.0965,
      "evEbitdaTTM": 172.123
    },
    {
      "date": "2026-09-26",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 75.1802,
      "pb": 47.3497,
      "evEbitdaTTM": 173.0526
    },
    {
      "date": "2026-09-27",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 74.0404,
      "pb": 46.6318,
      "evEbitdaTTM": 170.4172
    },
    {
      "date": "2026-09-28",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 74.0404,
      "pb": 46.6318,
      "evEbitdaTTM": 170.4172
    },
    {
      "date": "2026-09-29",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 74.0404,
      "pb": 46.6318,
      "evEbitdaTTM": 170.4172
    },
    {
      "date": "2026-09-30",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 74.0404,
      "pb": 46.6318,
      "evEbitdaTTM": 170.4172
    },
    {
      "date": "2026-10-01",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 72.557,
      "pb": 45.6975,
      "evEbitdaTTM": 166.9877
    },
    {
      "date": "2026-10-02",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 73.0176,
      "pb": 45.9876,
      "evEbitdaTTM": 168.0526
    },
    {
      "date": "2026-10-03",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 74.1848,
      "pb": 46.7227,
      "evEbitdaTTM": 170.7512
    },
    {
      "date": "2026-10-04",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 73.8491,
      "pb": 46.5113,
      "evEbitdaTTM": 169.975
    },
    {
      "date": "2026-10-05",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 73.8491,
      "pb": 46.5113,
      "evEbitdaTTM": 169.975
    },
    {
      "date": "2026-10-06",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 73.6812,
      "pb": 46.4056,
      "evEbitdaTTM": 169.5869
    },
    {
      "date": "2026-10-07",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 74.0462,
      "pb": 46.6354,
      "evEbitdaTTM": 170.4307
    },
    {
      "date": "2026-10-08",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 75.2232,
      "pb": 47.3767,
      "evEbitdaTTM": 173.1518
    },
    {
      "date": "2026-10-09",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 75.309,
      "pb": 47.4308,
      "evEbitdaTTM": 173.3504
    },
    {
      "date": "2026-10-10",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 75.309,
      "pb": 47.4308,
      "evEbitdaTTM": 173.3504
    },
    {
      "date": "2026-10-11",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 81.0942,
      "pb": 51.0744,
      "evEbitdaTTM": 186.7256
    },
    {
      "date": "2026-10-12",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 81.6056,
      "pb": 51.3965,
      "evEbitdaTTM": 187.9079
    },
    {
      "date": "2026-10-13",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 81.6056,
      "pb": 51.3965,
      "evEbitdaTTM": 187.9079
    },
    {
      "date": "2026-10-14",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 81.4085,
      "pb": 51.2723,
      "evEbitdaTTM": 187.4522
    },
    {
      "date": "2026-10-15",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 81.4085,
      "pb": 51.2723,
      "evEbitdaTTM": 187.4522
    },
    {
      "date": "2026-10-16",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 78.2173,
      "pb": 49.2625,
      "evEbitdaTTM": 180.0741
    },
    {
      "date": "2026-10-17",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 78.1353,
      "pb": 49.2108,
      "evEbitdaTTM": 179.8846
    },
    {
      "date": "2026-10-18",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 78.1353,
      "pb": 49.2108,
      "evEbitdaTTM": 179.8846
    },
    {
      "date": "2026-10-19",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 72.6194,
      "pb": 45.7369,
      "evEbitdaTTM": 167.1321
    },
    {
      "date": "2026-10-20",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 72.6194,
      "pb": 45.7369,
      "evEbitdaTTM": 167.1321
    },
    {
      "date": "2026-10-21",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 72.6194,
      "pb": 45.7369,
      "evEbitdaTTM": 167.1321
    },
    {
      "date": "2026-10-22",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 75.4027,
      "pb": 47.4898,
      "evEbitdaTTM": 173.567
    },
    {
      "date": "2026-10-23",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 78.7442,
      "pb": 49.5944,
      "evEbitdaTTM": 181.2925
    },
    {
      "date": "2026-10-24",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 76.2147,
      "pb": 48.0012,
      "evEbitdaTTM": 175.4442
    },
    {
      "date": "2026-10-25",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 76.8041,
      "pb": 48.3725,
      "evEbitdaTTM": 176.807
    },
    {
      "date": "2026-10-26",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 76.8041,
      "pb": 48.3725,
      "evEbitdaTTM": 176.807
    },
    {
      "date": "2026-10-27",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 76.8041,
      "pb": 48.3725,
      "evEbitdaTTM": 176.807
    },
    {
      "date": "2026-10-28",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 77.62,
      "pb": 48.8863,
      "evEbitdaTTM": 178.6933
    },
    {
      "date": "2026-10-29",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 77.5771,
      "pb": 48.8592,
      "evEbitdaTTM": 178.594
    },
    {
      "date": "2026-10-30",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 76.8276,
      "pb": 48.3872,
      "evEbitdaTTM": 176.8612
    },
    {
      "date": "2026-10-31",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 76.6753,
      "pb": 48.2913,
      "evEbitdaTTM": 176.5092
    },
    {
      "date": "2026-11-01",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 76.6753,
      "pb": 48.2913,
      "evEbitdaTTM": 176.5092
    },
    {
      "date": "2026-11-02",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 71.8699,
      "pb": 45.2648,
      "evEbitdaTTM": 165.3993
    },
    {
      "date": "2026-11-03",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 71.8699,
      "pb": 45.2648,
      "evEbitdaTTM": 165.3993
    },
    {
      "date": "2026-11-04",
      "roeTTM": 37.47,
      "roicTTM": 37.47,
      "psTTM": 69.6175,
      "pb": 43.8462,
      "evEbitdaTTM": 160.1917
    },
    {
      "date": "2026-11-05",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 57.8322,
      "pb": 37.5398,
      "evEbitdaTTM": 124.5427
    },
    {
      "date": "2026-11-06",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 56.6228,
      "pb": 36.7548,
      "evEbitdaTTM": 121.9157
    },
    {
      "date": "2026-11-07",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 56.6228,
      "pb": 36.7548,
      "evEbitdaTTM": 121.9157
    },
    {
      "date": "2026-11-08",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 53.2133,
      "pb": 34.5416,
      "evEbitdaTTM": 114.5097
    },
    {
      "date": "2026-11-09",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 53.0216,
      "pb": 34.4172,
      "evEbitdaTTM": 114.0932
    },
    {
      "date": "2026-11-10",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 53.0216,
      "pb": 34.4172,
      "evEbitdaTTM": 114.0932
    },
    {
      "date": "2026-11-11",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 56.0714,
      "pb": 36.3968,
      "evEbitdaTTM": 120.7178
    },
    {
      "date": "2026-11-12",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 55.8119,
      "pb": 36.2284,
      "evEbitdaTTM": 120.1541
    },
    {
      "date": "2026-11-13",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 55.8119,
      "pb": 36.2284,
      "evEbitdaTTM": 120.1541
    },
    {
      "date": "2026-11-14",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 56.7243,
      "pb": 36.8206,
      "evEbitdaTTM": 122.1361
    },
    {
      "date": "2026-11-15",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 55.5375,
      "pb": 36.0502,
      "evEbitdaTTM": 119.5581
    },
    {
      "date": "2026-11-16",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 55.5375,
      "pb": 36.0502,
      "evEbitdaTTM": 119.5581
    },
    {
      "date": "2026-11-17",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 55.5375,
      "pb": 36.0502,
      "evEbitdaTTM": 119.5581
    },
    {
      "date": "2026-11-18",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 55.5375,
      "pb": 36.0502,
      "evEbitdaTTM": 119.5581
    },
    {
      "date": "2026-11-19",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 51.8909,
      "pb": 33.6832,
      "evEbitdaTTM": 111.6372
    },
    {
      "date": "2026-11-20",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 51.6694,
      "pb": 33.5395,
      "evEbitdaTTM": 111.1561
    },
    {
      "date": "2026-11-21",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 50.8066,
      "pb": 32.9794,
      "evEbitdaTTM": 109.2818
    },
    {
      "date": "2026-11-22",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 47.4378,
      "pb": 30.7926,
      "evEbitdaTTM": 101.9642
    },
    {
      "date": "2026-11-23",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 47.4378,
      "pb": 30.7926,
      "evEbitdaTTM": 101.9642
    },
    {
      "date": "2026-11-24",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 47.4378,
      "pb": 30.7926,
      "evEbitdaTTM": 101.9642
    },
    {
      "date": "2026-11-25",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 52.0397,
      "pb": 33.7798,
      "evEbitdaTTM": 111.9604
    },
    {
      "date": "2026-11-26",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 53.2861,
      "pb": 34.5888,
      "evEbitdaTTM": 114.6677
    },
    {
      "date": "2026-11-27",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 54.106,
      "pb": 35.121,
      "evEbitdaTTM": 116.4486
    },
    {
      "date": "2026-11-28",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 54.106,
      "pb": 35.121,
      "evEbitdaTTM": 116.4486
    },
    {
      "date": "2026-11-29",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 54.0828,
      "pb": 35.106,
      "evEbitdaTTM": 116.3984
    },
    {
      "date": "2026-11-30",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 56.9194,
      "pb": 36.9473,
      "evEbitdaTTM": 122.5598
    },
    {
      "date": "2026-12-01",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 56.9194,
      "pb": 36.9473,
      "evEbitdaTTM": 122.5598
    },
    {
      "date": "2026-12-02",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 55.6697,
      "pb": 36.1361,
      "evEbitdaTTM": 119.8453
    },
    {
      "date": "2026-12-03",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 59.6898,
      "pb": 38.7456,
      "evEbitdaTTM": 128.5777
    },
    {
      "date": "2026-12-04",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 60.7775,
      "pb": 39.4516,
      "evEbitdaTTM": 130.9403
    },
    {
      "date": "2026-12-05",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 60.0931,
      "pb": 39.0074,
      "evEbitdaTTM": 129.4538
    },
    {
      "date": "2026-12-06",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 58.8203,
      "pb": 38.1812,
      "evEbitdaTTM": 126.689
    },
    {
      "date": "2026-12-07",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 58.8203,
      "pb": 38.1812,
      "evEbitdaTTM": 126.689
    },
    {
      "date": "2026-12-08",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 58.8203,
      "pb": 38.1812,
      "evEbitdaTTM": 126.689
    },
    {
      "date": "2026-12-09",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 58.5029,
      "pb": 37.9752,
      "evEbitdaTTM": 125.9996
    },
    {
      "date": "2026-12-10",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 60.9692,
      "pb": 39.5761,
      "evEbitdaTTM": 131.3568
    },
    {
      "date": "2026-12-11",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 62.2883,
      "pb": 40.4323,
      "evEbitdaTTM": 134.2221
    },
    {
      "date": "2026-12-12",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 62.2883,
      "pb": 40.4323,
      "evEbitdaTTM": 134.2221
    },
    {
      "date": "2026-12-13",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 59.4518,
      "pb": 38.5911,
      "evEbitdaTTM": 128.0606
    },
    {
      "date": "2026-12-14",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 59.4518,
      "pb": 38.5911,
      "evEbitdaTTM": 128.0606
    },
    {
      "date": "2026-12-15",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 59.4518,
      "pb": 38.5911,
      "evEbitdaTTM": 128.0606
    },
    {
      "date": "2026-12-16",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 58.1492,
      "pb": 37.7456,
      "evEbitdaTTM": 125.2312
    },
    {
      "date": "2026-12-17",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 58.1492,
      "pb": 37.7456,
      "evEbitdaTTM": 125.2312
    },
    {
      "date": "2026-12-18",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 60.4865,
      "pb": 39.2628,
      "evEbitdaTTM": 130.3083
    },
    {
      "date": "2026-12-19",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 64.4008,
      "pb": 41.8036,
      "evEbitdaTTM": 138.8109
    },
    {
      "date": "2026-12-20",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 67.4209,
      "pb": 43.764,
      "evEbitdaTTM": 145.3709
    },
    {
      "date": "2026-12-21",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 67.5283,
      "pb": 43.8337,
      "evEbitdaTTM": 145.6043
    },
    {
      "date": "2026-12-22",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 67.5283,
      "pb": 43.8337,
      "evEbitdaTTM": 145.6043
    },
    {
      "date": "2026-12-23",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 67.5283,
      "pb": 43.8337,
      "evEbitdaTTM": 145.6043
    },
    {
      "date": "2026-12-24",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.4474,
      "pb": 44.4303,
      "evEbitdaTTM": 147.6006
    },
    {
      "date": "2026-12-25",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.0209,
      "pb": 44.1534,
      "evEbitdaTTM": 146.6743
    },
    {
      "date": "2026-12-26",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.7086,
      "pb": 44.5998,
      "evEbitdaTTM": 148.1679
    },
    {
      "date": "2026-12-27",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.8177,
      "pb": 44.6706,
      "evEbitdaTTM": 148.4049
    },
    {
      "date": "2026-12-28",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.8177,
      "pb": 44.6706,
      "evEbitdaTTM": 148.4049
    },
    {
      "date": "2026-12-29",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.8177,
      "pb": 44.6706,
      "evEbitdaTTM": 148.4049
    },
    {
      "date": "2026-12-30",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.8177,
      "pb": 44.6706,
      "evEbitdaTTM": 148.4049
    },
    {
      "date": "2026-12-31",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.3747,
      "pb": 44.3831,
      "evEbitdaTTM": 147.4426
    },
    {
      "date": "2027-01-01",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.94,
      "pb": 44.75,
      "evEbitdaTTM": 148.6706
    },
    {
      "date": "2027-01-02",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 68.94,
      "pb": 44.75,
      "evEbitdaTTM": 148.6706
    },
    {
      "date": "2027-01-03",
      "roeTTM": 39.839999999999996,
      "roicTTM": 39.839999999999996,
      "psTTM": 70.3913,
      "pb": 45.6921,
      "evEbitdaTTM": 151.8232
    }
  ],
  "NVDA": [
    {
      "date": "2026-09-02",
      "roeTTM": 111.66,
      "roicTTM": 105.41,
      "psTTM": 21.3932,
      "pb": 27.7427,
      "evEbitdaTTM": 32.7357
    },
    {
      "date": "2026-09-03",
      "roeTTM": 111.66,
      "roicTTM": 105.41,
      "psTTM": 21.3932,
      "pb": 27.7427,
      "evEbitdaTTM": 32.7357
    },
    {
      "date": "2026-09-04",
      "roeTTM": 111.66,
      "roicTTM": 105.41,
      "psTTM": 21.3932,
      "pb": 27.7427,
      "evEbitdaTTM": 32.7357
    },
    {
      "date": "2026-09-05",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.8509,
      "pb": 23.6186,
      "evEbitdaTTM": 26.9418
    },
    {
      "date": "2026-09-06",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.8509,
      "pb": 23.6186,
      "evEbitdaTTM": 26.9418
    },
    {
      "date": "2026-09-07",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.3242,
      "pb": 24.2448,
      "evEbitdaTTM": 27.6547
    },
    {
      "date": "2026-09-08",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.3242,
      "pb": 24.2448,
      "evEbitdaTTM": 27.6547
    },
    {
      "date": "2026-09-09",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.3242,
      "pb": 24.2448,
      "evEbitdaTTM": 27.6547
    },
    {
      "date": "2026-09-10",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.3242,
      "pb": 24.2448,
      "evEbitdaTTM": 27.6547
    },
    {
      "date": "2026-09-11",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.8732,
      "pb": 23.6481,
      "evEbitdaTTM": 26.9753
    },
    {
      "date": "2026-09-12",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.4922,
      "pb": 23.1439,
      "evEbitdaTTM": 26.4014
    },
    {
      "date": "2026-09-13",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.4922,
      "pb": 23.1439,
      "evEbitdaTTM": 26.4014
    },
    {
      "date": "2026-09-14",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.3641,
      "pb": 22.9745,
      "evEbitdaTTM": 26.2085
    },
    {
      "date": "2026-09-15",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.3641,
      "pb": 22.9745,
      "evEbitdaTTM": 26.2085
    },
    {
      "date": "2026-09-16",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.68,
      "pb": 22.0694,
      "evEbitdaTTM": 25.1781
    },
    {
      "date": "2026-09-17",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.8829,
      "pb": 22.3377,
      "evEbitdaTTM": 25.4836
    },
    {
      "date": "2026-09-18",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.0809,
      "pb": 22.5998,
      "evEbitdaTTM": 25.782
    },
    {
      "date": "2026-09-19",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.0809,
      "pb": 22.5998,
      "evEbitdaTTM": 25.782
    },
    {
      "date": "2026-09-20",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.4858,
      "pb": 23.1355,
      "evEbitdaTTM": 26.3918
    },
    {
      "date": "2026-09-21",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.6807,
      "pb": 23.3934,
      "evEbitdaTTM": 26.6854
    },
    {
      "date": "2026-09-22",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.6807,
      "pb": 23.3934,
      "evEbitdaTTM": 26.6854
    },
    {
      "date": "2026-09-23",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.8112,
      "pb": 23.566,
      "evEbitdaTTM": 26.8819
    },
    {
      "date": "2026-09-24",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.8112,
      "pb": 23.566,
      "evEbitdaTTM": 26.8819
    },
    {
      "date": "2026-09-25",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.1978,
      "pb": 24.0775,
      "evEbitdaTTM": 27.4642
    },
    {
      "date": "2026-09-26",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.7268,
      "pb": 23.4544,
      "evEbitdaTTM": 26.7549
    },
    {
      "date": "2026-09-27",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.8947,
      "pb": 23.6765,
      "evEbitdaTTM": 27.0077
    },
    {
      "date": "2026-09-28",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.9034,
      "pb": 23.6881,
      "evEbitdaTTM": 27.0209
    },
    {
      "date": "2026-09-29",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.9034,
      "pb": 23.6881,
      "evEbitdaTTM": 27.0209
    },
    {
      "date": "2026-09-30",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.4825,
      "pb": 24.4543,
      "evEbitdaTTM": 27.8931
    },
    {
      "date": "2026-10-01",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.2805,
      "pb": 24.1869,
      "evEbitdaTTM": 27.5888
    },
    {
      "date": "2026-10-02",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.3306,
      "pb": 24.2532,
      "evEbitdaTTM": 27.6643
    },
    {
      "date": "2026-10-03",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.3553,
      "pb": 24.2859,
      "evEbitdaTTM": 27.7014
    },
    {
      "date": "2026-10-04",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.8842,
      "pb": 24.9858,
      "evEbitdaTTM": 28.4982
    },
    {
      "date": "2026-10-05",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.8842,
      "pb": 24.9858,
      "evEbitdaTTM": 28.4982
    },
    {
      "date": "2026-10-06",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.6098,
      "pb": 24.6227,
      "evEbitdaTTM": 28.0848
    },
    {
      "date": "2026-10-07",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.8982,
      "pb": 25.0042,
      "evEbitdaTTM": 28.5191
    },
    {
      "date": "2026-10-08",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 19.2312,
      "pb": 25.4449,
      "evEbitdaTTM": 29.0208
    },
    {
      "date": "2026-10-09",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.9248,
      "pb": 25.0394,
      "evEbitdaTTM": 28.5593
    },
    {
      "date": "2026-10-10",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.9248,
      "pb": 25.0394,
      "evEbitdaTTM": 28.5593
    },
    {
      "date": "2026-10-11",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.3338,
      "pb": 24.2575,
      "evEbitdaTTM": 27.669
    },
    {
      "date": "2026-10-12",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.2383,
      "pb": 24.1312,
      "evEbitdaTTM": 27.5253
    },
    {
      "date": "2026-10-13",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.2383,
      "pb": 24.1312,
      "evEbitdaTTM": 27.5253
    },
    {
      "date": "2026-10-14",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.1167,
      "pb": 23.9702,
      "evEbitdaTTM": 27.3421
    },
    {
      "date": "2026-10-15",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 18.1167,
      "pb": 23.9702,
      "evEbitdaTTM": 27.3421
    },
    {
      "date": "2026-10-16",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.917,
      "pb": 23.706,
      "evEbitdaTTM": 27.0412
    },
    {
      "date": "2026-10-17",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.1143,
      "pb": 22.644,
      "evEbitdaTTM": 25.8323
    },
    {
      "date": "2026-10-18",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.1143,
      "pb": 22.644,
      "evEbitdaTTM": 25.8323
    },
    {
      "date": "2026-10-19",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.0332,
      "pb": 22.5367,
      "evEbitdaTTM": 25.7101
    },
    {
      "date": "2026-10-20",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.0332,
      "pb": 22.5367,
      "evEbitdaTTM": 25.7101
    },
    {
      "date": "2026-10-21",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.0332,
      "pb": 22.5367,
      "evEbitdaTTM": 25.7101
    },
    {
      "date": "2026-10-22",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.9765,
      "pb": 22.4616,
      "evEbitdaTTM": 25.6246
    },
    {
      "date": "2026-10-23",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.5001,
      "pb": 23.1545,
      "evEbitdaTTM": 26.4134
    },
    {
      "date": "2026-10-24",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.6568,
      "pb": 23.3618,
      "evEbitdaTTM": 26.6494
    },
    {
      "date": "2026-10-25",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.8964,
      "pb": 22.3556,
      "evEbitdaTTM": 25.504
    },
    {
      "date": "2026-10-26",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.8964,
      "pb": 22.3556,
      "evEbitdaTTM": 25.504
    },
    {
      "date": "2026-10-27",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.781,
      "pb": 22.203,
      "evEbitdaTTM": 25.3303
    },
    {
      "date": "2026-10-28",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.0972,
      "pb": 22.6214,
      "evEbitdaTTM": 25.8065
    },
    {
      "date": "2026-10-29",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.3204,
      "pb": 22.9166,
      "evEbitdaTTM": 26.1426
    },
    {
      "date": "2026-10-30",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.4174,
      "pb": 23.045,
      "evEbitdaTTM": 26.2888
    },
    {
      "date": "2026-10-31",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 17.0149,
      "pb": 22.5124,
      "evEbitdaTTM": 25.6825
    },
    {
      "date": "2026-11-01",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.4358,
      "pb": 21.7462,
      "evEbitdaTTM": 24.8103
    },
    {
      "date": "2026-11-02",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.2783,
      "pb": 21.5379,
      "evEbitdaTTM": 24.5731
    },
    {
      "date": "2026-11-03",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.2783,
      "pb": 21.5379,
      "evEbitdaTTM": 24.5731
    },
    {
      "date": "2026-11-04",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.2783,
      "pb": 21.5379,
      "evEbitdaTTM": 24.5731
    },
    {
      "date": "2026-11-05",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.0731,
      "pb": 21.2663,
      "evEbitdaTTM": 24.2639
    },
    {
      "date": "2026-11-06",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 16.4414,
      "pb": 21.7536,
      "evEbitdaTTM": 24.8187
    },
    {
      "date": "2026-11-07",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 15.9196,
      "pb": 21.0632,
      "evEbitdaTTM": 24.0327
    },
    {
      "date": "2026-11-08",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 14.4456,
      "pb": 19.113,
      "evEbitdaTTM": 21.8125
    },
    {
      "date": "2026-11-09",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 14.8465,
      "pb": 19.6434,
      "evEbitdaTTM": 22.4164
    },
    {
      "date": "2026-11-10",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 14.8465,
      "pb": 19.6434,
      "evEbitdaTTM": 22.4164
    },
    {
      "date": "2026-11-11",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 14.8465,
      "pb": 19.6434,
      "evEbitdaTTM": 22.4164
    },
    {
      "date": "2026-11-12",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 14.2125,
      "pb": 18.8046,
      "evEbitdaTTM": 21.4615
    },
    {
      "date": "2026-11-13",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 14.2125,
      "pb": 18.8046,
      "evEbitdaTTM": 21.4615
    },
    {
      "date": "2026-11-14",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 13.8195,
      "pb": 18.2847,
      "evEbitdaTTM": 20.8696
    },
    {
      "date": "2026-11-15",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 13.2198,
      "pb": 17.4911,
      "evEbitdaTTM": 19.9662
    },
    {
      "date": "2026-11-16",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 12.9541,
      "pb": 17.1396,
      "evEbitdaTTM": 19.566
    },
    {
      "date": "2026-11-17",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 12.9541,
      "pb": 17.1396,
      "evEbitdaTTM": 19.566
    },
    {
      "date": "2026-11-18",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 12.9541,
      "pb": 17.1396,
      "evEbitdaTTM": 19.566
    },
    {
      "date": "2026-11-19",
      "roeTTM": 110.11,
      "roicTTM": 101.59,
      "psTTM": 12.4203,
      "pb": 16.4333,
      "evEbitdaTTM": 18.7621
    },
    {
      "date": "2026-11-20",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.3552,
      "pb": 14.0497,
      "evEbitdaTTM": 15.4215
    },
    {
      "date": "2026-11-21",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.0555,
      "pb": 13.643,
      "evEbitdaTTM": 15.0918
    },
    {
      "date": "2026-11-22",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.7237,
      "pb": 13.193,
      "evEbitdaTTM": 14.5944
    },
    {
      "date": "2026-11-23",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.7237,
      "pb": 13.193,
      "evEbitdaTTM": 14.5944
    },
    {
      "date": "2026-11-24",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.3616,
      "pb": 11.3448,
      "evEbitdaTTM": 12.5518
    },
    {
      "date": "2026-11-25",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.3616,
      "pb": 11.3448,
      "evEbitdaTTM": 12.5518
    },
    {
      "date": "2026-11-26",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.994,
      "pb": 14.9164,
      "evEbitdaTTM": 16.4992
    },
    {
      "date": "2026-11-27",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.3499,
      "pb": 14.0425,
      "evEbitdaTTM": 15.5333
    },
    {
      "date": "2026-11-28",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.3499,
      "pb": 14.0425,
      "evEbitdaTTM": 15.5333
    },
    {
      "date": "2026-11-29",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.9449,
      "pb": 13.493,
      "evEbitdaTTM": 14.926
    },
    {
      "date": "2026-11-30",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.0242,
      "pb": 13.6006,
      "evEbitdaTTM": 15.0449
    },
    {
      "date": "2026-12-01",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.0242,
      "pb": 13.6006,
      "evEbitdaTTM": 15.0449
    },
    {
      "date": "2026-12-02",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.0242,
      "pb": 13.6006,
      "evEbitdaTTM": 15.0449
    },
    {
      "date": "2026-12-03",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.1614,
      "pb": 13.7867,
      "evEbitdaTTM": 15.2506
    },
    {
      "date": "2026-12-04",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.4358,
      "pb": 14.1591,
      "evEbitdaTTM": 15.6622
    },
    {
      "date": "2026-12-05",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.1061,
      "pb": 13.7117,
      "evEbitdaTTM": 15.1677
    },
    {
      "date": "2026-12-06",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 10.0295,
      "pb": 13.6078,
      "evEbitdaTTM": 15.0529
    },
    {
      "date": "2026-12-07",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.2461,
      "pb": 12.545,
      "evEbitdaTTM": 13.8783
    },
    {
      "date": "2026-12-08",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.2461,
      "pb": 12.545,
      "evEbitdaTTM": 13.8783
    },
    {
      "date": "2026-12-09",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.2461,
      "pb": 12.545,
      "evEbitdaTTM": 13.8783
    },
    {
      "date": "2026-12-10",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.7173,
      "pb": 11.8274,
      "evEbitdaTTM": 13.0852
    },
    {
      "date": "2026-12-11",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.65,
      "pb": 11.7361,
      "evEbitdaTTM": 12.9843
    },
    {
      "date": "2026-12-12",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.8472,
      "pb": 12.0036,
      "evEbitdaTTM": 13.28
    },
    {
      "date": "2026-12-13",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.3295,
      "pb": 11.3013,
      "evEbitdaTTM": 12.5038
    },
    {
      "date": "2026-12-14",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.4595,
      "pb": 11.4777,
      "evEbitdaTTM": 12.6987
    },
    {
      "date": "2026-12-15",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.4595,
      "pb": 11.4777,
      "evEbitdaTTM": 12.6987
    },
    {
      "date": "2026-12-16",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.4595,
      "pb": 11.4777,
      "evEbitdaTTM": 12.6987
    },
    {
      "date": "2026-12-17",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.2002,
      "pb": 11.1258,
      "evEbitdaTTM": 12.3098
    },
    {
      "date": "2026-12-18",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 7.9083,
      "pb": 10.7298,
      "evEbitdaTTM": 11.8722
    },
    {
      "date": "2026-12-19",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.1776,
      "pb": 11.0952,
      "evEbitdaTTM": 12.276
    },
    {
      "date": "2026-12-20",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.1388,
      "pb": 12.3993,
      "evEbitdaTTM": 13.7173
    },
    {
      "date": "2026-12-21",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.3676,
      "pb": 12.7098,
      "evEbitdaTTM": 14.0605
    },
    {
      "date": "2026-12-22",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.3676,
      "pb": 12.7098,
      "evEbitdaTTM": 14.0605
    },
    {
      "date": "2026-12-23",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.3676,
      "pb": 12.7098,
      "evEbitdaTTM": 14.0605
    },
    {
      "date": "2026-12-24",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.3822,
      "pb": 12.7296,
      "evEbitdaTTM": 14.0823
    },
    {
      "date": "2026-12-25",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 8.9504,
      "pb": 12.1437,
      "evEbitdaTTM": 13.4348
    },
    {
      "date": "2026-12-26",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.3404,
      "pb": 12.6729,
      "evEbitdaTTM": 14.0197
    },
    {
      "date": "2026-12-27",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.4081,
      "pb": 12.7647,
      "evEbitdaTTM": 14.1211
    },
    {
      "date": "2026-12-28",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.4081,
      "pb": 12.7647,
      "evEbitdaTTM": 14.1211
    },
    {
      "date": "2026-12-29",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.4081,
      "pb": 12.7647,
      "evEbitdaTTM": 14.1211
    },
    {
      "date": "2026-12-30",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.4081,
      "pb": 12.7647,
      "evEbitdaTTM": 14.1211
    },
    {
      "date": "2026-12-31",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.4094,
      "pb": 12.7665,
      "evEbitdaTTM": 14.1231
    },
    {
      "date": "2027-01-01",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.294,
      "pb": 12.6099,
      "evEbitdaTTM": 13.95
    },
    {
      "date": "2027-01-02",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.294,
      "pb": 12.6099,
      "evEbitdaTTM": 13.95
    },
    {
      "date": "2027-01-03",
      "roeTTM": 106.67,
      "roicTTM": 97.2,
      "psTTM": 9.0658,
      "pb": 12.3003,
      "evEbitdaTTM": 13.6079
    }
  ],
  "AMD": [
    {
      "date": "2026-09-02",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 19.2036,
      "pb": 11.7994,
      "evEbitdaTTM": 103.295
    },
    {
      "date": "2026-09-03",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 19.2036,
      "pb": 11.7994,
      "evEbitdaTTM": 103.295
    },
    {
      "date": "2026-09-04",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 19.2036,
      "pb": 11.7994,
      "evEbitdaTTM": 103.295
    },
    {
      "date": "2026-09-05",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 18.0169,
      "pb": 11.0703,
      "evEbitdaTTM": 96.897
    },
    {
      "date": "2026-09-06",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 18.0169,
      "pb": 11.0703,
      "evEbitdaTTM": 96.897
    },
    {
      "date": "2026-09-07",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 18.8747,
      "pb": 11.5974,
      "evEbitdaTTM": 101.5221
    },
    {
      "date": "2026-09-08",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 18.8747,
      "pb": 11.5974,
      "evEbitdaTTM": 101.5221
    },
    {
      "date": "2026-09-09",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 18.8747,
      "pb": 11.5974,
      "evEbitdaTTM": 101.5221
    },
    {
      "date": "2026-09-10",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 18.8747,
      "pb": 11.5974,
      "evEbitdaTTM": 101.5221
    },
    {
      "date": "2026-09-11",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 18.8747,
      "pb": 11.5974,
      "evEbitdaTTM": 101.5221
    },
    {
      "date": "2026-09-12",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.3651,
      "pb": 12.5131,
      "evEbitdaTTM": 109.5578
    },
    {
      "date": "2026-09-13",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.3651,
      "pb": 12.5131,
      "evEbitdaTTM": 109.5578
    },
    {
      "date": "2026-09-14",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.3987,
      "pb": 12.5338,
      "evEbitdaTTM": 109.7388
    },
    {
      "date": "2026-09-15",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.3987,
      "pb": 12.5338,
      "evEbitdaTTM": 109.7388
    },
    {
      "date": "2026-09-16",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.3987,
      "pb": 12.5338,
      "evEbitdaTTM": 109.7388
    },
    {
      "date": "2026-09-17",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.3987,
      "pb": 12.5338,
      "evEbitdaTTM": 109.7388
    },
    {
      "date": "2026-09-18",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.3987,
      "pb": 12.5338,
      "evEbitdaTTM": 109.7388
    },
    {
      "date": "2026-09-19",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.3987,
      "pb": 12.5338,
      "evEbitdaTTM": 109.7388
    },
    {
      "date": "2026-09-20",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.2553,
      "pb": 12.4456,
      "evEbitdaTTM": 108.9653
    },
    {
      "date": "2026-09-21",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 22.1255,
      "pb": 13.5947,
      "evEbitdaTTM": 119.0487
    },
    {
      "date": "2026-09-22",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 22.1255,
      "pb": 13.5947,
      "evEbitdaTTM": 119.0487
    },
    {
      "date": "2026-09-23",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.3217,
      "pb": 14.9442,
      "evEbitdaTTM": 130.8901
    },
    {
      "date": "2026-09-24",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.3217,
      "pb": 14.9442,
      "evEbitdaTTM": 130.8901
    },
    {
      "date": "2026-09-25",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.3063,
      "pb": 14.9347,
      "evEbitdaTTM": 130.807
    },
    {
      "date": "2026-09-26",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.8394,
      "pb": 15.2623,
      "evEbitdaTTM": 133.6811
    },
    {
      "date": "2026-09-27",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.9106,
      "pb": 15.306,
      "evEbitdaTTM": 134.0651
    },
    {
      "date": "2026-09-28",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.924,
      "pb": 15.3143,
      "evEbitdaTTM": 134.1375
    },
    {
      "date": "2026-09-29",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.924,
      "pb": 15.3143,
      "evEbitdaTTM": 134.1375
    },
    {
      "date": "2026-09-30",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.924,
      "pb": 15.3143,
      "evEbitdaTTM": 134.1375
    },
    {
      "date": "2026-10-01",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 23.965,
      "pb": 14.725,
      "evEbitdaTTM": 128.9669
    },
    {
      "date": "2026-10-02",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.2083,
      "pb": 14.8745,
      "evEbitdaTTM": 130.2785
    },
    {
      "date": "2026-10-03",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.3688,
      "pb": 14.9731,
      "evEbitdaTTM": 131.1436
    },
    {
      "date": "2026-10-04",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 25.077,
      "pb": 15.4083,
      "evEbitdaTTM": 134.9622
    },
    {
      "date": "2026-10-05",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 25.077,
      "pb": 15.4083,
      "evEbitdaTTM": 134.9622
    },
    {
      "date": "2026-10-06",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 25.0537,
      "pb": 15.3939,
      "evEbitdaTTM": 134.8365
    },
    {
      "date": "2026-10-07",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.9788,
      "pb": 15.3479,
      "evEbitdaTTM": 134.4327
    },
    {
      "date": "2026-10-08",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 25.8781,
      "pb": 15.9005,
      "evEbitdaTTM": 139.2815
    },
    {
      "date": "2026-10-09",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 25.5248,
      "pb": 15.6834,
      "evEbitdaTTM": 137.3765
    },
    {
      "date": "2026-10-10",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 25.5248,
      "pb": 15.6834,
      "evEbitdaTTM": 137.3765
    },
    {
      "date": "2026-10-11",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.1166,
      "pb": 14.8182,
      "evEbitdaTTM": 129.7842
    },
    {
      "date": "2026-10-12",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.0336,
      "pb": 14.7672,
      "evEbitdaTTM": 129.3366
    },
    {
      "date": "2026-10-13",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 24.0336,
      "pb": 14.7672,
      "evEbitdaTTM": 129.3366
    },
    {
      "date": "2026-10-14",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 23.4384,
      "pb": 14.4014,
      "evEbitdaTTM": 126.1275
    },
    {
      "date": "2026-10-15",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 23.4384,
      "pb": 14.4014,
      "evEbitdaTTM": 126.1275
    },
    {
      "date": "2026-10-16",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 22.6134,
      "pb": 13.8945,
      "evEbitdaTTM": 121.6793
    },
    {
      "date": "2026-10-17",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 22.3424,
      "pb": 13.7281,
      "evEbitdaTTM": 120.2186
    },
    {
      "date": "2026-10-18",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 22.3424,
      "pb": 13.7281,
      "evEbitdaTTM": 120.2186
    },
    {
      "date": "2026-10-19",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.8975,
      "pb": 12.8402,
      "evEbitdaTTM": 112.428
    },
    {
      "date": "2026-10-20",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.8975,
      "pb": 12.8402,
      "evEbitdaTTM": 112.428
    },
    {
      "date": "2026-10-21",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.8975,
      "pb": 12.8402,
      "evEbitdaTTM": 112.428
    },
    {
      "date": "2026-10-22",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 21.3222,
      "pb": 13.1012,
      "evEbitdaTTM": 114.7177
    },
    {
      "date": "2026-10-23",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 21.9494,
      "pb": 13.4865,
      "evEbitdaTTM": 118.0994
    },
    {
      "date": "2026-10-24",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 19.9023,
      "pb": 12.2287,
      "evEbitdaTTM": 107.0624
    },
    {
      "date": "2026-10-25",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.4106,
      "pb": 12.541,
      "evEbitdaTTM": 109.8028
    },
    {
      "date": "2026-10-26",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.4106,
      "pb": 12.541,
      "evEbitdaTTM": 109.8028
    },
    {
      "date": "2026-10-27",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 20.4248,
      "pb": 12.5498,
      "evEbitdaTTM": 109.8795
    },
    {
      "date": "2026-10-28",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 21.0576,
      "pb": 12.9386,
      "evEbitdaTTM": 113.291
    },
    {
      "date": "2026-10-29",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 22.2251,
      "pb": 13.6559,
      "evEbitdaTTM": 119.5857
    },
    {
      "date": "2026-10-30",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 22.8025,
      "pb": 14.0107,
      "evEbitdaTTM": 122.6989
    },
    {
      "date": "2026-10-31",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 22.2749,
      "pb": 13.6865,
      "evEbitdaTTM": 119.8542
    },
    {
      "date": "2026-11-01",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 22.2749,
      "pb": 13.6865,
      "evEbitdaTTM": 119.8542
    },
    {
      "date": "2026-11-02",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 19.9509,
      "pb": 12.2586,
      "evEbitdaTTM": 107.3245
    },
    {
      "date": "2026-11-03",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 19.9509,
      "pb": 12.2586,
      "evEbitdaTTM": 107.3245
    },
    {
      "date": "2026-11-04",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 18.6797,
      "pb": 11.4775,
      "evEbitdaTTM": 100.4705
    },
    {
      "date": "2026-11-05",
      "roeTTM": 10.07,
      "roicTTM": 9.59,
      "psTTM": 19.2644,
      "pb": 11.8368,
      "evEbitdaTTM": 103.6232
    },
    {
      "date": "2026-11-06",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.2879,
      "pb": 11.4857,
      "evEbitdaTTM": 85.363
    },
    {
      "date": "2026-11-07",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.2879,
      "pb": 11.4857,
      "evEbitdaTTM": 85.363
    },
    {
      "date": "2026-11-08",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.0003,
      "pb": 10.6302,
      "evEbitdaTTM": 79.0025
    },
    {
      "date": "2026-11-09",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.1336,
      "pb": 10.7188,
      "evEbitdaTTM": 79.661
    },
    {
      "date": "2026-11-10",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.2088,
      "pb": 10.7688,
      "evEbitdaTTM": 80.0326
    },
    {
      "date": "2026-11-11",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.4228,
      "pb": 12.2397,
      "evEbitdaTTM": 90.9692
    },
    {
      "date": "2026-11-12",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.5003,
      "pb": 12.2911,
      "evEbitdaTTM": 91.3517
    },
    {
      "date": "2026-11-13",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.5003,
      "pb": 12.2911,
      "evEbitdaTTM": 91.3517
    },
    {
      "date": "2026-11-14",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 21.1096,
      "pb": 14.0247,
      "evEbitdaTTM": 104.2412
    },
    {
      "date": "2026-11-15",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 19.2034,
      "pb": 12.7583,
      "evEbitdaTTM": 94.8251
    },
    {
      "date": "2026-11-16",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 19.2778,
      "pb": 12.8077,
      "evEbitdaTTM": 95.1924
    },
    {
      "date": "2026-11-17",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 19.2778,
      "pb": 12.8077,
      "evEbitdaTTM": 95.1924
    },
    {
      "date": "2026-11-18",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 19.2778,
      "pb": 12.8077,
      "evEbitdaTTM": 95.1924
    },
    {
      "date": "2026-11-19",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.7161,
      "pb": 11.7701,
      "evEbitdaTTM": 87.4779
    },
    {
      "date": "2026-11-20",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.8776,
      "pb": 12.5419,
      "evEbitdaTTM": 93.2159
    },
    {
      "date": "2026-11-21",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.7133,
      "pb": 11.7683,
      "evEbitdaTTM": 87.4645
    },
    {
      "date": "2026-11-22",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.3855,
      "pb": 10.2217,
      "evEbitdaTTM": 75.9654
    },
    {
      "date": "2026-11-23",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.3855,
      "pb": 10.2217,
      "evEbitdaTTM": 75.9654
    },
    {
      "date": "2026-11-24",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.3191,
      "pb": 10.1776,
      "evEbitdaTTM": 75.6373
    },
    {
      "date": "2026-11-25",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.1464,
      "pb": 10.7273,
      "evEbitdaTTM": 79.7241
    },
    {
      "date": "2026-11-26",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.0223,
      "pb": 9.9805,
      "evEbitdaTTM": 74.1716
    },
    {
      "date": "2026-11-27",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 14.6123,
      "pb": 9.708,
      "evEbitdaTTM": 72.146
    },
    {
      "date": "2026-11-28",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 14.6123,
      "pb": 9.708,
      "evEbitdaTTM": 72.146
    },
    {
      "date": "2026-11-29",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 14.6563,
      "pb": 9.7373,
      "evEbitdaTTM": 72.3635
    },
    {
      "date": "2026-11-30",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.3245,
      "pb": 10.1812,
      "evEbitdaTTM": 75.664
    },
    {
      "date": "2026-12-01",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.3245,
      "pb": 10.1812,
      "evEbitdaTTM": 75.664
    },
    {
      "date": "2026-12-02",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.5972,
      "pb": 10.3624,
      "evEbitdaTTM": 77.0111
    },
    {
      "date": "2026-12-03",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.7449,
      "pb": 11.1249,
      "evEbitdaTTM": 82.6805
    },
    {
      "date": "2026-12-04",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.7451,
      "pb": 11.125,
      "evEbitdaTTM": 82.6814
    },
    {
      "date": "2026-12-05",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.4666,
      "pb": 11.6044,
      "evEbitdaTTM": 86.2458
    },
    {
      "date": "2026-12-06",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.4182,
      "pb": 10.9079,
      "evEbitdaTTM": 81.0668
    },
    {
      "date": "2026-12-07",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.2846,
      "pb": 10.8191,
      "evEbitdaTTM": 80.407
    },
    {
      "date": "2026-12-08",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.2846,
      "pb": 10.8191,
      "evEbitdaTTM": 80.407
    },
    {
      "date": "2026-12-09",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.4234,
      "pb": 10.2469,
      "evEbitdaTTM": 76.1526
    },
    {
      "date": "2026-12-10",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.1696,
      "pb": 10.0783,
      "evEbitdaTTM": 74.8991
    },
    {
      "date": "2026-12-11",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.46,
      "pb": 10.2713,
      "evEbitdaTTM": 76.3336
    },
    {
      "date": "2026-12-12",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.46,
      "pb": 10.2713,
      "evEbitdaTTM": 76.3336
    },
    {
      "date": "2026-12-13",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.1462,
      "pb": 10.0627,
      "evEbitdaTTM": 74.7832
    },
    {
      "date": "2026-12-14",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.1707,
      "pb": 10.079,
      "evEbitdaTTM": 74.9044
    },
    {
      "date": "2026-12-15",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.1707,
      "pb": 10.079,
      "evEbitdaTTM": 74.9044
    },
    {
      "date": "2026-12-16",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.013,
      "pb": 9.9743,
      "evEbitdaTTM": 74.1257
    },
    {
      "date": "2026-12-17",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 15.013,
      "pb": 9.9743,
      "evEbitdaTTM": 74.1257
    },
    {
      "date": "2026-12-18",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 16.2651,
      "pb": 10.8062,
      "evEbitdaTTM": 80.3108
    },
    {
      "date": "2026-12-19",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.1274,
      "pb": 12.0434,
      "evEbitdaTTM": 89.5097
    },
    {
      "date": "2026-12-20",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.5513,
      "pb": 12.3251,
      "evEbitdaTTM": 91.604
    },
    {
      "date": "2026-12-21",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.5118,
      "pb": 12.2988,
      "evEbitdaTTM": 91.4087
    },
    {
      "date": "2026-12-22",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.5118,
      "pb": 12.2988,
      "evEbitdaTTM": 91.4087
    },
    {
      "date": "2026-12-23",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.5118,
      "pb": 12.2988,
      "evEbitdaTTM": 91.4087
    },
    {
      "date": "2026-12-24",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 18.2266,
      "pb": 12.1093,
      "evEbitdaTTM": 90.0001
    },
    {
      "date": "2026-12-25",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.169,
      "pb": 11.4067,
      "evEbitdaTTM": 84.7756
    },
    {
      "date": "2026-12-26",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.6014,
      "pb": 11.694,
      "evEbitdaTTM": 86.9118
    },
    {
      "date": "2026-12-27",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.3661,
      "pb": 11.5376,
      "evEbitdaTTM": 85.7492
    },
    {
      "date": "2026-12-28",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.3661,
      "pb": 11.5376,
      "evEbitdaTTM": 85.7492
    },
    {
      "date": "2026-12-29",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.3661,
      "pb": 11.5376,
      "evEbitdaTTM": 85.7492
    },
    {
      "date": "2026-12-30",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.3661,
      "pb": 11.5376,
      "evEbitdaTTM": 85.7492
    },
    {
      "date": "2026-12-31",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.4755,
      "pb": 11.6103,
      "evEbitdaTTM": 86.2895
    },
    {
      "date": "2027-01-01",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.2163,
      "pb": 11.4381,
      "evEbitdaTTM": 85.0092
    },
    {
      "date": "2027-01-02",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.2163,
      "pb": 11.4381,
      "evEbitdaTTM": 85.0092
    },
    {
      "date": "2027-01-03",
      "roeTTM": 11.58,
      "roicTTM": 10.89,
      "psTTM": 17.0755,
      "pb": 11.3446,
      "evEbitdaTTM": 84.3138
    }
  ],
  "AVGO": [
    {
      "date": "2026-09-02",
      "roeTTM": 36.4,
      "roicTTM": 20.13,
      "psTTM": 26.5539,
      "pb": 22.8517,
      "evEbitdaTTM": 58.8775
    },
    {
      "date": "2026-09-03",
      "roeTTM": 36.4,
      "roicTTM": 20.13,
      "psTTM": 26.5539,
      "pb": 22.8517,
      "evEbitdaTTM": 58.8775
    },
    {
      "date": "2026-09-04",
      "roeTTM": 36.4,
      "roicTTM": 20.13,
      "psTTM": 26.5539,
      "pb": 22.8517,
      "evEbitdaTTM": 58.8775
    },
    {
      "date": "2026-09-05",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.9157,
      "pb": 16.9071,
      "evEbitdaTTM": 38.4424
    },
    {
      "date": "2026-09-06",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.9157,
      "pb": 16.9071,
      "evEbitdaTTM": 38.4424
    },
    {
      "date": "2026-09-07",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.1093,
      "pb": 17.0801,
      "evEbitdaTTM": 38.8276
    },
    {
      "date": "2026-09-08",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.1093,
      "pb": 17.0801,
      "evEbitdaTTM": 38.8276
    },
    {
      "date": "2026-09-09",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.1093,
      "pb": 17.0801,
      "evEbitdaTTM": 38.8276
    },
    {
      "date": "2026-09-10",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.1093,
      "pb": 17.0801,
      "evEbitdaTTM": 38.8276
    },
    {
      "date": "2026-09-11",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.4545,
      "pb": 17.3886,
      "evEbitdaTTM": 39.5147
    },
    {
      "date": "2026-09-12",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.4945,
      "pb": 17.4244,
      "evEbitdaTTM": 39.5944
    },
    {
      "date": "2026-09-13",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.4945,
      "pb": 17.4244,
      "evEbitdaTTM": 39.5944
    },
    {
      "date": "2026-09-14",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.3279,
      "pb": 17.2755,
      "evEbitdaTTM": 39.2628
    },
    {
      "date": "2026-09-15",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.3279,
      "pb": 17.2755,
      "evEbitdaTTM": 39.2628
    },
    {
      "date": "2026-09-16",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.3279,
      "pb": 17.2755,
      "evEbitdaTTM": 39.2628
    },
    {
      "date": "2026-09-17",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.1759,
      "pb": 16.2459,
      "evEbitdaTTM": 36.9699
    },
    {
      "date": "2026-09-18",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.1759,
      "pb": 16.2459,
      "evEbitdaTTM": 36.9699
    },
    {
      "date": "2026-09-19",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.1759,
      "pb": 16.2459,
      "evEbitdaTTM": 36.9699
    },
    {
      "date": "2026-09-20",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.1888,
      "pb": 16.2573,
      "evEbitdaTTM": 36.9955
    },
    {
      "date": "2026-09-21",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.1585,
      "pb": 17.1241,
      "evEbitdaTTM": 38.9256
    },
    {
      "date": "2026-09-22",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.1585,
      "pb": 17.1241,
      "evEbitdaTTM": 38.9256
    },
    {
      "date": "2026-09-23",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.2841,
      "pb": 17.2363,
      "evEbitdaTTM": 39.1756
    },
    {
      "date": "2026-09-24",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.2841,
      "pb": 17.2363,
      "evEbitdaTTM": 39.1756
    },
    {
      "date": "2026-09-25",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.0433,
      "pb": 17.0211,
      "evEbitdaTTM": 38.6963
    },
    {
      "date": "2026-09-26",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.7336,
      "pb": 16.7443,
      "evEbitdaTTM": 38.0799
    },
    {
      "date": "2026-09-27",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.9115,
      "pb": 16.9033,
      "evEbitdaTTM": 38.434
    },
    {
      "date": "2026-09-28",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.9013,
      "pb": 16.8942,
      "evEbitdaTTM": 38.4137
    },
    {
      "date": "2026-09-29",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.9013,
      "pb": 16.8942,
      "evEbitdaTTM": 38.4137
    },
    {
      "date": "2026-09-30",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.8065,
      "pb": 16.8095,
      "evEbitdaTTM": 38.225
    },
    {
      "date": "2026-10-01",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.0299,
      "pb": 17.0091,
      "evEbitdaTTM": 38.6696
    },
    {
      "date": "2026-10-02",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.9249,
      "pb": 16.9153,
      "evEbitdaTTM": 38.4606
    },
    {
      "date": "2026-10-03",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.7599,
      "pb": 16.7678,
      "evEbitdaTTM": 38.1322
    },
    {
      "date": "2026-10-04",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.8772,
      "pb": 16.8727,
      "evEbitdaTTM": 38.3657
    },
    {
      "date": "2026-10-05",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.8772,
      "pb": 16.8727,
      "evEbitdaTTM": 38.3657
    },
    {
      "date": "2026-10-06",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.0262,
      "pb": 17.0058,
      "evEbitdaTTM": 38.6622
    },
    {
      "date": "2026-10-07",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.4829,
      "pb": 17.414,
      "evEbitdaTTM": 39.5712
    },
    {
      "date": "2026-10-08",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 20.3703,
      "pb": 18.2072,
      "evEbitdaTTM": 41.3377
    },
    {
      "date": "2026-10-09",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 20.0167,
      "pb": 17.8912,
      "evEbitdaTTM": 40.6339
    },
    {
      "date": "2026-10-10",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 20.0167,
      "pb": 17.8912,
      "evEbitdaTTM": 40.6339
    },
    {
      "date": "2026-10-11",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.4253,
      "pb": 17.3625,
      "evEbitdaTTM": 39.4566
    },
    {
      "date": "2026-10-12",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.369,
      "pb": 17.3122,
      "evEbitdaTTM": 39.3446
    },
    {
      "date": "2026-10-13",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.369,
      "pb": 17.3122,
      "evEbitdaTTM": 39.3446
    },
    {
      "date": "2026-10-14",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.0768,
      "pb": 17.051,
      "evEbitdaTTM": 38.7629
    },
    {
      "date": "2026-10-15",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.0768,
      "pb": 17.051,
      "evEbitdaTTM": 38.7629
    },
    {
      "date": "2026-10-16",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.0827,
      "pb": 17.0563,
      "evEbitdaTTM": 38.7747
    },
    {
      "date": "2026-10-17",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.2145,
      "pb": 16.2803,
      "evEbitdaTTM": 36.9847
    },
    {
      "date": "2026-10-18",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.2145,
      "pb": 16.2803,
      "evEbitdaTTM": 36.9847
    },
    {
      "date": "2026-10-19",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.6123,
      "pb": 15.7421,
      "evEbitdaTTM": 35.7881
    },
    {
      "date": "2026-10-20",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.6123,
      "pb": 15.7421,
      "evEbitdaTTM": 35.7881
    },
    {
      "date": "2026-10-21",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.6123,
      "pb": 15.7421,
      "evEbitdaTTM": 35.7881
    },
    {
      "date": "2026-10-22",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.9533,
      "pb": 16.0469,
      "evEbitdaTTM": 36.4657
    },
    {
      "date": "2026-10-23",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.1363,
      "pb": 16.2104,
      "evEbitdaTTM": 36.8293
    },
    {
      "date": "2026-10-24",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.4053,
      "pb": 15.557,
      "evEbitdaTTM": 35.3767
    },
    {
      "date": "2026-10-25",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.3667,
      "pb": 15.5226,
      "evEbitdaTTM": 35.3
    },
    {
      "date": "2026-10-26",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.3667,
      "pb": 15.5226,
      "evEbitdaTTM": 35.3
    },
    {
      "date": "2026-10-27",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.2336,
      "pb": 15.4036,
      "evEbitdaTTM": 35.0355
    },
    {
      "date": "2026-10-28",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.7034,
      "pb": 15.8235,
      "evEbitdaTTM": 35.9691
    },
    {
      "date": "2026-10-29",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.3683,
      "pb": 16.4178,
      "evEbitdaTTM": 37.2902
    },
    {
      "date": "2026-10-30",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.6436,
      "pb": 16.6639,
      "evEbitdaTTM": 37.8374
    },
    {
      "date": "2026-10-31",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.5124,
      "pb": 16.5466,
      "evEbitdaTTM": 37.5766
    },
    {
      "date": "2026-11-01",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.3525,
      "pb": 15.5099,
      "evEbitdaTTM": 35.2718
    },
    {
      "date": "2026-11-02",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.4693,
      "pb": 15.6143,
      "evEbitdaTTM": 35.5039
    },
    {
      "date": "2026-11-03",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.4693,
      "pb": 15.6143,
      "evEbitdaTTM": 35.5039
    },
    {
      "date": "2026-11-04",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.6113,
      "pb": 15.7411,
      "evEbitdaTTM": 35.786
    },
    {
      "date": "2026-11-05",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.8416,
      "pb": 15.9471,
      "evEbitdaTTM": 36.2438
    },
    {
      "date": "2026-11-06",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.584,
      "pb": 15.7167,
      "evEbitdaTTM": 35.7317
    },
    {
      "date": "2026-11-07",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.584,
      "pb": 15.7167,
      "evEbitdaTTM": 35.7317
    },
    {
      "date": "2026-11-08",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 15.6676,
      "pb": 14.0039,
      "evEbitdaTTM": 31.9237
    },
    {
      "date": "2026-11-09",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 15.7341,
      "pb": 14.0633,
      "evEbitdaTTM": 32.0557
    },
    {
      "date": "2026-11-10",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 15.7341,
      "pb": 14.0633,
      "evEbitdaTTM": 32.0557
    },
    {
      "date": "2026-11-11",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.1789,
      "pb": 15.3547,
      "evEbitdaTTM": 34.9269
    },
    {
      "date": "2026-11-12",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.4211,
      "pb": 15.5712,
      "evEbitdaTTM": 35.4081
    },
    {
      "date": "2026-11-13",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.4211,
      "pb": 15.5712,
      "evEbitdaTTM": 35.4081
    },
    {
      "date": "2026-11-14",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 19.5689,
      "pb": 17.4909,
      "evEbitdaTTM": 39.6759
    },
    {
      "date": "2026-11-15",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.495,
      "pb": 16.531,
      "evEbitdaTTM": 37.542
    },
    {
      "date": "2026-11-16",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.5906,
      "pb": 16.6165,
      "evEbitdaTTM": 37.732
    },
    {
      "date": "2026-11-17",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.5906,
      "pb": 16.6165,
      "evEbitdaTTM": 37.732
    },
    {
      "date": "2026-11-18",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.5906,
      "pb": 16.6165,
      "evEbitdaTTM": 37.732
    },
    {
      "date": "2026-11-19",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.1454,
      "pb": 16.2186,
      "evEbitdaTTM": 36.8474
    },
    {
      "date": "2026-11-20",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.7765,
      "pb": 16.7826,
      "evEbitdaTTM": 38.1014
    },
    {
      "date": "2026-11-21",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.837,
      "pb": 16.8368,
      "evEbitdaTTM": 38.2217
    },
    {
      "date": "2026-11-22",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.4643,
      "pb": 14.7159,
      "evEbitdaTTM": 33.5067
    },
    {
      "date": "2026-11-23",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.4643,
      "pb": 14.7159,
      "evEbitdaTTM": 33.5067
    },
    {
      "date": "2026-11-24",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.3084,
      "pb": 14.5766,
      "evEbitdaTTM": 33.197
    },
    {
      "date": "2026-11-25",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.5141,
      "pb": 14.7605,
      "evEbitdaTTM": 33.6057
    },
    {
      "date": "2026-11-26",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.2826,
      "pb": 14.5536,
      "evEbitdaTTM": 33.1459
    },
    {
      "date": "2026-11-27",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 15.4681,
      "pb": 13.8255,
      "evEbitdaTTM": 31.5272
    },
    {
      "date": "2026-11-28",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 15.4681,
      "pb": 13.8255,
      "evEbitdaTTM": 31.5272
    },
    {
      "date": "2026-11-29",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.1182,
      "pb": 14.4066,
      "evEbitdaTTM": 32.819
    },
    {
      "date": "2026-11-30",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.7332,
      "pb": 14.9563,
      "evEbitdaTTM": 34.0412
    },
    {
      "date": "2026-12-01",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.7332,
      "pb": 14.9563,
      "evEbitdaTTM": 34.0412
    },
    {
      "date": "2026-12-02",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.6089,
      "pb": 15.739,
      "evEbitdaTTM": 35.7812
    },
    {
      "date": "2026-12-03",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.4468,
      "pb": 16.4879,
      "evEbitdaTTM": 37.4462
    },
    {
      "date": "2026-12-04",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.3452,
      "pb": 16.3972,
      "evEbitdaTTM": 37.2444
    },
    {
      "date": "2026-12-05",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 18.4779,
      "pb": 16.5157,
      "evEbitdaTTM": 37.508
    },
    {
      "date": "2026-12-06",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.8945,
      "pb": 15.1005,
      "evEbitdaTTM": 34.3616
    },
    {
      "date": "2026-12-07",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.9925,
      "pb": 15.1881,
      "evEbitdaTTM": 34.5564
    },
    {
      "date": "2026-12-08",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.9925,
      "pb": 15.1881,
      "evEbitdaTTM": 34.5564
    },
    {
      "date": "2026-12-09",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.5468,
      "pb": 14.7897,
      "evEbitdaTTM": 33.6707
    },
    {
      "date": "2026-12-10",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.4669,
      "pb": 14.7183,
      "evEbitdaTTM": 33.5121
    },
    {
      "date": "2026-12-11",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 16.7562,
      "pb": 14.9769,
      "evEbitdaTTM": 34.0869
    },
    {
      "date": "2026-12-12",
      "roeTTM": 43.91,
      "roicTTM": 25.34,
      "psTTM": 17.4602,
      "pb": 15.6061,
      "evEbitdaTTM": 35.4858
    },
    {
      "date": "2026-12-13",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 15.5262,
      "pb": 14.704,
      "evEbitdaTTM": 29.6403
    },
    {
      "date": "2026-12-14",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 15.7193,
      "pb": 14.8868,
      "evEbitdaTTM": 30.0026
    },
    {
      "date": "2026-12-15",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 15.7193,
      "pb": 14.8868,
      "evEbitdaTTM": 30.0026
    },
    {
      "date": "2026-12-16",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 15.8427,
      "pb": 15.0037,
      "evEbitdaTTM": 30.2343
    },
    {
      "date": "2026-12-17",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 15.8427,
      "pb": 15.0037,
      "evEbitdaTTM": 30.2343
    },
    {
      "date": "2026-12-18",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 16.0585,
      "pb": 15.2081,
      "evEbitdaTTM": 30.6392
    },
    {
      "date": "2026-12-19",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.1716,
      "pb": 16.2622,
      "evEbitdaTTM": 32.728
    },
    {
      "date": "2026-12-20",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.5594,
      "pb": 16.6295,
      "evEbitdaTTM": 33.4558
    },
    {
      "date": "2026-12-21",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.5608,
      "pb": 16.6309,
      "evEbitdaTTM": 33.4585
    },
    {
      "date": "2026-12-22",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.5608,
      "pb": 16.6309,
      "evEbitdaTTM": 33.4585
    },
    {
      "date": "2026-12-23",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.5608,
      "pb": 16.6309,
      "evEbitdaTTM": 33.4585
    },
    {
      "date": "2026-12-24",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.9533,
      "pb": 17.0026,
      "evEbitdaTTM": 34.1951
    },
    {
      "date": "2026-12-25",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.4661,
      "pb": 16.5411,
      "evEbitdaTTM": 33.2807
    },
    {
      "date": "2026-12-26",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.947,
      "pb": 16.9966,
      "evEbitdaTTM": 34.1833
    },
    {
      "date": "2026-12-27",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.89,
      "pb": 16.9426,
      "evEbitdaTTM": 34.0762
    },
    {
      "date": "2026-12-28",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.89,
      "pb": 16.9426,
      "evEbitdaTTM": 34.0762
    },
    {
      "date": "2026-12-29",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.89,
      "pb": 16.9426,
      "evEbitdaTTM": 34.0762
    },
    {
      "date": "2026-12-30",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.89,
      "pb": 16.9426,
      "evEbitdaTTM": 34.0762
    },
    {
      "date": "2026-12-31",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 18.1478,
      "pb": 17.1867,
      "evEbitdaTTM": 34.56
    },
    {
      "date": "2027-01-01",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.872,
      "pb": 16.9256,
      "evEbitdaTTM": 34.0425
    },
    {
      "date": "2027-01-02",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.872,
      "pb": 16.9256,
      "evEbitdaTTM": 34.0425
    },
    {
      "date": "2027-01-03",
      "roeTTM": 47.89,
      "roicTTM": 28.99,
      "psTTM": 17.6794,
      "pb": 16.7432,
      "evEbitdaTTM": 33.681
    }
  ],
  "QCOM": [
    {
      "date": "2026-09-02",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 3.9264,
      "pb": 6.2561,
      "evEbitdaTTM": 15.6933
    },
    {
      "date": "2026-09-03",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 3.9264,
      "pb": 6.2561,
      "evEbitdaTTM": 15.6933
    },
    {
      "date": "2026-09-04",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 3.9264,
      "pb": 6.2561,
      "evEbitdaTTM": 15.6933
    },
    {
      "date": "2026-09-05",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.0201,
      "pb": 6.4055,
      "evEbitdaTTM": 16.0462
    },
    {
      "date": "2026-09-06",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.0201,
      "pb": 6.4055,
      "evEbitdaTTM": 16.0462
    },
    {
      "date": "2026-09-07",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.0213,
      "pb": 6.4074,
      "evEbitdaTTM": 16.0507
    },
    {
      "date": "2026-09-08",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.0213,
      "pb": 6.4074,
      "evEbitdaTTM": 16.0507
    },
    {
      "date": "2026-09-09",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.0213,
      "pb": 6.4074,
      "evEbitdaTTM": 16.0507
    },
    {
      "date": "2026-09-10",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.0213,
      "pb": 6.4074,
      "evEbitdaTTM": 16.0507
    },
    {
      "date": "2026-09-11",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.1839,
      "pb": 6.6665,
      "evEbitdaTTM": 16.6626
    },
    {
      "date": "2026-09-12",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3948,
      "pb": 7.0024,
      "evEbitdaTTM": 17.4561
    },
    {
      "date": "2026-09-13",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3948,
      "pb": 7.0024,
      "evEbitdaTTM": 17.4561
    },
    {
      "date": "2026-09-14",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3366,
      "pb": 6.9098,
      "evEbitdaTTM": 17.2372
    },
    {
      "date": "2026-09-15",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3366,
      "pb": 6.9098,
      "evEbitdaTTM": 17.2372
    },
    {
      "date": "2026-09-16",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2705,
      "pb": 6.8044,
      "evEbitdaTTM": 16.9884
    },
    {
      "date": "2026-09-17",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.4737,
      "pb": 7.1281,
      "evEbitdaTTM": 17.7529
    },
    {
      "date": "2026-09-18",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.405,
      "pb": 7.0188,
      "evEbitdaTTM": 17.4946
    },
    {
      "date": "2026-09-19",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.405,
      "pb": 7.0188,
      "evEbitdaTTM": 17.4946
    },
    {
      "date": "2026-09-20",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.405,
      "pb": 7.0188,
      "evEbitdaTTM": 17.4946
    },
    {
      "date": "2026-09-21",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2353,
      "pb": 6.7484,
      "evEbitdaTTM": 16.8561
    },
    {
      "date": "2026-09-22",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2353,
      "pb": 6.7484,
      "evEbitdaTTM": 16.8561
    },
    {
      "date": "2026-09-23",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.5421,
      "pb": 7.2371,
      "evEbitdaTTM": 18.0103
    },
    {
      "date": "2026-09-24",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.5421,
      "pb": 7.2371,
      "evEbitdaTTM": 18.0103
    },
    {
      "date": "2026-09-25",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.6977,
      "pb": 7.4851,
      "evEbitdaTTM": 18.596
    },
    {
      "date": "2026-09-26",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.6097,
      "pb": 7.345,
      "evEbitdaTTM": 18.2651
    },
    {
      "date": "2026-09-27",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.8421,
      "pb": 7.7152,
      "evEbitdaTTM": 19.1395
    },
    {
      "date": "2026-09-28",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.8133,
      "pb": 7.6692,
      "evEbitdaTTM": 19.031
    },
    {
      "date": "2026-09-29",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.8133,
      "pb": 7.6692,
      "evEbitdaTTM": 19.031
    },
    {
      "date": "2026-09-30",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.5008,
      "pb": 7.1714,
      "evEbitdaTTM": 17.8552
    },
    {
      "date": "2026-10-01",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.4492,
      "pb": 7.0892,
      "evEbitdaTTM": 17.661
    },
    {
      "date": "2026-10-02",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3982,
      "pb": 7.0078,
      "evEbitdaTTM": 17.4688
    },
    {
      "date": "2026-10-03",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3698,
      "pb": 6.9626,
      "evEbitdaTTM": 17.3619
    },
    {
      "date": "2026-10-04",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.4638,
      "pb": 7.1124,
      "evEbitdaTTM": 17.7157
    },
    {
      "date": "2026-10-05",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.4638,
      "pb": 7.1124,
      "evEbitdaTTM": 17.7157
    },
    {
      "date": "2026-10-06",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.4057,
      "pb": 7.0199,
      "evEbitdaTTM": 17.4973
    },
    {
      "date": "2026-10-07",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3588,
      "pb": 6.9451,
      "evEbitdaTTM": 17.3206
    },
    {
      "date": "2026-10-08",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3104,
      "pb": 6.868,
      "evEbitdaTTM": 17.1386
    },
    {
      "date": "2026-10-09",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.304,
      "pb": 6.8579,
      "evEbitdaTTM": 17.1146
    },
    {
      "date": "2026-10-10",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.304,
      "pb": 6.8579,
      "evEbitdaTTM": 17.1146
    },
    {
      "date": "2026-10-11",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2043,
      "pb": 6.699,
      "evEbitdaTTM": 16.7394
    },
    {
      "date": "2026-10-12",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2526,
      "pb": 6.7758,
      "evEbitdaTTM": 16.9208
    },
    {
      "date": "2026-10-13",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2526,
      "pb": 6.7758,
      "evEbitdaTTM": 16.9208
    },
    {
      "date": "2026-10-14",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2215,
      "pb": 6.7264,
      "evEbitdaTTM": 16.8041
    },
    {
      "date": "2026-10-15",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2215,
      "pb": 6.7264,
      "evEbitdaTTM": 16.8041
    },
    {
      "date": "2026-10-16",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.1835,
      "pb": 6.6659,
      "evEbitdaTTM": 16.6611
    },
    {
      "date": "2026-10-17",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2712,
      "pb": 6.8056,
      "evEbitdaTTM": 16.991
    },
    {
      "date": "2026-10-18",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2712,
      "pb": 6.8056,
      "evEbitdaTTM": 16.991
    },
    {
      "date": "2026-10-19",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.1704,
      "pb": 6.6449,
      "evEbitdaTTM": 16.6117
    },
    {
      "date": "2026-10-20",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.1704,
      "pb": 6.6449,
      "evEbitdaTTM": 16.6117
    },
    {
      "date": "2026-10-21",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.1704,
      "pb": 6.6449,
      "evEbitdaTTM": 16.6117
    },
    {
      "date": "2026-10-22",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.234,
      "pb": 6.7463,
      "evEbitdaTTM": 16.8511
    },
    {
      "date": "2026-10-23",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.308,
      "pb": 6.8642,
      "evEbitdaTTM": 17.1296
    },
    {
      "date": "2026-10-24",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2337,
      "pb": 6.7457,
      "evEbitdaTTM": 16.8497
    },
    {
      "date": "2026-10-25",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2223,
      "pb": 6.7276,
      "evEbitdaTTM": 16.8068
    },
    {
      "date": "2026-10-26",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2223,
      "pb": 6.7276,
      "evEbitdaTTM": 16.8068
    },
    {
      "date": "2026-10-27",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.2625,
      "pb": 6.7917,
      "evEbitdaTTM": 16.9582
    },
    {
      "date": "2026-10-28",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3759,
      "pb": 6.9724,
      "evEbitdaTTM": 17.3851
    },
    {
      "date": "2026-10-29",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3954,
      "pb": 7.0034,
      "evEbitdaTTM": 17.4584
    },
    {
      "date": "2026-10-30",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.3813,
      "pb": 6.981,
      "evEbitdaTTM": 17.4055
    },
    {
      "date": "2026-10-31",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.4371,
      "pb": 7.0698,
      "evEbitdaTTM": 17.6152
    },
    {
      "date": "2026-11-01",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 3.9976,
      "pb": 6.3697,
      "evEbitdaTTM": 15.9615
    },
    {
      "date": "2026-11-02",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 3.993,
      "pb": 6.3623,
      "evEbitdaTTM": 15.9442
    },
    {
      "date": "2026-11-03",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 3.993,
      "pb": 6.3623,
      "evEbitdaTTM": 15.9442
    },
    {
      "date": "2026-11-04",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.0804,
      "pb": 6.5016,
      "evEbitdaTTM": 16.2731
    },
    {
      "date": "2026-11-05",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 3.9466,
      "pb": 6.2884,
      "evEbitdaTTM": 15.7695
    },
    {
      "date": "2026-11-06",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.0774,
      "pb": 6.4967,
      "evEbitdaTTM": 16.2615
    },
    {
      "date": "2026-11-07",
      "roeTTM": 37.330000000000005,
      "roicTTM": 23.24,
      "psTTM": 4.0774,
      "pb": 6.4967,
      "evEbitdaTTM": 16.2615
    },
    {
      "date": "2026-11-08",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0782,
      "pb": 5.7844,
      "evEbitdaTTM": 18.271
    },
    {
      "date": "2026-11-09",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0963,
      "pb": 5.81,
      "evEbitdaTTM": 18.3475
    },
    {
      "date": "2026-11-10",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1046,
      "pb": 5.8218,
      "evEbitdaTTM": 18.3825
    },
    {
      "date": "2026-11-11",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.3118,
      "pb": 6.1157,
      "evEbitdaTTM": 19.2586
    },
    {
      "date": "2026-11-12",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.2046,
      "pb": 5.9636,
      "evEbitdaTTM": 18.8053
    },
    {
      "date": "2026-11-13",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.2046,
      "pb": 5.9636,
      "evEbitdaTTM": 18.8053
    },
    {
      "date": "2026-11-14",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.4881,
      "pb": 6.3658,
      "evEbitdaTTM": 20.0041
    },
    {
      "date": "2026-11-15",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1707,
      "pb": 5.9156,
      "evEbitdaTTM": 18.6621
    },
    {
      "date": "2026-11-16",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.2798,
      "pb": 6.0703,
      "evEbitdaTTM": 19.1232
    },
    {
      "date": "2026-11-17",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.2798,
      "pb": 6.0703,
      "evEbitdaTTM": 19.1232
    },
    {
      "date": "2026-11-18",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.2319,
      "pb": 6.0024,
      "evEbitdaTTM": 18.9207
    },
    {
      "date": "2026-11-19",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0611,
      "pb": 5.7602,
      "evEbitdaTTM": 18.1989
    },
    {
      "date": "2026-11-20",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0242,
      "pb": 5.7078,
      "evEbitdaTTM": 18.0425
    },
    {
      "date": "2026-11-21",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0925,
      "pb": 5.8047,
      "evEbitdaTTM": 18.3316
    },
    {
      "date": "2026-11-22",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.9469,
      "pb": 5.5982,
      "evEbitdaTTM": 17.716
    },
    {
      "date": "2026-11-23",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.9469,
      "pb": 5.5982,
      "evEbitdaTTM": 17.716
    },
    {
      "date": "2026-11-24",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.7207,
      "pb": 5.2773,
      "evEbitdaTTM": 16.7593
    },
    {
      "date": "2026-11-25",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0654,
      "pb": 5.7662,
      "evEbitdaTTM": 18.2167
    },
    {
      "date": "2026-11-26",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0199,
      "pb": 5.7018,
      "evEbitdaTTM": 18.0247
    },
    {
      "date": "2026-11-27",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.8902,
      "pb": 5.5177,
      "evEbitdaTTM": 17.476
    },
    {
      "date": "2026-11-28",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.8902,
      "pb": 5.5177,
      "evEbitdaTTM": 17.476
    },
    {
      "date": "2026-11-29",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1852,
      "pb": 5.9362,
      "evEbitdaTTM": 18.7235
    },
    {
      "date": "2026-11-30",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.4485,
      "pb": 6.3096,
      "evEbitdaTTM": 19.8367
    },
    {
      "date": "2026-12-01",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.4485,
      "pb": 6.3096,
      "evEbitdaTTM": 19.8367
    },
    {
      "date": "2026-12-02",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.3898,
      "pb": 6.2264,
      "evEbitdaTTM": 19.5886
    },
    {
      "date": "2026-12-03",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.2065,
      "pb": 5.9665,
      "evEbitdaTTM": 18.8137
    },
    {
      "date": "2026-12-04",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1307,
      "pb": 5.8589,
      "evEbitdaTTM": 18.4932
    },
    {
      "date": "2026-12-05",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1547,
      "pb": 5.8929,
      "evEbitdaTTM": 18.5944
    },
    {
      "date": "2026-12-06",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1073,
      "pb": 5.8257,
      "evEbitdaTTM": 18.394
    },
    {
      "date": "2026-12-07",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0192,
      "pb": 5.7007,
      "evEbitdaTTM": 18.0216
    },
    {
      "date": "2026-12-08",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0192,
      "pb": 5.7007,
      "evEbitdaTTM": 18.0216
    },
    {
      "date": "2026-12-09",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.9271,
      "pb": 5.5702,
      "evEbitdaTTM": 17.6323
    },
    {
      "date": "2026-12-10",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.8586,
      "pb": 5.473,
      "evEbitdaTTM": 17.3427
    },
    {
      "date": "2026-12-11",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.9361,
      "pb": 5.5828,
      "evEbitdaTTM": 17.6701
    },
    {
      "date": "2026-12-12",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.8645,
      "pb": 5.4812,
      "evEbitdaTTM": 17.3673
    },
    {
      "date": "2026-12-13",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.8131,
      "pb": 5.4084,
      "evEbitdaTTM": 17.1502
    },
    {
      "date": "2026-12-14",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.8624,
      "pb": 5.4783,
      "evEbitdaTTM": 17.3585
    },
    {
      "date": "2026-12-15",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.8624,
      "pb": 5.4783,
      "evEbitdaTTM": 17.3585
    },
    {
      "date": "2026-12-16",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.8281,
      "pb": 5.4297,
      "evEbitdaTTM": 17.2137
    },
    {
      "date": "2026-12-17",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.6703,
      "pb": 5.2059,
      "evEbitdaTTM": 16.5464
    },
    {
      "date": "2026-12-18",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.7986,
      "pb": 5.3878,
      "evEbitdaTTM": 17.0888
    },
    {
      "date": "2026-12-19",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0976,
      "pb": 5.812,
      "evEbitdaTTM": 18.3531
    },
    {
      "date": "2026-12-20",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1299,
      "pb": 5.8577,
      "evEbitdaTTM": 18.4895
    },
    {
      "date": "2026-12-21",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1899,
      "pb": 5.9429,
      "evEbitdaTTM": 18.7434
    },
    {
      "date": "2026-12-22",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1899,
      "pb": 5.9429,
      "evEbitdaTTM": 18.7434
    },
    {
      "date": "2026-12-23",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.1899,
      "pb": 5.9429,
      "evEbitdaTTM": 18.7434
    },
    {
      "date": "2026-12-24",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0981,
      "pb": 5.8127,
      "evEbitdaTTM": 18.3552
    },
    {
      "date": "2026-12-25",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0147,
      "pb": 5.6944,
      "evEbitdaTTM": 18.0027
    },
    {
      "date": "2026-12-26",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0743,
      "pb": 5.7789,
      "evEbitdaTTM": 18.2545
    },
    {
      "date": "2026-12-27",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0909,
      "pb": 5.8024,
      "evEbitdaTTM": 18.3248
    },
    {
      "date": "2026-12-28",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0909,
      "pb": 5.8024,
      "evEbitdaTTM": 18.3248
    },
    {
      "date": "2026-12-29",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0909,
      "pb": 5.8024,
      "evEbitdaTTM": 18.3248
    },
    {
      "date": "2026-12-30",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0909,
      "pb": 5.8024,
      "evEbitdaTTM": 18.3248
    },
    {
      "date": "2026-12-31",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0797,
      "pb": 5.7866,
      "evEbitdaTTM": 18.2776
    },
    {
      "date": "2027-01-01",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0467,
      "pb": 5.7398,
      "evEbitdaTTM": 18.138
    },
    {
      "date": "2027-01-02",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 4.0467,
      "pb": 5.7398,
      "evEbitdaTTM": 18.138
    },
    {
      "date": "2027-01-03",
      "roeTTM": 50.28,
      "roicTTM": 32.28,
      "psTTM": 3.9797,
      "pb": 5.6448,
      "evEbitdaTTM": 17.8547
    }
  ],
  "ARM": [
    {
      "date": "2026-09-02",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 56.3144,
      "pb": 33.6451,
      "evEbitdaTTM": 251.8143
    },
    {
      "date": "2026-09-03",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 56.3144,
      "pb": 33.6451,
      "evEbitdaTTM": 251.8143
    },
    {
      "date": "2026-09-04",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 56.3144,
      "pb": 33.6451,
      "evEbitdaTTM": 251.8143
    },
    {
      "date": "2026-09-05",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 56.3144,
      "pb": 33.6451,
      "evEbitdaTTM": 251.8143
    },
    {
      "date": "2026-09-06",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 48.6483,
      "pb": 29.0649,
      "evEbitdaTTM": 217.1722
    },
    {
      "date": "2026-09-07",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.2494,
      "pb": 30.0216,
      "evEbitdaTTM": 224.4076
    },
    {
      "date": "2026-09-08",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.2494,
      "pb": 30.0216,
      "evEbitdaTTM": 224.4076
    },
    {
      "date": "2026-09-09",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.2494,
      "pb": 30.0216,
      "evEbitdaTTM": 224.4076
    },
    {
      "date": "2026-09-10",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.2494,
      "pb": 30.0216,
      "evEbitdaTTM": 224.4076
    },
    {
      "date": "2026-09-11",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.2494,
      "pb": 30.0216,
      "evEbitdaTTM": 224.4076
    },
    {
      "date": "2026-09-12",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 52.6502,
      "pb": 31.4559,
      "evEbitdaTTM": 235.2561
    },
    {
      "date": "2026-09-13",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 52.6502,
      "pb": 31.4559,
      "evEbitdaTTM": 235.2561
    },
    {
      "date": "2026-09-14",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 52.6502,
      "pb": 31.4559,
      "evEbitdaTTM": 235.2561
    },
    {
      "date": "2026-09-15",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 52.6502,
      "pb": 31.4559,
      "evEbitdaTTM": 235.2561
    },
    {
      "date": "2026-09-16",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 52.6502,
      "pb": 31.4559,
      "evEbitdaTTM": 235.2561
    },
    {
      "date": "2026-09-17",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 54.8479,
      "pb": 32.7689,
      "evEbitdaTTM": 245.1873
    },
    {
      "date": "2026-09-18",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.092,
      "pb": 29.9275,
      "evEbitdaTTM": 223.6963
    },
    {
      "date": "2026-09-19",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.092,
      "pb": 29.9275,
      "evEbitdaTTM": 223.6963
    },
    {
      "date": "2026-09-20",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.5374,
      "pb": 30.1936,
      "evEbitdaTTM": 225.7087
    },
    {
      "date": "2026-09-21",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 54.8707,
      "pb": 32.7825,
      "evEbitdaTTM": 245.2903
    },
    {
      "date": "2026-09-22",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 54.8707,
      "pb": 32.7825,
      "evEbitdaTTM": 245.2903
    },
    {
      "date": "2026-09-23",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 57.0891,
      "pb": 34.1079,
      "evEbitdaTTM": 255.315
    },
    {
      "date": "2026-09-24",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 57.0891,
      "pb": 34.1079,
      "evEbitdaTTM": 255.315
    },
    {
      "date": "2026-09-25",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 69.0182,
      "pb": 41.235,
      "evEbitdaTTM": 309.2205
    },
    {
      "date": "2026-09-26",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 69.0182,
      "pb": 41.235,
      "evEbitdaTTM": 309.2205
    },
    {
      "date": "2026-09-27",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 68.8856,
      "pb": 41.1557,
      "evEbitdaTTM": 308.6214
    },
    {
      "date": "2026-09-28",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 63.4544,
      "pb": 37.9109,
      "evEbitdaTTM": 284.079
    },
    {
      "date": "2026-09-29",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 63.4544,
      "pb": 37.9109,
      "evEbitdaTTM": 284.079
    },
    {
      "date": "2026-09-30",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 63.4544,
      "pb": 37.9109,
      "evEbitdaTTM": 284.079
    },
    {
      "date": "2026-10-01",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 58.6882,
      "pb": 35.0633,
      "evEbitdaTTM": 262.5411
    },
    {
      "date": "2026-10-02",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 58.6882,
      "pb": 35.0633,
      "evEbitdaTTM": 262.5411
    },
    {
      "date": "2026-10-03",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 60.83,
      "pb": 36.3429,
      "evEbitdaTTM": 272.2196
    },
    {
      "date": "2026-10-04",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 60.5545,
      "pb": 36.1783,
      "evEbitdaTTM": 270.9747
    },
    {
      "date": "2026-10-05",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 60.5545,
      "pb": 36.1783,
      "evEbitdaTTM": 270.9747
    },
    {
      "date": "2026-10-06",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 60.5545,
      "pb": 36.1783,
      "evEbitdaTTM": 270.9747
    },
    {
      "date": "2026-10-07",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 63.6926,
      "pb": 38.0532,
      "evEbitdaTTM": 285.1554
    },
    {
      "date": "2026-10-08",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 62.7419,
      "pb": 37.4852,
      "evEbitdaTTM": 280.8591
    },
    {
      "date": "2026-10-09",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 62.6715,
      "pb": 37.4431,
      "evEbitdaTTM": 280.5408
    },
    {
      "date": "2026-10-10",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 62.6715,
      "pb": 37.4431,
      "evEbitdaTTM": 280.5408
    },
    {
      "date": "2026-10-11",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 57.0228,
      "pb": 34.0683,
      "evEbitdaTTM": 255.0155
    },
    {
      "date": "2026-10-12",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 57.0228,
      "pb": 34.0683,
      "evEbitdaTTM": 255.0155
    },
    {
      "date": "2026-10-13",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 57.0228,
      "pb": 34.0683,
      "evEbitdaTTM": 255.0155
    },
    {
      "date": "2026-10-14",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 55.1565,
      "pb": 32.9533,
      "evEbitdaTTM": 246.582
    },
    {
      "date": "2026-10-15",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 55.1565,
      "pb": 32.9533,
      "evEbitdaTTM": 246.582
    },
    {
      "date": "2026-10-16",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 52.8697,
      "pb": 31.5871,
      "evEbitdaTTM": 236.2483
    },
    {
      "date": "2026-10-17",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 49.3008,
      "pb": 29.4548,
      "evEbitdaTTM": 220.1207
    },
    {
      "date": "2026-10-18",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 49.3008,
      "pb": 29.4548,
      "evEbitdaTTM": 220.1207
    },
    {
      "date": "2026-10-19",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.7051,
      "pb": 30.2938,
      "evEbitdaTTM": 226.4669
    },
    {
      "date": "2026-10-20",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.7051,
      "pb": 30.2938,
      "evEbitdaTTM": 226.4669
    },
    {
      "date": "2026-10-21",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 50.7051,
      "pb": 30.2938,
      "evEbitdaTTM": 226.4669
    },
    {
      "date": "2026-10-22",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 47.1859,
      "pb": 28.1912,
      "evEbitdaTTM": 210.5639
    },
    {
      "date": "2026-10-23",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 45.7898,
      "pb": 27.3571,
      "evEbitdaTTM": 204.2551
    },
    {
      "date": "2026-10-24",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 46.9352,
      "pb": 28.0415,
      "evEbitdaTTM": 209.4313
    },
    {
      "date": "2026-10-25",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 46.9352,
      "pb": 28.0415,
      "evEbitdaTTM": 209.4313
    },
    {
      "date": "2026-10-26",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 46.9352,
      "pb": 28.0415,
      "evEbitdaTTM": 209.4313
    },
    {
      "date": "2026-10-27",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 43.5196,
      "pb": 26.0008,
      "evEbitdaTTM": 193.9963
    },
    {
      "date": "2026-10-28",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 43.5196,
      "pb": 26.0008,
      "evEbitdaTTM": 193.9963
    },
    {
      "date": "2026-10-29",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 43.5672,
      "pb": 26.0293,
      "evEbitdaTTM": 194.2116
    },
    {
      "date": "2026-10-30",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 46.2641,
      "pb": 27.6405,
      "evEbitdaTTM": 206.3986
    },
    {
      "date": "2026-10-31",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 46.764,
      "pb": 27.9392,
      "evEbitdaTTM": 208.6573
    },
    {
      "date": "2026-11-01",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 48.6832,
      "pb": 29.0858,
      "evEbitdaTTM": 217.3301
    },
    {
      "date": "2026-11-02",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 47.2118,
      "pb": 28.2067,
      "evEbitdaTTM": 210.6809
    },
    {
      "date": "2026-11-03",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 47.2118,
      "pb": 28.2067,
      "evEbitdaTTM": 210.6809
    },
    {
      "date": "2026-11-04",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 47.2118,
      "pb": 28.2067,
      "evEbitdaTTM": 210.6809
    },
    {
      "date": "2026-11-05",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 42.5065,
      "pb": 25.3955,
      "evEbitdaTTM": 189.4185
    },
    {
      "date": "2026-11-06",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 40.612,
      "pb": 24.2637,
      "evEbitdaTTM": 180.8575
    },
    {
      "date": "2026-11-07",
      "roeTTM": 13,
      "roicTTM": 12.959999999999999,
      "psTTM": 41.7883,
      "pb": 24.9665,
      "evEbitdaTTM": 186.1731
    },
    {
      "date": "2026-11-08",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 37.351,
      "pb": 22.4566,
      "evEbitdaTTM": 166.6845
    },
    {
      "date": "2026-11-09",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 37.351,
      "pb": 22.4566,
      "evEbitdaTTM": 166.6845
    },
    {
      "date": "2026-11-10",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 34.1954,
      "pb": 20.5594,
      "evEbitdaTTM": 152.3754
    },
    {
      "date": "2026-11-11",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 34.1954,
      "pb": 20.5594,
      "evEbitdaTTM": 152.3754
    },
    {
      "date": "2026-11-12",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 34.0054,
      "pb": 20.4451,
      "evEbitdaTTM": 151.514
    },
    {
      "date": "2026-11-13",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 34.0054,
      "pb": 20.4451,
      "evEbitdaTTM": 151.514
    },
    {
      "date": "2026-11-14",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.3432,
      "pb": 21.2495,
      "evEbitdaTTM": 157.5804
    },
    {
      "date": "2026-11-15",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 39.6022,
      "pb": 23.8101,
      "evEbitdaTTM": 176.8923
    },
    {
      "date": "2026-11-16",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 38.905,
      "pb": 23.391,
      "evEbitdaTTM": 173.7311
    },
    {
      "date": "2026-11-17",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 38.905,
      "pb": 23.391,
      "evEbitdaTTM": 173.7311
    },
    {
      "date": "2026-11-18",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 38.905,
      "pb": 23.391,
      "evEbitdaTTM": 173.7311
    },
    {
      "date": "2026-11-19",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 34.0891,
      "pb": 20.4955,
      "evEbitdaTTM": 151.8937
    },
    {
      "date": "2026-11-20",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.7132,
      "pb": 21.472,
      "evEbitdaTTM": 159.2582
    },
    {
      "date": "2026-11-21",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.7132,
      "pb": 21.472,
      "evEbitdaTTM": 159.2582
    },
    {
      "date": "2026-11-22",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.5905,
      "pb": 21.3982,
      "evEbitdaTTM": 158.7019
    },
    {
      "date": "2026-11-23",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.5905,
      "pb": 21.3982,
      "evEbitdaTTM": 158.7019
    },
    {
      "date": "2026-11-24",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 29.8049,
      "pb": 17.9197,
      "evEbitdaTTM": 132.4672
    },
    {
      "date": "2026-11-25",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 29.6393,
      "pb": 17.8201,
      "evEbitdaTTM": 131.7164
    },
    {
      "date": "2026-11-26",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 29.6393,
      "pb": 17.8201,
      "evEbitdaTTM": 131.7164
    },
    {
      "date": "2026-11-27",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 34.4046,
      "pb": 20.6851,
      "evEbitdaTTM": 153.3242
    },
    {
      "date": "2026-11-28",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 34.4046,
      "pb": 20.6851,
      "evEbitdaTTM": 153.3242
    },
    {
      "date": "2026-11-29",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 31.4523,
      "pb": 18.9102,
      "evEbitdaTTM": 139.9374
    },
    {
      "date": "2026-11-30",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 31.4523,
      "pb": 18.9102,
      "evEbitdaTTM": 139.9374
    },
    {
      "date": "2026-12-01",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 31.4523,
      "pb": 18.9102,
      "evEbitdaTTM": 139.9374
    },
    {
      "date": "2026-12-02",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 31.4523,
      "pb": 18.9102,
      "evEbitdaTTM": 139.9374
    },
    {
      "date": "2026-12-03",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 33.5942,
      "pb": 20.1979,
      "evEbitdaTTM": 149.6494
    },
    {
      "date": "2026-12-04",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 33.5491,
      "pb": 20.1708,
      "evEbitdaTTM": 149.4451
    },
    {
      "date": "2026-12-05",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.1471,
      "pb": 21.1316,
      "evEbitdaTTM": 156.691
    },
    {
      "date": "2026-12-06",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 34.0387,
      "pb": 20.4652,
      "evEbitdaTTM": 151.6651
    },
    {
      "date": "2026-12-07",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.1764,
      "pb": 21.1492,
      "evEbitdaTTM": 156.8242
    },
    {
      "date": "2026-12-08",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.1764,
      "pb": 21.1492,
      "evEbitdaTTM": 156.8242
    },
    {
      "date": "2026-12-09",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.1764,
      "pb": 21.1492,
      "evEbitdaTTM": 156.8242
    },
    {
      "date": "2026-12-10",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 31.6046,
      "pb": 19.0017,
      "evEbitdaTTM": 140.6276
    },
    {
      "date": "2026-12-11",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 30.128,
      "pb": 18.1139,
      "evEbitdaTTM": 133.9324
    },
    {
      "date": "2026-12-12",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 30.0458,
      "pb": 18.0645,
      "evEbitdaTTM": 133.5594
    },
    {
      "date": "2026-12-13",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 31.5556,
      "pb": 18.9722,
      "evEbitdaTTM": 140.4056
    },
    {
      "date": "2026-12-14",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 29.7892,
      "pb": 17.9103,
      "evEbitdaTTM": 132.3962
    },
    {
      "date": "2026-12-15",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 29.7892,
      "pb": 17.9103,
      "evEbitdaTTM": 132.3962
    },
    {
      "date": "2026-12-16",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 29.7892,
      "pb": 17.9103,
      "evEbitdaTTM": 132.3962
    },
    {
      "date": "2026-12-17",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 29.7892,
      "pb": 17.9103,
      "evEbitdaTTM": 132.3962
    },
    {
      "date": "2026-12-18",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 29.7462,
      "pb": 17.8844,
      "evEbitdaTTM": 132.2008
    },
    {
      "date": "2026-12-19",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 30.6352,
      "pb": 18.4189,
      "evEbitdaTTM": 136.2322
    },
    {
      "date": "2026-12-20",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 33.4453,
      "pb": 20.1084,
      "evEbitdaTTM": 148.9745
    },
    {
      "date": "2026-12-21",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 37.7163,
      "pb": 22.6763,
      "evEbitdaTTM": 168.3411
    },
    {
      "date": "2026-12-22",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 37.7163,
      "pb": 22.6763,
      "evEbitdaTTM": 168.3411
    },
    {
      "date": "2026-12-23",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 37.7163,
      "pb": 22.6763,
      "evEbitdaTTM": 168.3411
    },
    {
      "date": "2026-12-24",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 38.2353,
      "pb": 22.9883,
      "evEbitdaTTM": 170.6942
    },
    {
      "date": "2026-12-25",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 38.6171,
      "pb": 23.2179,
      "evEbitdaTTM": 172.4257
    },
    {
      "date": "2026-12-26",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 36.6452,
      "pb": 22.0323,
      "evEbitdaTTM": 163.4839
    },
    {
      "date": "2026-12-27",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 36.1869,
      "pb": 21.7567,
      "evEbitdaTTM": 161.4061
    },
    {
      "date": "2026-12-28",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 36.1869,
      "pb": 21.7567,
      "evEbitdaTTM": 161.4061
    },
    {
      "date": "2026-12-29",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 36.1869,
      "pb": 21.7567,
      "evEbitdaTTM": 161.4061
    },
    {
      "date": "2026-12-30",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 36.1869,
      "pb": 21.7567,
      "evEbitdaTTM": 161.4061
    },
    {
      "date": "2026-12-31",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 36.1869,
      "pb": 21.7567,
      "evEbitdaTTM": 161.4061
    },
    {
      "date": "2027-01-01",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 36.6432,
      "pb": 22.0311,
      "evEbitdaTTM": 163.475
    },
    {
      "date": "2027-01-02",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 36.6432,
      "pb": 22.0311,
      "evEbitdaTTM": 163.475
    },
    {
      "date": "2027-01-03",
      "roeTTM": 11.08,
      "roicTTM": 11.05,
      "psTTM": 35.2078,
      "pb": 21.1681,
      "evEbitdaTTM": 156.9662
    }
  ],
  "MRVL": [
    {
      "date": "2026-09-02",
      "roeTTM": 16.84,
      "roicTTM": 12.9,
      "psTTM": 22.3214,
      "pb": 10.6818,
      "evEbitdaTTM": 55.1022
    },
    {
      "date": "2026-09-03",
      "roeTTM": 16.84,
      "roicTTM": 12.9,
      "psTTM": 22.3214,
      "pb": 10.6818,
      "evEbitdaTTM": 55.1022
    },
    {
      "date": "2026-09-04",
      "roeTTM": 16.84,
      "roicTTM": 12.9,
      "psTTM": 22.3214,
      "pb": 10.6818,
      "evEbitdaTTM": 55.1022
    },
    {
      "date": "2026-09-05",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 19.3775,
      "pb": 9.8817,
      "evEbitdaTTM": 49.3695
    },
    {
      "date": "2026-09-06",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 19.3775,
      "pb": 9.8817,
      "evEbitdaTTM": 49.3695
    },
    {
      "date": "2026-09-07",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.7434,
      "pb": 10.5782,
      "evEbitdaTTM": 52.83
    },
    {
      "date": "2026-09-08",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.7434,
      "pb": 10.5782,
      "evEbitdaTTM": 52.83
    },
    {
      "date": "2026-09-09",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.7434,
      "pb": 10.5782,
      "evEbitdaTTM": 52.83
    },
    {
      "date": "2026-09-10",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.7434,
      "pb": 10.5782,
      "evEbitdaTTM": 52.83
    },
    {
      "date": "2026-09-11",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.8067,
      "pb": 11.1205,
      "evEbitdaTTM": 55.5241
    },
    {
      "date": "2026-09-12",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.9079,
      "pb": 11.1721,
      "evEbitdaTTM": 55.7803
    },
    {
      "date": "2026-09-13",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.9079,
      "pb": 11.1721,
      "evEbitdaTTM": 55.7803
    },
    {
      "date": "2026-09-14",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.9079,
      "pb": 11.1721,
      "evEbitdaTTM": 55.7803
    },
    {
      "date": "2026-09-15",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.9079,
      "pb": 11.1721,
      "evEbitdaTTM": 55.7803
    },
    {
      "date": "2026-09-16",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.0517,
      "pb": 10.2255,
      "evEbitdaTTM": 51.0775
    },
    {
      "date": "2026-09-17",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.7898,
      "pb": 10.6019,
      "evEbitdaTTM": 52.9475
    },
    {
      "date": "2026-09-18",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.5717,
      "pb": 10.4907,
      "evEbitdaTTM": 52.3951
    },
    {
      "date": "2026-09-19",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.5717,
      "pb": 10.4907,
      "evEbitdaTTM": 52.3951
    },
    {
      "date": "2026-09-20",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 22.0921,
      "pb": 11.266,
      "evEbitdaTTM": 56.247
    },
    {
      "date": "2026-09-21",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 22.6641,
      "pb": 11.5577,
      "evEbitdaTTM": 57.6963
    },
    {
      "date": "2026-09-22",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 22.6641,
      "pb": 11.5577,
      "evEbitdaTTM": 57.6963
    },
    {
      "date": "2026-09-23",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 23.8825,
      "pb": 12.179,
      "evEbitdaTTM": 60.783
    },
    {
      "date": "2026-09-24",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 23.8825,
      "pb": 12.179,
      "evEbitdaTTM": 60.783
    },
    {
      "date": "2026-09-25",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.2091,
      "pb": 12.3456,
      "evEbitdaTTM": 61.6105
    },
    {
      "date": "2026-09-26",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.0282,
      "pb": 12.2533,
      "evEbitdaTTM": 61.1521
    },
    {
      "date": "2026-09-27",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.243,
      "pb": 12.3628,
      "evEbitdaTTM": 61.6963
    },
    {
      "date": "2026-09-28",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.3051,
      "pb": 12.3945,
      "evEbitdaTTM": 61.8538
    },
    {
      "date": "2026-09-29",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.3051,
      "pb": 12.3945,
      "evEbitdaTTM": 61.8538
    },
    {
      "date": "2026-09-30",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 23.6022,
      "pb": 12.0361,
      "evEbitdaTTM": 60.073
    },
    {
      "date": "2026-10-01",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.429,
      "pb": 12.4577,
      "evEbitdaTTM": 62.1677
    },
    {
      "date": "2026-10-02",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.5162,
      "pb": 12.5022,
      "evEbitdaTTM": 62.3886
    },
    {
      "date": "2026-10-03",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.8753,
      "pb": 12.6853,
      "evEbitdaTTM": 63.2984
    },
    {
      "date": "2026-10-04",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 25.266,
      "pb": 12.8845,
      "evEbitdaTTM": 64.2881
    },
    {
      "date": "2026-10-05",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 25.266,
      "pb": 12.8845,
      "evEbitdaTTM": 64.2881
    },
    {
      "date": "2026-10-06",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 25.266,
      "pb": 12.8845,
      "evEbitdaTTM": 64.2881
    },
    {
      "date": "2026-10-07",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 25.1695,
      "pb": 12.8353,
      "evEbitdaTTM": 64.0437
    },
    {
      "date": "2026-10-08",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 26.6319,
      "pb": 13.5811,
      "evEbitdaTTM": 67.7486
    },
    {
      "date": "2026-10-09",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 26.4157,
      "pb": 13.4708,
      "evEbitdaTTM": 67.2009
    },
    {
      "date": "2026-10-10",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 26.4157,
      "pb": 13.4708,
      "evEbitdaTTM": 67.2009
    },
    {
      "date": "2026-10-11",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 25.5434,
      "pb": 13.026,
      "evEbitdaTTM": 64.9911
    },
    {
      "date": "2026-10-12",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 25.5434,
      "pb": 13.026,
      "evEbitdaTTM": 64.9911
    },
    {
      "date": "2026-10-13",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 25.5434,
      "pb": 13.026,
      "evEbitdaTTM": 64.9911
    },
    {
      "date": "2026-10-14",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.6693,
      "pb": 12.5803,
      "evEbitdaTTM": 62.7765
    },
    {
      "date": "2026-10-15",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 24.6693,
      "pb": 12.5803,
      "evEbitdaTTM": 62.7765
    },
    {
      "date": "2026-10-16",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 22.7597,
      "pb": 11.6064,
      "evEbitdaTTM": 57.9384
    },
    {
      "date": "2026-10-17",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 22.3848,
      "pb": 11.4153,
      "evEbitdaTTM": 56.9887
    },
    {
      "date": "2026-10-18",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 22.3848,
      "pb": 11.4153,
      "evEbitdaTTM": 56.9887
    },
    {
      "date": "2026-10-19",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.1405,
      "pb": 10.7807,
      "evEbitdaTTM": 53.8362
    },
    {
      "date": "2026-10-20",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.1405,
      "pb": 10.7807,
      "evEbitdaTTM": 53.8362
    },
    {
      "date": "2026-10-21",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.1405,
      "pb": 10.7807,
      "evEbitdaTTM": 53.8362
    },
    {
      "date": "2026-10-22",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 22.3087,
      "pb": 11.3765,
      "evEbitdaTTM": 56.7959
    },
    {
      "date": "2026-10-23",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 22.7115,
      "pb": 11.5818,
      "evEbitdaTTM": 57.8162
    },
    {
      "date": "2026-10-24",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.7359,
      "pb": 10.5744,
      "evEbitdaTTM": 52.8112
    },
    {
      "date": "2026-10-25",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.2036,
      "pb": 10.8129,
      "evEbitdaTTM": 53.996
    },
    {
      "date": "2026-10-26",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.2036,
      "pb": 10.8129,
      "evEbitdaTTM": 53.996
    },
    {
      "date": "2026-10-27",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.2036,
      "pb": 10.8129,
      "evEbitdaTTM": 53.996
    },
    {
      "date": "2026-10-28",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 21.6926,
      "pb": 11.0623,
      "evEbitdaTTM": 55.2349
    },
    {
      "date": "2026-10-29",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 22.601,
      "pb": 11.5255,
      "evEbitdaTTM": 57.5364
    },
    {
      "date": "2026-10-30",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 23.1596,
      "pb": 11.8104,
      "evEbitdaTTM": 58.9517
    },
    {
      "date": "2026-10-31",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 20.2599,
      "pb": 10.3317,
      "evEbitdaTTM": 51.6052
    },
    {
      "date": "2026-11-01",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 18.7753,
      "pb": 9.5746,
      "evEbitdaTTM": 47.8438
    },
    {
      "date": "2026-11-02",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 18.2241,
      "pb": 9.2935,
      "evEbitdaTTM": 46.4473
    },
    {
      "date": "2026-11-03",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 18.2241,
      "pb": 9.2935,
      "evEbitdaTTM": 46.4473
    },
    {
      "date": "2026-11-04",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 15.9053,
      "pb": 8.111,
      "evEbitdaTTM": 40.5725
    },
    {
      "date": "2026-11-05",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 15.9572,
      "pb": 8.1375,
      "evEbitdaTTM": 40.7042
    },
    {
      "date": "2026-11-06",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.828,
      "pb": 7.5616,
      "evEbitdaTTM": 37.8431
    },
    {
      "date": "2026-11-07",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.828,
      "pb": 7.5616,
      "evEbitdaTTM": 37.8431
    },
    {
      "date": "2026-11-08",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 13.102,
      "pb": 6.6815,
      "evEbitdaTTM": 33.4705
    },
    {
      "date": "2026-11-09",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 13.102,
      "pb": 6.6815,
      "evEbitdaTTM": 33.4705
    },
    {
      "date": "2026-11-10",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 13.1183,
      "pb": 6.6898,
      "evEbitdaTTM": 33.5117
    },
    {
      "date": "2026-11-11",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.3454,
      "pb": 7.3155,
      "evEbitdaTTM": 36.6207
    },
    {
      "date": "2026-11-12",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.326,
      "pb": 7.3056,
      "evEbitdaTTM": 36.5713
    },
    {
      "date": "2026-11-13",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.326,
      "pb": 7.3056,
      "evEbitdaTTM": 36.5713
    },
    {
      "date": "2026-11-14",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 15.2594,
      "pb": 7.7816,
      "evEbitdaTTM": 38.9363
    },
    {
      "date": "2026-11-15",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.5459,
      "pb": 7.4178,
      "evEbitdaTTM": 37.1285
    },
    {
      "date": "2026-11-16",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.5459,
      "pb": 7.4178,
      "evEbitdaTTM": 37.1285
    },
    {
      "date": "2026-11-17",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.5459,
      "pb": 7.4178,
      "evEbitdaTTM": 37.1285
    },
    {
      "date": "2026-11-18",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.5459,
      "pb": 7.4178,
      "evEbitdaTTM": 37.1285
    },
    {
      "date": "2026-11-19",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 13.8017,
      "pb": 7.0383,
      "evEbitdaTTM": 35.2431
    },
    {
      "date": "2026-11-20",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 13.5048,
      "pb": 6.8868,
      "evEbitdaTTM": 34.4908
    },
    {
      "date": "2026-11-21",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 12.8487,
      "pb": 6.5523,
      "evEbitdaTTM": 32.8287
    },
    {
      "date": "2026-11-22",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 11.3464,
      "pb": 5.7862,
      "evEbitdaTTM": 29.0227
    },
    {
      "date": "2026-11-23",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 11.3464,
      "pb": 5.7862,
      "evEbitdaTTM": 29.0227
    },
    {
      "date": "2026-11-24",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 11.3464,
      "pb": 5.7862,
      "evEbitdaTTM": 29.0227
    },
    {
      "date": "2026-11-25",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 13.4305,
      "pb": 6.849,
      "evEbitdaTTM": 34.3027
    },
    {
      "date": "2026-11-26",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 12.2085,
      "pb": 6.2258,
      "evEbitdaTTM": 31.2066
    },
    {
      "date": "2026-11-27",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 12.1491,
      "pb": 6.1955,
      "evEbitdaTTM": 31.0562
    },
    {
      "date": "2026-11-28",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 12.1491,
      "pb": 6.1955,
      "evEbitdaTTM": 31.0562
    },
    {
      "date": "2026-11-29",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 12.1491,
      "pb": 6.1955,
      "evEbitdaTTM": 31.0562
    },
    {
      "date": "2026-11-30",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 13.0408,
      "pb": 6.6502,
      "evEbitdaTTM": 33.3154
    },
    {
      "date": "2026-12-01",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 13.0408,
      "pb": 6.6502,
      "evEbitdaTTM": 33.3154
    },
    {
      "date": "2026-12-02",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 13.4648,
      "pb": 6.8665,
      "evEbitdaTTM": 34.3897
    },
    {
      "date": "2026-12-03",
      "roeTTM": 16.220000000000002,
      "roicTTM": 12.57,
      "psTTM": 14.2768,
      "pb": 7.2806,
      "evEbitdaTTM": 36.4469
    },
    {
      "date": "2026-12-04",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.8326,
      "pb": 7.0883,
      "evEbitdaTTM": 45.8856
    },
    {
      "date": "2026-12-05",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.8357,
      "pb": 7.09,
      "evEbitdaTTM": 45.8969
    },
    {
      "date": "2026-12-06",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.6681,
      "pb": 6.9974,
      "evEbitdaTTM": 45.2845
    },
    {
      "date": "2026-12-07",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.6681,
      "pb": 6.9974,
      "evEbitdaTTM": 45.2845
    },
    {
      "date": "2026-12-08",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.6681,
      "pb": 6.9974,
      "evEbitdaTTM": 59.7875
    },
    {
      "date": "2026-12-09",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.2344,
      "pb": 6.7579,
      "evEbitdaTTM": 57.7568
    },
    {
      "date": "2026-12-10",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.2411,
      "pb": 6.7616,
      "evEbitdaTTM": 57.788
    },
    {
      "date": "2026-12-11",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.8323,
      "pb": 7.0882,
      "evEbitdaTTM": 60.5568
    },
    {
      "date": "2026-12-12",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.8323,
      "pb": 7.0882,
      "evEbitdaTTM": 60.5568
    },
    {
      "date": "2026-12-13",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.4137,
      "pb": 6.8569,
      "evEbitdaTTM": 58.5964
    },
    {
      "date": "2026-12-14",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.4137,
      "pb": 6.8569,
      "evEbitdaTTM": 58.5964
    },
    {
      "date": "2026-12-15",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.4137,
      "pb": 6.8569,
      "evEbitdaTTM": 58.5964
    },
    {
      "date": "2026-12-16",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.3011,
      "pb": 6.7948,
      "evEbitdaTTM": 58.0692
    },
    {
      "date": "2026-12-17",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 12.3011,
      "pb": 6.7948,
      "evEbitdaTTM": 58.0692
    },
    {
      "date": "2026-12-18",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.2718,
      "pb": 7.3309,
      "evEbitdaTTM": 62.6148
    },
    {
      "date": "2026-12-19",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 14.7341,
      "pb": 8.1386,
      "evEbitdaTTM": 69.4626
    },
    {
      "date": "2026-12-20",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 14.6103,
      "pb": 8.0702,
      "evEbitdaTTM": 68.8827
    },
    {
      "date": "2026-12-21",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 14.6103,
      "pb": 8.0702,
      "evEbitdaTTM": 68.8827
    },
    {
      "date": "2026-12-22",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 14.6103,
      "pb": 8.0702,
      "evEbitdaTTM": 68.8827
    },
    {
      "date": "2026-12-23",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 14.6103,
      "pb": 8.0702,
      "evEbitdaTTM": 68.8827
    },
    {
      "date": "2026-12-24",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 14.5852,
      "pb": 8.0564,
      "evEbitdaTTM": 68.7655
    },
    {
      "date": "2026-12-25",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.4703,
      "pb": 7.4406,
      "evEbitdaTTM": 63.5443
    },
    {
      "date": "2026-12-26",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.7246,
      "pb": 7.581,
      "evEbitdaTTM": 64.7354
    },
    {
      "date": "2026-12-27",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.3936,
      "pb": 7.3982,
      "evEbitdaTTM": 63.185
    },
    {
      "date": "2026-12-28",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.3936,
      "pb": 7.3982,
      "evEbitdaTTM": 63.185
    },
    {
      "date": "2026-12-29",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.3936,
      "pb": 7.3982,
      "evEbitdaTTM": 63.185
    },
    {
      "date": "2026-12-30",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.3936,
      "pb": 7.3982,
      "evEbitdaTTM": 63.185
    },
    {
      "date": "2026-12-31",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.502,
      "pb": 7.4581,
      "evEbitdaTTM": 63.6927
    },
    {
      "date": "2027-01-01",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.3006,
      "pb": 7.3468,
      "evEbitdaTTM": 62.7495
    },
    {
      "date": "2027-01-02",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.3006,
      "pb": 7.3468,
      "evEbitdaTTM": 62.7495
    },
    {
      "date": "2027-01-03",
      "roeTTM": 8.17,
      "roicTTM": 6.4,
      "psTTM": 13.1622,
      "pb": 7.2704,
      "evEbitdaTTM": 62.1017
    }
  ],
  "INTC": [
    {
      "date": "2026-09-02",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.366,
      "pb": 6.1018,
      "evEbitdaTTM": 34.0858
    },
    {
      "date": "2026-09-03",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.366,
      "pb": 6.1018,
      "evEbitdaTTM": 34.0858
    },
    {
      "date": "2026-09-04",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.366,
      "pb": 6.1018,
      "evEbitdaTTM": 34.0858
    },
    {
      "date": "2026-09-05",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.3244,
      "pb": 5.4232,
      "evEbitdaTTM": 30.5447
    },
    {
      "date": "2026-09-06",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.3244,
      "pb": 5.4232,
      "evEbitdaTTM": 30.5447
    },
    {
      "date": "2026-09-07",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.8263,
      "pb": 5.7502,
      "evEbitdaTTM": 32.2512
    },
    {
      "date": "2026-09-08",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.8263,
      "pb": 5.7502,
      "evEbitdaTTM": 32.2512
    },
    {
      "date": "2026-09-09",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.8263,
      "pb": 5.7502,
      "evEbitdaTTM": 32.2512
    },
    {
      "date": "2026-09-10",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.8263,
      "pb": 5.7502,
      "evEbitdaTTM": 32.2512
    },
    {
      "date": "2026-09-11",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.7451,
      "pb": 6.3487,
      "evEbitdaTTM": 35.3746
    },
    {
      "date": "2026-09-12",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.6121,
      "pb": 6.2621,
      "evEbitdaTTM": 34.9224
    },
    {
      "date": "2026-09-13",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.6121,
      "pb": 6.2621,
      "evEbitdaTTM": 34.9224
    },
    {
      "date": "2026-09-14",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.5412,
      "pb": 6.2159,
      "evEbitdaTTM": 34.6814
    },
    {
      "date": "2026-09-15",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.5412,
      "pb": 6.2159,
      "evEbitdaTTM": 34.6814
    },
    {
      "date": "2026-09-16",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.1079,
      "pb": 5.9336,
      "evEbitdaTTM": 33.2083
    },
    {
      "date": "2026-09-17",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.0142,
      "pb": 5.8726,
      "evEbitdaTTM": 32.89
    },
    {
      "date": "2026-09-18",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.366,
      "pb": 6.1018,
      "evEbitdaTTM": 34.0858
    },
    {
      "date": "2026-09-19",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.366,
      "pb": 6.1018,
      "evEbitdaTTM": 34.0858
    },
    {
      "date": "2026-09-20",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.366,
      "pb": 6.1018,
      "evEbitdaTTM": 34.0858
    },
    {
      "date": "2026-09-21",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 10.0658,
      "pb": 6.5577,
      "evEbitdaTTM": 36.4648
    },
    {
      "date": "2026-09-22",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 10.0658,
      "pb": 6.5577,
      "evEbitdaTTM": 36.4648
    },
    {
      "date": "2026-09-23",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.546,
      "pb": 7.522,
      "evEbitdaTTM": 41.497
    },
    {
      "date": "2026-09-24",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.546,
      "pb": 7.522,
      "evEbitdaTTM": 41.497
    },
    {
      "date": "2026-09-25",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.2151,
      "pb": 7.3064,
      "evEbitdaTTM": 40.3721
    },
    {
      "date": "2026-09-26",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.3583,
      "pb": 7.3997,
      "evEbitdaTTM": 40.8589
    },
    {
      "date": "2026-09-27",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.4144,
      "pb": 7.4362,
      "evEbitdaTTM": 41.0495
    },
    {
      "date": "2026-09-28",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.4005,
      "pb": 7.4272,
      "evEbitdaTTM": 41.0023
    },
    {
      "date": "2026-09-29",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.4005,
      "pb": 7.4272,
      "evEbitdaTTM": 41.0023
    },
    {
      "date": "2026-09-30",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 10.6414,
      "pb": 6.9326,
      "evEbitdaTTM": 38.4216
    },
    {
      "date": "2026-10-01",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 10.8144,
      "pb": 7.0454,
      "evEbitdaTTM": 39.0098
    },
    {
      "date": "2026-10-02",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 10.9982,
      "pb": 7.1651,
      "evEbitdaTTM": 39.6347
    },
    {
      "date": "2026-10-03",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.0348,
      "pb": 7.189,
      "evEbitdaTTM": 39.7592
    },
    {
      "date": "2026-10-04",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.3207,
      "pb": 7.3753,
      "evEbitdaTTM": 40.7313
    },
    {
      "date": "2026-10-05",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.3207,
      "pb": 7.3753,
      "evEbitdaTTM": 40.7313
    },
    {
      "date": "2026-10-06",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 11.0603,
      "pb": 7.2056,
      "evEbitdaTTM": 39.8458
    },
    {
      "date": "2026-10-07",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 10.8573,
      "pb": 7.0733,
      "evEbitdaTTM": 39.1558
    },
    {
      "date": "2026-10-08",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 10.5841,
      "pb": 6.8953,
      "evEbitdaTTM": 38.2269
    },
    {
      "date": "2026-10-09",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 10.5422,
      "pb": 6.868,
      "evEbitdaTTM": 38.0844
    },
    {
      "date": "2026-10-10",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 10.5422,
      "pb": 6.868,
      "evEbitdaTTM": 38.0844
    },
    {
      "date": "2026-10-11",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.8285,
      "pb": 6.4031,
      "evEbitdaTTM": 35.6582
    },
    {
      "date": "2026-10-12",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.7043,
      "pb": 6.3222,
      "evEbitdaTTM": 35.2359
    },
    {
      "date": "2026-10-13",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.7043,
      "pb": 6.3222,
      "evEbitdaTTM": 35.2359
    },
    {
      "date": "2026-10-14",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.4021,
      "pb": 6.1253,
      "evEbitdaTTM": 34.2087
    },
    {
      "date": "2026-10-15",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.4021,
      "pb": 6.1253,
      "evEbitdaTTM": 34.2087
    },
    {
      "date": "2026-10-16",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 9.2131,
      "pb": 6.0021,
      "evEbitdaTTM": 33.5659
    },
    {
      "date": "2026-10-17",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.7098,
      "pb": 5.6743,
      "evEbitdaTTM": 31.8549
    },
    {
      "date": "2026-10-18",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.7098,
      "pb": 5.6743,
      "evEbitdaTTM": 31.8549
    },
    {
      "date": "2026-10-19",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.3279,
      "pb": 5.4255,
      "evEbitdaTTM": 30.5567
    },
    {
      "date": "2026-10-20",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.3279,
      "pb": 5.4255,
      "evEbitdaTTM": 30.5567
    },
    {
      "date": "2026-10-21",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.3279,
      "pb": 5.4255,
      "evEbitdaTTM": 30.5567
    },
    {
      "date": "2026-10-22",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.618,
      "pb": 5.6145,
      "evEbitdaTTM": 31.543
    },
    {
      "date": "2026-10-23",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.572,
      "pb": 5.5845,
      "evEbitdaTTM": 31.3867
    },
    {
      "date": "2026-10-24",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.061,
      "pb": 5.2516,
      "evEbitdaTTM": 29.6492
    },
    {
      "date": "2026-10-25",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.0577,
      "pb": 5.2495,
      "evEbitdaTTM": 29.6382
    },
    {
      "date": "2026-10-26",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.0577,
      "pb": 5.2495,
      "evEbitdaTTM": 29.6382
    },
    {
      "date": "2026-10-27",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.06,
      "pb": 5.251,
      "evEbitdaTTM": 29.6461
    },
    {
      "date": "2026-10-28",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.4345,
      "pb": 5.4949,
      "evEbitdaTTM": 30.9191
    },
    {
      "date": "2026-10-29",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.6764,
      "pb": 5.6525,
      "evEbitdaTTM": 31.7415
    },
    {
      "date": "2026-10-30",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.7214,
      "pb": 5.6818,
      "evEbitdaTTM": 31.8943
    },
    {
      "date": "2026-10-31",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 8.6367,
      "pb": 5.6267,
      "evEbitdaTTM": 31.6066
    },
    {
      "date": "2026-11-01",
      "roeTTM": -10.76,
      "roicTTM": -7.42,
      "psTTM": 6.1048,
      "pb": 3.9772,
      "evEbitdaTTM": 22.9991
    },
    {
      "date": "2026-11-02",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.804,
      "pb": 3.025,
      "evEbitdaTTM": 27.9481
    },
    {
      "date": "2026-11-03",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.804,
      "pb": 3.025,
      "evEbitdaTTM": 27.9481
    },
    {
      "date": "2026-11-04",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.6258,
      "pb": 2.9321,
      "evEbitdaTTM": 27.1544
    },
    {
      "date": "2026-11-05",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.4237,
      "pb": 2.8268,
      "evEbitdaTTM": 26.2544
    },
    {
      "date": "2026-11-06",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1368,
      "pb": 2.6772,
      "evEbitdaTTM": 24.9771
    },
    {
      "date": "2026-11-07",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1368,
      "pb": 2.6772,
      "evEbitdaTTM": 24.9771
    },
    {
      "date": "2026-11-08",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.7757,
      "pb": 2.4891,
      "evEbitdaTTM": 23.3691
    },
    {
      "date": "2026-11-09",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.9945,
      "pb": 2.6031,
      "evEbitdaTTM": 24.3432
    },
    {
      "date": "2026-11-10",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.9945,
      "pb": 2.6031,
      "evEbitdaTTM": 24.3432
    },
    {
      "date": "2026-11-11",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1666,
      "pb": 2.6928,
      "evEbitdaTTM": 25.1098
    },
    {
      "date": "2026-11-12",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1702,
      "pb": 2.6946,
      "evEbitdaTTM": 25.1256
    },
    {
      "date": "2026-11-13",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1702,
      "pb": 2.6946,
      "evEbitdaTTM": 25.1256
    },
    {
      "date": "2026-11-14",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.4222,
      "pb": 2.826,
      "evEbitdaTTM": 26.2479
    },
    {
      "date": "2026-11-15",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0965,
      "pb": 2.6563,
      "evEbitdaTTM": 24.7977
    },
    {
      "date": "2026-11-16",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.2944,
      "pb": 2.7594,
      "evEbitdaTTM": 25.6789
    },
    {
      "date": "2026-11-17",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.2944,
      "pb": 2.7594,
      "evEbitdaTTM": 25.6789
    },
    {
      "date": "2026-11-18",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.2944,
      "pb": 2.7594,
      "evEbitdaTTM": 25.6789
    },
    {
      "date": "2026-11-19",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.7384,
      "pb": 2.4696,
      "evEbitdaTTM": 23.2032
    },
    {
      "date": "2026-11-20",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.7975,
      "pb": 2.5004,
      "evEbitdaTTM": 23.4659
    },
    {
      "date": "2026-11-21",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0282,
      "pb": 2.6206,
      "evEbitdaTTM": 24.4934
    },
    {
      "date": "2026-11-22",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.8045,
      "pb": 2.5041,
      "evEbitdaTTM": 23.4976
    },
    {
      "date": "2026-11-23",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.8045,
      "pb": 2.5041,
      "evEbitdaTTM": 23.4976
    },
    {
      "date": "2026-11-24",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.5507,
      "pb": 2.3718,
      "evEbitdaTTM": 22.3674
    },
    {
      "date": "2026-11-25",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1799,
      "pb": 2.6997,
      "evEbitdaTTM": 25.1691
    },
    {
      "date": "2026-11-26",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.8454,
      "pb": 2.5254,
      "evEbitdaTTM": 23.6793
    },
    {
      "date": "2026-11-27",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.4436,
      "pb": 2.3159,
      "evEbitdaTTM": 21.8901
    },
    {
      "date": "2026-11-28",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.4436,
      "pb": 2.3159,
      "evEbitdaTTM": 21.8901
    },
    {
      "date": "2026-11-29",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.8338,
      "pb": 2.5193,
      "evEbitdaTTM": 23.628
    },
    {
      "date": "2026-11-30",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0939,
      "pb": 2.6549,
      "evEbitdaTTM": 24.7858
    },
    {
      "date": "2026-12-01",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0939,
      "pb": 2.6549,
      "evEbitdaTTM": 24.7858
    },
    {
      "date": "2026-12-02",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1879,
      "pb": 2.7039,
      "evEbitdaTTM": 25.2047
    },
    {
      "date": "2026-12-03",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.4284,
      "pb": 2.8292,
      "evEbitdaTTM": 26.2756
    },
    {
      "date": "2026-12-04",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.2394,
      "pb": 2.7307,
      "evEbitdaTTM": 25.434
    },
    {
      "date": "2026-12-05",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.6245,
      "pb": 2.9315,
      "evEbitdaTTM": 27.1489
    },
    {
      "date": "2026-12-06",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1869,
      "pb": 2.7034,
      "evEbitdaTTM": 25.2002
    },
    {
      "date": "2026-12-07",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1924,
      "pb": 2.7062,
      "evEbitdaTTM": 25.2244
    },
    {
      "date": "2026-12-08",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1924,
      "pb": 2.7062,
      "evEbitdaTTM": 25.2244
    },
    {
      "date": "2026-12-09",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.9177,
      "pb": 2.5631,
      "evEbitdaTTM": 24.0014
    },
    {
      "date": "2026-12-10",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.8369,
      "pb": 2.521,
      "evEbitdaTTM": 23.6418
    },
    {
      "date": "2026-12-11",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0313,
      "pb": 2.6223,
      "evEbitdaTTM": 24.5072
    },
    {
      "date": "2026-12-12",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.8738,
      "pb": 2.5402,
      "evEbitdaTTM": 23.8058
    },
    {
      "date": "2026-12-13",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.7992,
      "pb": 2.5013,
      "evEbitdaTTM": 23.4738
    },
    {
      "date": "2026-12-14",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.8498,
      "pb": 2.5277,
      "evEbitdaTTM": 23.6991
    },
    {
      "date": "2026-12-15",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.8498,
      "pb": 2.5277,
      "evEbitdaTTM": 23.6991
    },
    {
      "date": "2026-12-16",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.8258,
      "pb": 2.5152,
      "evEbitdaTTM": 23.5924
    },
    {
      "date": "2026-12-17",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.6031,
      "pb": 2.3991,
      "evEbitdaTTM": 22.6005
    },
    {
      "date": "2026-12-18",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 4.6089,
      "pb": 2.4021,
      "evEbitdaTTM": 22.6262
    },
    {
      "date": "2026-12-19",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0854,
      "pb": 2.6505,
      "evEbitdaTTM": 24.7483
    },
    {
      "date": "2026-12-20",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0442,
      "pb": 2.629,
      "evEbitdaTTM": 24.5645
    },
    {
      "date": "2026-12-21",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.2181,
      "pb": 2.7196,
      "evEbitdaTTM": 25.339
    },
    {
      "date": "2026-12-22",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.2181,
      "pb": 2.7196,
      "evEbitdaTTM": 25.339
    },
    {
      "date": "2026-12-23",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.2181,
      "pb": 2.7196,
      "evEbitdaTTM": 25.339
    },
    {
      "date": "2026-12-24",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.2536,
      "pb": 2.7381,
      "evEbitdaTTM": 25.4971
    },
    {
      "date": "2026-12-25",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0468,
      "pb": 2.6303,
      "evEbitdaTTM": 24.5764
    },
    {
      "date": "2026-12-26",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1471,
      "pb": 2.6826,
      "evEbitdaTTM": 25.0229
    },
    {
      "date": "2026-12-27",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0646,
      "pb": 2.6396,
      "evEbitdaTTM": 24.6554
    },
    {
      "date": "2026-12-28",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0646,
      "pb": 2.6396,
      "evEbitdaTTM": 24.6554
    },
    {
      "date": "2026-12-29",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0646,
      "pb": 2.6396,
      "evEbitdaTTM": 24.6554
    },
    {
      "date": "2026-12-30",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0646,
      "pb": 2.6396,
      "evEbitdaTTM": 24.6554
    },
    {
      "date": "2026-12-31",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1861,
      "pb": 2.703,
      "evEbitdaTTM": 25.1968
    },
    {
      "date": "2027-01-01",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1027,
      "pb": 2.6595,
      "evEbitdaTTM": 24.8253
    },
    {
      "date": "2027-01-02",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.1027,
      "pb": 2.6595,
      "evEbitdaTTM": 24.8253
    },
    {
      "date": "2027-01-03",
      "roeTTM": -11.24,
      "roicTTM": -7.76,
      "psTTM": 5.0202,
      "pb": 2.6165,
      "evEbitdaTTM": 24.4578
    }
  ],
  "TSM": [
    {
      "date": "2026-09-02",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.1285,
      "pb": 9.8166,
      "evEbitdaTTM": 22.4182
    },
    {
      "date": "2026-09-03",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.1285,
      "pb": 9.8166,
      "evEbitdaTTM": 22.4182
    },
    {
      "date": "2026-09-04",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.1285,
      "pb": 9.8166,
      "evEbitdaTTM": 22.4182
    },
    {
      "date": "2026-09-05",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8384,
      "pb": 9.615,
      "evEbitdaTTM": 21.9416
    },
    {
      "date": "2026-09-06",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8384,
      "pb": 9.615,
      "evEbitdaTTM": 21.9416
    },
    {
      "date": "2026-09-07",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8674,
      "pb": 9.6352,
      "evEbitdaTTM": 21.9893
    },
    {
      "date": "2026-09-08",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8674,
      "pb": 9.6352,
      "evEbitdaTTM": 21.9893
    },
    {
      "date": "2026-09-09",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8674,
      "pb": 9.6352,
      "evEbitdaTTM": 21.9893
    },
    {
      "date": "2026-09-10",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8674,
      "pb": 9.6352,
      "evEbitdaTTM": 21.9893
    },
    {
      "date": "2026-09-11",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.3316,
      "pb": 9.9577,
      "evEbitdaTTM": 22.7518
    },
    {
      "date": "2026-09-12",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.2155,
      "pb": 9.8771,
      "evEbitdaTTM": 22.5612
    },
    {
      "date": "2026-09-13",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.2155,
      "pb": 9.8771,
      "evEbitdaTTM": 22.5612
    },
    {
      "date": "2026-09-14",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.2155,
      "pb": 9.8771,
      "evEbitdaTTM": 22.5612
    },
    {
      "date": "2026-09-15",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.2155,
      "pb": 9.8771,
      "evEbitdaTTM": 22.5612
    },
    {
      "date": "2026-09-16",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.9835,
      "pb": 9.7158,
      "evEbitdaTTM": 22.1799
    },
    {
      "date": "2026-09-17",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8094,
      "pb": 9.5948,
      "evEbitdaTTM": 21.894
    },
    {
      "date": "2026-09-18",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8094,
      "pb": 9.5948,
      "evEbitdaTTM": 21.894
    },
    {
      "date": "2026-09-19",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8094,
      "pb": 9.5948,
      "evEbitdaTTM": 21.894
    },
    {
      "date": "2026-09-20",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 13.8094,
      "pb": 9.5948,
      "evEbitdaTTM": 21.894
    },
    {
      "date": "2026-09-21",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.0705,
      "pb": 9.7763,
      "evEbitdaTTM": 22.3229
    },
    {
      "date": "2026-09-22",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.0705,
      "pb": 9.7763,
      "evEbitdaTTM": 22.3229
    },
    {
      "date": "2026-09-23",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.2736,
      "pb": 9.9174,
      "evEbitdaTTM": 22.6565
    },
    {
      "date": "2026-09-24",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.2736,
      "pb": 9.9174,
      "evEbitdaTTM": 22.6565
    },
    {
      "date": "2026-09-25",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.2736,
      "pb": 9.9174,
      "evEbitdaTTM": 22.6565
    },
    {
      "date": "2026-09-26",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.5057,
      "pb": 10.0786,
      "evEbitdaTTM": 23.0377
    },
    {
      "date": "2026-09-27",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.3606,
      "pb": 9.9778,
      "evEbitdaTTM": 22.7995
    },
    {
      "date": "2026-09-28",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.3606,
      "pb": 9.9778,
      "evEbitdaTTM": 22.7995
    },
    {
      "date": "2026-09-29",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.3606,
      "pb": 9.9778,
      "evEbitdaTTM": 22.7995
    },
    {
      "date": "2026-09-30",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.3606,
      "pb": 9.9778,
      "evEbitdaTTM": 22.7995
    },
    {
      "date": "2026-10-01",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.3606,
      "pb": 9.9778,
      "evEbitdaTTM": 22.7995
    },
    {
      "date": "2026-10-02",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.3606,
      "pb": 9.9778,
      "evEbitdaTTM": 22.7995
    },
    {
      "date": "2026-10-03",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.3896,
      "pb": 9.998,
      "evEbitdaTTM": 22.8471
    },
    {
      "date": "2026-10-04",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.5637,
      "pb": 10.1189,
      "evEbitdaTTM": 23.1331
    },
    {
      "date": "2026-10-05",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.5637,
      "pb": 10.1189,
      "evEbitdaTTM": 23.1331
    },
    {
      "date": "2026-10-06",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.5637,
      "pb": 10.1189,
      "evEbitdaTTM": 23.1331
    },
    {
      "date": "2026-10-07",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.5057,
      "pb": 10.0786,
      "evEbitdaTTM": 23.0377
    },
    {
      "date": "2026-10-08",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.9408,
      "pb": 10.381,
      "evEbitdaTTM": 23.7526
    },
    {
      "date": "2026-10-09",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.9988,
      "pb": 10.4213,
      "evEbitdaTTM": 23.8479
    },
    {
      "date": "2026-10-10",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.9988,
      "pb": 10.4213,
      "evEbitdaTTM": 23.8479
    },
    {
      "date": "2026-10-11",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.7958,
      "pb": 10.2802,
      "evEbitdaTTM": 23.5143
    },
    {
      "date": "2026-10-12",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.7958,
      "pb": 10.2802,
      "evEbitdaTTM": 23.5143
    },
    {
      "date": "2026-10-13",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.7958,
      "pb": 10.2802,
      "evEbitdaTTM": 23.5143
    },
    {
      "date": "2026-10-14",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.7958,
      "pb": 10.2802,
      "evEbitdaTTM": 23.5143
    },
    {
      "date": "2026-10-15",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.7958,
      "pb": 10.2802,
      "evEbitdaTTM": 23.5143
    },
    {
      "date": "2026-10-16",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.4476,
      "pb": 10.0383,
      "evEbitdaTTM": 22.9424
    },
    {
      "date": "2026-10-17",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.4476,
      "pb": 10.0383,
      "evEbitdaTTM": 22.9424
    },
    {
      "date": "2026-10-18",
      "roeTTM": 39.86,
      "roicTTM": 33.67,
      "psTTM": 14.4476,
      "pb": 10.0383,
      "evEbitdaTTM": 22.9424
    },
    {
      "date": "2026-10-19",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.7962,
      "pb": 9.042,
      "evEbitdaTTM": 19.6136
    },
    {
      "date": "2026-10-20",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.7962,
      "pb": 9.042,
      "evEbitdaTTM": 19.6136
    },
    {
      "date": "2026-10-21",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.7962,
      "pb": 9.042,
      "evEbitdaTTM": 19.6136
    },
    {
      "date": "2026-10-22",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.6913,
      "pb": 8.9679,
      "evEbitdaTTM": 19.4458
    },
    {
      "date": "2026-10-23",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.6127,
      "pb": 8.9123,
      "evEbitdaTTM": 19.32
    },
    {
      "date": "2026-10-24",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.6913,
      "pb": 8.9679,
      "evEbitdaTTM": 19.4458
    },
    {
      "date": "2026-10-25",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.5078,
      "pb": 8.8382,
      "evEbitdaTTM": 19.1522
    },
    {
      "date": "2026-10-26",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.5078,
      "pb": 8.8382,
      "evEbitdaTTM": 19.1522
    },
    {
      "date": "2026-10-27",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.5078,
      "pb": 8.8382,
      "evEbitdaTTM": 19.1522
    },
    {
      "date": "2026-10-28",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.5078,
      "pb": 8.8382,
      "evEbitdaTTM": 19.1522
    },
    {
      "date": "2026-10-29",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.5078,
      "pb": 8.8382,
      "evEbitdaTTM": 19.1522
    },
    {
      "date": "2026-10-30",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.5864,
      "pb": 8.8938,
      "evEbitdaTTM": 19.2781
    },
    {
      "date": "2026-10-31",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.7176,
      "pb": 8.9864,
      "evEbitdaTTM": 19.4878
    },
    {
      "date": "2026-11-01",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.6651,
      "pb": 8.9493,
      "evEbitdaTTM": 19.4039
    },
    {
      "date": "2026-11-02",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.6651,
      "pb": 8.9493,
      "evEbitdaTTM": 19.4039
    },
    {
      "date": "2026-11-03",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.6651,
      "pb": 8.9493,
      "evEbitdaTTM": 19.4039
    },
    {
      "date": "2026-11-04",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.4291,
      "pb": 8.7826,
      "evEbitdaTTM": 19.0264
    },
    {
      "date": "2026-11-05",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.2193,
      "pb": 8.6344,
      "evEbitdaTTM": 18.6909
    },
    {
      "date": "2026-11-06",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.0358,
      "pb": 8.5047,
      "evEbitdaTTM": 18.3973
    },
    {
      "date": "2026-11-07",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.8522,
      "pb": 8.375,
      "evEbitdaTTM": 18.1037
    },
    {
      "date": "2026-11-08",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.8522,
      "pb": 8.375,
      "evEbitdaTTM": 18.1037
    },
    {
      "date": "2026-11-09",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.8522,
      "pb": 8.375,
      "evEbitdaTTM": 18.1037
    },
    {
      "date": "2026-11-10",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.8522,
      "pb": 8.375,
      "evEbitdaTTM": 18.1037
    },
    {
      "date": "2026-11-11",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.1967,
      "pb": 7.9117,
      "evEbitdaTTM": 17.0552
    },
    {
      "date": "2026-11-12",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.7211,
      "pb": 8.2823,
      "evEbitdaTTM": 17.894
    },
    {
      "date": "2026-11-13",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.7211,
      "pb": 8.2823,
      "evEbitdaTTM": 17.894
    },
    {
      "date": "2026-11-14",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.5602,
      "pb": 8.8752,
      "evEbitdaTTM": 19.2361
    },
    {
      "date": "2026-11-15",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.2718,
      "pb": 8.6714,
      "evEbitdaTTM": 18.7748
    },
    {
      "date": "2026-11-16",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.2718,
      "pb": 8.6714,
      "evEbitdaTTM": 18.7748
    },
    {
      "date": "2026-11-17",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.2718,
      "pb": 8.6714,
      "evEbitdaTTM": 18.7748
    },
    {
      "date": "2026-11-18",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.3242,
      "pb": 8.7085,
      "evEbitdaTTM": 18.8587
    },
    {
      "date": "2026-11-19",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.6162,
      "pb": 8.2082,
      "evEbitdaTTM": 17.7263
    },
    {
      "date": "2026-11-20",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.3802,
      "pb": 8.0414,
      "evEbitdaTTM": 17.3488
    },
    {
      "date": "2026-11-21",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.4065,
      "pb": 8.06,
      "evEbitdaTTM": 17.3907
    },
    {
      "date": "2026-11-22",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.0131,
      "pb": 7.782,
      "evEbitdaTTM": 16.7616
    },
    {
      "date": "2026-11-23",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.0131,
      "pb": 7.782,
      "evEbitdaTTM": 16.7616
    },
    {
      "date": "2026-11-24",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.4693,
      "pb": 7.3978,
      "evEbitdaTTM": 15.8918
    },
    {
      "date": "2026-11-25",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.4887,
      "pb": 7.4115,
      "evEbitdaTTM": 15.9228
    },
    {
      "date": "2026-11-26",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.646,
      "pb": 7.5226,
      "evEbitdaTTM": 16.1745
    },
    {
      "date": "2026-11-27",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.6949,
      "pb": 8.2638,
      "evEbitdaTTM": 17.8521
    },
    {
      "date": "2026-11-28",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.6949,
      "pb": 8.2638,
      "evEbitdaTTM": 17.8521
    },
    {
      "date": "2026-11-29",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.2754,
      "pb": 7.9673,
      "evEbitdaTTM": 17.181
    },
    {
      "date": "2026-11-30",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.2491,
      "pb": 7.9488,
      "evEbitdaTTM": 17.1391
    },
    {
      "date": "2026-12-01",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.2491,
      "pb": 7.9488,
      "evEbitdaTTM": 17.1391
    },
    {
      "date": "2026-12-02",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.4327,
      "pb": 8.0785,
      "evEbitdaTTM": 17.4327
    },
    {
      "date": "2026-12-03",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.9571,
      "pb": 8.4491,
      "evEbitdaTTM": 18.2715
    },
    {
      "date": "2026-12-04",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.9571,
      "pb": 8.4491,
      "evEbitdaTTM": 18.2715
    },
    {
      "date": "2026-12-05",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.1145,
      "pb": 8.5602,
      "evEbitdaTTM": 18.5231
    },
    {
      "date": "2026-12-06",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.1407,
      "pb": 8.5788,
      "evEbitdaTTM": 18.5651
    },
    {
      "date": "2026-12-07",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.1407,
      "pb": 8.5788,
      "evEbitdaTTM": 18.5651
    },
    {
      "date": "2026-12-08",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 12.1407,
      "pb": 8.5788,
      "evEbitdaTTM": 18.5651
    },
    {
      "date": "2026-12-09",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.8522,
      "pb": 8.375,
      "evEbitdaTTM": 18.1037
    },
    {
      "date": "2026-12-10",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.2229,
      "pb": 7.9303,
      "evEbitdaTTM": 17.0971
    },
    {
      "date": "2026-12-11",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.1705,
      "pb": 7.8932,
      "evEbitdaTTM": 17.0133
    },
    {
      "date": "2026-12-12",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.118,
      "pb": 7.8562,
      "evEbitdaTTM": 16.9294
    },
    {
      "date": "2026-12-13",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.0656,
      "pb": 7.8191,
      "evEbitdaTTM": 16.8455
    },
    {
      "date": "2026-12-14",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.0656,
      "pb": 7.8191,
      "evEbitdaTTM": 16.8455
    },
    {
      "date": "2026-12-15",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.0656,
      "pb": 7.8191,
      "evEbitdaTTM": 16.8455
    },
    {
      "date": "2026-12-16",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.0656,
      "pb": 7.8191,
      "evEbitdaTTM": 16.8455
    },
    {
      "date": "2026-12-17",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.7509,
      "pb": 7.5968,
      "evEbitdaTTM": 16.3422
    },
    {
      "date": "2026-12-18",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.4887,
      "pb": 7.4115,
      "evEbitdaTTM": 15.9228
    },
    {
      "date": "2026-12-19",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.5936,
      "pb": 7.4856,
      "evEbitdaTTM": 16.0906
    },
    {
      "date": "2026-12-20",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.9607,
      "pb": 7.745,
      "evEbitdaTTM": 16.6777
    },
    {
      "date": "2026-12-21",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.9607,
      "pb": 7.745,
      "evEbitdaTTM": 16.6777
    },
    {
      "date": "2026-12-22",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.9607,
      "pb": 7.745,
      "evEbitdaTTM": 16.6777
    },
    {
      "date": "2026-12-23",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.9607,
      "pb": 7.745,
      "evEbitdaTTM": 16.6777
    },
    {
      "date": "2026-12-24",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.5114,
      "pb": 8.1341,
      "evEbitdaTTM": 17.5585
    },
    {
      "date": "2026-12-25",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.2491,
      "pb": 7.9488,
      "evEbitdaTTM": 17.1391
    },
    {
      "date": "2026-12-26",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 10.8296,
      "pb": 7.6523,
      "evEbitdaTTM": 16.468
    },
    {
      "date": "2026-12-27",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.118,
      "pb": 7.8562,
      "evEbitdaTTM": 16.9294
    },
    {
      "date": "2026-12-28",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.118,
      "pb": 7.8562,
      "evEbitdaTTM": 16.9294
    },
    {
      "date": "2026-12-29",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.118,
      "pb": 7.8562,
      "evEbitdaTTM": 16.9294
    },
    {
      "date": "2026-12-30",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.118,
      "pb": 7.8562,
      "evEbitdaTTM": 16.9294
    },
    {
      "date": "2026-12-31",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.118,
      "pb": 7.8562,
      "evEbitdaTTM": 16.9294
    },
    {
      "date": "2027-01-01",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.2229,
      "pb": 7.9303,
      "evEbitdaTTM": 17.0971
    },
    {
      "date": "2027-01-02",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.2229,
      "pb": 7.9303,
      "evEbitdaTTM": 17.0971
    },
    {
      "date": "2027-01-03",
      "roeTTM": 41.19,
      "roicTTM": 35.199999999999996,
      "psTTM": 11.4065,
      "pb": 8.06,
      "evEbitdaTTM": 17.3907
    }
  ],
  "ASML": [
    {
      "date": "2026-09-02",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.9435,
      "pb": 23.0268,
      "evEbitdaTTM": 42.1939
    },
    {
      "date": "2026-09-03",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.9435,
      "pb": 23.0268,
      "evEbitdaTTM": 42.1939
    },
    {
      "date": "2026-09-04",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.9435,
      "pb": 23.0268,
      "evEbitdaTTM": 42.1939
    },
    {
      "date": "2026-09-05",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.633,
      "pb": 21.2458,
      "evEbitdaTTM": 38.9143
    },
    {
      "date": "2026-09-06",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.633,
      "pb": 21.2458,
      "evEbitdaTTM": 38.9143
    },
    {
      "date": "2026-09-07",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3908,
      "pb": 20.9166,
      "evEbitdaTTM": 38.3081
    },
    {
      "date": "2026-09-08",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3908,
      "pb": 20.9166,
      "evEbitdaTTM": 38.3081
    },
    {
      "date": "2026-09-09",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3908,
      "pb": 20.9166,
      "evEbitdaTTM": 38.3081
    },
    {
      "date": "2026-09-10",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3908,
      "pb": 20.9166,
      "evEbitdaTTM": 38.3081
    },
    {
      "date": "2026-09-11",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.4136,
      "pb": 22.3068,
      "evEbitdaTTM": 40.868
    },
    {
      "date": "2026-09-12",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.94,
      "pb": 21.6631,
      "evEbitdaTTM": 39.6828
    },
    {
      "date": "2026-09-13",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.94,
      "pb": 21.6631,
      "evEbitdaTTM": 39.6828
    },
    {
      "date": "2026-09-14",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.94,
      "pb": 21.6631,
      "evEbitdaTTM": 39.6828
    },
    {
      "date": "2026-09-15",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.94,
      "pb": 21.6631,
      "evEbitdaTTM": 39.6828
    },
    {
      "date": "2026-09-16",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.9855,
      "pb": 21.7248,
      "evEbitdaTTM": 39.7964
    },
    {
      "date": "2026-09-17",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.0058,
      "pb": 20.3935,
      "evEbitdaTTM": 37.3448
    },
    {
      "date": "2026-09-18",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.9085,
      "pb": 20.2612,
      "evEbitdaTTM": 37.1012
    },
    {
      "date": "2026-09-19",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.9085,
      "pb": 20.2612,
      "evEbitdaTTM": 37.1012
    },
    {
      "date": "2026-09-20",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3324,
      "pb": 20.8373,
      "evEbitdaTTM": 38.162
    },
    {
      "date": "2026-09-21",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3324,
      "pb": 20.8373,
      "evEbitdaTTM": 38.162
    },
    {
      "date": "2026-09-22",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3324,
      "pb": 20.8373,
      "evEbitdaTTM": 38.162
    },
    {
      "date": "2026-09-23",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.6351,
      "pb": 21.2487,
      "evEbitdaTTM": 38.9197
    },
    {
      "date": "2026-09-24",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.6351,
      "pb": 21.2487,
      "evEbitdaTTM": 38.9197
    },
    {
      "date": "2026-09-25",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.299,
      "pb": 22.151,
      "evEbitdaTTM": 40.5812
    },
    {
      "date": "2026-09-26",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.3899,
      "pb": 22.2744,
      "evEbitdaTTM": 40.8085
    },
    {
      "date": "2026-09-27",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.2536,
      "pb": 22.0893,
      "evEbitdaTTM": 40.4675
    },
    {
      "date": "2026-09-28",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.2536,
      "pb": 22.0893,
      "evEbitdaTTM": 40.4675
    },
    {
      "date": "2026-09-29",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.2536,
      "pb": 22.0893,
      "evEbitdaTTM": 40.4675
    },
    {
      "date": "2026-09-30",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.4634,
      "pb": 22.3744,
      "evEbitdaTTM": 40.9925
    },
    {
      "date": "2026-10-01",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.6191,
      "pb": 22.586,
      "evEbitdaTTM": 41.3821
    },
    {
      "date": "2026-10-02",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.3133,
      "pb": 23.5294,
      "evEbitdaTTM": 43.1194
    },
    {
      "date": "2026-10-03",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.2657,
      "pb": 23.4647,
      "evEbitdaTTM": 43.0003
    },
    {
      "date": "2026-10-04",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.2678,
      "pb": 23.4676,
      "evEbitdaTTM": 43.0057
    },
    {
      "date": "2026-10-05",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.2678,
      "pb": 23.4676,
      "evEbitdaTTM": 43.0057
    },
    {
      "date": "2026-10-06",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.2678,
      "pb": 23.4676,
      "evEbitdaTTM": 43.0057
    },
    {
      "date": "2026-10-07",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.8734,
      "pb": 24.2906,
      "evEbitdaTTM": 44.5211
    },
    {
      "date": "2026-10-08",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.908,
      "pb": 24.3376,
      "evEbitdaTTM": 44.6077
    },
    {
      "date": "2026-10-09",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.6939,
      "pb": 24.0466,
      "evEbitdaTTM": 44.0719
    },
    {
      "date": "2026-10-10",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.6939,
      "pb": 24.0466,
      "evEbitdaTTM": 44.0719
    },
    {
      "date": "2026-10-11",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.6312,
      "pb": 23.9614,
      "evEbitdaTTM": 43.915
    },
    {
      "date": "2026-10-12",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.6312,
      "pb": 23.9614,
      "evEbitdaTTM": 43.915
    },
    {
      "date": "2026-10-13",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.6312,
      "pb": 23.9614,
      "evEbitdaTTM": 43.915
    },
    {
      "date": "2026-10-14",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.3176,
      "pb": 23.5352,
      "evEbitdaTTM": 43.1302
    },
    {
      "date": "2026-10-15",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 17.3176,
      "pb": 23.5352,
      "evEbitdaTTM": 43.1302
    },
    {
      "date": "2026-10-16",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.3228,
      "pb": 22.1833,
      "evEbitdaTTM": 40.6407
    },
    {
      "date": "2026-10-17",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.5239,
      "pb": 22.4566,
      "evEbitdaTTM": 41.144
    },
    {
      "date": "2026-10-18",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.5239,
      "pb": 22.4566,
      "evEbitdaTTM": 41.144
    },
    {
      "date": "2026-10-19",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.8319,
      "pb": 21.5162,
      "evEbitdaTTM": 39.4122
    },
    {
      "date": "2026-10-20",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.8319,
      "pb": 21.5162,
      "evEbitdaTTM": 39.4122
    },
    {
      "date": "2026-10-21",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.8319,
      "pb": 21.5162,
      "evEbitdaTTM": 39.4122
    },
    {
      "date": "2026-10-22",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.1758,
      "pb": 21.9835,
      "evEbitdaTTM": 40.2727
    },
    {
      "date": "2026-10-23",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.7368,
      "pb": 21.3869,
      "evEbitdaTTM": 39.174
    },
    {
      "date": "2026-10-24",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.152,
      "pb": 21.9511,
      "evEbitdaTTM": 40.2131
    },
    {
      "date": "2026-10-25",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3497,
      "pb": 20.8608,
      "evEbitdaTTM": 38.2053
    },
    {
      "date": "2026-10-26",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3497,
      "pb": 20.8608,
      "evEbitdaTTM": 38.2053
    },
    {
      "date": "2026-10-27",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.3497,
      "pb": 20.8608,
      "evEbitdaTTM": 38.2053
    },
    {
      "date": "2026-10-28",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.2156,
      "pb": 20.6786,
      "evEbitdaTTM": 37.8697
    },
    {
      "date": "2026-10-29",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.4621,
      "pb": 21.0136,
      "evEbitdaTTM": 38.4867
    },
    {
      "date": "2026-10-30",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.8946,
      "pb": 21.6014,
      "evEbitdaTTM": 39.5691
    },
    {
      "date": "2026-10-31",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.1066,
      "pb": 21.8894,
      "evEbitdaTTM": 40.0995
    },
    {
      "date": "2026-11-01",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.2709,
      "pb": 22.1128,
      "evEbitdaTTM": 40.5108
    },
    {
      "date": "2026-11-02",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.2709,
      "pb": 22.1128,
      "evEbitdaTTM": 40.5108
    },
    {
      "date": "2026-11-03",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 16.2709,
      "pb": 22.1128,
      "evEbitdaTTM": 40.5108
    },
    {
      "date": "2026-11-04",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.2762,
      "pb": 20.7609,
      "evEbitdaTTM": 38.0213
    },
    {
      "date": "2026-11-05",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.2243,
      "pb": 20.6903,
      "evEbitdaTTM": 37.8914
    },
    {
      "date": "2026-11-06",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.9756,
      "pb": 20.3523,
      "evEbitdaTTM": 37.269
    },
    {
      "date": "2026-11-07",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.9756,
      "pb": 20.3523,
      "evEbitdaTTM": 37.269
    },
    {
      "date": "2026-11-08",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.463,
      "pb": 19.6558,
      "evEbitdaTTM": 35.9864
    },
    {
      "date": "2026-11-09",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.463,
      "pb": 19.6558,
      "evEbitdaTTM": 35.9864
    },
    {
      "date": "2026-11-10",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.463,
      "pb": 19.6558,
      "evEbitdaTTM": 35.9864
    },
    {
      "date": "2026-11-11",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.8792,
      "pb": 18.8623,
      "evEbitdaTTM": 34.5251
    },
    {
      "date": "2026-11-12",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.5301,
      "pb": 19.7469,
      "evEbitdaTTM": 36.1541
    },
    {
      "date": "2026-11-13",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.5301,
      "pb": 19.7469,
      "evEbitdaTTM": 36.1541
    },
    {
      "date": "2026-11-14",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 15.1788,
      "pb": 20.6286,
      "evEbitdaTTM": 37.7777
    },
    {
      "date": "2026-11-15",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.8869,
      "pb": 20.2318,
      "evEbitdaTTM": 37.0471
    },
    {
      "date": "2026-11-16",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.8869,
      "pb": 20.2318,
      "evEbitdaTTM": 37.0471
    },
    {
      "date": "2026-11-17",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.8869,
      "pb": 20.2318,
      "evEbitdaTTM": 37.0471
    },
    {
      "date": "2026-11-18",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.476,
      "pb": 19.6734,
      "evEbitdaTTM": 36.0188
    },
    {
      "date": "2026-11-19",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.1278,
      "pb": 19.2003,
      "evEbitdaTTM": 35.1475
    },
    {
      "date": "2026-11-20",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.3731,
      "pb": 18.1746,
      "evEbitdaTTM": 33.2587
    },
    {
      "date": "2026-11-21",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.6326,
      "pb": 18.5272,
      "evEbitdaTTM": 33.9082
    },
    {
      "date": "2026-11-22",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.9289,
      "pb": 18.9299,
      "evEbitdaTTM": 34.6496
    },
    {
      "date": "2026-11-23",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.9289,
      "pb": 18.9299,
      "evEbitdaTTM": 34.6496
    },
    {
      "date": "2026-11-24",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.833,
      "pb": 17.4405,
      "evEbitdaTTM": 31.9069
    },
    {
      "date": "2026-11-25",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.6292,
      "pb": 17.1636,
      "evEbitdaTTM": 31.397
    },
    {
      "date": "2026-11-26",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.7559,
      "pb": 18.6948,
      "evEbitdaTTM": 34.2166
    },
    {
      "date": "2026-11-27",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.9882,
      "pb": 17.6514,
      "evEbitdaTTM": 32.2954
    },
    {
      "date": "2026-11-28",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.9882,
      "pb": 17.6514,
      "evEbitdaTTM": 32.2954
    },
    {
      "date": "2026-11-29",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.2356,
      "pb": 16.6287,
      "evEbitdaTTM": 30.412
    },
    {
      "date": "2026-11-30",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.6314,
      "pb": 17.1665,
      "evEbitdaTTM": 31.4024
    },
    {
      "date": "2026-12-01",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.6314,
      "pb": 17.1665,
      "evEbitdaTTM": 31.4024
    },
    {
      "date": "2026-12-02",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.9536,
      "pb": 17.6044,
      "evEbitdaTTM": 32.2088
    },
    {
      "date": "2026-12-03",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.2131,
      "pb": 17.9571,
      "evEbitdaTTM": 32.8582
    },
    {
      "date": "2026-12-04",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.1504,
      "pb": 17.8719,
      "evEbitdaTTM": 32.7013
    },
    {
      "date": "2026-12-05",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.0574,
      "pb": 17.7455,
      "evEbitdaTTM": 32.4686
    },
    {
      "date": "2026-12-06",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.6651,
      "pb": 18.5713,
      "evEbitdaTTM": 33.9893
    },
    {
      "date": "2026-12-07",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.6651,
      "pb": 18.5713,
      "evEbitdaTTM": 33.9893
    },
    {
      "date": "2026-12-08",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.6651,
      "pb": 18.5713,
      "evEbitdaTTM": 33.9893
    },
    {
      "date": "2026-12-09",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.3537,
      "pb": 18.1481,
      "evEbitdaTTM": 33.21
    },
    {
      "date": "2026-12-10",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.2196,
      "pb": 17.9659,
      "evEbitdaTTM": 32.8745
    },
    {
      "date": "2026-12-11",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.2239,
      "pb": 17.9718,
      "evEbitdaTTM": 32.8853
    },
    {
      "date": "2026-12-12",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.9752,
      "pb": 17.6338,
      "evEbitdaTTM": 32.2629
    },
    {
      "date": "2026-12-13",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.813,
      "pb": 17.4134,
      "evEbitdaTTM": 31.857
    },
    {
      "date": "2026-12-14",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.813,
      "pb": 17.4134,
      "evEbitdaTTM": 31.857
    },
    {
      "date": "2026-12-15",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.813,
      "pb": 17.4134,
      "evEbitdaTTM": 31.857
    },
    {
      "date": "2026-12-16",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.813,
      "pb": 17.4134,
      "evEbitdaTTM": 31.857
    },
    {
      "date": "2026-12-17",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.1331,
      "pb": 17.8483,
      "evEbitdaTTM": 32.658
    },
    {
      "date": "2026-12-18",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 12.9471,
      "pb": 17.5956,
      "evEbitdaTTM": 32.1926
    },
    {
      "date": "2026-12-19",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.2563,
      "pb": 18.0159,
      "evEbitdaTTM": 32.9665
    },
    {
      "date": "2026-12-20",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.0457,
      "pb": 19.0886,
      "evEbitdaTTM": 34.9419
    },
    {
      "date": "2026-12-21",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.0457,
      "pb": 19.0886,
      "evEbitdaTTM": 34.9419
    },
    {
      "date": "2026-12-22",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.0457,
      "pb": 19.0886,
      "evEbitdaTTM": 34.9419
    },
    {
      "date": "2026-12-23",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.0457,
      "pb": 19.0886,
      "evEbitdaTTM": 34.9419
    },
    {
      "date": "2026-12-24",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.0067,
      "pb": 19.0357,
      "evEbitdaTTM": 34.8444
    },
    {
      "date": "2026-12-25",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.5591,
      "pb": 18.4273,
      "evEbitdaTTM": 33.7242
    },
    {
      "date": "2026-12-26",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.6478,
      "pb": 18.5478,
      "evEbitdaTTM": 33.946
    },
    {
      "date": "2026-12-27",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.7516,
      "pb": 18.6889,
      "evEbitdaTTM": 34.2058
    },
    {
      "date": "2026-12-28",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.7516,
      "pb": 18.6889,
      "evEbitdaTTM": 34.2058
    },
    {
      "date": "2026-12-29",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.7516,
      "pb": 18.6889,
      "evEbitdaTTM": 34.2058
    },
    {
      "date": "2026-12-30",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.7516,
      "pb": 18.6889,
      "evEbitdaTTM": 34.2058
    },
    {
      "date": "2026-12-31",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.0349,
      "pb": 19.0739,
      "evEbitdaTTM": 34.9148
    },
    {
      "date": "2027-01-01",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.0262,
      "pb": 19.0621,
      "evEbitdaTTM": 34.8931
    },
    {
      "date": "2027-01-02",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 14.0262,
      "pb": 19.0621,
      "evEbitdaTTM": 34.8931
    },
    {
      "date": "2027-01-03",
      "roeTTM": 41.52,
      "roicTTM": 35.589999999999996,
      "psTTM": 13.9981,
      "pb": 19.0239,
      "evEbitdaTTM": 34.8228
    }
  ],
  "AMAT": [
    {
      "date": "2026-09-02",
      "roeTTM": 39.78,
      "roicTTM": 30.56,
      "psTTM": 13.7628,
      "pb": 17.7508,
      "evEbitdaTTM": 48.311
    },
    {
      "date": "2026-09-03",
      "roeTTM": 39.78,
      "roicTTM": 30.56,
      "psTTM": 13.7628,
      "pb": 17.7508,
      "evEbitdaTTM": 48.311
    },
    {
      "date": "2026-09-04",
      "roeTTM": 39.78,
      "roicTTM": 30.56,
      "psTTM": 13.7628,
      "pb": 17.7508,
      "evEbitdaTTM": 48.311
    },
    {
      "date": "2026-09-05",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.2839,
      "pb": 13.5784,
      "evEbitdaTTM": 35.94
    },
    {
      "date": "2026-09-06",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.2839,
      "pb": 13.5784,
      "evEbitdaTTM": 35.94
    },
    {
      "date": "2026-09-07",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.7021,
      "pb": 14.0817,
      "evEbitdaTTM": 37.2739
    },
    {
      "date": "2026-09-08",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.7021,
      "pb": 14.0817,
      "evEbitdaTTM": 37.2739
    },
    {
      "date": "2026-09-09",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.7021,
      "pb": 14.0817,
      "evEbitdaTTM": 37.2739
    },
    {
      "date": "2026-09-10",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.7021,
      "pb": 14.0817,
      "evEbitdaTTM": 37.2739
    },
    {
      "date": "2026-09-11",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 12.0802,
      "pb": 14.5367,
      "evEbitdaTTM": 38.4801
    },
    {
      "date": "2026-09-12",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.6841,
      "pb": 14.06,
      "evEbitdaTTM": 37.2164
    },
    {
      "date": "2026-09-13",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.6841,
      "pb": 14.06,
      "evEbitdaTTM": 37.2164
    },
    {
      "date": "2026-09-14",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.7479,
      "pb": 14.1368,
      "evEbitdaTTM": 37.42
    },
    {
      "date": "2026-09-15",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.7479,
      "pb": 14.1368,
      "evEbitdaTTM": 37.42
    },
    {
      "date": "2026-09-16",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.9043,
      "pb": 13.1216,
      "evEbitdaTTM": 34.7292
    },
    {
      "date": "2026-09-17",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.797,
      "pb": 12.9925,
      "evEbitdaTTM": 34.3869
    },
    {
      "date": "2026-09-18",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.896,
      "pb": 13.1117,
      "evEbitdaTTM": 34.703
    },
    {
      "date": "2026-09-19",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.896,
      "pb": 13.1117,
      "evEbitdaTTM": 34.703
    },
    {
      "date": "2026-09-20",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.1986,
      "pb": 13.4758,
      "evEbitdaTTM": 35.6679
    },
    {
      "date": "2026-09-21",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.4411,
      "pb": 13.7676,
      "evEbitdaTTM": 36.4415
    },
    {
      "date": "2026-09-22",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.4411,
      "pb": 13.7676,
      "evEbitdaTTM": 36.4415
    },
    {
      "date": "2026-09-23",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.7108,
      "pb": 14.0922,
      "evEbitdaTTM": 37.3018
    },
    {
      "date": "2026-09-24",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.7108,
      "pb": 14.0922,
      "evEbitdaTTM": 37.3018
    },
    {
      "date": "2026-09-25",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 12.1589,
      "pb": 14.6314,
      "evEbitdaTTM": 38.7309
    },
    {
      "date": "2026-09-26",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.9556,
      "pb": 14.3867,
      "evEbitdaTTM": 38.0824
    },
    {
      "date": "2026-09-27",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 12.4291,
      "pb": 14.9565,
      "evEbitdaTTM": 39.5928
    },
    {
      "date": "2026-09-28",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 12.4816,
      "pb": 15.0197,
      "evEbitdaTTM": 39.7602
    },
    {
      "date": "2026-09-29",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 12.4816,
      "pb": 15.0197,
      "evEbitdaTTM": 39.7602
    },
    {
      "date": "2026-09-30",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 12.4211,
      "pb": 14.9469,
      "evEbitdaTTM": 39.5673
    },
    {
      "date": "2026-10-01",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.0915,
      "pb": 15.7537,
      "evEbitdaTTM": 41.7057
    },
    {
      "date": "2026-10-02",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.2435,
      "pb": 15.9365,
      "evEbitdaTTM": 42.1903
    },
    {
      "date": "2026-10-03",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.5522,
      "pb": 16.308,
      "evEbitdaTTM": 43.1749
    },
    {
      "date": "2026-10-04",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 14.018,
      "pb": 16.8685,
      "evEbitdaTTM": 44.6607
    },
    {
      "date": "2026-10-05",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 14.018,
      "pb": 16.8685,
      "evEbitdaTTM": 44.6607
    },
    {
      "date": "2026-10-06",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.8981,
      "pb": 16.7242,
      "evEbitdaTTM": 44.2782
    },
    {
      "date": "2026-10-07",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.8432,
      "pb": 16.6582,
      "evEbitdaTTM": 44.1033
    },
    {
      "date": "2026-10-08",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.9557,
      "pb": 16.7936,
      "evEbitdaTTM": 44.462
    },
    {
      "date": "2026-10-09",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.3526,
      "pb": 16.0678,
      "evEbitdaTTM": 42.5384
    },
    {
      "date": "2026-10-10",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.3526,
      "pb": 16.0678,
      "evEbitdaTTM": 42.5384
    },
    {
      "date": "2026-10-11",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.1139,
      "pb": 15.7806,
      "evEbitdaTTM": 41.777
    },
    {
      "date": "2026-10-12",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.0485,
      "pb": 15.7019,
      "evEbitdaTTM": 41.5685
    },
    {
      "date": "2026-10-13",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.0485,
      "pb": 15.7019,
      "evEbitdaTTM": 41.5685
    },
    {
      "date": "2026-10-14",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.0485,
      "pb": 15.7019,
      "evEbitdaTTM": 41.5685
    },
    {
      "date": "2026-10-15",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 13.0485,
      "pb": 15.7019,
      "evEbitdaTTM": 41.5685
    },
    {
      "date": "2026-10-16",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.6802,
      "pb": 14.0553,
      "evEbitdaTTM": 37.2041
    },
    {
      "date": "2026-10-17",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.4941,
      "pb": 13.8314,
      "evEbitdaTTM": 36.6106
    },
    {
      "date": "2026-10-18",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 11.4941,
      "pb": 13.8314,
      "evEbitdaTTM": 36.6106
    },
    {
      "date": "2026-10-19",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.5332,
      "pb": 12.6751,
      "evEbitdaTTM": 33.5456
    },
    {
      "date": "2026-10-20",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.5332,
      "pb": 12.6751,
      "evEbitdaTTM": 33.5456
    },
    {
      "date": "2026-10-21",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.5332,
      "pb": 12.6751,
      "evEbitdaTTM": 33.5456
    },
    {
      "date": "2026-10-22",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.6315,
      "pb": 12.7934,
      "evEbitdaTTM": 33.8591
    },
    {
      "date": "2026-10-23",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.5468,
      "pb": 12.6915,
      "evEbitdaTTM": 33.5891
    },
    {
      "date": "2026-10-24",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.5242,
      "pb": 12.6642,
      "evEbitdaTTM": 33.5168
    },
    {
      "date": "2026-10-25",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.7426,
      "pb": 11.7237,
      "evEbitdaTTM": 31.0239
    },
    {
      "date": "2026-10-26",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.7426,
      "pb": 11.7237,
      "evEbitdaTTM": 31.0239
    },
    {
      "date": "2026-10-27",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.7084,
      "pb": 11.6825,
      "evEbitdaTTM": 30.9147
    },
    {
      "date": "2026-10-28",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.8544,
      "pb": 11.8583,
      "evEbitdaTTM": 31.3806
    },
    {
      "date": "2026-10-29",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.0383,
      "pb": 12.0796,
      "evEbitdaTTM": 31.9671
    },
    {
      "date": "2026-10-30",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.449,
      "pb": 12.5738,
      "evEbitdaTTM": 33.2771
    },
    {
      "date": "2026-10-31",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.6122,
      "pb": 12.7701,
      "evEbitdaTTM": 33.7976
    },
    {
      "date": "2026-11-01",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.8515,
      "pb": 13.0582,
      "evEbitdaTTM": 34.561
    },
    {
      "date": "2026-11-02",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.0391,
      "pb": 12.0805,
      "evEbitdaTTM": 31.9695
    },
    {
      "date": "2026-11-03",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.0391,
      "pb": 12.0805,
      "evEbitdaTTM": 31.9695
    },
    {
      "date": "2026-11-04",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.0391,
      "pb": 12.0805,
      "evEbitdaTTM": 31.9695
    },
    {
      "date": "2026-11-05",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.6386,
      "pb": 11.5986,
      "evEbitdaTTM": 30.6923
    },
    {
      "date": "2026-11-06",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.8288,
      "pb": 11.8275,
      "evEbitdaTTM": 31.2989
    },
    {
      "date": "2026-11-07",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.5066,
      "pb": 11.4397,
      "evEbitdaTTM": 30.2712
    },
    {
      "date": "2026-11-08",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 8.216,
      "pb": 9.8867,
      "evEbitdaTTM": 26.1546
    },
    {
      "date": "2026-11-09",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 8.5625,
      "pb": 10.3037,
      "evEbitdaTTM": 27.2599
    },
    {
      "date": "2026-11-10",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 8.5625,
      "pb": 10.3037,
      "evEbitdaTTM": 27.2599
    },
    {
      "date": "2026-11-11",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 8.5625,
      "pb": 10.3037,
      "evEbitdaTTM": 27.2599
    },
    {
      "date": "2026-11-12",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.5362,
      "pb": 11.4754,
      "evEbitdaTTM": 30.3656
    },
    {
      "date": "2026-11-13",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.5362,
      "pb": 11.4754,
      "evEbitdaTTM": 30.3656
    },
    {
      "date": "2026-11-14",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 10.1675,
      "pb": 12.235,
      "evEbitdaTTM": 32.3791
    },
    {
      "date": "2026-11-15",
      "roeTTM": 40.44,
      "roicTTM": 31.47,
      "psTTM": 9.8038,
      "pb": 11.7974,
      "evEbitdaTTM": 31.2193
    },
    {
      "date": "2026-11-16",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 8.5359,
      "pb": 11.2628,
      "evEbitdaTTM": 25.1605
    },
    {
      "date": "2026-11-17",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 8.5359,
      "pb": 11.2628,
      "evEbitdaTTM": 25.1605
    },
    {
      "date": "2026-11-18",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 8.5359,
      "pb": 11.2628,
      "evEbitdaTTM": 25.1605
    },
    {
      "date": "2026-11-19",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 8.0694,
      "pb": 10.6473,
      "evEbitdaTTM": 23.782
    },
    {
      "date": "2026-11-20",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 8.0459,
      "pb": 10.6163,
      "evEbitdaTTM": 23.7126
    },
    {
      "date": "2026-11-21",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 8.1044,
      "pb": 10.6935,
      "evEbitdaTTM": 23.8855
    },
    {
      "date": "2026-11-22",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.8086,
      "pb": 10.3031,
      "evEbitdaTTM": 23.0114
    },
    {
      "date": "2026-11-23",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.8086,
      "pb": 10.3031,
      "evEbitdaTTM": 23.0114
    },
    {
      "date": "2026-11-24",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.9723,
      "pb": 9.1997,
      "evEbitdaTTM": 20.5403
    },
    {
      "date": "2026-11-25",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.9723,
      "pb": 9.1997,
      "evEbitdaTTM": 20.5403
    },
    {
      "date": "2026-11-26",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.9915,
      "pb": 10.5445,
      "evEbitdaTTM": 23.5519
    },
    {
      "date": "2026-11-27",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.4591,
      "pb": 9.842,
      "evEbitdaTTM": 21.9787
    },
    {
      "date": "2026-11-28",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.4591,
      "pb": 9.842,
      "evEbitdaTTM": 21.9787
    },
    {
      "date": "2026-11-29",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.1692,
      "pb": 9.4596,
      "evEbitdaTTM": 21.1224
    },
    {
      "date": "2026-11-30",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.4194,
      "pb": 9.7897,
      "evEbitdaTTM": 21.8616
    },
    {
      "date": "2026-12-01",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.4194,
      "pb": 9.7897,
      "evEbitdaTTM": 21.8616
    },
    {
      "date": "2026-12-02",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.4194,
      "pb": 9.7897,
      "evEbitdaTTM": 21.8617
    },
    {
      "date": "2026-12-03",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.6404,
      "pb": 10.0812,
      "evEbitdaTTM": 22.5145
    },
    {
      "date": "2026-12-04",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.9613,
      "pb": 10.5047,
      "evEbitdaTTM": 23.4627
    },
    {
      "date": "2026-12-05",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.6312,
      "pb": 10.0691,
      "evEbitdaTTM": 22.4872
    },
    {
      "date": "2026-12-06",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.9272,
      "pb": 10.4597,
      "evEbitdaTTM": 23.362
    },
    {
      "date": "2026-12-07",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.4093,
      "pb": 9.7763,
      "evEbitdaTTM": 21.8317
    },
    {
      "date": "2026-12-08",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.4093,
      "pb": 9.7763,
      "evEbitdaTTM": 21.8317
    },
    {
      "date": "2026-12-09",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.4093,
      "pb": 9.7763,
      "evEbitdaTTM": 21.8317
    },
    {
      "date": "2026-12-10",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.1895,
      "pb": 9.4863,
      "evEbitdaTTM": 21.1823
    },
    {
      "date": "2026-12-11",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.289,
      "pb": 9.6177,
      "evEbitdaTTM": 21.4764
    },
    {
      "date": "2026-12-12",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.5102,
      "pb": 9.9095,
      "evEbitdaTTM": 22.1299
    },
    {
      "date": "2026-12-13",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.8402,
      "pb": 9.0255,
      "evEbitdaTTM": 20.1503
    },
    {
      "date": "2026-12-14",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.1391,
      "pb": 9.4198,
      "evEbitdaTTM": 21.0332
    },
    {
      "date": "2026-12-15",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.1391,
      "pb": 9.4198,
      "evEbitdaTTM": 21.0332
    },
    {
      "date": "2026-12-16",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.1391,
      "pb": 9.4198,
      "evEbitdaTTM": 21.0332
    },
    {
      "date": "2026-12-17",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.8488,
      "pb": 9.0367,
      "evEbitdaTTM": 20.1755
    },
    {
      "date": "2026-12-18",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.6298,
      "pb": 8.7478,
      "evEbitdaTTM": 19.5284
    },
    {
      "date": "2026-12-19",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.9673,
      "pb": 9.1931,
      "evEbitdaTTM": 20.5257
    },
    {
      "date": "2026-12-20",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.4625,
      "pb": 9.8465,
      "evEbitdaTTM": 21.9888
    },
    {
      "date": "2026-12-21",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.5011,
      "pb": 9.8974,
      "evEbitdaTTM": 22.1029
    },
    {
      "date": "2026-12-22",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.5011,
      "pb": 9.8974,
      "evEbitdaTTM": 22.1029
    },
    {
      "date": "2026-12-23",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.5011,
      "pb": 9.8974,
      "evEbitdaTTM": 22.1029
    },
    {
      "date": "2026-12-24",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 7.2609,
      "pb": 9.5805,
      "evEbitdaTTM": 21.3933
    },
    {
      "date": "2026-12-25",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.8541,
      "pb": 9.0437,
      "evEbitdaTTM": 20.1911
    },
    {
      "date": "2026-12-26",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.9038,
      "pb": 9.1093,
      "evEbitdaTTM": 20.338
    },
    {
      "date": "2026-12-27",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.7986,
      "pb": 8.9706,
      "evEbitdaTTM": 20.0274
    },
    {
      "date": "2026-12-28",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.7986,
      "pb": 8.9706,
      "evEbitdaTTM": 20.0274
    },
    {
      "date": "2026-12-29",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.7986,
      "pb": 8.9706,
      "evEbitdaTTM": 20.0274
    },
    {
      "date": "2026-12-30",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.7986,
      "pb": 8.9706,
      "evEbitdaTTM": 20.0274
    },
    {
      "date": "2026-12-31",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.9465,
      "pb": 9.1657,
      "evEbitdaTTM": 20.4642
    },
    {
      "date": "2027-01-01",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.8105,
      "pb": 8.9863,
      "evEbitdaTTM": 20.0625
    },
    {
      "date": "2027-01-02",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.8105,
      "pb": 8.9863,
      "evEbitdaTTM": 20.0625
    },
    {
      "date": "2027-01-03",
      "roeTTM": 41.449999999999996,
      "roicTTM": 32.690000000000005,
      "psTTM": 6.6526,
      "pb": 8.7779,
      "evEbitdaTTM": 19.5959
    }
  ],
  "LRCX": [
    {
      "date": "2026-09-02",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.5644,
      "pb": 32.7216,
      "evEbitdaTTM": 47.0094
    },
    {
      "date": "2026-09-03",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.5644,
      "pb": 32.7216,
      "evEbitdaTTM": 47.0094
    },
    {
      "date": "2026-09-04",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.5644,
      "pb": 32.7216,
      "evEbitdaTTM": 47.0094
    },
    {
      "date": "2026-09-05",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 15.529,
      "pb": 28.9298,
      "evEbitdaTTM": 41.5372
    },
    {
      "date": "2026-09-06",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 15.529,
      "pb": 28.9298,
      "evEbitdaTTM": 41.5372
    },
    {
      "date": "2026-09-07",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.5701,
      "pb": 30.8693,
      "evEbitdaTTM": 44.3363
    },
    {
      "date": "2026-09-08",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.5701,
      "pb": 30.8693,
      "evEbitdaTTM": 44.3363
    },
    {
      "date": "2026-09-09",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.5701,
      "pb": 30.8693,
      "evEbitdaTTM": 44.3363
    },
    {
      "date": "2026-09-10",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.5701,
      "pb": 30.8693,
      "evEbitdaTTM": 44.3363
    },
    {
      "date": "2026-09-11",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.1071,
      "pb": 31.8697,
      "evEbitdaTTM": 45.78
    },
    {
      "date": "2026-09-12",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.2179,
      "pb": 30.2131,
      "evEbitdaTTM": 43.3892
    },
    {
      "date": "2026-09-13",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.2179,
      "pb": 30.2131,
      "evEbitdaTTM": 43.3892
    },
    {
      "date": "2026-09-14",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.0622,
      "pb": 29.9231,
      "evEbitdaTTM": 42.9708
    },
    {
      "date": "2026-09-15",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.0622,
      "pb": 29.9231,
      "evEbitdaTTM": 42.9708
    },
    {
      "date": "2026-09-16",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.8827,
      "pb": 27.7257,
      "evEbitdaTTM": 39.7995
    },
    {
      "date": "2026-09-17",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.4136,
      "pb": 26.8517,
      "evEbitdaTTM": 38.5382
    },
    {
      "date": "2026-09-18",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.5655,
      "pb": 27.1347,
      "evEbitdaTTM": 38.9466
    },
    {
      "date": "2026-09-19",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.5655,
      "pb": 27.1347,
      "evEbitdaTTM": 38.9466
    },
    {
      "date": "2026-09-20",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 15.2091,
      "pb": 28.3338,
      "evEbitdaTTM": 40.677
    },
    {
      "date": "2026-09-21",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 15.5177,
      "pb": 28.9087,
      "evEbitdaTTM": 41.5068
    },
    {
      "date": "2026-09-22",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 15.5177,
      "pb": 28.9087,
      "evEbitdaTTM": 41.5068
    },
    {
      "date": "2026-09-23",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 15.7741,
      "pb": 29.3863,
      "evEbitdaTTM": 42.196
    },
    {
      "date": "2026-09-24",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 15.7741,
      "pb": 29.3863,
      "evEbitdaTTM": 42.196
    },
    {
      "date": "2026-09-25",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.3488,
      "pb": 30.4569,
      "evEbitdaTTM": 43.7411
    },
    {
      "date": "2026-09-26",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.2534,
      "pb": 30.2793,
      "evEbitdaTTM": 43.4848
    },
    {
      "date": "2026-09-27",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.7807,
      "pb": 31.2617,
      "evEbitdaTTM": 44.9025
    },
    {
      "date": "2026-09-28",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.9773,
      "pb": 31.6279,
      "evEbitdaTTM": 45.431
    },
    {
      "date": "2026-09-29",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.9773,
      "pb": 31.6279,
      "evEbitdaTTM": 45.431
    },
    {
      "date": "2026-09-30",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.9572,
      "pb": 31.5904,
      "evEbitdaTTM": 45.3769
    },
    {
      "date": "2026-10-01",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.6388,
      "pb": 32.8603,
      "evEbitdaTTM": 47.2095
    },
    {
      "date": "2026-10-02",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.6423,
      "pb": 32.8668,
      "evEbitdaTTM": 47.2189
    },
    {
      "date": "2026-10-03",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 18.132,
      "pb": 33.7789,
      "evEbitdaTTM": 48.5353
    },
    {
      "date": "2026-10-04",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 18.829,
      "pb": 35.0774,
      "evEbitdaTTM": 50.4093
    },
    {
      "date": "2026-10-05",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 18.829,
      "pb": 35.0774,
      "evEbitdaTTM": 50.4093
    },
    {
      "date": "2026-10-06",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 18.7175,
      "pb": 34.8697,
      "evEbitdaTTM": 50.1095
    },
    {
      "date": "2026-10-07",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 18.6124,
      "pb": 34.674,
      "evEbitdaTTM": 49.8271
    },
    {
      "date": "2026-10-08",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 18.6264,
      "pb": 34.7001,
      "evEbitdaTTM": 49.8648
    },
    {
      "date": "2026-10-09",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.4657,
      "pb": 32.5376,
      "evEbitdaTTM": 46.7439
    },
    {
      "date": "2026-10-10",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.4657,
      "pb": 32.5376,
      "evEbitdaTTM": 46.7439
    },
    {
      "date": "2026-10-11",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.2685,
      "pb": 32.1704,
      "evEbitdaTTM": 46.2139
    },
    {
      "date": "2026-10-12",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.1743,
      "pb": 31.9948,
      "evEbitdaTTM": 45.9605
    },
    {
      "date": "2026-10-13",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 17.1743,
      "pb": 31.9948,
      "evEbitdaTTM": 45.9605
    },
    {
      "date": "2026-10-14",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.6442,
      "pb": 31.0073,
      "evEbitdaTTM": 44.5355
    },
    {
      "date": "2026-10-15",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 16.6442,
      "pb": 31.0073,
      "evEbitdaTTM": 44.5355
    },
    {
      "date": "2026-10-16",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 15.7156,
      "pb": 29.2774,
      "evEbitdaTTM": 42.0388
    },
    {
      "date": "2026-10-17",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.6254,
      "pb": 27.2463,
      "evEbitdaTTM": 39.1077
    },
    {
      "date": "2026-10-18",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.6254,
      "pb": 27.2463,
      "evEbitdaTTM": 39.1077
    },
    {
      "date": "2026-10-19",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.2171,
      "pb": 26.4857,
      "evEbitdaTTM": 38.0099
    },
    {
      "date": "2026-10-20",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.2171,
      "pb": 26.4857,
      "evEbitdaTTM": 38.0099
    },
    {
      "date": "2026-10-21",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.2171,
      "pb": 26.4857,
      "evEbitdaTTM": 38.0099
    },
    {
      "date": "2026-10-22",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.0668,
      "pb": 26.2057,
      "evEbitdaTTM": 37.6059
    },
    {
      "date": "2026-10-23",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.32,
      "pb": 26.6774,
      "evEbitdaTTM": 38.2865
    },
    {
      "date": "2026-10-24",
      "roeTTM": 66.97,
      "roicTTM": 48.57,
      "psTTM": 14.0485,
      "pb": 26.1716,
      "evEbitdaTTM": 37.5567
    },
    {
      "date": "2026-10-25",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.9026,
      "pb": 20.4812,
      "evEbitdaTTM": 27.7925
    },
    {
      "date": "2026-10-26",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.9026,
      "pb": 20.4812,
      "evEbitdaTTM": 27.7925
    },
    {
      "date": "2026-10-27",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.0209,
      "pb": 20.7034,
      "evEbitdaTTM": 28.098
    },
    {
      "date": "2026-10-28",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.2879,
      "pb": 21.205,
      "evEbitdaTTM": 28.7877
    },
    {
      "date": "2026-10-29",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.3955,
      "pb": 21.4071,
      "evEbitdaTTM": 29.0655
    },
    {
      "date": "2026-10-30",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.8621,
      "pb": 22.2837,
      "evEbitdaTTM": 30.2707
    },
    {
      "date": "2026-10-31",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 12.1138,
      "pb": 22.7565,
      "evEbitdaTTM": 30.9208
    },
    {
      "date": "2026-11-01",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 12.1623,
      "pb": 22.8477,
      "evEbitdaTTM": 31.0461
    },
    {
      "date": "2026-11-02",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.4318,
      "pb": 21.4753,
      "evEbitdaTTM": 29.1593
    },
    {
      "date": "2026-11-03",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.4318,
      "pb": 21.4753,
      "evEbitdaTTM": 29.1593
    },
    {
      "date": "2026-11-04",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.4318,
      "pb": 21.4753,
      "evEbitdaTTM": 29.1593
    },
    {
      "date": "2026-11-05",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.8796,
      "pb": 20.438,
      "evEbitdaTTM": 27.7331
    },
    {
      "date": "2026-11-06",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.0307,
      "pb": 20.7218,
      "evEbitdaTTM": 28.1233
    },
    {
      "date": "2026-11-07",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.5865,
      "pb": 19.8874,
      "evEbitdaTTM": 26.9762
    },
    {
      "date": "2026-11-08",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.8544,
      "pb": 16.6335,
      "evEbitdaTTM": 22.5025
    },
    {
      "date": "2026-11-09",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.583,
      "pb": 18.0023,
      "evEbitdaTTM": 24.3844
    },
    {
      "date": "2026-11-10",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.583,
      "pb": 18.0023,
      "evEbitdaTTM": 24.3844
    },
    {
      "date": "2026-11-11",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.583,
      "pb": 18.0023,
      "evEbitdaTTM": 24.3844
    },
    {
      "date": "2026-11-12",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.5808,
      "pb": 19.8767,
      "evEbitdaTTM": 26.9614
    },
    {
      "date": "2026-11-13",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.5808,
      "pb": 19.8767,
      "evEbitdaTTM": 26.9614
    },
    {
      "date": "2026-11-14",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.2774,
      "pb": 21.1852,
      "evEbitdaTTM": 28.7605
    },
    {
      "date": "2026-11-15",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 11.177,
      "pb": 20.9966,
      "evEbitdaTTM": 28.5012
    },
    {
      "date": "2026-11-16",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.8012,
      "pb": 20.2907,
      "evEbitdaTTM": 27.5306
    },
    {
      "date": "2026-11-17",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.8012,
      "pb": 20.2907,
      "evEbitdaTTM": 27.5306
    },
    {
      "date": "2026-11-18",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.8012,
      "pb": 20.2907,
      "evEbitdaTTM": 27.5306
    },
    {
      "date": "2026-11-19",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.0797,
      "pb": 18.9354,
      "evEbitdaTTM": 25.6673
    },
    {
      "date": "2026-11-20",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.073,
      "pb": 18.9228,
      "evEbitdaTTM": 25.65
    },
    {
      "date": "2026-11-21",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.1199,
      "pb": 19.0109,
      "evEbitdaTTM": 25.771
    },
    {
      "date": "2026-11-22",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.7379,
      "pb": 18.2932,
      "evEbitdaTTM": 24.7844
    },
    {
      "date": "2026-11-23",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.7379,
      "pb": 18.2932,
      "evEbitdaTTM": 24.7844
    },
    {
      "date": "2026-11-24",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.7621,
      "pb": 16.4601,
      "evEbitdaTTM": 22.2642
    },
    {
      "date": "2026-11-25",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.7621,
      "pb": 16.4602,
      "evEbitdaTTM": 22.2642
    },
    {
      "date": "2026-11-26",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.0286,
      "pb": 18.8393,
      "evEbitdaTTM": 25.5352
    },
    {
      "date": "2026-11-27",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.3784,
      "pb": 17.6178,
      "evEbitdaTTM": 23.8559
    },
    {
      "date": "2026-11-28",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.3784,
      "pb": 17.6178,
      "evEbitdaTTM": 23.8559
    },
    {
      "date": "2026-11-29",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.8453,
      "pb": 16.6164,
      "evEbitdaTTM": 22.4791
    },
    {
      "date": "2026-11-30",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.2125,
      "pb": 17.3062,
      "evEbitdaTTM": 23.4274
    },
    {
      "date": "2026-12-01",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.2125,
      "pb": 17.3062,
      "evEbitdaTTM": 23.4274
    },
    {
      "date": "2026-12-02",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.2125,
      "pb": 17.3062,
      "evEbitdaTTM": 23.4274
    },
    {
      "date": "2026-12-03",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.4702,
      "pb": 17.7903,
      "evEbitdaTTM": 24.093
    },
    {
      "date": "2026-12-04",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.8875,
      "pb": 18.5744,
      "evEbitdaTTM": 25.1709
    },
    {
      "date": "2026-12-05",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.5194,
      "pb": 17.8828,
      "evEbitdaTTM": 24.2201
    },
    {
      "date": "2026-12-06",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 10.085,
      "pb": 18.9453,
      "evEbitdaTTM": 25.6809
    },
    {
      "date": "2026-12-07",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.3946,
      "pb": 17.6484,
      "evEbitdaTTM": 23.8979
    },
    {
      "date": "2026-12-08",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.3946,
      "pb": 17.6484,
      "evEbitdaTTM": 23.8979
    },
    {
      "date": "2026-12-09",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.3946,
      "pb": 17.6484,
      "evEbitdaTTM": 23.8979
    },
    {
      "date": "2026-12-10",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.1039,
      "pb": 17.1023,
      "evEbitdaTTM": 23.1471
    },
    {
      "date": "2026-12-11",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.0344,
      "pb": 16.9716,
      "evEbitdaTTM": 22.9674
    },
    {
      "date": "2026-12-12",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.1661,
      "pb": 17.2191,
      "evEbitdaTTM": 23.3076
    },
    {
      "date": "2026-12-13",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.5039,
      "pb": 15.9752,
      "evEbitdaTTM": 21.5974
    },
    {
      "date": "2026-12-14",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.7086,
      "pb": 16.3596,
      "evEbitdaTTM": 22.1259
    },
    {
      "date": "2026-12-15",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.7086,
      "pb": 16.3596,
      "evEbitdaTTM": 22.1259
    },
    {
      "date": "2026-12-16",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.7086,
      "pb": 16.3596,
      "evEbitdaTTM": 22.1259
    },
    {
      "date": "2026-12-17",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.3423,
      "pb": 15.6716,
      "evEbitdaTTM": 21.18
    },
    {
      "date": "2026-12-18",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.1884,
      "pb": 15.3824,
      "evEbitdaTTM": 20.7825
    },
    {
      "date": "2026-12-19",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.8386,
      "pb": 16.6039,
      "evEbitdaTTM": 22.4618
    },
    {
      "date": "2026-12-20",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.5452,
      "pb": 17.9313,
      "evEbitdaTTM": 24.2868
    },
    {
      "date": "2026-12-21",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.4271,
      "pb": 17.7095,
      "evEbitdaTTM": 23.9818
    },
    {
      "date": "2026-12-22",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.4271,
      "pb": 17.7095,
      "evEbitdaTTM": 23.9818
    },
    {
      "date": "2026-12-23",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.4271,
      "pb": 17.7095,
      "evEbitdaTTM": 23.9818
    },
    {
      "date": "2026-12-24",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 9.1379,
      "pb": 17.1661,
      "evEbitdaTTM": 23.2348
    },
    {
      "date": "2026-12-25",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.6096,
      "pb": 16.1736,
      "evEbitdaTTM": 21.8703
    },
    {
      "date": "2026-12-26",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.667,
      "pb": 16.2814,
      "evEbitdaTTM": 22.0185
    },
    {
      "date": "2026-12-27",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.5603,
      "pb": 16.0811,
      "evEbitdaTTM": 21.7431
    },
    {
      "date": "2026-12-28",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.5603,
      "pb": 16.0811,
      "evEbitdaTTM": 21.7431
    },
    {
      "date": "2026-12-29",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.5603,
      "pb": 16.0811,
      "evEbitdaTTM": 21.7431
    },
    {
      "date": "2026-12-30",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.5603,
      "pb": 16.0811,
      "evEbitdaTTM": 21.7431
    },
    {
      "date": "2026-12-31",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.8893,
      "pb": 16.6991,
      "evEbitdaTTM": 22.5927
    },
    {
      "date": "2027-01-01",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.6641,
      "pb": 16.276,
      "evEbitdaTTM": 22.0111
    },
    {
      "date": "2027-01-02",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.6641,
      "pb": 16.276,
      "evEbitdaTTM": 22.0111
    },
    {
      "date": "2027-01-03",
      "roeTTM": 71.75,
      "roicTTM": 53.82,
      "psTTM": 8.4069,
      "pb": 15.7928,
      "evEbitdaTTM": 21.3468
    }
  ],
  "KLAC": [
    {
      "date": "2026-09-02",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 20.1185,
      "pb": 43.0247,
      "evEbitdaTTM": 45.7336
    },
    {
      "date": "2026-09-03",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 20.1185,
      "pb": 43.0247,
      "evEbitdaTTM": 45.7336
    },
    {
      "date": "2026-09-04",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 20.1185,
      "pb": 43.0247,
      "evEbitdaTTM": 45.7336
    },
    {
      "date": "2026-09-05",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 20.1185,
      "pb": 43.0247,
      "evEbitdaTTM": 45.7336
    },
    {
      "date": "2026-09-06",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 16.5903,
      "pb": 35.4794,
      "evEbitdaTTM": 37.8358
    },
    {
      "date": "2026-09-07",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.8575,
      "pb": 38.1893,
      "evEbitdaTTM": 40.6723
    },
    {
      "date": "2026-09-08",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.8575,
      "pb": 38.1893,
      "evEbitdaTTM": 40.6723
    },
    {
      "date": "2026-09-09",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.8575,
      "pb": 38.1893,
      "evEbitdaTTM": 40.6723
    },
    {
      "date": "2026-09-10",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.8575,
      "pb": 38.1893,
      "evEbitdaTTM": 40.6723
    },
    {
      "date": "2026-09-11",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.5198,
      "pb": 37.4671,
      "evEbitdaTTM": 39.9163
    },
    {
      "date": "2026-09-12",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.3413,
      "pb": 37.0854,
      "evEbitdaTTM": 39.5168
    },
    {
      "date": "2026-09-13",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.3413,
      "pb": 37.0854,
      "evEbitdaTTM": 39.5168
    },
    {
      "date": "2026-09-14",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.3802,
      "pb": 37.1687,
      "evEbitdaTTM": 39.604
    },
    {
      "date": "2026-09-15",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.3802,
      "pb": 37.1687,
      "evEbitdaTTM": 39.604
    },
    {
      "date": "2026-09-16",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.3802,
      "pb": 37.1687,
      "evEbitdaTTM": 39.604
    },
    {
      "date": "2026-09-17",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 16.269,
      "pb": 34.7922,
      "evEbitdaTTM": 37.1164
    },
    {
      "date": "2026-09-18",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 16.269,
      "pb": 34.7922,
      "evEbitdaTTM": 37.1164
    },
    {
      "date": "2026-09-19",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 16.269,
      "pb": 34.7922,
      "evEbitdaTTM": 37.1164
    },
    {
      "date": "2026-09-20",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 16.2584,
      "pb": 34.7695,
      "evEbitdaTTM": 37.0927
    },
    {
      "date": "2026-09-21",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.0291,
      "pb": 36.4177,
      "evEbitdaTTM": 38.8179
    },
    {
      "date": "2026-09-22",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.0291,
      "pb": 36.4177,
      "evEbitdaTTM": 38.8179
    },
    {
      "date": "2026-09-23",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.8536,
      "pb": 38.1811,
      "evEbitdaTTM": 40.6637
    },
    {
      "date": "2026-09-24",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.8536,
      "pb": 38.1811,
      "evEbitdaTTM": 40.6637
    },
    {
      "date": "2026-09-25",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.0533,
      "pb": 38.608,
      "evEbitdaTTM": 41.1106
    },
    {
      "date": "2026-09-26",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.9171,
      "pb": 38.3169,
      "evEbitdaTTM": 40.8059
    },
    {
      "date": "2026-09-27",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.0834,
      "pb": 38.6724,
      "evEbitdaTTM": 41.178
    },
    {
      "date": "2026-09-28",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.0594,
      "pb": 38.6211,
      "evEbitdaTTM": 41.1242
    },
    {
      "date": "2026-09-29",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.0594,
      "pb": 38.6211,
      "evEbitdaTTM": 41.1242
    },
    {
      "date": "2026-09-30",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.0594,
      "pb": 38.6211,
      "evEbitdaTTM": 41.1242
    },
    {
      "date": "2026-10-01",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.858,
      "pb": 40.3289,
      "evEbitdaTTM": 42.9119
    },
    {
      "date": "2026-10-02",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.8647,
      "pb": 40.3433,
      "evEbitdaTTM": 42.927
    },
    {
      "date": "2026-10-03",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 19.2933,
      "pb": 41.2599,
      "evEbitdaTTM": 43.8864
    },
    {
      "date": "2026-10-04",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 19.9093,
      "pb": 42.5773,
      "evEbitdaTTM": 45.2653
    },
    {
      "date": "2026-10-05",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 19.9093,
      "pb": 42.5773,
      "evEbitdaTTM": 45.2653
    },
    {
      "date": "2026-10-06",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 19.8824,
      "pb": 42.5198,
      "evEbitdaTTM": 45.2051
    },
    {
      "date": "2026-10-07",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 19.8209,
      "pb": 42.3882,
      "evEbitdaTTM": 45.0674
    },
    {
      "date": "2026-10-08",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 19.1487,
      "pb": 40.9506,
      "evEbitdaTTM": 43.5626
    },
    {
      "date": "2026-10-09",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.8291,
      "pb": 40.2673,
      "evEbitdaTTM": 42.8474
    },
    {
      "date": "2026-10-10",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.8291,
      "pb": 40.2673,
      "evEbitdaTTM": 42.8474
    },
    {
      "date": "2026-10-11",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.7792,
      "pb": 40.1604,
      "evEbitdaTTM": 42.7355
    },
    {
      "date": "2026-10-12",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.7945,
      "pb": 40.1933,
      "evEbitdaTTM": 42.7699
    },
    {
      "date": "2026-10-13",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.7945,
      "pb": 40.1933,
      "evEbitdaTTM": 42.7699
    },
    {
      "date": "2026-10-14",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.2447,
      "pb": 39.0173,
      "evEbitdaTTM": 41.539
    },
    {
      "date": "2026-10-15",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 18.2447,
      "pb": 39.0173,
      "evEbitdaTTM": 41.539
    },
    {
      "date": "2026-10-16",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 17.6163,
      "pb": 37.6736,
      "evEbitdaTTM": 40.1325
    },
    {
      "date": "2026-10-17",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 16.7577,
      "pb": 35.8373,
      "evEbitdaTTM": 38.2104
    },
    {
      "date": "2026-10-18",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 16.7577,
      "pb": 35.8373,
      "evEbitdaTTM": 38.2104
    },
    {
      "date": "2026-10-19",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 15.9278,
      "pb": 34.0627,
      "evEbitdaTTM": 36.3528
    },
    {
      "date": "2026-10-20",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 15.9278,
      "pb": 34.0627,
      "evEbitdaTTM": 36.3528
    },
    {
      "date": "2026-10-21",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 15.9278,
      "pb": 34.0627,
      "evEbitdaTTM": 36.3528
    },
    {
      "date": "2026-10-22",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 15.6837,
      "pb": 33.5406,
      "evEbitdaTTM": 35.8064
    },
    {
      "date": "2026-10-23",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 15.7092,
      "pb": 33.5951,
      "evEbitdaTTM": 35.8634
    },
    {
      "date": "2026-10-24",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 14.1408,
      "pb": 30.241,
      "evEbitdaTTM": 32.3526
    },
    {
      "date": "2026-10-25",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 13.9794,
      "pb": 29.8958,
      "evEbitdaTTM": 31.9912
    },
    {
      "date": "2026-10-26",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 13.9794,
      "pb": 29.8958,
      "evEbitdaTTM": 31.9912
    },
    {
      "date": "2026-10-27",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 13.9933,
      "pb": 29.9256,
      "evEbitdaTTM": 32.0224
    },
    {
      "date": "2026-10-28",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 14.4046,
      "pb": 30.8052,
      "evEbitdaTTM": 32.9432
    },
    {
      "date": "2026-10-29",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 14.7612,
      "pb": 31.5677,
      "evEbitdaTTM": 33.7413
    },
    {
      "date": "2026-10-30",
      "roeTTM": 85.38,
      "roicTTM": 41.85,
      "psTTM": 15.2744,
      "pb": 32.6651,
      "evEbitdaTTM": 34.89
    },
    {
      "date": "2026-10-31",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 15.0556,
      "pb": 33.4783,
      "evEbitdaTTM": 33.8291
    },
    {
      "date": "2026-11-01",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 15.0556,
      "pb": 33.4783,
      "evEbitdaTTM": 33.8291
    },
    {
      "date": "2026-11-02",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 14.2063,
      "pb": 31.5899,
      "evEbitdaTTM": 31.9568
    },
    {
      "date": "2026-11-03",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 14.2063,
      "pb": 31.5899,
      "evEbitdaTTM": 31.9568
    },
    {
      "date": "2026-11-04",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.8553,
      "pb": 30.8094,
      "evEbitdaTTM": 31.183
    },
    {
      "date": "2026-11-05",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.9218,
      "pb": 30.9572,
      "evEbitdaTTM": 31.3295
    },
    {
      "date": "2026-11-06",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.3994,
      "pb": 29.7957,
      "evEbitdaTTM": 30.178
    },
    {
      "date": "2026-11-07",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.3994,
      "pb": 29.7957,
      "evEbitdaTTM": 30.178
    },
    {
      "date": "2026-11-08",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.3112,
      "pb": 27.3759,
      "evEbitdaTTM": 27.7788
    },
    {
      "date": "2026-11-09",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4397,
      "pb": 27.6615,
      "evEbitdaTTM": 28.062
    },
    {
      "date": "2026-11-10",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4397,
      "pb": 27.6615,
      "evEbitdaTTM": 28.062
    },
    {
      "date": "2026-11-11",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.602,
      "pb": 30.2461,
      "evEbitdaTTM": 30.6245
    },
    {
      "date": "2026-11-12",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.6226,
      "pb": 30.292,
      "evEbitdaTTM": 30.6701
    },
    {
      "date": "2026-11-13",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.6226,
      "pb": 30.292,
      "evEbitdaTTM": 30.6701
    },
    {
      "date": "2026-11-14",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 14.1992,
      "pb": 31.5741,
      "evEbitdaTTM": 31.9412
    },
    {
      "date": "2026-11-15",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.5975,
      "pb": 30.2361,
      "evEbitdaTTM": 30.6146
    },
    {
      "date": "2026-11-16",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.6819,
      "pb": 30.4239,
      "evEbitdaTTM": 30.8008
    },
    {
      "date": "2026-11-17",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.6819,
      "pb": 30.4239,
      "evEbitdaTTM": 30.8008
    },
    {
      "date": "2026-11-18",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.6819,
      "pb": 30.4239,
      "evEbitdaTTM": 30.8008
    },
    {
      "date": "2026-11-19",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.7311,
      "pb": 28.3097,
      "evEbitdaTTM": 28.7046
    },
    {
      "date": "2026-11-20",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.8475,
      "pb": 28.5683,
      "evEbitdaTTM": 28.9611
    },
    {
      "date": "2026-11-21",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.9382,
      "pb": 28.77,
      "evEbitdaTTM": 29.1611
    },
    {
      "date": "2026-11-22",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 11.5607,
      "pb": 25.7071,
      "evEbitdaTTM": 26.1243
    },
    {
      "date": "2026-11-23",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 11.5607,
      "pb": 25.7071,
      "evEbitdaTTM": 26.1243
    },
    {
      "date": "2026-11-24",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 11.3959,
      "pb": 25.3406,
      "evEbitdaTTM": 25.7609
    },
    {
      "date": "2026-11-25",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.8389,
      "pb": 28.5493,
      "evEbitdaTTM": 28.9423
    },
    {
      "date": "2026-11-26",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.0723,
      "pb": 26.8446,
      "evEbitdaTTM": 27.2521
    },
    {
      "date": "2026-11-27",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 11.9591,
      "pb": 26.5929,
      "evEbitdaTTM": 27.0026
    },
    {
      "date": "2026-11-28",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 11.9591,
      "pb": 26.5929,
      "evEbitdaTTM": 27.0026
    },
    {
      "date": "2026-11-29",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.0543,
      "pb": 26.8046,
      "evEbitdaTTM": 27.2125
    },
    {
      "date": "2026-11-30",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.6525,
      "pb": 28.1349,
      "evEbitdaTTM": 28.5314
    },
    {
      "date": "2026-12-01",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.6525,
      "pb": 28.1349,
      "evEbitdaTTM": 28.5314
    },
    {
      "date": "2026-12-02",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.1012,
      "pb": 29.1326,
      "evEbitdaTTM": 29.5205
    },
    {
      "date": "2026-12-03",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.7435,
      "pb": 30.5607,
      "evEbitdaTTM": 30.9364
    },
    {
      "date": "2026-12-04",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.3137,
      "pb": 29.6049,
      "evEbitdaTTM": 29.9889
    },
    {
      "date": "2026-12-05",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.8589,
      "pb": 30.8173,
      "evEbitdaTTM": 31.1909
    },
    {
      "date": "2026-12-06",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.2355,
      "pb": 29.4312,
      "evEbitdaTTM": 29.8166
    },
    {
      "date": "2026-12-07",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.0828,
      "pb": 29.0916,
      "evEbitdaTTM": 29.4799
    },
    {
      "date": "2026-12-08",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.0828,
      "pb": 29.0916,
      "evEbitdaTTM": 29.4799
    },
    {
      "date": "2026-12-09",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.5996,
      "pb": 28.017,
      "evEbitdaTTM": 28.4145
    },
    {
      "date": "2026-12-10",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4747,
      "pb": 27.7394,
      "evEbitdaTTM": 28.1393
    },
    {
      "date": "2026-12-11",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4873,
      "pb": 27.7674,
      "evEbitdaTTM": 28.167
    },
    {
      "date": "2026-12-12",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4873,
      "pb": 27.7674,
      "evEbitdaTTM": 28.167
    },
    {
      "date": "2026-12-13",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.7729,
      "pb": 28.4025,
      "evEbitdaTTM": 28.7967
    },
    {
      "date": "2026-12-14",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.7639,
      "pb": 28.3826,
      "evEbitdaTTM": 28.7769
    },
    {
      "date": "2026-12-15",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.7639,
      "pb": 28.3826,
      "evEbitdaTTM": 28.7769
    },
    {
      "date": "2026-12-16",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4361,
      "pb": 27.6535,
      "evEbitdaTTM": 28.0541
    },
    {
      "date": "2026-12-17",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4361,
      "pb": 27.6535,
      "evEbitdaTTM": 28.0541
    },
    {
      "date": "2026-12-18",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.6346,
      "pb": 28.0949,
      "evEbitdaTTM": 28.4918
    },
    {
      "date": "2026-12-19",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.4107,
      "pb": 29.8207,
      "evEbitdaTTM": 30.2027
    },
    {
      "date": "2026-12-20",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.7466,
      "pb": 30.5677,
      "evEbitdaTTM": 30.9434
    },
    {
      "date": "2026-12-21",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.7268,
      "pb": 30.5237,
      "evEbitdaTTM": 30.8998
    },
    {
      "date": "2026-12-22",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.7268,
      "pb": 30.5237,
      "evEbitdaTTM": 30.8998
    },
    {
      "date": "2026-12-23",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.7268,
      "pb": 30.5237,
      "evEbitdaTTM": 30.8998
    },
    {
      "date": "2026-12-24",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 13.2077,
      "pb": 29.3693,
      "evEbitdaTTM": 29.7552
    },
    {
      "date": "2026-12-25",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4311,
      "pb": 27.6425,
      "evEbitdaTTM": 28.0432
    },
    {
      "date": "2026-12-26",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.6265,
      "pb": 28.077,
      "evEbitdaTTM": 28.4739
    },
    {
      "date": "2026-12-27",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4495,
      "pb": 27.6835,
      "evEbitdaTTM": 28.0838
    },
    {
      "date": "2026-12-28",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4495,
      "pb": 27.6835,
      "evEbitdaTTM": 28.0838
    },
    {
      "date": "2026-12-29",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4495,
      "pb": 27.6835,
      "evEbitdaTTM": 28.0838
    },
    {
      "date": "2026-12-30",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.4495,
      "pb": 27.6835,
      "evEbitdaTTM": 28.0838
    },
    {
      "date": "2026-12-31",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.7334,
      "pb": 28.3146,
      "evEbitdaTTM": 28.7096
    },
    {
      "date": "2027-01-01",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.5241,
      "pb": 27.8493,
      "evEbitdaTTM": 28.2482
    },
    {
      "date": "2027-01-02",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.5241,
      "pb": 27.8493,
      "evEbitdaTTM": 28.2482
    },
    {
      "date": "2027-01-03",
      "roeTTM": 87.02,
      "roicTTM": 44.230000000000004,
      "psTTM": 12.3319,
      "pb": 27.4218,
      "evEbitdaTTM": 27.8244
    }
  ],
  "MU": [
    {
      "date": "2026-09-02",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.0374,
      "pb": 10.7886,
      "evEbitdaTTM": 15.6385
    },
    {
      "date": "2026-09-03",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.0374,
      "pb": 10.7886,
      "evEbitdaTTM": 15.6385
    },
    {
      "date": "2026-09-04",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.0374,
      "pb": 10.7886,
      "evEbitdaTTM": 15.6385
    },
    {
      "date": "2026-09-05",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 11.8406,
      "pb": 10.6122,
      "evEbitdaTTM": 15.3783
    },
    {
      "date": "2026-09-06",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 11.8406,
      "pb": 10.6122,
      "evEbitdaTTM": 15.3783
    },
    {
      "date": "2026-09-07",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.7183,
      "pb": 11.3988,
      "evEbitdaTTM": 16.5391
    },
    {
      "date": "2026-09-08",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.7183,
      "pb": 11.3988,
      "evEbitdaTTM": 16.5391
    },
    {
      "date": "2026-09-09",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.7183,
      "pb": 11.3988,
      "evEbitdaTTM": 16.5391
    },
    {
      "date": "2026-09-10",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.7183,
      "pb": 11.3988,
      "evEbitdaTTM": 16.5391
    },
    {
      "date": "2026-09-11",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.7961,
      "pb": 11.4685,
      "evEbitdaTTM": 16.642
    },
    {
      "date": "2026-09-12",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.2646,
      "pb": 10.9922,
      "evEbitdaTTM": 15.9391
    },
    {
      "date": "2026-09-13",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.2646,
      "pb": 10.9922,
      "evEbitdaTTM": 15.9391
    },
    {
      "date": "2026-09-14",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.2012,
      "pb": 10.9353,
      "evEbitdaTTM": 15.8552
    },
    {
      "date": "2026-09-15",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.2012,
      "pb": 10.9353,
      "evEbitdaTTM": 15.8552
    },
    {
      "date": "2026-09-16",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 11.5518,
      "pb": 10.3533,
      "evEbitdaTTM": 14.9962
    },
    {
      "date": "2026-09-17",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 11.5718,
      "pb": 10.3712,
      "evEbitdaTTM": 15.0227
    },
    {
      "date": "2026-09-18",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 11.5918,
      "pb": 10.3892,
      "evEbitdaTTM": 15.0492
    },
    {
      "date": "2026-09-19",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 11.5918,
      "pb": 10.3892,
      "evEbitdaTTM": 15.0492
    },
    {
      "date": "2026-09-20",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.2292,
      "pb": 10.9605,
      "evEbitdaTTM": 15.8922
    },
    {
      "date": "2026-09-21",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.7084,
      "pb": 11.3899,
      "evEbitdaTTM": 16.526
    },
    {
      "date": "2026-09-22",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.7084,
      "pb": 11.3899,
      "evEbitdaTTM": 16.526
    },
    {
      "date": "2026-09-23",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.9994,
      "pb": 11.6507,
      "evEbitdaTTM": 16.9109
    },
    {
      "date": "2026-09-24",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 12.9994,
      "pb": 11.6507,
      "evEbitdaTTM": 16.9109
    },
    {
      "date": "2026-09-25",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 13.4829,
      "pb": 12.0841,
      "evEbitdaTTM": 17.5504
    },
    {
      "date": "2026-09-26",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 13.2172,
      "pb": 11.8459,
      "evEbitdaTTM": 17.1989
    },
    {
      "date": "2026-09-27",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 13.4832,
      "pb": 12.0844,
      "evEbitdaTTM": 17.5508
    },
    {
      "date": "2026-09-28",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 13.5401,
      "pb": 12.1353,
      "evEbitdaTTM": 17.626
    },
    {
      "date": "2026-09-29",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 13.5401,
      "pb": 12.1353,
      "evEbitdaTTM": 17.626
    },
    {
      "date": "2026-09-30",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 13.001,
      "pb": 11.6522,
      "evEbitdaTTM": 16.913
    },
    {
      "date": "2026-10-01",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 13.3407,
      "pb": 11.9566,
      "evEbitdaTTM": 17.3623
    },
    {
      "date": "2026-10-02",
      "roeTTM": 70.55,
      "roicTTM": 61.480000000000004,
      "psTTM": 13.4136,
      "pb": 12.022,
      "evEbitdaTTM": 17.4587
    },
    {
      "date": "2026-10-03",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 8.872,
      "pb": 8.5392,
      "evEbitdaTTM": 10.5515
    },
    {
      "date": "2026-10-04",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 9.1533,
      "pb": 8.81,
      "evEbitdaTTM": 10.8957
    },
    {
      "date": "2026-10-05",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 9.1533,
      "pb": 8.81,
      "evEbitdaTTM": 10.8957
    },
    {
      "date": "2026-10-06",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 9.1147,
      "pb": 8.7729,
      "evEbitdaTTM": 10.8485
    },
    {
      "date": "2026-10-07",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 9.0235,
      "pb": 8.6851,
      "evEbitdaTTM": 10.7369
    },
    {
      "date": "2026-10-08",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 9.0232,
      "pb": 8.6848,
      "evEbitdaTTM": 10.7366
    },
    {
      "date": "2026-10-09",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 9.0966,
      "pb": 8.7555,
      "evEbitdaTTM": 10.8264
    },
    {
      "date": "2026-10-10",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 9.0966,
      "pb": 8.7555,
      "evEbitdaTTM": 10.8264
    },
    {
      "date": "2026-10-11",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 8.6709,
      "pb": 8.3457,
      "evEbitdaTTM": 10.3054
    },
    {
      "date": "2026-10-12",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 8.7256,
      "pb": 8.3983,
      "evEbitdaTTM": 10.3724
    },
    {
      "date": "2026-10-13",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 8.7256,
      "pb": 8.3983,
      "evEbitdaTTM": 10.3724
    },
    {
      "date": "2026-10-14",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 8.4413,
      "pb": 8.1247,
      "evEbitdaTTM": 10.0245
    },
    {
      "date": "2026-10-15",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 8.4413,
      "pb": 8.1247,
      "evEbitdaTTM": 10.0245
    },
    {
      "date": "2026-10-16",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.8941,
      "pb": 7.5981,
      "evEbitdaTTM": 9.3549
    },
    {
      "date": "2026-10-17",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.7381,
      "pb": 7.4479,
      "evEbitdaTTM": 9.164
    },
    {
      "date": "2026-10-18",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.7381,
      "pb": 7.4479,
      "evEbitdaTTM": 9.164
    },
    {
      "date": "2026-10-19",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.4657,
      "pb": 7.1857,
      "evEbitdaTTM": 8.8307
    },
    {
      "date": "2026-10-20",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.4657,
      "pb": 7.1857,
      "evEbitdaTTM": 8.8307
    },
    {
      "date": "2026-10-21",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.4657,
      "pb": 7.1857,
      "evEbitdaTTM": 8.8307
    },
    {
      "date": "2026-10-22",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.7432,
      "pb": 7.4528,
      "evEbitdaTTM": 9.1703
    },
    {
      "date": "2026-10-23",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.7599,
      "pb": 7.4688,
      "evEbitdaTTM": 9.1906
    },
    {
      "date": "2026-10-24",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.3864,
      "pb": 7.1094,
      "evEbitdaTTM": 8.7337
    },
    {
      "date": "2026-10-25",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.5086,
      "pb": 7.227,
      "evEbitdaTTM": 8.8832
    },
    {
      "date": "2026-10-26",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.5086,
      "pb": 7.227,
      "evEbitdaTTM": 8.8832
    },
    {
      "date": "2026-10-27",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.4547,
      "pb": 7.1751,
      "evEbitdaTTM": 8.8172
    },
    {
      "date": "2026-10-28",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.7396,
      "pb": 7.4493,
      "evEbitdaTTM": 9.1658
    },
    {
      "date": "2026-10-29",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.8864,
      "pb": 7.5906,
      "evEbitdaTTM": 9.3455
    },
    {
      "date": "2026-10-30",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 8.2573,
      "pb": 7.9476,
      "evEbitdaTTM": 9.7993
    },
    {
      "date": "2026-10-31",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 8.0599,
      "pb": 7.7576,
      "evEbitdaTTM": 9.5578
    },
    {
      "date": "2026-11-01",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.5067,
      "pb": 7.2252,
      "evEbitdaTTM": 8.8809
    },
    {
      "date": "2026-11-02",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.5158,
      "pb": 7.2339,
      "evEbitdaTTM": 8.892
    },
    {
      "date": "2026-11-03",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.5158,
      "pb": 7.2339,
      "evEbitdaTTM": 8.892
    },
    {
      "date": "2026-11-04",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.4836,
      "pb": 7.2029,
      "evEbitdaTTM": 8.8526
    },
    {
      "date": "2026-11-05",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.315,
      "pb": 7.0406,
      "evEbitdaTTM": 8.6462
    },
    {
      "date": "2026-11-06",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.9059,
      "pb": 6.6469,
      "evEbitdaTTM": 8.1457
    },
    {
      "date": "2026-11-07",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.9059,
      "pb": 6.6469,
      "evEbitdaTTM": 8.1457
    },
    {
      "date": "2026-11-08",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.8044,
      "pb": 5.5867,
      "evEbitdaTTM": 6.7978
    },
    {
      "date": "2026-11-09",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.8615,
      "pb": 5.6417,
      "evEbitdaTTM": 6.8677
    },
    {
      "date": "2026-11-10",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.8615,
      "pb": 5.6417,
      "evEbitdaTTM": 6.8677
    },
    {
      "date": "2026-11-11",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.2048,
      "pb": 5.9721,
      "evEbitdaTTM": 7.2877
    },
    {
      "date": "2026-11-12",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.1006,
      "pb": 5.8717,
      "evEbitdaTTM": 7.1602
    },
    {
      "date": "2026-11-13",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.1006,
      "pb": 5.8717,
      "evEbitdaTTM": 7.1602
    },
    {
      "date": "2026-11-14",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.6116,
      "pb": 6.3636,
      "evEbitdaTTM": 7.7855
    },
    {
      "date": "2026-11-15",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.4573,
      "pb": 6.2151,
      "evEbitdaTTM": 7.5967
    },
    {
      "date": "2026-11-16",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.6117,
      "pb": 6.3637,
      "evEbitdaTTM": 7.7856
    },
    {
      "date": "2026-11-17",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.6117,
      "pb": 6.3637,
      "evEbitdaTTM": 7.7856
    },
    {
      "date": "2026-11-18",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.172,
      "pb": 5.9405,
      "evEbitdaTTM": 7.2477
    },
    {
      "date": "2026-11-19",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.756,
      "pb": 5.5401,
      "evEbitdaTTM": 6.7386
    },
    {
      "date": "2026-11-20",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.9369,
      "pb": 5.7142,
      "evEbitdaTTM": 6.9599
    },
    {
      "date": "2026-11-21",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.111,
      "pb": 5.8818,
      "evEbitdaTTM": 7.173
    },
    {
      "date": "2026-11-22",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.2592,
      "pb": 5.062,
      "evEbitdaTTM": 6.1307
    },
    {
      "date": "2026-11-23",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.2592,
      "pb": 5.062,
      "evEbitdaTTM": 6.1307
    },
    {
      "date": "2026-11-24",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.0503,
      "pb": 4.8609,
      "evEbitdaTTM": 5.875
    },
    {
      "date": "2026-11-25",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.046,
      "pb": 5.8192,
      "evEbitdaTTM": 7.0934
    },
    {
      "date": "2026-11-26",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.309,
      "pb": 5.1099,
      "evEbitdaTTM": 6.1916
    },
    {
      "date": "2026-11-27",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 4.7785,
      "pb": 4.5993,
      "evEbitdaTTM": 5.5424
    },
    {
      "date": "2026-11-28",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 4.7785,
      "pb": 4.5993,
      "evEbitdaTTM": 5.5424
    },
    {
      "date": "2026-11-29",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 5.1136,
      "pb": 4.9218,
      "evEbitdaTTM": 5.9524
    },
    {
      "date": "2026-11-30",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.222,
      "pb": 5.9887,
      "evEbitdaTTM": 7.3088
    },
    {
      "date": "2026-12-01",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.222,
      "pb": 5.9887,
      "evEbitdaTTM": 7.3088
    },
    {
      "date": "2026-12-02",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.602,
      "pb": 6.3544,
      "evEbitdaTTM": 7.7738
    },
    {
      "date": "2026-12-03",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.7815,
      "pb": 6.5271,
      "evEbitdaTTM": 7.9934
    },
    {
      "date": "2026-12-04",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.9845,
      "pb": 6.7226,
      "evEbitdaTTM": 8.2419
    },
    {
      "date": "2026-12-05",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.2552,
      "pb": 6.9831,
      "evEbitdaTTM": 8.5731
    },
    {
      "date": "2026-12-06",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.9175,
      "pb": 6.6581,
      "evEbitdaTTM": 8.1599
    },
    {
      "date": "2026-12-07",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.9927,
      "pb": 6.7304,
      "evEbitdaTTM": 8.2519
    },
    {
      "date": "2026-12-08",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.9927,
      "pb": 6.7304,
      "evEbitdaTTM": 8.2519
    },
    {
      "date": "2026-12-09",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.4873,
      "pb": 6.244,
      "evEbitdaTTM": 7.6335
    },
    {
      "date": "2026-12-10",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.3964,
      "pb": 6.1565,
      "evEbitdaTTM": 7.5222
    },
    {
      "date": "2026-12-11",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.0378,
      "pb": 6.7738,
      "evEbitdaTTM": 8.3071
    },
    {
      "date": "2026-12-12",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.211,
      "pb": 6.9405,
      "evEbitdaTTM": 8.519
    },
    {
      "date": "2026-12-13",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.1767,
      "pb": 6.9075,
      "evEbitdaTTM": 8.477
    },
    {
      "date": "2026-12-14",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.278,
      "pb": 7.0051,
      "evEbitdaTTM": 8.601
    },
    {
      "date": "2026-12-15",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.278,
      "pb": 7.0051,
      "evEbitdaTTM": 8.601
    },
    {
      "date": "2026-12-16",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.6098,
      "pb": 7.3244,
      "evEbitdaTTM": 9.007
    },
    {
      "date": "2026-12-17",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.3322,
      "pb": 7.0572,
      "evEbitdaTTM": 8.6673
    },
    {
      "date": "2026-12-18",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.5284,
      "pb": 7.246,
      "evEbitdaTTM": 8.9074
    },
    {
      "date": "2026-12-19",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.9341,
      "pb": 7.6366,
      "evEbitdaTTM": 9.4039
    },
    {
      "date": "2026-12-20",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.4311,
      "pb": 7.1524,
      "evEbitdaTTM": 8.7883
    },
    {
      "date": "2026-12-21",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.7553,
      "pb": 7.4644,
      "evEbitdaTTM": 9.185
    },
    {
      "date": "2026-12-22",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.7553,
      "pb": 7.4644,
      "evEbitdaTTM": 9.185
    },
    {
      "date": "2026-12-23",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 7.7553,
      "pb": 7.4644,
      "evEbitdaTTM": 9.185
    },
    {
      "date": "2026-12-24",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.7913,
      "pb": 6.5366,
      "evEbitdaTTM": 8.0055
    },
    {
      "date": "2026-12-25",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.5699,
      "pb": 6.3235,
      "evEbitdaTTM": 7.7345
    },
    {
      "date": "2026-12-26",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.5454,
      "pb": 6.2999,
      "evEbitdaTTM": 7.7045
    },
    {
      "date": "2026-12-27",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.4534,
      "pb": 6.2113,
      "evEbitdaTTM": 7.5919
    },
    {
      "date": "2026-12-28",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.4534,
      "pb": 6.2113,
      "evEbitdaTTM": 7.5919
    },
    {
      "date": "2026-12-29",
      "roeTTM": 91.77,
      "roicTTM": 84.3,
      "psTTM": 6.4534,
      "pb": 6.2113,
      "evEbitdaTTM": 7.5919
    },
    {
      "date": "2026-12-30",
      "roeTTM": 102.42,
      "roicTTM": 97.36,
      "psTTM": 4.6927,
      "pb": 4.6663,
      "evEbitdaTTM": 5.1444
    },
    {
      "date": "2026-12-31",
      "roeTTM": 102.42,
      "roicTTM": 97.36,
      "psTTM": 4.6067,
      "pb": 4.5808,
      "evEbitdaTTM": 5.0433
    },
    {
      "date": "2027-01-01",
      "roeTTM": 102.42,
      "roicTTM": 97.36,
      "psTTM": 4.3974,
      "pb": 4.3726,
      "evEbitdaTTM": 4.7973
    },
    {
      "date": "2027-01-02",
      "roeTTM": 102.42,
      "roicTTM": 97.36,
      "psTTM": 4.3974,
      "pb": 4.3726,
      "evEbitdaTTM": 4.7973
    },
    {
      "date": "2027-01-03",
      "roeTTM": 102.42,
      "roicTTM": 97.36,
      "psTTM": 4.3102,
      "pb": 4.2859,
      "evEbitdaTTM": 4.6948
    }
  ],
  "SNDK": [
    {
      "date": "2026-09-02",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.1763,
      "pb": 14.3809,
      "evEbitdaTTM": 17.6691
    },
    {
      "date": "2026-09-03",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.1763,
      "pb": 14.3809,
      "evEbitdaTTM": 17.6691
    },
    {
      "date": "2026-09-04",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.1763,
      "pb": 14.3809,
      "evEbitdaTTM": 17.6691
    },
    {
      "date": "2026-09-05",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.1763,
      "pb": 14.3809,
      "evEbitdaTTM": 17.6691
    },
    {
      "date": "2026-09-06",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.2446,
      "pb": 14.4687,
      "evEbitdaTTM": 17.7794
    },
    {
      "date": "2026-09-07",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.2446,
      "pb": 14.4687,
      "evEbitdaTTM": 17.7794
    },
    {
      "date": "2026-09-08",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.5824,
      "pb": 16.1902,
      "evEbitdaTTM": 19.9399
    },
    {
      "date": "2026-09-09",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.5824,
      "pb": 16.1902,
      "evEbitdaTTM": 19.9399
    },
    {
      "date": "2026-09-10",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.5824,
      "pb": 16.1902,
      "evEbitdaTTM": 19.9399
    },
    {
      "date": "2026-09-11",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.5824,
      "pb": 16.1902,
      "evEbitdaTTM": 19.9399
    },
    {
      "date": "2026-09-12",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.8112,
      "pb": 15.1979,
      "evEbitdaTTM": 18.6945
    },
    {
      "date": "2026-09-13",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.8112,
      "pb": 15.1979,
      "evEbitdaTTM": 18.6945
    },
    {
      "date": "2026-09-14",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.8112,
      "pb": 15.1979,
      "evEbitdaTTM": 18.6945
    },
    {
      "date": "2026-09-15",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.8112,
      "pb": 15.1979,
      "evEbitdaTTM": 18.6945
    },
    {
      "date": "2026-09-16",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.8112,
      "pb": 15.1979,
      "evEbitdaTTM": 18.6945
    },
    {
      "date": "2026-09-17",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.2229,
      "pb": 14.4408,
      "evEbitdaTTM": 17.7444
    },
    {
      "date": "2026-09-18",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.0683,
      "pb": 14.2419,
      "evEbitdaTTM": 17.4947
    },
    {
      "date": "2026-09-19",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.0683,
      "pb": 14.2419,
      "evEbitdaTTM": 17.4947
    },
    {
      "date": "2026-09-20",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.5405,
      "pb": 14.8496,
      "evEbitdaTTM": 18.2574
    },
    {
      "date": "2026-09-21",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.9572,
      "pb": 16.6724,
      "evEbitdaTTM": 20.5451
    },
    {
      "date": "2026-09-22",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.9572,
      "pb": 16.6724,
      "evEbitdaTTM": 20.5451
    },
    {
      "date": "2026-09-23",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.7751,
      "pb": 16.4381,
      "evEbitdaTTM": 20.2511
    },
    {
      "date": "2026-09-24",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.7751,
      "pb": 16.4381,
      "evEbitdaTTM": 20.2511
    },
    {
      "date": "2026-09-25",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 13.6457,
      "pb": 17.5584,
      "evEbitdaTTM": 21.6571
    },
    {
      "date": "2026-09-26",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 13.1361,
      "pb": 16.9027,
      "evEbitdaTTM": 20.8341
    },
    {
      "date": "2026-09-27",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.6809,
      "pb": 16.3169,
      "evEbitdaTTM": 20.099
    },
    {
      "date": "2026-09-28",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.8558,
      "pb": 16.5419,
      "evEbitdaTTM": 20.3814
    },
    {
      "date": "2026-09-29",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.8558,
      "pb": 16.5419,
      "evEbitdaTTM": 20.3814
    },
    {
      "date": "2026-09-30",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.8558,
      "pb": 16.5419,
      "evEbitdaTTM": 20.3814
    },
    {
      "date": "2026-10-01",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.3864,
      "pb": 15.938,
      "evEbitdaTTM": 19.6234
    },
    {
      "date": "2026-10-02",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.5084,
      "pb": 16.0949,
      "evEbitdaTTM": 19.8204
    },
    {
      "date": "2026-10-03",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.5816,
      "pb": 16.1892,
      "evEbitdaTTM": 19.9387
    },
    {
      "date": "2026-10-04",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.9273,
      "pb": 16.6339,
      "evEbitdaTTM": 20.4969
    },
    {
      "date": "2026-10-05",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.9273,
      "pb": 16.6339,
      "evEbitdaTTM": 20.4969
    },
    {
      "date": "2026-10-06",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.4377,
      "pb": 16.004,
      "evEbitdaTTM": 19.7063
    },
    {
      "date": "2026-10-07",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.3233,
      "pb": 15.8567,
      "evEbitdaTTM": 19.5214
    },
    {
      "date": "2026-10-08",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.0073,
      "pb": 15.4501,
      "evEbitdaTTM": 19.0111
    },
    {
      "date": "2026-10-09",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.2384,
      "pb": 15.7475,
      "evEbitdaTTM": 19.3843
    },
    {
      "date": "2026-10-10",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 12.2384,
      "pb": 15.7475,
      "evEbitdaTTM": 19.3843
    },
    {
      "date": "2026-10-11",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.2908,
      "pb": 14.5283,
      "evEbitdaTTM": 17.8541
    },
    {
      "date": "2026-10-12",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.2908,
      "pb": 14.5283,
      "evEbitdaTTM": 17.8541
    },
    {
      "date": "2026-10-13",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 11.2908,
      "pb": 14.5283,
      "evEbitdaTTM": 17.8541
    },
    {
      "date": "2026-10-14",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 10.6164,
      "pb": 13.6604,
      "evEbitdaTTM": 16.7649
    },
    {
      "date": "2026-10-15",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 10.6164,
      "pb": 13.6604,
      "evEbitdaTTM": 16.7649
    },
    {
      "date": "2026-10-16",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 10.5807,
      "pb": 13.6145,
      "evEbitdaTTM": 16.7073
    },
    {
      "date": "2026-10-17",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.9561,
      "pb": 12.8108,
      "evEbitdaTTM": 15.6986
    },
    {
      "date": "2026-10-18",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.9561,
      "pb": 12.8108,
      "evEbitdaTTM": 15.6986
    },
    {
      "date": "2026-10-19",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.2742,
      "pb": 11.9334,
      "evEbitdaTTM": 14.5974
    },
    {
      "date": "2026-10-20",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.2742,
      "pb": 11.9334,
      "evEbitdaTTM": 14.5974
    },
    {
      "date": "2026-10-21",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.2742,
      "pb": 11.9334,
      "evEbitdaTTM": 14.5974
    },
    {
      "date": "2026-10-22",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.7869,
      "pb": 12.5931,
      "evEbitdaTTM": 15.4253
    },
    {
      "date": "2026-10-23",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.8376,
      "pb": 12.6583,
      "evEbitdaTTM": 15.5072
    },
    {
      "date": "2026-10-24",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.8376,
      "pb": 12.6583,
      "evEbitdaTTM": 15.5072
    },
    {
      "date": "2026-10-25",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.0004,
      "pb": 11.581,
      "evEbitdaTTM": 14.1551
    },
    {
      "date": "2026-10-26",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.0004,
      "pb": 11.581,
      "evEbitdaTTM": 14.1551
    },
    {
      "date": "2026-10-27",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 8.8369,
      "pb": 11.3707,
      "evEbitdaTTM": 13.8912
    },
    {
      "date": "2026-10-28",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 8.8369,
      "pb": 11.3707,
      "evEbitdaTTM": 13.8912
    },
    {
      "date": "2026-10-29",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 8.9622,
      "pb": 11.5319,
      "evEbitdaTTM": 14.0935
    },
    {
      "date": "2026-10-30",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.3138,
      "pb": 11.9843,
      "evEbitdaTTM": 14.6613
    },
    {
      "date": "2026-10-31",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 10.0271,
      "pb": 12.9021,
      "evEbitdaTTM": 15.8132
    },
    {
      "date": "2026-11-01",
      "roeTTM": 93.13,
      "roicTTM": 89.56,
      "psTTM": 9.4937,
      "pb": 12.2159,
      "evEbitdaTTM": 14.9519
    },
    {
      "date": "2026-11-02",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 5.7414,
      "pb": 9.1726,
      "evEbitdaTTM": 7.6221
    },
    {
      "date": "2026-11-03",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 5.7414,
      "pb": 9.1726,
      "evEbitdaTTM": 7.6221
    },
    {
      "date": "2026-11-04",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 5.7414,
      "pb": 9.1726,
      "evEbitdaTTM": 7.6221
    },
    {
      "date": "2026-11-05",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 5.3632,
      "pb": 8.5684,
      "evEbitdaTTM": 7.104
    },
    {
      "date": "2026-11-06",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 5.5328,
      "pb": 8.8393,
      "evEbitdaTTM": 7.3363
    },
    {
      "date": "2026-11-07",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 5.0951,
      "pb": 8.14,
      "evEbitdaTTM": 6.7367
    },
    {
      "date": "2026-11-08",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.9607,
      "pb": 6.3277,
      "evEbitdaTTM": 5.1828
    },
    {
      "date": "2026-11-09",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.1013,
      "pb": 6.5523,
      "evEbitdaTTM": 5.3754
    },
    {
      "date": "2026-11-10",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.1013,
      "pb": 6.5523,
      "evEbitdaTTM": 5.3754
    },
    {
      "date": "2026-11-11",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.1013,
      "pb": 6.5523,
      "evEbitdaTTM": 5.3754
    },
    {
      "date": "2026-11-12",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.354,
      "pb": 6.956,
      "evEbitdaTTM": 5.7215
    },
    {
      "date": "2026-11-13",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.354,
      "pb": 6.956,
      "evEbitdaTTM": 5.7215
    },
    {
      "date": "2026-11-14",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.8019,
      "pb": 7.6715,
      "evEbitdaTTM": 6.335
    },
    {
      "date": "2026-11-15",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.6043,
      "pb": 7.3558,
      "evEbitdaTTM": 6.0643
    },
    {
      "date": "2026-11-16",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.3467,
      "pb": 6.9443,
      "evEbitdaTTM": 5.7115
    },
    {
      "date": "2026-11-17",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.3467,
      "pb": 6.9443,
      "evEbitdaTTM": 5.7115
    },
    {
      "date": "2026-11-18",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.3467,
      "pb": 6.9443,
      "evEbitdaTTM": 5.7115
    },
    {
      "date": "2026-11-19",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.9156,
      "pb": 6.2556,
      "evEbitdaTTM": 5.1209
    },
    {
      "date": "2026-11-20",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.8124,
      "pb": 6.0906,
      "evEbitdaTTM": 4.9795
    },
    {
      "date": "2026-11-21",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.8124,
      "pb": 6.0906,
      "evEbitdaTTM": 4.9795
    },
    {
      "date": "2026-11-22",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.7089,
      "pb": 5.9254,
      "evEbitdaTTM": 4.8378
    },
    {
      "date": "2026-11-23",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.7089,
      "pb": 5.9254,
      "evEbitdaTTM": 4.8378
    },
    {
      "date": "2026-11-24",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.2038,
      "pb": 5.1184,
      "evEbitdaTTM": 4.1459
    },
    {
      "date": "2026-11-25",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.4463,
      "pb": 5.5058,
      "evEbitdaTTM": 4.478
    },
    {
      "date": "2026-11-26",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.4463,
      "pb": 5.5058,
      "evEbitdaTTM": 4.478
    },
    {
      "date": "2026-11-27",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.0628,
      "pb": 4.8931,
      "evEbitdaTTM": 3.9527
    },
    {
      "date": "2026-11-28",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.0628,
      "pb": 4.8931,
      "evEbitdaTTM": 3.9527
    },
    {
      "date": "2026-11-29",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 2.8922,
      "pb": 4.6207,
      "evEbitdaTTM": 3.7191
    },
    {
      "date": "2026-11-30",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.3539,
      "pb": 5.3583,
      "evEbitdaTTM": 4.3515
    },
    {
      "date": "2026-12-01",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.3539,
      "pb": 5.3583,
      "evEbitdaTTM": 4.3515
    },
    {
      "date": "2026-12-02",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.3539,
      "pb": 5.3583,
      "evEbitdaTTM": 4.3515
    },
    {
      "date": "2026-12-03",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.5296,
      "pb": 5.6388,
      "evEbitdaTTM": 4.5921
    },
    {
      "date": "2026-12-04",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.6883,
      "pb": 5.8924,
      "evEbitdaTTM": 4.8096
    },
    {
      "date": "2026-12-05",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.539,
      "pb": 5.6539,
      "evEbitdaTTM": 4.605
    },
    {
      "date": "2026-12-06",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.9732,
      "pb": 6.3475,
      "evEbitdaTTM": 5.1998
    },
    {
      "date": "2026-12-07",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.0258,
      "pb": 6.4317,
      "evEbitdaTTM": 5.2719
    },
    {
      "date": "2026-12-08",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.0258,
      "pb": 6.4317,
      "evEbitdaTTM": 5.2719
    },
    {
      "date": "2026-12-09",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 4.0258,
      "pb": 6.4317,
      "evEbitdaTTM": 5.2719
    },
    {
      "date": "2026-12-10",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.5688,
      "pb": 5.7016,
      "evEbitdaTTM": 4.6459
    },
    {
      "date": "2026-12-11",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.5205,
      "pb": 5.6244,
      "evEbitdaTTM": 4.5797
    },
    {
      "date": "2026-12-12",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.6706,
      "pb": 5.8642,
      "evEbitdaTTM": 4.7854
    },
    {
      "date": "2026-12-13",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.3567,
      "pb": 5.3626,
      "evEbitdaTTM": 4.3553
    },
    {
      "date": "2026-12-14",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.363,
      "pb": 5.3727,
      "evEbitdaTTM": 4.3639
    },
    {
      "date": "2026-12-15",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.363,
      "pb": 5.3727,
      "evEbitdaTTM": 4.3639
    },
    {
      "date": "2026-12-16",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.363,
      "pb": 5.3727,
      "evEbitdaTTM": 4.3639
    },
    {
      "date": "2026-12-17",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.3869,
      "pb": 5.411,
      "evEbitdaTTM": 4.3967
    },
    {
      "date": "2026-12-18",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.2317,
      "pb": 5.163,
      "evEbitdaTTM": 4.1841
    },
    {
      "date": "2026-12-19",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.6152,
      "pb": 5.7757,
      "evEbitdaTTM": 4.7095
    },
    {
      "date": "2026-12-20",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.7936,
      "pb": 6.0607,
      "evEbitdaTTM": 4.9538
    },
    {
      "date": "2026-12-21",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.6274,
      "pb": 5.7951,
      "evEbitdaTTM": 4.7261
    },
    {
      "date": "2026-12-22",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.6274,
      "pb": 5.7951,
      "evEbitdaTTM": 4.7261
    },
    {
      "date": "2026-12-23",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.6274,
      "pb": 5.7951,
      "evEbitdaTTM": 4.7261
    },
    {
      "date": "2026-12-24",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.6089,
      "pb": 5.7656,
      "evEbitdaTTM": 4.7008
    },
    {
      "date": "2026-12-25",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.6089,
      "pb": 5.7656,
      "evEbitdaTTM": 4.7008
    },
    {
      "date": "2026-12-26",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.3924,
      "pb": 5.4198,
      "evEbitdaTTM": 4.4043
    },
    {
      "date": "2026-12-27",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.4364,
      "pb": 5.4901,
      "evEbitdaTTM": 4.4646
    },
    {
      "date": "2026-12-28",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.4364,
      "pb": 5.4901,
      "evEbitdaTTM": 4.4646
    },
    {
      "date": "2026-12-29",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.4364,
      "pb": 5.4901,
      "evEbitdaTTM": 4.4646
    },
    {
      "date": "2026-12-30",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.4364,
      "pb": 5.4901,
      "evEbitdaTTM": 4.4646
    },
    {
      "date": "2026-12-31",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.4364,
      "pb": 5.4901,
      "evEbitdaTTM": 4.4646
    },
    {
      "date": "2027-01-01",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.4459,
      "pb": 5.5051,
      "evEbitdaTTM": 4.4775
    },
    {
      "date": "2027-01-02",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.4459,
      "pb": 5.5051,
      "evEbitdaTTM": 4.4775
    },
    {
      "date": "2027-01-03",
      "roeTTM": 134.27,
      "roicTTM": 132.88,
      "psTTM": 3.3995,
      "pb": 5.4311,
      "evEbitdaTTM": 4.414
    }
  ],
  "WDC": [
    {
      "date": "2026-09-02",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.1155,
      "pb": 17.658,
      "evEbitdaTTM": 36.4215
    },
    {
      "date": "2026-09-03",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.1155,
      "pb": 17.658,
      "evEbitdaTTM": 36.4215
    },
    {
      "date": "2026-09-04",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.1155,
      "pb": 17.658,
      "evEbitdaTTM": 36.4215
    },
    {
      "date": "2026-09-05",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 11.9768,
      "pb": 17.4558,
      "evEbitdaTTM": 36.003
    },
    {
      "date": "2026-09-06",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 11.9768,
      "pb": 17.4558,
      "evEbitdaTTM": 36.003
    },
    {
      "date": "2026-09-07",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4719,
      "pb": 18.1775,
      "evEbitdaTTM": 37.4966
    },
    {
      "date": "2026-09-08",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4719,
      "pb": 18.1775,
      "evEbitdaTTM": 37.4966
    },
    {
      "date": "2026-09-09",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4719,
      "pb": 18.1775,
      "evEbitdaTTM": 37.4966
    },
    {
      "date": "2026-09-10",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4719,
      "pb": 18.1775,
      "evEbitdaTTM": 37.4966
    },
    {
      "date": "2026-09-11",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.7345,
      "pb": 18.5601,
      "evEbitdaTTM": 38.2885
    },
    {
      "date": "2026-09-12",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.2977,
      "pb": 17.9235,
      "evEbitdaTTM": 36.9711
    },
    {
      "date": "2026-09-13",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.2977,
      "pb": 17.9235,
      "evEbitdaTTM": 36.9711
    },
    {
      "date": "2026-09-14",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 11.9309,
      "pb": 17.3889,
      "evEbitdaTTM": 35.8646
    },
    {
      "date": "2026-09-15",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 11.9309,
      "pb": 17.3889,
      "evEbitdaTTM": 35.8646
    },
    {
      "date": "2026-09-16",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4798,
      "pb": 18.1889,
      "evEbitdaTTM": 37.5204
    },
    {
      "date": "2026-09-17",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4798,
      "pb": 18.1889,
      "evEbitdaTTM": 37.5204
    },
    {
      "date": "2026-09-18",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4798,
      "pb": 18.1889,
      "evEbitdaTTM": 37.5204
    },
    {
      "date": "2026-09-19",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4798,
      "pb": 18.1889,
      "evEbitdaTTM": 37.5204
    },
    {
      "date": "2026-09-20",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4798,
      "pb": 18.1889,
      "evEbitdaTTM": 37.5204
    },
    {
      "date": "2026-09-21",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.3174,
      "pb": 17.9522,
      "evEbitdaTTM": 37.0304
    },
    {
      "date": "2026-09-22",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.3174,
      "pb": 17.9522,
      "evEbitdaTTM": 37.0304
    },
    {
      "date": "2026-09-23",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.3174,
      "pb": 17.9522,
      "evEbitdaTTM": 37.0304
    },
    {
      "date": "2026-09-24",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.3174,
      "pb": 17.9522,
      "evEbitdaTTM": 37.0304
    },
    {
      "date": "2026-09-25",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.4808,
      "pb": 18.1904,
      "evEbitdaTTM": 37.5234
    },
    {
      "date": "2026-09-26",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.5078,
      "pb": 18.2298,
      "evEbitdaTTM": 37.6048
    },
    {
      "date": "2026-09-27",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.0267,
      "pb": 17.5286,
      "evEbitdaTTM": 36.1537
    },
    {
      "date": "2026-09-28",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.1386,
      "pb": 17.6917,
      "evEbitdaTTM": 36.4912
    },
    {
      "date": "2026-09-29",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.1386,
      "pb": 17.6917,
      "evEbitdaTTM": 36.4912
    },
    {
      "date": "2026-09-30",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.1386,
      "pb": 17.6917,
      "evEbitdaTTM": 36.4912
    },
    {
      "date": "2026-10-01",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 11.7217,
      "pb": 17.084,
      "evEbitdaTTM": 35.2336
    },
    {
      "date": "2026-10-02",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 11.6965,
      "pb": 17.0473,
      "evEbitdaTTM": 35.1577
    },
    {
      "date": "2026-10-03",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.6556,
      "pb": 18.4452,
      "evEbitdaTTM": 38.0507
    },
    {
      "date": "2026-10-04",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.5203,
      "pb": 18.2479,
      "evEbitdaTTM": 37.6425
    },
    {
      "date": "2026-10-05",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 12.5203,
      "pb": 18.2479,
      "evEbitdaTTM": 37.6425
    },
    {
      "date": "2026-10-06",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.9704,
      "pb": 15.989,
      "evEbitdaTTM": 32.9675
    },
    {
      "date": "2026-10-07",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.9704,
      "pb": 15.989,
      "evEbitdaTTM": 32.9675
    },
    {
      "date": "2026-10-08",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 11.6646,
      "pb": 17.0007,
      "evEbitdaTTM": 35.0613
    },
    {
      "date": "2026-10-09",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.8984,
      "pb": 15.884,
      "evEbitdaTTM": 32.7502
    },
    {
      "date": "2026-10-10",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.8984,
      "pb": 15.884,
      "evEbitdaTTM": 32.7502
    },
    {
      "date": "2026-10-11",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.6476,
      "pb": 15.5186,
      "evEbitdaTTM": 31.9939
    },
    {
      "date": "2026-10-12",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.6414,
      "pb": 15.5095,
      "evEbitdaTTM": 31.9751
    },
    {
      "date": "2026-10-13",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.6414,
      "pb": 15.5095,
      "evEbitdaTTM": 31.9751
    },
    {
      "date": "2026-10-14",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.6414,
      "pb": 15.5095,
      "evEbitdaTTM": 31.9751
    },
    {
      "date": "2026-10-15",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.6414,
      "pb": 15.5095,
      "evEbitdaTTM": 31.9751
    },
    {
      "date": "2026-10-16",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.1458,
      "pb": 14.7871,
      "evEbitdaTTM": 30.4801
    },
    {
      "date": "2026-10-17",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 9.8309,
      "pb": 14.3282,
      "evEbitdaTTM": 29.5304
    },
    {
      "date": "2026-10-18",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 9.8309,
      "pb": 14.3282,
      "evEbitdaTTM": 29.5304
    },
    {
      "date": "2026-10-19",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.328,
      "pb": 15.0527,
      "evEbitdaTTM": 31.0298
    },
    {
      "date": "2026-10-20",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.328,
      "pb": 15.0527,
      "evEbitdaTTM": 31.0298
    },
    {
      "date": "2026-10-21",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.328,
      "pb": 15.0527,
      "evEbitdaTTM": 31.0298
    },
    {
      "date": "2026-10-22",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.9651,
      "pb": 15.9813,
      "evEbitdaTTM": 32.9515
    },
    {
      "date": "2026-10-23",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 11.2126,
      "pb": 16.342,
      "evEbitdaTTM": 33.698
    },
    {
      "date": "2026-10-24",
      "roeTTM": 117.8,
      "roicTTM": 85.72999999999999,
      "psTTM": 10.9451,
      "pb": 15.9521,
      "evEbitdaTTM": 32.891
    },
    {
      "date": "2026-10-25",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 9.1728,
      "pb": 14.2106,
      "evEbitdaTTM": 25.4895
    },
    {
      "date": "2026-10-26",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 9.1728,
      "pb": 14.2106,
      "evEbitdaTTM": 25.4895
    },
    {
      "date": "2026-10-27",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 9.1568,
      "pb": 14.1858,
      "evEbitdaTTM": 25.4448
    },
    {
      "date": "2026-10-28",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 9.1568,
      "pb": 14.1858,
      "evEbitdaTTM": 25.4448
    },
    {
      "date": "2026-10-29",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 9.4763,
      "pb": 14.6807,
      "evEbitdaTTM": 26.336
    },
    {
      "date": "2026-10-30",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 10.2499,
      "pb": 15.8793,
      "evEbitdaTTM": 28.4944
    },
    {
      "date": "2026-10-31",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 10.6681,
      "pb": 16.5271,
      "evEbitdaTTM": 29.6611
    },
    {
      "date": "2026-11-01",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 10.751,
      "pb": 16.6556,
      "evEbitdaTTM": 29.8923
    },
    {
      "date": "2026-11-02",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 10.006,
      "pb": 15.5014,
      "evEbitdaTTM": 27.8139
    },
    {
      "date": "2026-11-03",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 10.006,
      "pb": 15.5014,
      "evEbitdaTTM": 27.8139
    },
    {
      "date": "2026-11-04",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 10.006,
      "pb": 15.5014,
      "evEbitdaTTM": 27.8139
    },
    {
      "date": "2026-11-05",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 9.5868,
      "pb": 14.8519,
      "evEbitdaTTM": 26.6443
    },
    {
      "date": "2026-11-06",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 9.8348,
      "pb": 15.2361,
      "evEbitdaTTM": 27.3362
    },
    {
      "date": "2026-11-07",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 9.196,
      "pb": 14.2466,
      "evEbitdaTTM": 25.5542
    },
    {
      "date": "2026-11-08",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.6518,
      "pb": 11.8542,
      "evEbitdaTTM": 21.246
    },
    {
      "date": "2026-11-09",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.4905,
      "pb": 11.6044,
      "evEbitdaTTM": 20.7961
    },
    {
      "date": "2026-11-10",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.4905,
      "pb": 11.6044,
      "evEbitdaTTM": 20.7961
    },
    {
      "date": "2026-11-11",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.818,
      "pb": 10.5626,
      "evEbitdaTTM": 18.9201
    },
    {
      "date": "2026-11-12",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.4291,
      "pb": 11.5092,
      "evEbitdaTTM": 20.6247
    },
    {
      "date": "2026-11-13",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.4291,
      "pb": 11.5092,
      "evEbitdaTTM": 20.6247
    },
    {
      "date": "2026-11-14",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.912,
      "pb": 12.2574,
      "evEbitdaTTM": 21.972
    },
    {
      "date": "2026-11-15",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.9769,
      "pb": 12.3579,
      "evEbitdaTTM": 22.1531
    },
    {
      "date": "2026-11-16",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.4131,
      "pb": 11.4845,
      "evEbitdaTTM": 20.5803
    },
    {
      "date": "2026-11-17",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.4131,
      "pb": 11.4845,
      "evEbitdaTTM": 20.5803
    },
    {
      "date": "2026-11-18",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.4131,
      "pb": 11.4845,
      "evEbitdaTTM": 20.5803
    },
    {
      "date": "2026-11-19",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.0441,
      "pb": 10.9127,
      "evEbitdaTTM": 19.5506
    },
    {
      "date": "2026-11-20",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.9774,
      "pb": 10.8094,
      "evEbitdaTTM": 19.3645
    },
    {
      "date": "2026-11-21",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.097,
      "pb": 10.9948,
      "evEbitdaTTM": 19.6984
    },
    {
      "date": "2026-11-22",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.6066,
      "pb": 11.7841,
      "evEbitdaTTM": 21.1199
    },
    {
      "date": "2026-11-23",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.6066,
      "pb": 11.7841,
      "evEbitdaTTM": 21.1199
    },
    {
      "date": "2026-11-24",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.749,
      "pb": 10.4557,
      "evEbitdaTTM": 18.7275
    },
    {
      "date": "2026-11-25",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.749,
      "pb": 10.4557,
      "evEbitdaTTM": 18.7275
    },
    {
      "date": "2026-11-26",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.7672,
      "pb": 12.033,
      "evEbitdaTTM": 21.5679
    },
    {
      "date": "2026-11-27",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.1015,
      "pb": 11.0017,
      "evEbitdaTTM": 19.7108
    },
    {
      "date": "2026-11-28",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.1015,
      "pb": 11.0017,
      "evEbitdaTTM": 19.7108
    },
    {
      "date": "2026-11-29",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.4227,
      "pb": 9.9501,
      "evEbitdaTTM": 17.8172
    },
    {
      "date": "2026-11-30",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.7025,
      "pb": 10.3836,
      "evEbitdaTTM": 18.5978
    },
    {
      "date": "2026-12-01",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.7025,
      "pb": 10.3836,
      "evEbitdaTTM": 18.5978
    },
    {
      "date": "2026-12-02",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.7025,
      "pb": 10.3836,
      "evEbitdaTTM": 18.5978
    },
    {
      "date": "2026-12-03",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.299,
      "pb": 11.3077,
      "evEbitdaTTM": 20.2618
    },
    {
      "date": "2026-12-04",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.4019,
      "pb": 11.4671,
      "evEbitdaTTM": 20.549
    },
    {
      "date": "2026-12-05",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.3264,
      "pb": 11.3501,
      "evEbitdaTTM": 20.3383
    },
    {
      "date": "2026-12-06",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.6646,
      "pb": 11.8741,
      "evEbitdaTTM": 21.2819
    },
    {
      "date": "2026-12-07",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.2823,
      "pb": 11.2818,
      "evEbitdaTTM": 20.2152
    },
    {
      "date": "2026-12-08",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.2823,
      "pb": 11.2818,
      "evEbitdaTTM": 20.2152
    },
    {
      "date": "2026-12-09",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.2823,
      "pb": 11.2818,
      "evEbitdaTTM": 20.2152
    },
    {
      "date": "2026-12-10",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.8283,
      "pb": 10.5784,
      "evEbitdaTTM": 18.9485
    },
    {
      "date": "2026-12-11",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.6105,
      "pb": 10.241,
      "evEbitdaTTM": 18.341
    },
    {
      "date": "2026-12-12",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.8397,
      "pb": 10.5961,
      "evEbitdaTTM": 18.9804
    },
    {
      "date": "2026-12-13",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.6993,
      "pb": 10.3785,
      "evEbitdaTTM": 18.5886
    },
    {
      "date": "2026-12-14",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.8212,
      "pb": 10.5674,
      "evEbitdaTTM": 18.9288
    },
    {
      "date": "2026-12-15",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.8212,
      "pb": 10.5674,
      "evEbitdaTTM": 18.9288
    },
    {
      "date": "2026-12-16",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 6.8212,
      "pb": 10.5674,
      "evEbitdaTTM": 18.9288
    },
    {
      "date": "2026-12-17",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.2447,
      "pb": 11.2236,
      "evEbitdaTTM": 20.1104
    },
    {
      "date": "2026-12-18",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.6113,
      "pb": 11.7914,
      "evEbitdaTTM": 21.133
    },
    {
      "date": "2026-12-19",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.4532,
      "pb": 13.0957,
      "evEbitdaTTM": 23.4818
    },
    {
      "date": "2026-12-20",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 9.1143,
      "pb": 14.1199,
      "evEbitdaTTM": 25.3261
    },
    {
      "date": "2026-12-21",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.5378,
      "pb": 13.2269,
      "evEbitdaTTM": 23.718
    },
    {
      "date": "2026-12-22",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.5378,
      "pb": 13.2269,
      "evEbitdaTTM": 23.718
    },
    {
      "date": "2026-12-23",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.5378,
      "pb": 13.2269,
      "evEbitdaTTM": 23.718
    },
    {
      "date": "2026-12-24",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.4607,
      "pb": 13.1073,
      "evEbitdaTTM": 23.5027
    },
    {
      "date": "2026-12-25",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.0543,
      "pb": 12.4778,
      "evEbitdaTTM": 22.369
    },
    {
      "date": "2026-12-26",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.1405,
      "pb": 12.6113,
      "evEbitdaTTM": 22.6094
    },
    {
      "date": "2026-12-27",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.1492,
      "pb": 12.6249,
      "evEbitdaTTM": 22.6338
    },
    {
      "date": "2026-12-28",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.1492,
      "pb": 12.6249,
      "evEbitdaTTM": 22.6338
    },
    {
      "date": "2026-12-29",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.1492,
      "pb": 12.6249,
      "evEbitdaTTM": 22.6338
    },
    {
      "date": "2026-12-30",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 8.1492,
      "pb": 12.6249,
      "evEbitdaTTM": 22.6338
    },
    {
      "date": "2026-12-31",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.9968,
      "pb": 12.3887,
      "evEbitdaTTM": 22.2085
    },
    {
      "date": "2027-01-01",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.8971,
      "pb": 12.2342,
      "evEbitdaTTM": 21.9303
    },
    {
      "date": "2027-01-02",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.8971,
      "pb": 12.2342,
      "evEbitdaTTM": 21.9303
    },
    {
      "date": "2027-01-03",
      "roeTTM": 113.77,
      "roicTTM": 92.55,
      "psTTM": 7.9223,
      "pb": 12.2733,
      "evEbitdaTTM": 22.0007
    }
  ],
  "ANET": [
    {
      "date": "2026-09-02",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.3635,
      "pb": 17.3548,
      "evEbitdaTTM": 54.8583
    },
    {
      "date": "2026-09-03",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.3635,
      "pb": 17.3548,
      "evEbitdaTTM": 54.8583
    },
    {
      "date": "2026-09-04",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.3635,
      "pb": 17.3548,
      "evEbitdaTTM": 54.8583
    },
    {
      "date": "2026-09-05",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 22.2672,
      "pb": 15.8615,
      "evEbitdaTTM": 50.0956
    },
    {
      "date": "2026-09-06",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 22.2672,
      "pb": 15.8615,
      "evEbitdaTTM": 50.0956
    },
    {
      "date": "2026-09-07",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.1861,
      "pb": 16.5161,
      "evEbitdaTTM": 52.1834
    },
    {
      "date": "2026-09-08",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.1861,
      "pb": 16.5161,
      "evEbitdaTTM": 52.1834
    },
    {
      "date": "2026-09-09",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.1861,
      "pb": 16.5161,
      "evEbitdaTTM": 52.1834
    },
    {
      "date": "2026-09-10",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.1861,
      "pb": 16.5161,
      "evEbitdaTTM": 52.1834
    },
    {
      "date": "2026-09-11",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.3273,
      "pb": 16.6167,
      "evEbitdaTTM": 52.5041
    },
    {
      "date": "2026-09-12",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 22.613,
      "pb": 16.1078,
      "evEbitdaTTM": 50.8812
    },
    {
      "date": "2026-09-13",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 22.613,
      "pb": 16.1078,
      "evEbitdaTTM": 50.8812
    },
    {
      "date": "2026-09-14",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.8813,
      "pb": 17.0113,
      "evEbitdaTTM": 53.7627
    },
    {
      "date": "2026-09-15",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.8813,
      "pb": 17.0113,
      "evEbitdaTTM": 53.7627
    },
    {
      "date": "2026-09-16",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.8813,
      "pb": 17.0113,
      "evEbitdaTTM": 53.7627
    },
    {
      "date": "2026-09-17",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.1502,
      "pb": 16.4905,
      "evEbitdaTTM": 52.1018
    },
    {
      "date": "2026-09-18",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.8873,
      "pb": 17.0155,
      "evEbitdaTTM": 53.7763
    },
    {
      "date": "2026-09-19",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.8873,
      "pb": 17.0155,
      "evEbitdaTTM": 53.7763
    },
    {
      "date": "2026-09-20",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.6934,
      "pb": 16.8775,
      "evEbitdaTTM": 53.336
    },
    {
      "date": "2026-09-21",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.8574,
      "pb": 16.9942,
      "evEbitdaTTM": 53.7084
    },
    {
      "date": "2026-09-22",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.8574,
      "pb": 16.9942,
      "evEbitdaTTM": 53.7084
    },
    {
      "date": "2026-09-23",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.8574,
      "pb": 16.9942,
      "evEbitdaTTM": 53.7084
    },
    {
      "date": "2026-09-24",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.8574,
      "pb": 16.9942,
      "evEbitdaTTM": 53.7084
    },
    {
      "date": "2026-09-25",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.5513,
      "pb": 17.4886,
      "evEbitdaTTM": 55.285
    },
    {
      "date": "2026-09-26",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.3455,
      "pb": 17.342,
      "evEbitdaTTM": 54.8175
    },
    {
      "date": "2026-09-27",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.6124,
      "pb": 17.532,
      "evEbitdaTTM": 55.4237
    },
    {
      "date": "2026-09-28",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.7141,
      "pb": 17.6045,
      "evEbitdaTTM": 55.6547
    },
    {
      "date": "2026-09-29",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.7141,
      "pb": 17.6045,
      "evEbitdaTTM": 55.6547
    },
    {
      "date": "2026-09-30",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.7141,
      "pb": 17.6045,
      "evEbitdaTTM": 55.6547
    },
    {
      "date": "2026-10-01",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.519,
      "pb": 17.4656,
      "evEbitdaTTM": 55.2116
    },
    {
      "date": "2026-10-02",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.2725,
      "pb": 17.29,
      "evEbitdaTTM": 54.6517
    },
    {
      "date": "2026-10-03",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.3599,
      "pb": 17.3522,
      "evEbitdaTTM": 54.8501
    },
    {
      "date": "2026-10-04",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.4676,
      "pb": 17.4289,
      "evEbitdaTTM": 55.0948
    },
    {
      "date": "2026-10-05",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.4676,
      "pb": 17.4289,
      "evEbitdaTTM": 55.0948
    },
    {
      "date": "2026-10-06",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.8098,
      "pb": 17.6727,
      "evEbitdaTTM": 55.8722
    },
    {
      "date": "2026-10-07",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.8098,
      "pb": 17.6727,
      "evEbitdaTTM": 55.8722
    },
    {
      "date": "2026-10-08",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.7559,
      "pb": 17.6343,
      "evEbitdaTTM": 55.7499
    },
    {
      "date": "2026-10-09",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 25.7682,
      "pb": 18.3554,
      "evEbitdaTTM": 58.0496
    },
    {
      "date": "2026-10-10",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 25.7682,
      "pb": 18.3554,
      "evEbitdaTTM": 58.0496
    },
    {
      "date": "2026-10-11",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 25.2429,
      "pb": 17.9812,
      "evEbitdaTTM": 56.8563
    },
    {
      "date": "2026-10-12",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 25.9333,
      "pb": 18.473,
      "evEbitdaTTM": 58.4248
    },
    {
      "date": "2026-10-13",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 25.9333,
      "pb": 18.473,
      "evEbitdaTTM": 58.4248
    },
    {
      "date": "2026-10-14",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 25.9333,
      "pb": 18.473,
      "evEbitdaTTM": 58.4248
    },
    {
      "date": "2026-10-15",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 25.9333,
      "pb": 18.473,
      "evEbitdaTTM": 58.4248
    },
    {
      "date": "2026-10-16",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 24.4712,
      "pb": 17.4315,
      "evEbitdaTTM": 55.1029
    },
    {
      "date": "2026-10-17",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 23.3823,
      "pb": 16.6559,
      "evEbitdaTTM": 52.6292
    },
    {
      "date": "2026-10-18",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 22.205,
      "pb": 15.8172,
      "evEbitdaTTM": 49.9543
    },
    {
      "date": "2026-10-19",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 21.176,
      "pb": 15.0842,
      "evEbitdaTTM": 47.6165
    },
    {
      "date": "2026-10-20",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 21.176,
      "pb": 15.0842,
      "evEbitdaTTM": 47.6165
    },
    {
      "date": "2026-10-21",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 21.176,
      "pb": 15.0842,
      "evEbitdaTTM": 47.6165
    },
    {
      "date": "2026-10-22",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 21.8903,
      "pb": 15.593,
      "evEbitdaTTM": 49.2393
    },
    {
      "date": "2026-10-23",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 21.6797,
      "pb": 15.443,
      "evEbitdaTTM": 48.7609
    },
    {
      "date": "2026-10-24",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 22.0554,
      "pb": 15.7107,
      "evEbitdaTTM": 49.6145
    },
    {
      "date": "2026-10-25",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 20.4688,
      "pb": 14.5805,
      "evEbitdaTTM": 46.0099
    },
    {
      "date": "2026-10-26",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 20.4688,
      "pb": 14.5805,
      "evEbitdaTTM": 46.0099
    },
    {
      "date": "2026-10-27",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 20.6244,
      "pb": 14.6913,
      "evEbitdaTTM": 46.3633
    },
    {
      "date": "2026-10-28",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 20.6244,
      "pb": 14.6913,
      "evEbitdaTTM": 46.3633
    },
    {
      "date": "2026-10-29",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 21.2071,
      "pb": 15.1064,
      "evEbitdaTTM": 47.6871
    },
    {
      "date": "2026-10-30",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 22.4796,
      "pb": 16.0128,
      "evEbitdaTTM": 50.5781
    },
    {
      "date": "2026-10-31",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 22.3414,
      "pb": 15.9144,
      "evEbitdaTTM": 50.2642
    },
    {
      "date": "2026-11-01",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 22.0422,
      "pb": 15.7013,
      "evEbitdaTTM": 49.5846
    },
    {
      "date": "2026-11-02",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 20.2044,
      "pb": 14.3921,
      "evEbitdaTTM": 45.4091
    },
    {
      "date": "2026-11-03",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 20.2044,
      "pb": 14.3921,
      "evEbitdaTTM": 45.4091
    },
    {
      "date": "2026-11-04",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 20.2044,
      "pb": 14.3921,
      "evEbitdaTTM": 45.4091
    },
    {
      "date": "2026-11-05",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 19.6396,
      "pb": 13.9898,
      "evEbitdaTTM": 44.126
    },
    {
      "date": "2026-11-06",
      "roeTTM": 30.78,
      "roicTTM": 30.78,
      "psTTM": 20.33,
      "pb": 14.4816,
      "evEbitdaTTM": 45.6946
    },
    {
      "date": "2026-11-07",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 18.932,
      "pb": 13.6868,
      "evEbitdaTTM": 42.0073
    },
    {
      "date": "2026-11-08",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 16.8827,
      "pb": 12.2053,
      "evEbitdaTTM": 37.4134
    },
    {
      "date": "2026-11-09",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 18.1174,
      "pb": 13.0979,
      "evEbitdaTTM": 40.1812
    },
    {
      "date": "2026-11-10",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 18.1174,
      "pb": 13.0979,
      "evEbitdaTTM": 40.1812
    },
    {
      "date": "2026-11-11",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 18.1174,
      "pb": 13.0979,
      "evEbitdaTTM": 40.1812
    },
    {
      "date": "2026-11-12",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 19.7818,
      "pb": 14.3012,
      "evEbitdaTTM": 43.9123
    },
    {
      "date": "2026-11-13",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 19.7818,
      "pb": 14.3012,
      "evEbitdaTTM": 43.9123
    },
    {
      "date": "2026-11-14",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.8986,
      "pb": 15.1086,
      "evEbitdaTTM": 46.4156
    },
    {
      "date": "2026-11-15",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 21.9558,
      "pb": 15.8729,
      "evEbitdaTTM": 48.7856
    },
    {
      "date": "2026-11-16",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.9634,
      "pb": 15.1554,
      "evEbitdaTTM": 46.5609
    },
    {
      "date": "2026-11-17",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.9634,
      "pb": 15.1554,
      "evEbitdaTTM": 46.5609
    },
    {
      "date": "2026-11-18",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.9634,
      "pb": 15.1554,
      "evEbitdaTTM": 46.5609
    },
    {
      "date": "2026-11-19",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 19.8721,
      "pb": 14.3665,
      "evEbitdaTTM": 44.1147
    },
    {
      "date": "2026-11-20",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 19.8084,
      "pb": 14.3204,
      "evEbitdaTTM": 43.9718
    },
    {
      "date": "2026-11-21",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.6074,
      "pb": 14.8981,
      "evEbitdaTTM": 45.763
    },
    {
      "date": "2026-11-22",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.1452,
      "pb": 14.5639,
      "evEbitdaTTM": 44.7269
    },
    {
      "date": "2026-11-23",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.1452,
      "pb": 14.5639,
      "evEbitdaTTM": 44.7269
    },
    {
      "date": "2026-11-24",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 17.8107,
      "pb": 12.8762,
      "evEbitdaTTM": 39.4939
    },
    {
      "date": "2026-11-25",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 17.815,
      "pb": 12.8793,
      "evEbitdaTTM": 39.5034
    },
    {
      "date": "2026-11-26",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 18.9466,
      "pb": 13.6974,
      "evEbitdaTTM": 42.0401
    },
    {
      "date": "2026-11-27",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 17.9106,
      "pb": 12.9484,
      "evEbitdaTTM": 39.7178
    },
    {
      "date": "2026-11-28",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 17.9106,
      "pb": 12.9484,
      "evEbitdaTTM": 39.7178
    },
    {
      "date": "2026-11-29",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 17.425,
      "pb": 12.5974,
      "evEbitdaTTM": 38.6292
    },
    {
      "date": "2026-11-30",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 18.5662,
      "pb": 13.4224,
      "evEbitdaTTM": 41.1874
    },
    {
      "date": "2026-12-01",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 18.5662,
      "pb": 13.4224,
      "evEbitdaTTM": 41.1874
    },
    {
      "date": "2026-12-02",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 18.5662,
      "pb": 13.4224,
      "evEbitdaTTM": 41.1874
    },
    {
      "date": "2026-12-03",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 19.3525,
      "pb": 13.9909,
      "evEbitdaTTM": 42.95
    },
    {
      "date": "2026-12-04",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.7955,
      "pb": 15.034,
      "evEbitdaTTM": 46.1846
    },
    {
      "date": "2026-12-05",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 21.1323,
      "pb": 15.2776,
      "evEbitdaTTM": 46.9397
    },
    {
      "date": "2026-12-06",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 21.3735,
      "pb": 15.4519,
      "evEbitdaTTM": 47.4804
    },
    {
      "date": "2026-12-07",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.8316,
      "pb": 15.0602,
      "evEbitdaTTM": 46.2656
    },
    {
      "date": "2026-12-08",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.8316,
      "pb": 15.0602,
      "evEbitdaTTM": 46.2656
    },
    {
      "date": "2026-12-09",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.8316,
      "pb": 15.0602,
      "evEbitdaTTM": 46.2656
    },
    {
      "date": "2026-12-10",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.3163,
      "pb": 14.6876,
      "evEbitdaTTM": 45.1104
    },
    {
      "date": "2026-12-11",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.5734,
      "pb": 14.8735,
      "evEbitdaTTM": 45.6868
    },
    {
      "date": "2026-12-12",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.72,
      "pb": 14.9795,
      "evEbitdaTTM": 46.0155
    },
    {
      "date": "2026-12-13",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 19.9837,
      "pb": 14.4472,
      "evEbitdaTTM": 44.3648
    },
    {
      "date": "2026-12-14",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.142,
      "pb": 14.5616,
      "evEbitdaTTM": 44.7197
    },
    {
      "date": "2026-12-15",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.142,
      "pb": 14.5616,
      "evEbitdaTTM": 44.7197
    },
    {
      "date": "2026-12-16",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.142,
      "pb": 14.5616,
      "evEbitdaTTM": 44.7197
    },
    {
      "date": "2026-12-17",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.1069,
      "pb": 14.5363,
      "evEbitdaTTM": 44.6411
    },
    {
      "date": "2026-12-18",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 20.2398,
      "pb": 14.6323,
      "evEbitdaTTM": 44.9389
    },
    {
      "date": "2026-12-19",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 21.688,
      "pb": 15.6793,
      "evEbitdaTTM": 48.1854
    },
    {
      "date": "2026-12-20",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 23.3414,
      "pb": 16.8746,
      "evEbitdaTTM": 51.8916
    },
    {
      "date": "2026-12-21",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.0353,
      "pb": 17.3762,
      "evEbitdaTTM": 53.447
    },
    {
      "date": "2026-12-22",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.0353,
      "pb": 17.3762,
      "evEbitdaTTM": 53.447
    },
    {
      "date": "2026-12-23",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.0353,
      "pb": 17.3762,
      "evEbitdaTTM": 53.447
    },
    {
      "date": "2026-12-24",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.5102,
      "pb": 17.7196,
      "evEbitdaTTM": 54.5117
    },
    {
      "date": "2026-12-25",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.0459,
      "pb": 17.3839,
      "evEbitdaTTM": 53.4708
    },
    {
      "date": "2026-12-26",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.6335,
      "pb": 17.8087,
      "evEbitdaTTM": 54.788
    },
    {
      "date": "2026-12-27",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.9214,
      "pb": 18.0169,
      "evEbitdaTTM": 55.4335
    },
    {
      "date": "2026-12-28",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.9214,
      "pb": 18.0169,
      "evEbitdaTTM": 55.4335
    },
    {
      "date": "2026-12-29",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.9214,
      "pb": 18.0169,
      "evEbitdaTTM": 55.4335
    },
    {
      "date": "2026-12-30",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.9214,
      "pb": 18.0169,
      "evEbitdaTTM": 55.4335
    },
    {
      "date": "2026-12-31",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.9374,
      "pb": 18.0284,
      "evEbitdaTTM": 55.4692
    },
    {
      "date": "2027-01-01",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.7281,
      "pb": 17.8771,
      "evEbitdaTTM": 55
    },
    {
      "date": "2027-01-02",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.7281,
      "pb": 17.8771,
      "evEbitdaTTM": 55
    },
    {
      "date": "2027-01-03",
      "roeTTM": 33.29,
      "roicTTM": 33.29,
      "psTTM": 24.7833,
      "pb": 17.917,
      "evEbitdaTTM": 55.1238
    }
  ],
  "COHR": [
    {
      "date": "2026-09-02",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.9938,
      "pb": 5.8714,
      "evEbitdaTTM": 68.8509
    },
    {
      "date": "2026-09-03",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.9938,
      "pb": 5.8714,
      "evEbitdaTTM": 68.8509
    },
    {
      "date": "2026-09-04",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.9938,
      "pb": 5.8714,
      "evEbitdaTTM": 68.8509
    },
    {
      "date": "2026-09-05",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.3907,
      "pb": 4.8249,
      "evEbitdaTTM": 42.7245
    },
    {
      "date": "2026-09-06",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.3907,
      "pb": 4.8249,
      "evEbitdaTTM": 42.7245
    },
    {
      "date": "2026-09-07",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.7544,
      "pb": 5.0623,
      "evEbitdaTTM": 44.7478
    },
    {
      "date": "2026-09-08",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.7544,
      "pb": 5.0623,
      "evEbitdaTTM": 44.7478
    },
    {
      "date": "2026-09-09",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.7544,
      "pb": 5.0623,
      "evEbitdaTTM": 44.7478
    },
    {
      "date": "2026-09-10",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.7544,
      "pb": 5.0623,
      "evEbitdaTTM": 44.7478
    },
    {
      "date": "2026-09-11",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.4246,
      "pb": 5.4999,
      "evEbitdaTTM": 48.476
    },
    {
      "date": "2026-09-12",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.0656,
      "pb": 5.2655,
      "evEbitdaTTM": 46.4787
    },
    {
      "date": "2026-09-13",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.0656,
      "pb": 5.2655,
      "evEbitdaTTM": 46.4787
    },
    {
      "date": "2026-09-14",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.4012,
      "pb": 5.4846,
      "evEbitdaTTM": 48.3459
    },
    {
      "date": "2026-09-15",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.4012,
      "pb": 5.4846,
      "evEbitdaTTM": 48.3459
    },
    {
      "date": "2026-09-16",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.5974,
      "pb": 4.9598,
      "evEbitdaTTM": 43.8739
    },
    {
      "date": "2026-09-17",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.5349,
      "pb": 4.919,
      "evEbitdaTTM": 43.5265
    },
    {
      "date": "2026-09-18",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.5349,
      "pb": 4.919,
      "evEbitdaTTM": 43.5265
    },
    {
      "date": "2026-09-19",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.5349,
      "pb": 4.919,
      "evEbitdaTTM": 43.5265
    },
    {
      "date": "2026-09-20",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.0992,
      "pb": 5.2874,
      "evEbitdaTTM": 46.6654
    },
    {
      "date": "2026-09-21",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.7311,
      "pb": 5.6999,
      "evEbitdaTTM": 50.1809
    },
    {
      "date": "2026-09-22",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.7311,
      "pb": 5.6999,
      "evEbitdaTTM": 50.1809
    },
    {
      "date": "2026-09-23",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.9403,
      "pb": 5.8365,
      "evEbitdaTTM": 51.3448
    },
    {
      "date": "2026-09-24",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.9403,
      "pb": 5.8365,
      "evEbitdaTTM": 51.3448
    },
    {
      "date": "2026-09-25",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.5394,
      "pb": 5.5748,
      "evEbitdaTTM": 49.1142
    },
    {
      "date": "2026-09-26",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.1864,
      "pb": 5.3443,
      "evEbitdaTTM": 47.1506
    },
    {
      "date": "2026-09-27",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.1014,
      "pb": 5.2888,
      "evEbitdaTTM": 46.6777
    },
    {
      "date": "2026-09-28",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.1388,
      "pb": 5.3133,
      "evEbitdaTTM": 46.8858
    },
    {
      "date": "2026-09-29",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.1388,
      "pb": 5.3133,
      "evEbitdaTTM": 46.8858
    },
    {
      "date": "2026-09-30",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.9118,
      "pb": 5.1651,
      "evEbitdaTTM": 45.6232
    },
    {
      "date": "2026-10-01",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.0417,
      "pb": 5.2499,
      "evEbitdaTTM": 46.3456
    },
    {
      "date": "2026-10-02",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.8766,
      "pb": 5.1421,
      "evEbitdaTTM": 45.4273
    },
    {
      "date": "2026-10-03",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.9026,
      "pb": 5.1591,
      "evEbitdaTTM": 45.5719
    },
    {
      "date": "2026-10-04",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.9775,
      "pb": 5.8608,
      "evEbitdaTTM": 51.5514
    },
    {
      "date": "2026-10-05",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.9775,
      "pb": 5.8608,
      "evEbitdaTTM": 51.5514
    },
    {
      "date": "2026-10-06",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 9.2725,
      "pb": 6.0534,
      "evEbitdaTTM": 53.1929
    },
    {
      "date": "2026-10-07",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 9.0878,
      "pb": 5.9328,
      "evEbitdaTTM": 52.1652
    },
    {
      "date": "2026-10-08",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 9.179,
      "pb": 5.9923,
      "evEbitdaTTM": 52.6725
    },
    {
      "date": "2026-10-09",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.8379,
      "pb": 5.7696,
      "evEbitdaTTM": 50.7747
    },
    {
      "date": "2026-10-10",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.8379,
      "pb": 5.7696,
      "evEbitdaTTM": 50.7747
    },
    {
      "date": "2026-10-11",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.3182,
      "pb": 5.4304,
      "evEbitdaTTM": 47.8837
    },
    {
      "date": "2026-10-12",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.6007,
      "pb": 5.6148,
      "evEbitdaTTM": 49.4555
    },
    {
      "date": "2026-10-13",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.6007,
      "pb": 5.6148,
      "evEbitdaTTM": 49.4555
    },
    {
      "date": "2026-10-14",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.2227,
      "pb": 5.368,
      "evEbitdaTTM": 47.3526
    },
    {
      "date": "2026-10-15",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 8.2227,
      "pb": 5.368,
      "evEbitdaTTM": 47.3526
    },
    {
      "date": "2026-10-16",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 7.7022,
      "pb": 5.0283,
      "evEbitdaTTM": 44.4573
    },
    {
      "date": "2026-10-17",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.8009,
      "pb": 4.4398,
      "evEbitdaTTM": 39.4431
    },
    {
      "date": "2026-10-18",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.8009,
      "pb": 4.4398,
      "evEbitdaTTM": 39.4431
    },
    {
      "date": "2026-10-19",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.4434,
      "pb": 4.2065,
      "evEbitdaTTM": 37.4546
    },
    {
      "date": "2026-10-20",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.4434,
      "pb": 4.2065,
      "evEbitdaTTM": 37.4546
    },
    {
      "date": "2026-10-21",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.4434,
      "pb": 4.2065,
      "evEbitdaTTM": 37.4546
    },
    {
      "date": "2026-10-22",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.4191,
      "pb": 4.1906,
      "evEbitdaTTM": 37.3192
    },
    {
      "date": "2026-10-23",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.4739,
      "pb": 4.2263,
      "evEbitdaTTM": 37.6239
    },
    {
      "date": "2026-10-24",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.5715,
      "pb": 4.2901,
      "evEbitdaTTM": 38.1672
    },
    {
      "date": "2026-10-25",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.8464,
      "pb": 3.8167,
      "evEbitdaTTM": 34.1334
    },
    {
      "date": "2026-10-26",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.8464,
      "pb": 3.8167,
      "evEbitdaTTM": 34.1334
    },
    {
      "date": "2026-10-27",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.7902,
      "pb": 3.78,
      "evEbitdaTTM": 33.8209
    },
    {
      "date": "2026-10-28",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.9062,
      "pb": 3.8557,
      "evEbitdaTTM": 34.4658
    },
    {
      "date": "2026-10-29",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.3252,
      "pb": 4.1293,
      "evEbitdaTTM": 36.7967
    },
    {
      "date": "2026-10-30",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.5937,
      "pb": 4.3045,
      "evEbitdaTTM": 38.2903
    },
    {
      "date": "2026-10-31",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.5712,
      "pb": 4.2899,
      "evEbitdaTTM": 38.1657
    },
    {
      "date": "2026-11-01",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 6.5629,
      "pb": 4.2845,
      "evEbitdaTTM": 38.1195
    },
    {
      "date": "2026-11-02",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.8187,
      "pb": 3.7987,
      "evEbitdaTTM": 33.9795
    },
    {
      "date": "2026-11-03",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.8187,
      "pb": 3.7987,
      "evEbitdaTTM": 33.9795
    },
    {
      "date": "2026-11-04",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.8187,
      "pb": 3.7987,
      "evEbitdaTTM": 33.9795
    },
    {
      "date": "2026-11-05",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.5318,
      "pb": 3.6114,
      "evEbitdaTTM": 32.3835
    },
    {
      "date": "2026-11-06",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.7404,
      "pb": 3.7475,
      "evEbitdaTTM": 33.5439
    },
    {
      "date": "2026-11-07",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.3974,
      "pb": 3.5236,
      "evEbitdaTTM": 31.6355
    },
    {
      "date": "2026-11-08",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 4.6966,
      "pb": 3.0661,
      "evEbitdaTTM": 27.7371
    },
    {
      "date": "2026-11-09",
      "roeTTM": 8.37,
      "roicTTM": 6.25,
      "psTTM": 5.3343,
      "pb": 3.4824,
      "evEbitdaTTM": 31.2846
    },
    {
      "date": "2026-11-10",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 4.8021,
      "pb": 3.3513,
      "evEbitdaTTM": 28.191
    },
    {
      "date": "2026-11-11",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 4.8027,
      "pb": 3.3518,
      "evEbitdaTTM": 28.1947
    },
    {
      "date": "2026-11-12",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.6093,
      "pb": 3.9147,
      "evEbitdaTTM": 32.6429
    },
    {
      "date": "2026-11-13",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.6093,
      "pb": 3.9147,
      "evEbitdaTTM": 32.6429
    },
    {
      "date": "2026-11-14",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.8414,
      "pb": 4.0767,
      "evEbitdaTTM": 33.9233
    },
    {
      "date": "2026-11-15",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.7809,
      "pb": 4.0344,
      "evEbitdaTTM": 33.5894
    },
    {
      "date": "2026-11-16",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.4339,
      "pb": 3.7923,
      "evEbitdaTTM": 31.6758
    },
    {
      "date": "2026-11-17",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.4339,
      "pb": 3.7923,
      "evEbitdaTTM": 31.6758
    },
    {
      "date": "2026-11-18",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.4339,
      "pb": 3.7923,
      "evEbitdaTTM": 31.6758
    },
    {
      "date": "2026-11-19",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.0673,
      "pb": 3.5364,
      "evEbitdaTTM": 29.6536
    },
    {
      "date": "2026-11-20",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.2523,
      "pb": 3.6655,
      "evEbitdaTTM": 30.6743
    },
    {
      "date": "2026-11-21",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.3017,
      "pb": 3.7,
      "evEbitdaTTM": 30.9463
    },
    {
      "date": "2026-11-22",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.354,
      "pb": 3.7365,
      "evEbitdaTTM": 31.2348
    },
    {
      "date": "2026-11-23",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.354,
      "pb": 3.7365,
      "evEbitdaTTM": 31.2348
    },
    {
      "date": "2026-11-24",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 4.6635,
      "pb": 3.2546,
      "evEbitdaTTM": 27.4267
    },
    {
      "date": "2026-11-25",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 4.6635,
      "pb": 3.2546,
      "evEbitdaTTM": 27.4267
    },
    {
      "date": "2026-11-26",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.3756,
      "pb": 3.7516,
      "evEbitdaTTM": 31.3543
    },
    {
      "date": "2026-11-27",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 4.8882,
      "pb": 3.4114,
      "evEbitdaTTM": 28.6659
    },
    {
      "date": "2026-11-28",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 4.8882,
      "pb": 3.4114,
      "evEbitdaTTM": 28.6659
    },
    {
      "date": "2026-11-29",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 4.8869,
      "pb": 3.4105,
      "evEbitdaTTM": 28.659
    },
    {
      "date": "2026-11-30",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.5744,
      "pb": 3.8903,
      "evEbitdaTTM": 32.4506
    },
    {
      "date": "2026-12-01",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.5744,
      "pb": 3.8903,
      "evEbitdaTTM": 32.4506
    },
    {
      "date": "2026-12-02",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.5744,
      "pb": 3.8903,
      "evEbitdaTTM": 32.4506
    },
    {
      "date": "2026-12-03",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.0439,
      "pb": 4.218,
      "evEbitdaTTM": 35.0401
    },
    {
      "date": "2026-12-04",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.6223,
      "pb": 4.6217,
      "evEbitdaTTM": 38.23
    },
    {
      "date": "2026-12-05",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.4923,
      "pb": 4.5309,
      "evEbitdaTTM": 37.5129
    },
    {
      "date": "2026-12-06",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.7265,
      "pb": 4.6943,
      "evEbitdaTTM": 38.8042
    },
    {
      "date": "2026-12-07",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.0853,
      "pb": 4.2469,
      "evEbitdaTTM": 35.2682
    },
    {
      "date": "2026-12-08",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.0853,
      "pb": 4.2469,
      "evEbitdaTTM": 35.2682
    },
    {
      "date": "2026-12-09",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.0853,
      "pb": 4.2469,
      "evEbitdaTTM": 35.2682
    },
    {
      "date": "2026-12-10",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.952,
      "pb": 4.1539,
      "evEbitdaTTM": 34.5332
    },
    {
      "date": "2026-12-11",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.7415,
      "pb": 4.007,
      "evEbitdaTTM": 33.3724
    },
    {
      "date": "2026-12-12",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.9971,
      "pb": 4.1853,
      "evEbitdaTTM": 34.7819
    },
    {
      "date": "2026-12-13",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 5.958,
      "pb": 4.158,
      "evEbitdaTTM": 34.5662
    },
    {
      "date": "2026-12-14",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.3725,
      "pb": 4.4473,
      "evEbitdaTTM": 36.8521
    },
    {
      "date": "2026-12-15",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.3725,
      "pb": 4.4473,
      "evEbitdaTTM": 36.8521
    },
    {
      "date": "2026-12-16",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.3725,
      "pb": 4.4473,
      "evEbitdaTTM": 36.8521
    },
    {
      "date": "2026-12-17",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.2801,
      "pb": 4.3828,
      "evEbitdaTTM": 36.3425
    },
    {
      "date": "2026-12-18",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.2569,
      "pb": 4.3666,
      "evEbitdaTTM": 36.2147
    },
    {
      "date": "2026-12-19",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.451,
      "pb": 4.5021,
      "evEbitdaTTM": 37.2848
    },
    {
      "date": "2026-12-20",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 7.1581,
      "pb": 4.9956,
      "evEbitdaTTM": 41.1849
    },
    {
      "date": "2026-12-21",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 7.3068,
      "pb": 5.0994,
      "evEbitdaTTM": 42.0051
    },
    {
      "date": "2026-12-22",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 7.3068,
      "pb": 5.0994,
      "evEbitdaTTM": 42.0051
    },
    {
      "date": "2026-12-23",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 7.3068,
      "pb": 5.0994,
      "evEbitdaTTM": 42.0051
    },
    {
      "date": "2026-12-24",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 7.0876,
      "pb": 4.9464,
      "evEbitdaTTM": 40.7962
    },
    {
      "date": "2026-12-25",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.1932,
      "pb": 4.3221,
      "evEbitdaTTM": 35.863
    },
    {
      "date": "2026-12-26",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.5195,
      "pb": 4.5499,
      "evEbitdaTTM": 37.6626
    },
    {
      "date": "2026-12-27",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.4116,
      "pb": 4.4746,
      "evEbitdaTTM": 37.0678
    },
    {
      "date": "2026-12-28",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.4116,
      "pb": 4.4746,
      "evEbitdaTTM": 37.0678
    },
    {
      "date": "2026-12-29",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.4116,
      "pb": 4.4746,
      "evEbitdaTTM": 37.0678
    },
    {
      "date": "2026-12-30",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.4116,
      "pb": 4.4746,
      "evEbitdaTTM": 37.0678
    },
    {
      "date": "2026-12-31",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.2771,
      "pb": 4.3807,
      "evEbitdaTTM": 36.326
    },
    {
      "date": "2027-01-01",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.1824,
      "pb": 4.3147,
      "evEbitdaTTM": 35.8039
    },
    {
      "date": "2027-01-02",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.1824,
      "pb": 4.3147,
      "evEbitdaTTM": 35.8039
    },
    {
      "date": "2027-01-03",
      "roeTTM": 9.3,
      "roicTTM": 6.98,
      "psTTM": 6.0908,
      "pb": 4.2507,
      "evEbitdaTTM": 35.2984
    }
  ],
  "LITE": [
    {
      "date": "2026-09-02",
      "roeTTM": 30.680000000000003,
      "roicTTM": 9.71,
      "psTTM": 23.5541,
      "pb": 23.8757,
      "evEbitdaTTM": 221.3658
    },
    {
      "date": "2026-09-03",
      "roeTTM": 30.680000000000003,
      "roicTTM": 9.71,
      "psTTM": 23.5541,
      "pb": 23.8757,
      "evEbitdaTTM": 221.3658
    },
    {
      "date": "2026-09-04",
      "roeTTM": 30.680000000000003,
      "roicTTM": 9.71,
      "psTTM": 23.5541,
      "pb": 23.8757,
      "evEbitdaTTM": 221.3658
    },
    {
      "date": "2026-09-05",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 25.2865,
      "pb": 16.4116,
      "evEbitdaTTM": 234.1906
    },
    {
      "date": "2026-09-06",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 25.2865,
      "pb": 16.4116,
      "evEbitdaTTM": 234.1906
    },
    {
      "date": "2026-09-07",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 26.2271,
      "pb": 17.022,
      "evEbitdaTTM": 242.9486
    },
    {
      "date": "2026-09-08",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 26.2271,
      "pb": 17.022,
      "evEbitdaTTM": 242.9486
    },
    {
      "date": "2026-09-09",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 26.2271,
      "pb": 17.022,
      "evEbitdaTTM": 242.9486
    },
    {
      "date": "2026-09-10",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 26.2271,
      "pb": 17.022,
      "evEbitdaTTM": 242.9486
    },
    {
      "date": "2026-09-11",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 29.9785,
      "pb": 19.4568,
      "evEbitdaTTM": 277.8781
    },
    {
      "date": "2026-09-12",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 27.8202,
      "pb": 18.056,
      "evEbitdaTTM": 257.7822
    },
    {
      "date": "2026-09-13",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 27.8202,
      "pb": 18.056,
      "evEbitdaTTM": 257.7822
    },
    {
      "date": "2026-09-14",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 27.5894,
      "pb": 17.9062,
      "evEbitdaTTM": 255.6333
    },
    {
      "date": "2026-09-15",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 27.5894,
      "pb": 17.9062,
      "evEbitdaTTM": 255.6333
    },
    {
      "date": "2026-09-16",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 25.1751,
      "pb": 16.3392,
      "evEbitdaTTM": 233.1529
    },
    {
      "date": "2026-09-17",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 24.9684,
      "pb": 16.2051,
      "evEbitdaTTM": 231.2283
    },
    {
      "date": "2026-09-18",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 24.9684,
      "pb": 16.2051,
      "evEbitdaTTM": 231.2283
    },
    {
      "date": "2026-09-19",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 24.9684,
      "pb": 16.2051,
      "evEbitdaTTM": 231.2283
    },
    {
      "date": "2026-09-20",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 26.5948,
      "pb": 17.2607,
      "evEbitdaTTM": 246.3723
    },
    {
      "date": "2026-09-21",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 27.7049,
      "pb": 17.9811,
      "evEbitdaTTM": 256.7084
    },
    {
      "date": "2026-09-22",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 27.7049,
      "pb": 17.9811,
      "evEbitdaTTM": 256.7084
    },
    {
      "date": "2026-09-23",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 28.429,
      "pb": 18.4511,
      "evEbitdaTTM": 263.4505
    },
    {
      "date": "2026-09-24",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 28.429,
      "pb": 18.4511,
      "evEbitdaTTM": 263.4505
    },
    {
      "date": "2026-09-25",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 27.9981,
      "pb": 18.1714,
      "evEbitdaTTM": 259.4379
    },
    {
      "date": "2026-09-26",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 27.556,
      "pb": 17.8845,
      "evEbitdaTTM": 255.3214
    },
    {
      "date": "2026-09-27",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 28.2244,
      "pb": 18.3183,
      "evEbitdaTTM": 261.5454
    },
    {
      "date": "2026-09-28",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 28.0246,
      "pb": 18.1886,
      "evEbitdaTTM": 259.6846
    },
    {
      "date": "2026-09-29",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 28.0246,
      "pb": 18.1886,
      "evEbitdaTTM": 259.6846
    },
    {
      "date": "2026-09-30",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 26.5057,
      "pb": 17.2028,
      "evEbitdaTTM": 245.5424
    },
    {
      "date": "2026-10-01",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 28.8987,
      "pb": 18.7559,
      "evEbitdaTTM": 267.8237
    },
    {
      "date": "2026-10-02",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 28.5325,
      "pb": 18.5183,
      "evEbitdaTTM": 264.4143
    },
    {
      "date": "2026-10-03",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 31.181,
      "pb": 20.2372,
      "evEbitdaTTM": 289.0747
    },
    {
      "date": "2026-10-04",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 32.2313,
      "pb": 20.9189,
      "evEbitdaTTM": 298.8539
    },
    {
      "date": "2026-10-05",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 32.2313,
      "pb": 20.9189,
      "evEbitdaTTM": 298.8539
    },
    {
      "date": "2026-10-06",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 32.3033,
      "pb": 20.9656,
      "evEbitdaTTM": 299.5245
    },
    {
      "date": "2026-10-07",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 32.5871,
      "pb": 21.1498,
      "evEbitdaTTM": 302.1668
    },
    {
      "date": "2026-10-08",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 33.5705,
      "pb": 21.7881,
      "evEbitdaTTM": 311.3238
    },
    {
      "date": "2026-10-09",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 33.1859,
      "pb": 21.5384,
      "evEbitdaTTM": 307.7421
    },
    {
      "date": "2026-10-10",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 33.1859,
      "pb": 21.5384,
      "evEbitdaTTM": 307.7421
    },
    {
      "date": "2026-10-11",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 33.5622,
      "pb": 21.7827,
      "evEbitdaTTM": 311.2465
    },
    {
      "date": "2026-10-12",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 33.1603,
      "pb": 21.5218,
      "evEbitdaTTM": 307.5037
    },
    {
      "date": "2026-10-13",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 33.1603,
      "pb": 21.5218,
      "evEbitdaTTM": 307.5037
    },
    {
      "date": "2026-10-14",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 29.567,
      "pb": 19.1896,
      "evEbitdaTTM": 274.046
    },
    {
      "date": "2026-10-15",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 29.567,
      "pb": 19.1896,
      "evEbitdaTTM": 274.046
    },
    {
      "date": "2026-10-16",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 27.154,
      "pb": 17.6236,
      "evEbitdaTTM": 251.5785
    },
    {
      "date": "2026-10-17",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 25.6466,
      "pb": 16.6453,
      "evEbitdaTTM": 237.5434
    },
    {
      "date": "2026-10-18",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 25.6466,
      "pb": 16.6453,
      "evEbitdaTTM": 237.5434
    },
    {
      "date": "2026-10-19",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 24.7684,
      "pb": 16.0753,
      "evEbitdaTTM": 229.3666
    },
    {
      "date": "2026-10-20",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 24.7684,
      "pb": 16.0753,
      "evEbitdaTTM": 229.3666
    },
    {
      "date": "2026-10-21",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 24.7684,
      "pb": 16.0753,
      "evEbitdaTTM": 229.3666
    },
    {
      "date": "2026-10-22",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 24.8397,
      "pb": 16.1215,
      "evEbitdaTTM": 230.0298
    },
    {
      "date": "2026-10-23",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 25.6698,
      "pb": 16.6603,
      "evEbitdaTTM": 237.7589
    },
    {
      "date": "2026-10-24",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 22.9228,
      "pb": 14.8774,
      "evEbitdaTTM": 212.1818
    },
    {
      "date": "2026-10-25",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 22.9602,
      "pb": 14.9017,
      "evEbitdaTTM": 212.5303
    },
    {
      "date": "2026-10-26",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 22.9602,
      "pb": 14.9017,
      "evEbitdaTTM": 212.5303
    },
    {
      "date": "2026-10-27",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 22.726,
      "pb": 14.7497,
      "evEbitdaTTM": 210.3489
    },
    {
      "date": "2026-10-28",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 25.0559,
      "pb": 16.2619,
      "evEbitdaTTM": 232.0432
    },
    {
      "date": "2026-10-29",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 26.0674,
      "pb": 16.9183,
      "evEbitdaTTM": 241.4611
    },
    {
      "date": "2026-10-30",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 26.9588,
      "pb": 17.4969,
      "evEbitdaTTM": 249.761
    },
    {
      "date": "2026-10-31",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 28.0774,
      "pb": 18.2229,
      "evEbitdaTTM": 260.1765
    },
    {
      "date": "2026-11-01",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 24.566,
      "pb": 15.9439,
      "evEbitdaTTM": 227.4819
    },
    {
      "date": "2026-11-02",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 25.2664,
      "pb": 16.3985,
      "evEbitdaTTM": 234.0034
    },
    {
      "date": "2026-11-03",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 25.2664,
      "pb": 16.3985,
      "evEbitdaTTM": 234.0034
    },
    {
      "date": "2026-11-04",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 21.4522,
      "pb": 13.923,
      "evEbitdaTTM": 198.4889
    },
    {
      "date": "2026-11-05",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 20.3657,
      "pb": 13.2178,
      "evEbitdaTTM": 188.372
    },
    {
      "date": "2026-11-06",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 18.2629,
      "pb": 11.853,
      "evEbitdaTTM": 168.7926
    },
    {
      "date": "2026-11-07",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 18.2629,
      "pb": 11.853,
      "evEbitdaTTM": 168.7926
    },
    {
      "date": "2026-11-08",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 15.7299,
      "pb": 10.209,
      "evEbitdaTTM": 145.2076
    },
    {
      "date": "2026-11-09",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 16.2077,
      "pb": 10.5192,
      "evEbitdaTTM": 149.6571
    },
    {
      "date": "2026-11-10",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 16.2077,
      "pb": 10.5192,
      "evEbitdaTTM": 149.6571
    },
    {
      "date": "2026-11-11",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 18.1057,
      "pb": 11.751,
      "evEbitdaTTM": 167.3292
    },
    {
      "date": "2026-11-12",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 17.2784,
      "pb": 11.2141,
      "evEbitdaTTM": 159.6266
    },
    {
      "date": "2026-11-13",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 17.2784,
      "pb": 11.2141,
      "evEbitdaTTM": 159.6266
    },
    {
      "date": "2026-11-14",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 18.938,
      "pb": 12.2912,
      "evEbitdaTTM": 175.0789
    },
    {
      "date": "2026-11-15",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 17.8036,
      "pb": 11.5549,
      "evEbitdaTTM": 164.516
    },
    {
      "date": "2026-11-16",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 17.954,
      "pb": 11.6526,
      "evEbitdaTTM": 165.917
    },
    {
      "date": "2026-11-17",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 17.954,
      "pb": 11.6526,
      "evEbitdaTTM": 165.917
    },
    {
      "date": "2026-11-18",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 17.954,
      "pb": 11.6526,
      "evEbitdaTTM": 165.917
    },
    {
      "date": "2026-11-19",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 16.5801,
      "pb": 10.7609,
      "evEbitdaTTM": 153.1246
    },
    {
      "date": "2026-11-20",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 16.6366,
      "pb": 10.7975,
      "evEbitdaTTM": 153.6499
    },
    {
      "date": "2026-11-21",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 16.2398,
      "pb": 10.54,
      "evEbitdaTTM": 149.9558
    },
    {
      "date": "2026-11-22",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 14.2115,
      "pb": 9.2236,
      "evEbitdaTTM": 131.0702
    },
    {
      "date": "2026-11-23",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 14.2115,
      "pb": 9.2236,
      "evEbitdaTTM": 131.0702
    },
    {
      "date": "2026-11-24",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 13.859,
      "pb": 8.9948,
      "evEbitdaTTM": 127.7877
    },
    {
      "date": "2026-11-25",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 16.3155,
      "pb": 10.5891,
      "evEbitdaTTM": 150.6602
    },
    {
      "date": "2026-11-26",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 14.829,
      "pb": 9.6244,
      "evEbitdaTTM": 136.8196
    },
    {
      "date": "2026-11-27",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 13.7216,
      "pb": 8.9056,
      "evEbitdaTTM": 126.5086
    },
    {
      "date": "2026-11-28",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 13.7216,
      "pb": 8.9056,
      "evEbitdaTTM": 126.5086
    },
    {
      "date": "2026-11-29",
      "roeTTM": -300.07,
      "roicTTM": -134.05,
      "psTTM": 14.3417,
      "pb": 9.3081,
      "evEbitdaTTM": 132.2821
    },
    {
      "date": "2026-11-30",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 12.4711,
      "pb": 10.208,
      "evEbitdaTTM": 144.5917
    },
    {
      "date": "2026-12-01",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 12.4711,
      "pb": 10.208,
      "evEbitdaTTM": 144.5917
    },
    {
      "date": "2026-12-02",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 13.3858,
      "pb": 10.9567,
      "evEbitdaTTM": 155.1678
    },
    {
      "date": "2026-12-03",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 14.0183,
      "pb": 11.4744,
      "evEbitdaTTM": 162.4809
    },
    {
      "date": "2026-12-04",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 14.2976,
      "pb": 11.703,
      "evEbitdaTTM": 165.7102
    },
    {
      "date": "2026-12-05",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.2195,
      "pb": 12.4576,
      "evEbitdaTTM": 176.3703
    },
    {
      "date": "2026-12-06",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 14.1813,
      "pb": 11.6078,
      "evEbitdaTTM": 164.3653
    },
    {
      "date": "2026-12-07",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 14.0036,
      "pb": 11.4624,
      "evEbitdaTTM": 162.3114
    },
    {
      "date": "2026-12-08",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 14.0036,
      "pb": 11.4624,
      "evEbitdaTTM": 162.3114
    },
    {
      "date": "2026-12-09",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 13.251,
      "pb": 10.8463,
      "evEbitdaTTM": 153.6085
    },
    {
      "date": "2026-12-10",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 13.5122,
      "pb": 11.0601,
      "evEbitdaTTM": 156.629
    },
    {
      "date": "2026-12-11",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 13.8327,
      "pb": 11.3224,
      "evEbitdaTTM": 160.3346
    },
    {
      "date": "2026-12-12",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 13.8395,
      "pb": 11.328,
      "evEbitdaTTM": 160.4131
    },
    {
      "date": "2026-12-13",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 13.7664,
      "pb": 11.2682,
      "evEbitdaTTM": 159.5683
    },
    {
      "date": "2026-12-14",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 13.9288,
      "pb": 11.4011,
      "evEbitdaTTM": 161.4456
    },
    {
      "date": "2026-12-15",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 13.9288,
      "pb": 11.4011,
      "evEbitdaTTM": 161.4456
    },
    {
      "date": "2026-12-16",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 14.4375,
      "pb": 11.8175,
      "evEbitdaTTM": 167.3284
    },
    {
      "date": "2026-12-17",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 14.4375,
      "pb": 11.8175,
      "evEbitdaTTM": 167.3284
    },
    {
      "date": "2026-12-18",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 14.6945,
      "pb": 12.0279,
      "evEbitdaTTM": 170.2999
    },
    {
      "date": "2026-12-19",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 16.6468,
      "pb": 13.6258,
      "evEbitdaTTM": 192.8728
    },
    {
      "date": "2026-12-20",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 16.6879,
      "pb": 13.6595,
      "evEbitdaTTM": 193.3484
    },
    {
      "date": "2026-12-21",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 16.7497,
      "pb": 13.7101,
      "evEbitdaTTM": 194.0634
    },
    {
      "date": "2026-12-22",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 16.7497,
      "pb": 13.7101,
      "evEbitdaTTM": 194.0634
    },
    {
      "date": "2026-12-23",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 16.7497,
      "pb": 13.7101,
      "evEbitdaTTM": 194.0634
    },
    {
      "date": "2026-12-24",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 16.6913,
      "pb": 13.6623,
      "evEbitdaTTM": 193.3882
    },
    {
      "date": "2026-12-25",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.3365,
      "pb": 12.5533,
      "evEbitdaTTM": 177.7223
    },
    {
      "date": "2026-12-26",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.6394,
      "pb": 12.8013,
      "evEbitdaTTM": 181.2248
    },
    {
      "date": "2026-12-27",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.3562,
      "pb": 12.5695,
      "evEbitdaTTM": 177.9507
    },
    {
      "date": "2026-12-28",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.3562,
      "pb": 12.5695,
      "evEbitdaTTM": 177.9507
    },
    {
      "date": "2026-12-29",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.3562,
      "pb": 12.5695,
      "evEbitdaTTM": 177.9507
    },
    {
      "date": "2026-12-30",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.3562,
      "pb": 12.5695,
      "evEbitdaTTM": 177.9507
    },
    {
      "date": "2026-12-31",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.3856,
      "pb": 12.5935,
      "evEbitdaTTM": 178.2904
    },
    {
      "date": "2027-01-01",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.2251,
      "pb": 12.4621,
      "evEbitdaTTM": 176.4344
    },
    {
      "date": "2027-01-02",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.2251,
      "pb": 12.4621,
      "evEbitdaTTM": 176.4344
    },
    {
      "date": "2027-01-03",
      "roeTTM": -201.86,
      "roicTTM": -116.21999999999998,
      "psTTM": 15.0667,
      "pb": 12.3325,
      "evEbitdaTTM": 174.6036
    }
  ],
  "GEV": [
    {
      "date": "2026-09-02",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.7563,
      "pb": 23.3751,
      "evEbitdaTTM": 38.1368
    },
    {
      "date": "2026-09-03",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.7563,
      "pb": 23.3751,
      "evEbitdaTTM": 38.1368
    },
    {
      "date": "2026-09-04",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.7563,
      "pb": 23.3751,
      "evEbitdaTTM": 38.1368
    },
    {
      "date": "2026-09-05",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.7563,
      "pb": 23.3751,
      "evEbitdaTTM": 38.1368
    },
    {
      "date": "2026-09-06",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.0637,
      "pb": 20.9788,
      "evEbitdaTTM": 34.0773
    },
    {
      "date": "2026-09-07",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.0637,
      "pb": 20.9788,
      "evEbitdaTTM": 34.0773
    },
    {
      "date": "2026-09-08",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.0644,
      "pb": 20.9813,
      "evEbitdaTTM": 34.0815
    },
    {
      "date": "2026-09-09",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.0644,
      "pb": 20.9813,
      "evEbitdaTTM": 34.0815
    },
    {
      "date": "2026-09-10",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.0644,
      "pb": 20.9813,
      "evEbitdaTTM": 34.0815
    },
    {
      "date": "2026-09-11",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.0644,
      "pb": 20.9813,
      "evEbitdaTTM": 34.0815
    },
    {
      "date": "2026-09-12",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1631,
      "pb": 21.3225,
      "evEbitdaTTM": 34.6596
    },
    {
      "date": "2026-09-13",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1631,
      "pb": 21.3225,
      "evEbitdaTTM": 34.6596
    },
    {
      "date": "2026-09-14",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1631,
      "pb": 21.3225,
      "evEbitdaTTM": 34.6596
    },
    {
      "date": "2026-09-15",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1631,
      "pb": 21.3225,
      "evEbitdaTTM": 34.6596
    },
    {
      "date": "2026-09-16",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1631,
      "pb": 21.3225,
      "evEbitdaTTM": 34.6596
    },
    {
      "date": "2026-09-17",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.6318,
      "pb": 19.4847,
      "evEbitdaTTM": 31.546
    },
    {
      "date": "2026-09-18",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.6837,
      "pb": 19.664,
      "evEbitdaTTM": 31.8498
    },
    {
      "date": "2026-09-19",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.6837,
      "pb": 19.664,
      "evEbitdaTTM": 31.8498
    },
    {
      "date": "2026-09-20",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.054,
      "pb": 20.9452,
      "evEbitdaTTM": 34.0203
    },
    {
      "date": "2026-09-21",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.054,
      "pb": 20.9452,
      "evEbitdaTTM": 34.0203
    },
    {
      "date": "2026-09-22",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.054,
      "pb": 20.9452,
      "evEbitdaTTM": 34.0203
    },
    {
      "date": "2026-09-23",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.0919,
      "pb": 21.0764,
      "evEbitdaTTM": 34.2426
    },
    {
      "date": "2026-09-24",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.0919,
      "pb": 21.0764,
      "evEbitdaTTM": 34.2426
    },
    {
      "date": "2026-09-25",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.128,
      "pb": 21.2011,
      "evEbitdaTTM": 34.4539
    },
    {
      "date": "2026-09-26",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.128,
      "pb": 21.2011,
      "evEbitdaTTM": 34.4539
    },
    {
      "date": "2026-09-27",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1487,
      "pb": 21.2728,
      "evEbitdaTTM": 34.5754
    },
    {
      "date": "2026-09-28",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1654,
      "pb": 21.3305,
      "evEbitdaTTM": 34.6731
    },
    {
      "date": "2026-09-29",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1654,
      "pb": 21.3305,
      "evEbitdaTTM": 34.6731
    },
    {
      "date": "2026-09-30",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1654,
      "pb": 21.3305,
      "evEbitdaTTM": 34.6731
    },
    {
      "date": "2026-10-01",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1148,
      "pb": 21.1554,
      "evEbitdaTTM": 34.3765
    },
    {
      "date": "2026-10-02",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1967,
      "pb": 21.4388,
      "evEbitdaTTM": 34.8565
    },
    {
      "date": "2026-10-03",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.1194,
      "pb": 21.1715,
      "evEbitdaTTM": 34.4037
    },
    {
      "date": "2026-10-04",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.3654,
      "pb": 22.0226,
      "evEbitdaTTM": 35.8456
    },
    {
      "date": "2026-10-05",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.3654,
      "pb": 22.0226,
      "evEbitdaTTM": 35.8456
    },
    {
      "date": "2026-10-06",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.3654,
      "pb": 22.0226,
      "evEbitdaTTM": 35.8456
    },
    {
      "date": "2026-10-07",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.3738,
      "pb": 22.0515,
      "evEbitdaTTM": 35.8946
    },
    {
      "date": "2026-10-08",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.6262,
      "pb": 22.9249,
      "evEbitdaTTM": 37.3742
    },
    {
      "date": "2026-10-09",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.4194,
      "pb": 22.2095,
      "evEbitdaTTM": 36.1622
    },
    {
      "date": "2026-10-10",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.4194,
      "pb": 22.2095,
      "evEbitdaTTM": 36.1622
    },
    {
      "date": "2026-10-11",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.4686,
      "pb": 22.3796,
      "evEbitdaTTM": 36.4505
    },
    {
      "date": "2026-10-12",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.4686,
      "pb": 22.3796,
      "evEbitdaTTM": 36.4505
    },
    {
      "date": "2026-10-13",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.4686,
      "pb": 22.3796,
      "evEbitdaTTM": 36.4505
    },
    {
      "date": "2026-10-14",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.4176,
      "pb": 22.203,
      "evEbitdaTTM": 36.1512
    },
    {
      "date": "2026-10-15",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.4176,
      "pb": 22.203,
      "evEbitdaTTM": 36.1512
    },
    {
      "date": "2026-10-16",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 6.4642,
      "pb": 22.3643,
      "evEbitdaTTM": 36.4244
    },
    {
      "date": "2026-10-17",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.9646,
      "pb": 20.6358,
      "evEbitdaTTM": 33.4962
    },
    {
      "date": "2026-10-18",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.9646,
      "pb": 20.6358,
      "evEbitdaTTM": 33.4962
    },
    {
      "date": "2026-10-19",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.9308,
      "pb": 20.5191,
      "evEbitdaTTM": 33.2985
    },
    {
      "date": "2026-10-20",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.9308,
      "pb": 20.5191,
      "evEbitdaTTM": 33.2985
    },
    {
      "date": "2026-10-21",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.9308,
      "pb": 20.5191,
      "evEbitdaTTM": 33.2985
    },
    {
      "date": "2026-10-22",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.8487,
      "pb": 20.2348,
      "evEbitdaTTM": 32.817
    },
    {
      "date": "2026-10-23",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.9612,
      "pb": 20.6242,
      "evEbitdaTTM": 33.4766
    },
    {
      "date": "2026-10-24",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.3271,
      "pb": 18.4302,
      "evEbitdaTTM": 29.7597
    },
    {
      "date": "2026-10-25",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.3271,
      "pb": 18.4302,
      "evEbitdaTTM": 29.7597
    },
    {
      "date": "2026-10-26",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.3271,
      "pb": 18.4302,
      "evEbitdaTTM": 29.7597
    },
    {
      "date": "2026-10-27",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.2471,
      "pb": 18.1535,
      "evEbitdaTTM": 29.291
    },
    {
      "date": "2026-10-28",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.2471,
      "pb": 18.1535,
      "evEbitdaTTM": 29.291
    },
    {
      "date": "2026-10-29",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.5054,
      "pb": 19.0472,
      "evEbitdaTTM": 30.8049
    },
    {
      "date": "2026-10-30",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.7627,
      "pb": 19.9373,
      "evEbitdaTTM": 32.3128
    },
    {
      "date": "2026-10-31",
      "roeTTM": 83.39,
      "roicTTM": 74.29,
      "psTTM": 5.6529,
      "pb": 19.5575,
      "evEbitdaTTM": 31.6694
    },
    {
      "date": "2026-11-01",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 5.3692,
      "pb": 20.7753,
      "evEbitdaTTM": 27.4333
    },
    {
      "date": "2026-11-02",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 5.1556,
      "pb": 19.9489,
      "evEbitdaTTM": 26.2756
    },
    {
      "date": "2026-11-03",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 5.1556,
      "pb": 19.9489,
      "evEbitdaTTM": 26.2756
    },
    {
      "date": "2026-11-04",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 5.1556,
      "pb": 19.9489,
      "evEbitdaTTM": 26.2756
    },
    {
      "date": "2026-11-05",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 5.1819,
      "pb": 20.0508,
      "evEbitdaTTM": 26.4183
    },
    {
      "date": "2026-11-06",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 5.5182,
      "pb": 21.3518,
      "evEbitdaTTM": 28.2409
    },
    {
      "date": "2026-11-07",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 5.0051,
      "pb": 19.3666,
      "evEbitdaTTM": 25.4599
    },
    {
      "date": "2026-11-08",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.6306,
      "pb": 17.9174,
      "evEbitdaTTM": 23.4298
    },
    {
      "date": "2026-11-09",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.6522,
      "pb": 18.0012,
      "evEbitdaTTM": 23.5471
    },
    {
      "date": "2026-11-10",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.6522,
      "pb": 18.0012,
      "evEbitdaTTM": 23.5471
    },
    {
      "date": "2026-11-11",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.6522,
      "pb": 18.0012,
      "evEbitdaTTM": 23.5471
    },
    {
      "date": "2026-11-12",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.9842,
      "pb": 19.2855,
      "evEbitdaTTM": 25.3462
    },
    {
      "date": "2026-11-13",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.9842,
      "pb": 19.2855,
      "evEbitdaTTM": 25.3462
    },
    {
      "date": "2026-11-14",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8574,
      "pb": 18.7948,
      "evEbitdaTTM": 24.6589
    },
    {
      "date": "2026-11-15",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.919,
      "pb": 19.0332,
      "evEbitdaTTM": 24.9928
    },
    {
      "date": "2026-11-16",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8266,
      "pb": 18.676,
      "evEbitdaTTM": 24.4924
    },
    {
      "date": "2026-11-17",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8266,
      "pb": 18.676,
      "evEbitdaTTM": 24.4924
    },
    {
      "date": "2026-11-18",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8266,
      "pb": 18.676,
      "evEbitdaTTM": 24.4924
    },
    {
      "date": "2026-11-19",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.6871,
      "pb": 18.136,
      "evEbitdaTTM": 23.736
    },
    {
      "date": "2026-11-20",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.6409,
      "pb": 17.9572,
      "evEbitdaTTM": 23.4855
    },
    {
      "date": "2026-11-21",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.6409,
      "pb": 17.9572,
      "evEbitdaTTM": 23.4855
    },
    {
      "date": "2026-11-22",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.5451,
      "pb": 17.5865,
      "evEbitdaTTM": 22.9663
    },
    {
      "date": "2026-11-23",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.5451,
      "pb": 17.5865,
      "evEbitdaTTM": 22.9663
    },
    {
      "date": "2026-11-24",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.2028,
      "pb": 16.2622,
      "evEbitdaTTM": 21.1111
    },
    {
      "date": "2026-11-25",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.5477,
      "pb": 17.5965,
      "evEbitdaTTM": 22.9803
    },
    {
      "date": "2026-11-26",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.5477,
      "pb": 17.5965,
      "evEbitdaTTM": 22.9803
    },
    {
      "date": "2026-11-27",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.331,
      "pb": 16.758,
      "evEbitdaTTM": 21.8056
    },
    {
      "date": "2026-11-28",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.331,
      "pb": 16.758,
      "evEbitdaTTM": 21.8056
    },
    {
      "date": "2026-11-29",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.297,
      "pb": 16.6266,
      "evEbitdaTTM": 21.6216
    },
    {
      "date": "2026-11-30",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.4191,
      "pb": 17.0989,
      "evEbitdaTTM": 22.2832
    },
    {
      "date": "2026-12-01",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.4191,
      "pb": 17.0989,
      "evEbitdaTTM": 22.2832
    },
    {
      "date": "2026-12-02",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.4191,
      "pb": 17.0989,
      "evEbitdaTTM": 22.2832
    },
    {
      "date": "2026-12-03",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.6652,
      "pb": 18.0512,
      "evEbitdaTTM": 23.6171
    },
    {
      "date": "2026-12-04",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8242,
      "pb": 18.6665,
      "evEbitdaTTM": 24.4791
    },
    {
      "date": "2026-12-05",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.9237,
      "pb": 19.0515,
      "evEbitdaTTM": 25.0185
    },
    {
      "date": "2026-12-06",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 5.0566,
      "pb": 19.5657,
      "evEbitdaTTM": 25.7388
    },
    {
      "date": "2026-12-07",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.7187,
      "pb": 18.2583,
      "evEbitdaTTM": 23.9074
    },
    {
      "date": "2026-12-08",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.7187,
      "pb": 18.2583,
      "evEbitdaTTM": 23.9074
    },
    {
      "date": "2026-12-09",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.7187,
      "pb": 18.2583,
      "evEbitdaTTM": 23.9074
    },
    {
      "date": "2026-12-10",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.3957,
      "pb": 17.0084,
      "evEbitdaTTM": 22.1564
    },
    {
      "date": "2026-12-11",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.4445,
      "pb": 17.1975,
      "evEbitdaTTM": 22.4213
    },
    {
      "date": "2026-12-12",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.4562,
      "pb": 17.2426,
      "evEbitdaTTM": 22.4845
    },
    {
      "date": "2026-12-13",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.1573,
      "pb": 16.0862,
      "evEbitdaTTM": 20.8645
    },
    {
      "date": "2026-12-14",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.1163,
      "pb": 15.9274,
      "evEbitdaTTM": 20.642
    },
    {
      "date": "2026-12-15",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.1163,
      "pb": 15.9274,
      "evEbitdaTTM": 20.642
    },
    {
      "date": "2026-12-16",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.1163,
      "pb": 15.9274,
      "evEbitdaTTM": 20.642
    },
    {
      "date": "2026-12-17",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.2284,
      "pb": 16.3611,
      "evEbitdaTTM": 21.2495
    },
    {
      "date": "2026-12-18",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.2439,
      "pb": 16.421,
      "evEbitdaTTM": 21.3336
    },
    {
      "date": "2026-12-19",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.6099,
      "pb": 17.8374,
      "evEbitdaTTM": 23.3178
    },
    {
      "date": "2026-12-20",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8391,
      "pb": 18.7241,
      "evEbitdaTTM": 24.5599
    },
    {
      "date": "2026-12-21",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.914,
      "pb": 19.0139,
      "evEbitdaTTM": 24.9658
    },
    {
      "date": "2026-12-22",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.914,
      "pb": 19.0139,
      "evEbitdaTTM": 24.9658
    },
    {
      "date": "2026-12-23",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.914,
      "pb": 19.0139,
      "evEbitdaTTM": 24.9658
    },
    {
      "date": "2026-12-24",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.9411,
      "pb": 19.1187,
      "evEbitdaTTM": 25.1127
    },
    {
      "date": "2026-12-25",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.9411,
      "pb": 19.1187,
      "evEbitdaTTM": 25.1127
    },
    {
      "date": "2026-12-26",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.803,
      "pb": 18.5846,
      "evEbitdaTTM": 24.3644
    },
    {
      "date": "2026-12-27",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8904,
      "pb": 18.9227,
      "evEbitdaTTM": 24.8381
    },
    {
      "date": "2026-12-28",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8904,
      "pb": 18.9227,
      "evEbitdaTTM": 24.8381
    },
    {
      "date": "2026-12-29",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8904,
      "pb": 18.9227,
      "evEbitdaTTM": 24.8381
    },
    {
      "date": "2026-12-30",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8904,
      "pb": 18.9227,
      "evEbitdaTTM": 24.8381
    },
    {
      "date": "2026-12-31",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8904,
      "pb": 18.9227,
      "evEbitdaTTM": 24.8381
    },
    {
      "date": "2027-01-01",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.9045,
      "pb": 18.9774,
      "evEbitdaTTM": 24.9146
    },
    {
      "date": "2027-01-02",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.9045,
      "pb": 18.9774,
      "evEbitdaTTM": 24.9146
    },
    {
      "date": "2027-01-03",
      "roeTTM": 85.61,
      "roicTTM": 72.96000000000001,
      "psTTM": 4.8637,
      "pb": 18.8192,
      "evEbitdaTTM": 24.6931
    }
  ],
  "CEG": [
    {
      "date": "2026-09-02",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1572,
      "pb": 3.0874,
      "evEbitdaTTM": 20.5746
    },
    {
      "date": "2026-09-03",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1572,
      "pb": 3.0874,
      "evEbitdaTTM": 20.5746
    },
    {
      "date": "2026-09-04",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1572,
      "pb": 3.0874,
      "evEbitdaTTM": 20.5746
    },
    {
      "date": "2026-09-05",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1572,
      "pb": 3.0874,
      "evEbitdaTTM": 20.5746
    },
    {
      "date": "2026-09-06",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.2298,
      "pb": 3.1584,
      "evEbitdaTTM": 20.9553
    },
    {
      "date": "2026-09-07",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3874,
      "pb": 3.3125,
      "evEbitdaTTM": 21.7815
    },
    {
      "date": "2026-09-08",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3874,
      "pb": 3.3125,
      "evEbitdaTTM": 21.7815
    },
    {
      "date": "2026-09-09",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3874,
      "pb": 3.3125,
      "evEbitdaTTM": 21.7815
    },
    {
      "date": "2026-09-10",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3874,
      "pb": 3.3125,
      "evEbitdaTTM": 21.7815
    },
    {
      "date": "2026-09-11",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3301,
      "pb": 3.2565,
      "evEbitdaTTM": 21.4813
    },
    {
      "date": "2026-09-12",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.2264,
      "pb": 3.155,
      "evEbitdaTTM": 20.9375
    },
    {
      "date": "2026-09-13",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.2264,
      "pb": 3.155,
      "evEbitdaTTM": 20.9375
    },
    {
      "date": "2026-09-14",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.2264,
      "pb": 3.155,
      "evEbitdaTTM": 20.9375
    },
    {
      "date": "2026-09-15",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.2264,
      "pb": 3.155,
      "evEbitdaTTM": 20.9375
    },
    {
      "date": "2026-09-16",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.2264,
      "pb": 3.155,
      "evEbitdaTTM": 20.9375
    },
    {
      "date": "2026-09-17",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9977,
      "pb": 2.9315,
      "evEbitdaTTM": 19.7388
    },
    {
      "date": "2026-09-18",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9447,
      "pb": 2.8796,
      "evEbitdaTTM": 19.4608
    },
    {
      "date": "2026-09-19",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9447,
      "pb": 2.8796,
      "evEbitdaTTM": 19.4608
    },
    {
      "date": "2026-09-20",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9066,
      "pb": 2.8423,
      "evEbitdaTTM": 19.261
    },
    {
      "date": "2026-09-21",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.886,
      "pb": 2.8222,
      "evEbitdaTTM": 19.1532
    },
    {
      "date": "2026-09-22",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.886,
      "pb": 2.8222,
      "evEbitdaTTM": 19.1532
    },
    {
      "date": "2026-09-23",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9699,
      "pb": 2.9042,
      "evEbitdaTTM": 19.5927
    },
    {
      "date": "2026-09-24",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9699,
      "pb": 2.9042,
      "evEbitdaTTM": 19.5927
    },
    {
      "date": "2026-09-25",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9899,
      "pb": 2.9238,
      "evEbitdaTTM": 19.6978
    },
    {
      "date": "2026-09-26",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9643,
      "pb": 2.8988,
      "evEbitdaTTM": 19.5636
    },
    {
      "date": "2026-09-27",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9643,
      "pb": 2.8988,
      "evEbitdaTTM": 19.5636
    },
    {
      "date": "2026-09-28",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.983,
      "pb": 2.917,
      "evEbitdaTTM": 19.6616
    },
    {
      "date": "2026-09-29",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.983,
      "pb": 2.917,
      "evEbitdaTTM": 19.6616
    },
    {
      "date": "2026-09-30",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.983,
      "pb": 2.917,
      "evEbitdaTTM": 19.6616
    },
    {
      "date": "2026-10-01",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9978,
      "pb": 2.9316,
      "evEbitdaTTM": 19.7394
    },
    {
      "date": "2026-10-02",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8782,
      "pb": 2.8146,
      "evEbitdaTTM": 19.1122
    },
    {
      "date": "2026-10-03",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9337,
      "pb": 2.8689,
      "evEbitdaTTM": 19.4032
    },
    {
      "date": "2026-10-04",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9175,
      "pb": 2.853,
      "evEbitdaTTM": 19.3183
    },
    {
      "date": "2026-10-05",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9175,
      "pb": 2.853,
      "evEbitdaTTM": 19.3183
    },
    {
      "date": "2026-10-06",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9175,
      "pb": 2.853,
      "evEbitdaTTM": 19.3183
    },
    {
      "date": "2026-10-07",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.0323,
      "pb": 2.9652,
      "evEbitdaTTM": 19.92
    },
    {
      "date": "2026-10-08",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.4037,
      "pb": 3.3285,
      "evEbitdaTTM": 21.867
    },
    {
      "date": "2026-10-09",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3945,
      "pb": 3.3195,
      "evEbitdaTTM": 21.8189
    },
    {
      "date": "2026-10-10",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3945,
      "pb": 3.3195,
      "evEbitdaTTM": 21.8189
    },
    {
      "date": "2026-10-11",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3773,
      "pb": 3.3026,
      "evEbitdaTTM": 21.7287
    },
    {
      "date": "2026-10-12",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3773,
      "pb": 3.3026,
      "evEbitdaTTM": 21.7287
    },
    {
      "date": "2026-10-13",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3773,
      "pb": 3.3026,
      "evEbitdaTTM": 21.7287
    },
    {
      "date": "2026-10-14",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3299,
      "pb": 3.2563,
      "evEbitdaTTM": 21.4804
    },
    {
      "date": "2026-10-15",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.3299,
      "pb": 3.2563,
      "evEbitdaTTM": 21.4804
    },
    {
      "date": "2026-10-16",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1674,
      "pb": 3.0973,
      "evEbitdaTTM": 20.628
    },
    {
      "date": "2026-10-17",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1159,
      "pb": 3.047,
      "evEbitdaTTM": 20.3583
    },
    {
      "date": "2026-10-18",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1159,
      "pb": 3.047,
      "evEbitdaTTM": 20.3583
    },
    {
      "date": "2026-10-19",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.0748,
      "pb": 3.0068,
      "evEbitdaTTM": 20.1427
    },
    {
      "date": "2026-10-20",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.0748,
      "pb": 3.0068,
      "evEbitdaTTM": 20.1427
    },
    {
      "date": "2026-10-21",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.0748,
      "pb": 3.0068,
      "evEbitdaTTM": 20.1427
    },
    {
      "date": "2026-10-22",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9328,
      "pb": 2.868,
      "evEbitdaTTM": 19.3985
    },
    {
      "date": "2026-10-23",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.0676,
      "pb": 2.9998,
      "evEbitdaTTM": 20.1053
    },
    {
      "date": "2026-10-24",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8917,
      "pb": 2.8277,
      "evEbitdaTTM": 19.1829
    },
    {
      "date": "2026-10-25",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8717,
      "pb": 2.8082,
      "evEbitdaTTM": 19.0783
    },
    {
      "date": "2026-10-26",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8717,
      "pb": 2.8082,
      "evEbitdaTTM": 19.0783
    },
    {
      "date": "2026-10-27",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8717,
      "pb": 2.8082,
      "evEbitdaTTM": 19.0783
    },
    {
      "date": "2026-10-28",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8607,
      "pb": 2.7975,
      "evEbitdaTTM": 19.0207
    },
    {
      "date": "2026-10-29",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9344,
      "pb": 2.8695,
      "evEbitdaTTM": 19.4068
    },
    {
      "date": "2026-10-30",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9344,
      "pb": 2.8695,
      "evEbitdaTTM": 19.4068
    },
    {
      "date": "2026-10-31",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9978,
      "pb": 2.9316,
      "evEbitdaTTM": 19.7394
    },
    {
      "date": "2026-11-01",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9978,
      "pb": 2.9316,
      "evEbitdaTTM": 19.7394
    },
    {
      "date": "2026-11-02",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9729,
      "pb": 2.9072,
      "evEbitdaTTM": 19.6087
    },
    {
      "date": "2026-11-03",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9729,
      "pb": 2.9072,
      "evEbitdaTTM": 19.6087
    },
    {
      "date": "2026-11-04",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9148,
      "pb": 2.8503,
      "evEbitdaTTM": 19.304
    },
    {
      "date": "2026-11-05",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9845,
      "pb": 2.9185,
      "evEbitdaTTM": 19.6693
    },
    {
      "date": "2026-11-06",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.7842,
      "pb": 2.7226,
      "evEbitdaTTM": 18.6192
    },
    {
      "date": "2026-11-07",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.7842,
      "pb": 2.7226,
      "evEbitdaTTM": 18.6192
    },
    {
      "date": "2026-11-08",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8321,
      "pb": 2.7695,
      "evEbitdaTTM": 18.8704
    },
    {
      "date": "2026-11-09",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8321,
      "pb": 2.7695,
      "evEbitdaTTM": 18.8704
    },
    {
      "date": "2026-11-10",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8321,
      "pb": 2.7695,
      "evEbitdaTTM": 18.8704
    },
    {
      "date": "2026-11-11",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1283,
      "pb": 3.0591,
      "evEbitdaTTM": 20.4231
    },
    {
      "date": "2026-11-12",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1283,
      "pb": 3.0591,
      "evEbitdaTTM": 20.4231
    },
    {
      "date": "2026-11-13",
      "roeTTM": 14.69,
      "roicTTM": 8.690000000000001,
      "psTTM": 3.1283,
      "pb": 3.0591,
      "evEbitdaTTM": 20.4231
    },
    {
      "date": "2026-11-14",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.9214,
      "pb": 3.0587,
      "evEbitdaTTM": 16.1973
    },
    {
      "date": "2026-11-15",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8986,
      "pb": 3.0349,
      "evEbitdaTTM": 16.0945
    },
    {
      "date": "2026-11-16",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8986,
      "pb": 3.0349,
      "evEbitdaTTM": 16.0945
    },
    {
      "date": "2026-11-17",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8986,
      "pb": 3.0349,
      "evEbitdaTTM": 16.0945
    },
    {
      "date": "2026-11-18",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8986,
      "pb": 3.0349,
      "evEbitdaTTM": 16.0945
    },
    {
      "date": "2026-11-19",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.7731,
      "pb": 2.9035,
      "evEbitdaTTM": 15.5278
    },
    {
      "date": "2026-11-20",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.718,
      "pb": 2.8458,
      "evEbitdaTTM": 15.2788
    },
    {
      "date": "2026-11-21",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.6072,
      "pb": 2.7298,
      "evEbitdaTTM": 14.7785
    },
    {
      "date": "2026-11-22",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4559,
      "pb": 2.5714,
      "evEbitdaTTM": 14.0955
    },
    {
      "date": "2026-11-23",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4559,
      "pb": 2.5714,
      "evEbitdaTTM": 14.0955
    },
    {
      "date": "2026-11-24",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4372,
      "pb": 2.5518,
      "evEbitdaTTM": 14.011
    },
    {
      "date": "2026-11-25",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.604,
      "pb": 2.7264,
      "evEbitdaTTM": 14.764
    },
    {
      "date": "2026-11-26",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.5328,
      "pb": 2.6519,
      "evEbitdaTTM": 14.4426
    },
    {
      "date": "2026-11-27",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4339,
      "pb": 2.5483,
      "evEbitdaTTM": 13.996
    },
    {
      "date": "2026-11-28",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4339,
      "pb": 2.5483,
      "evEbitdaTTM": 13.996
    },
    {
      "date": "2026-11-29",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4154,
      "pb": 2.5289,
      "evEbitdaTTM": 13.9122
    },
    {
      "date": "2026-11-30",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4443,
      "pb": 2.5592,
      "evEbitdaTTM": 14.043
    },
    {
      "date": "2026-12-01",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4443,
      "pb": 2.5592,
      "evEbitdaTTM": 14.043
    },
    {
      "date": "2026-12-02",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4443,
      "pb": 2.5592,
      "evEbitdaTTM": 14.043
    },
    {
      "date": "2026-12-03",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4607,
      "pb": 2.5764,
      "evEbitdaTTM": 14.1172
    },
    {
      "date": "2026-12-04",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.6017,
      "pb": 2.724,
      "evEbitdaTTM": 14.7537
    },
    {
      "date": "2026-12-05",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.6808,
      "pb": 2.8069,
      "evEbitdaTTM": 15.1112
    },
    {
      "date": "2026-12-06",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.5465,
      "pb": 2.6662,
      "evEbitdaTTM": 14.5043
    },
    {
      "date": "2026-12-07",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.5465,
      "pb": 2.6662,
      "evEbitdaTTM": 14.5043
    },
    {
      "date": "2026-12-08",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.5465,
      "pb": 2.6662,
      "evEbitdaTTM": 14.5043
    },
    {
      "date": "2026-12-09",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.497,
      "pb": 2.6144,
      "evEbitdaTTM": 14.2808
    },
    {
      "date": "2026-12-10",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4651,
      "pb": 2.581,
      "evEbitdaTTM": 14.1366
    },
    {
      "date": "2026-12-11",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4876,
      "pb": 2.6046,
      "evEbitdaTTM": 14.2386
    },
    {
      "date": "2026-12-12",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4876,
      "pb": 2.6046,
      "evEbitdaTTM": 14.2386
    },
    {
      "date": "2026-12-13",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.3936,
      "pb": 2.5061,
      "evEbitdaTTM": 13.814
    },
    {
      "date": "2026-12-14",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.3194,
      "pb": 2.4284,
      "evEbitdaTTM": 13.4788
    },
    {
      "date": "2026-12-15",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.3194,
      "pb": 2.4284,
      "evEbitdaTTM": 13.4788
    },
    {
      "date": "2026-12-16",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4197,
      "pb": 2.5334,
      "evEbitdaTTM": 13.9317
    },
    {
      "date": "2026-12-17",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4197,
      "pb": 2.5334,
      "evEbitdaTTM": 13.9317
    },
    {
      "date": "2026-12-18",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.4872,
      "pb": 2.6042,
      "evEbitdaTTM": 14.2368
    },
    {
      "date": "2026-12-19",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.587,
      "pb": 2.7086,
      "evEbitdaTTM": 14.6874
    },
    {
      "date": "2026-12-20",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8095,
      "pb": 2.9416,
      "evEbitdaTTM": 15.6921
    },
    {
      "date": "2026-12-21",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8095,
      "pb": 2.9416,
      "evEbitdaTTM": 15.6921
    },
    {
      "date": "2026-12-22",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8095,
      "pb": 2.9416,
      "evEbitdaTTM": 15.6921
    },
    {
      "date": "2026-12-23",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8095,
      "pb": 2.9416,
      "evEbitdaTTM": 15.6921
    },
    {
      "date": "2026-12-24",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.882,
      "pb": 3.0175,
      "evEbitdaTTM": 16.0194
    },
    {
      "date": "2026-12-25",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.882,
      "pb": 3.0175,
      "evEbitdaTTM": 16.0194
    },
    {
      "date": "2026-12-26",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8725,
      "pb": 3.0076,
      "evEbitdaTTM": 15.9767
    },
    {
      "date": "2026-12-27",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8812,
      "pb": 3.0167,
      "evEbitdaTTM": 16.0159
    },
    {
      "date": "2026-12-28",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8812,
      "pb": 3.0167,
      "evEbitdaTTM": 16.0159
    },
    {
      "date": "2026-12-29",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8812,
      "pb": 3.0167,
      "evEbitdaTTM": 16.0159
    },
    {
      "date": "2026-12-30",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8812,
      "pb": 3.0167,
      "evEbitdaTTM": 16.0159
    },
    {
      "date": "2026-12-31",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8237,
      "pb": 2.9565,
      "evEbitdaTTM": 15.7565
    },
    {
      "date": "2027-01-01",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8237,
      "pb": 2.9565,
      "evEbitdaTTM": 15.7565
    },
    {
      "date": "2027-01-02",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8237,
      "pb": 2.9565,
      "evEbitdaTTM": 15.7565
    },
    {
      "date": "2027-01-03",
      "roeTTM": 15.509999999999998,
      "roicTTM": 9.09,
      "psTTM": 2.8623,
      "pb": 2.9969,
      "evEbitdaTTM": 15.9308
    }
  ],
  "VST": [
    {
      "date": "2026-09-02",
      "roeTTM": 43.25,
      "roicTTM": 8.94,
      "psTTM": 2.6972,
      "pb": 8.8365,
      "evEbitdaTTM": 12.5844
    },
    {
      "date": "2026-09-03",
      "roeTTM": 43.25,
      "roicTTM": 8.94,
      "psTTM": 2.6972,
      "pb": 8.8365,
      "evEbitdaTTM": 12.5844
    },
    {
      "date": "2026-09-04",
      "roeTTM": 43.25,
      "roicTTM": 8.94,
      "psTTM": 2.6972,
      "pb": 8.8365,
      "evEbitdaTTM": 12.5844
    },
    {
      "date": "2026-09-05",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5497,
      "pb": 8.8299,
      "evEbitdaTTM": 12.5166
    },
    {
      "date": "2026-09-06",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5497,
      "pb": 8.8299,
      "evEbitdaTTM": 12.5166
    },
    {
      "date": "2026-09-07",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6395,
      "pb": 9.1409,
      "evEbitdaTTM": 12.8282
    },
    {
      "date": "2026-09-08",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6395,
      "pb": 9.1409,
      "evEbitdaTTM": 12.8282
    },
    {
      "date": "2026-09-09",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6395,
      "pb": 9.1409,
      "evEbitdaTTM": 12.8282
    },
    {
      "date": "2026-09-10",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6395,
      "pb": 9.1409,
      "evEbitdaTTM": 12.8282
    },
    {
      "date": "2026-09-11",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6713,
      "pb": 9.2511,
      "evEbitdaTTM": 12.9387
    },
    {
      "date": "2026-09-12",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6232,
      "pb": 9.0846,
      "evEbitdaTTM": 12.7718
    },
    {
      "date": "2026-09-13",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6232,
      "pb": 9.0846,
      "evEbitdaTTM": 12.7718
    },
    {
      "date": "2026-09-14",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6232,
      "pb": 9.0846,
      "evEbitdaTTM": 12.7718
    },
    {
      "date": "2026-09-15",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6232,
      "pb": 9.0846,
      "evEbitdaTTM": 12.7718
    },
    {
      "date": "2026-09-16",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6232,
      "pb": 9.0846,
      "evEbitdaTTM": 12.7718
    },
    {
      "date": "2026-09-17",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6232,
      "pb": 9.0846,
      "evEbitdaTTM": 12.7718
    },
    {
      "date": "2026-09-18",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6232,
      "pb": 9.0846,
      "evEbitdaTTM": 12.7718
    },
    {
      "date": "2026-09-19",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6232,
      "pb": 9.0846,
      "evEbitdaTTM": 12.7718
    },
    {
      "date": "2026-09-20",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6232,
      "pb": 9.0846,
      "evEbitdaTTM": 12.7718
    },
    {
      "date": "2026-09-21",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4869,
      "pb": 8.6125,
      "evEbitdaTTM": 12.2988
    },
    {
      "date": "2026-09-22",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4869,
      "pb": 8.6125,
      "evEbitdaTTM": 12.2988
    },
    {
      "date": "2026-09-23",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5137,
      "pb": 8.7053,
      "evEbitdaTTM": 12.3918
    },
    {
      "date": "2026-09-24",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5137,
      "pb": 8.7053,
      "evEbitdaTTM": 12.3918
    },
    {
      "date": "2026-09-25",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5097,
      "pb": 8.6916,
      "evEbitdaTTM": 12.3781
    },
    {
      "date": "2026-09-26",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4952,
      "pb": 8.6412,
      "evEbitdaTTM": 12.3276
    },
    {
      "date": "2026-09-27",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.477,
      "pb": 8.5782,
      "evEbitdaTTM": 12.2645
    },
    {
      "date": "2026-09-28",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.477,
      "pb": 8.5782,
      "evEbitdaTTM": 12.2645
    },
    {
      "date": "2026-09-29",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.477,
      "pb": 8.5782,
      "evEbitdaTTM": 12.2645
    },
    {
      "date": "2026-09-30",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.477,
      "pb": 8.5782,
      "evEbitdaTTM": 12.2645
    },
    {
      "date": "2026-10-01",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.53,
      "pb": 8.7619,
      "evEbitdaTTM": 12.4485
    },
    {
      "date": "2026-10-02",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4459,
      "pb": 8.4705,
      "evEbitdaTTM": 12.1565
    },
    {
      "date": "2026-10-03",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4459,
      "pb": 8.4705,
      "evEbitdaTTM": 12.1565
    },
    {
      "date": "2026-10-04",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4153,
      "pb": 8.3644,
      "evEbitdaTTM": 12.0502
    },
    {
      "date": "2026-10-05",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4153,
      "pb": 8.3644,
      "evEbitdaTTM": 12.0502
    },
    {
      "date": "2026-10-06",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4153,
      "pb": 8.3644,
      "evEbitdaTTM": 12.0502
    },
    {
      "date": "2026-10-07",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5137,
      "pb": 8.7055,
      "evEbitdaTTM": 12.392
    },
    {
      "date": "2026-10-08",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.7997,
      "pb": 9.6957,
      "evEbitdaTTM": 13.3841
    },
    {
      "date": "2026-10-09",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9504,
      "pb": 10.2178,
      "evEbitdaTTM": 13.9074
    },
    {
      "date": "2026-10-10",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.9504,
      "pb": 10.2178,
      "evEbitdaTTM": 13.9074
    },
    {
      "date": "2026-10-11",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8492,
      "pb": 9.8673,
      "evEbitdaTTM": 13.5561
    },
    {
      "date": "2026-10-12",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8548,
      "pb": 9.8866,
      "evEbitdaTTM": 13.5755
    },
    {
      "date": "2026-10-13",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8548,
      "pb": 9.8866,
      "evEbitdaTTM": 13.5755
    },
    {
      "date": "2026-10-14",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.7979,
      "pb": 9.6895,
      "evEbitdaTTM": 13.3779
    },
    {
      "date": "2026-10-15",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.7979,
      "pb": 9.6895,
      "evEbitdaTTM": 13.3779
    },
    {
      "date": "2026-10-16",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6788,
      "pb": 9.2771,
      "evEbitdaTTM": 12.9647
    },
    {
      "date": "2026-10-17",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.7184,
      "pb": 9.4143,
      "evEbitdaTTM": 13.1022
    },
    {
      "date": "2026-10-18",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.7184,
      "pb": 9.4143,
      "evEbitdaTTM": 13.1022
    },
    {
      "date": "2026-10-19",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6876,
      "pb": 9.3074,
      "evEbitdaTTM": 12.9951
    },
    {
      "date": "2026-10-20",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6876,
      "pb": 9.3074,
      "evEbitdaTTM": 12.9951
    },
    {
      "date": "2026-10-21",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.6876,
      "pb": 9.3074,
      "evEbitdaTTM": 12.9951
    },
    {
      "date": "2026-10-22",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.7079,
      "pb": 9.3778,
      "evEbitdaTTM": 13.0657
    },
    {
      "date": "2026-10-23",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.8033,
      "pb": 9.7082,
      "evEbitdaTTM": 13.3967
    },
    {
      "date": "2026-10-24",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5102,
      "pb": 8.6933,
      "evEbitdaTTM": 12.3798
    },
    {
      "date": "2026-10-25",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5115,
      "pb": 8.6977,
      "evEbitdaTTM": 12.3841
    },
    {
      "date": "2026-10-26",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5115,
      "pb": 8.6977,
      "evEbitdaTTM": 12.3841
    },
    {
      "date": "2026-10-27",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5115,
      "pb": 8.6977,
      "evEbitdaTTM": 12.3841
    },
    {
      "date": "2026-10-28",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5583,
      "pb": 8.8596,
      "evEbitdaTTM": 12.5464
    },
    {
      "date": "2026-10-29",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.636,
      "pb": 9.129,
      "evEbitdaTTM": 12.8164
    },
    {
      "date": "2026-10-30",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.636,
      "pb": 9.129,
      "evEbitdaTTM": 12.8164
    },
    {
      "date": "2026-10-31",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5697,
      "pb": 8.8994,
      "evEbitdaTTM": 12.5863
    },
    {
      "date": "2026-11-01",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5697,
      "pb": 8.8994,
      "evEbitdaTTM": 12.5863
    },
    {
      "date": "2026-11-02",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5007,
      "pb": 8.6604,
      "evEbitdaTTM": 12.3468
    },
    {
      "date": "2026-11-03",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.5007,
      "pb": 8.6604,
      "evEbitdaTTM": 12.3468
    },
    {
      "date": "2026-11-04",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4806,
      "pb": 8.5906,
      "evEbitdaTTM": 12.2768
    },
    {
      "date": "2026-11-05",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.4806,
      "pb": 8.5906,
      "evEbitdaTTM": 12.2768
    },
    {
      "date": "2026-11-06",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.1903,
      "pb": 7.5854,
      "evEbitdaTTM": 11.2697
    },
    {
      "date": "2026-11-07",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.1903,
      "pb": 7.5854,
      "evEbitdaTTM": 11.2697
    },
    {
      "date": "2026-11-08",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.1958,
      "pb": 7.6043,
      "evEbitdaTTM": 11.2886
    },
    {
      "date": "2026-11-09",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.1958,
      "pb": 7.6043,
      "evEbitdaTTM": 11.2886
    },
    {
      "date": "2026-11-10",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.2392,
      "pb": 7.7547,
      "evEbitdaTTM": 11.4393
    },
    {
      "date": "2026-11-11",
      "roeTTM": 41.5,
      "roicTTM": 8.690000000000001,
      "psTTM": 2.3887,
      "pb": 8.2723,
      "evEbitdaTTM": 11.9579
    },
    {
      "date": "2026-11-12",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1885,
      "pb": 7.0101,
      "evEbitdaTTM": 9.8108
    },
    {
      "date": "2026-11-13",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1885,
      "pb": 7.0101,
      "evEbitdaTTM": 9.8108
    },
    {
      "date": "2026-11-14",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.3064,
      "pb": 7.3877,
      "evEbitdaTTM": 10.1803
    },
    {
      "date": "2026-11-15",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.2568,
      "pb": 7.229,
      "evEbitdaTTM": 10.025
    },
    {
      "date": "2026-11-16",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.2568,
      "pb": 7.229,
      "evEbitdaTTM": 10.025
    },
    {
      "date": "2026-11-17",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.2568,
      "pb": 7.229,
      "evEbitdaTTM": 10.025
    },
    {
      "date": "2026-11-18",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.2568,
      "pb": 7.229,
      "evEbitdaTTM": 10.025
    },
    {
      "date": "2026-11-19",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1974,
      "pb": 7.0385,
      "evEbitdaTTM": 9.8386
    },
    {
      "date": "2026-11-20",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1974,
      "pb": 7.0385,
      "evEbitdaTTM": 9.8386
    },
    {
      "date": "2026-11-21",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1884,
      "pb": 7.0097,
      "evEbitdaTTM": 9.8104
    },
    {
      "date": "2026-11-22",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1062,
      "pb": 6.7466,
      "evEbitdaTTM": 9.553
    },
    {
      "date": "2026-11-23",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1062,
      "pb": 6.7466,
      "evEbitdaTTM": 9.553
    },
    {
      "date": "2026-11-24",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9365,
      "pb": 6.2029,
      "evEbitdaTTM": 9.021
    },
    {
      "date": "2026-11-25",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1033,
      "pb": 6.7373,
      "evEbitdaTTM": 9.5439
    },
    {
      "date": "2026-11-26",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.037,
      "pb": 6.5246,
      "evEbitdaTTM": 9.3358
    },
    {
      "date": "2026-11-27",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9595,
      "pb": 6.2766,
      "evEbitdaTTM": 9.0931
    },
    {
      "date": "2026-11-28",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9595,
      "pb": 6.2766,
      "evEbitdaTTM": 9.0931
    },
    {
      "date": "2026-11-29",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9595,
      "pb": 6.2766,
      "evEbitdaTTM": 9.0931
    },
    {
      "date": "2026-11-30",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9726,
      "pb": 6.3185,
      "evEbitdaTTM": 9.1341
    },
    {
      "date": "2026-12-01",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9726,
      "pb": 6.3185,
      "evEbitdaTTM": 9.1341
    },
    {
      "date": "2026-12-02",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.0274,
      "pb": 6.4941,
      "evEbitdaTTM": 9.306
    },
    {
      "date": "2026-12-03",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.0827,
      "pb": 6.6712,
      "evEbitdaTTM": 9.4793
    },
    {
      "date": "2026-12-04",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1277,
      "pb": 6.8153,
      "evEbitdaTTM": 9.6203
    },
    {
      "date": "2026-12-05",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1487,
      "pb": 6.8827,
      "evEbitdaTTM": 9.6861
    },
    {
      "date": "2026-12-06",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.0624,
      "pb": 6.6063,
      "evEbitdaTTM": 9.4157
    },
    {
      "date": "2026-12-07",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.0624,
      "pb": 6.6063,
      "evEbitdaTTM": 9.4157
    },
    {
      "date": "2026-12-08",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.0624,
      "pb": 6.6063,
      "evEbitdaTTM": 9.4157
    },
    {
      "date": "2026-12-09",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.0001,
      "pb": 6.4066,
      "evEbitdaTTM": 9.2203
    },
    {
      "date": "2026-12-10",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.972,
      "pb": 6.3166,
      "evEbitdaTTM": 9.1323
    },
    {
      "date": "2026-12-11",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9896,
      "pb": 6.373,
      "evEbitdaTTM": 9.1875
    },
    {
      "date": "2026-12-12",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9896,
      "pb": 6.373,
      "evEbitdaTTM": 9.1875
    },
    {
      "date": "2026-12-13",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9361,
      "pb": 6.2017,
      "evEbitdaTTM": 9.0198
    },
    {
      "date": "2026-12-14",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9361,
      "pb": 6.2017,
      "evEbitdaTTM": 9.0198
    },
    {
      "date": "2026-12-15",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9361,
      "pb": 6.2017,
      "evEbitdaTTM": 9.0198
    },
    {
      "date": "2026-12-16",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9878,
      "pb": 6.3671,
      "evEbitdaTTM": 9.1816
    },
    {
      "date": "2026-12-17",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 1.9878,
      "pb": 6.3671,
      "evEbitdaTTM": 9.1816
    },
    {
      "date": "2026-12-18",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.0465,
      "pb": 6.5552,
      "evEbitdaTTM": 9.3657
    },
    {
      "date": "2026-12-19",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1472,
      "pb": 6.8778,
      "evEbitdaTTM": 9.6814
    },
    {
      "date": "2026-12-20",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1936,
      "pb": 7.0265,
      "evEbitdaTTM": 9.8269
    },
    {
      "date": "2026-12-21",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1936,
      "pb": 7.0265,
      "evEbitdaTTM": 9.8269
    },
    {
      "date": "2026-12-22",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1936,
      "pb": 7.0265,
      "evEbitdaTTM": 9.8269
    },
    {
      "date": "2026-12-23",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.1936,
      "pb": 7.0265,
      "evEbitdaTTM": 9.8269
    },
    {
      "date": "2026-12-24",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.3197,
      "pb": 7.4303,
      "evEbitdaTTM": 10.2219
    },
    {
      "date": "2026-12-25",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.3282,
      "pb": 7.4576,
      "evEbitdaTTM": 10.2487
    },
    {
      "date": "2026-12-26",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.346,
      "pb": 7.5146,
      "evEbitdaTTM": 10.3044
    },
    {
      "date": "2026-12-27",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.346,
      "pb": 7.5146,
      "evEbitdaTTM": 10.3044
    },
    {
      "date": "2026-12-28",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.346,
      "pb": 7.5146,
      "evEbitdaTTM": 10.3044
    },
    {
      "date": "2026-12-29",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.346,
      "pb": 7.5146,
      "evEbitdaTTM": 10.3044
    },
    {
      "date": "2026-12-30",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.3097,
      "pb": 7.3984,
      "evEbitdaTTM": 10.1907
    },
    {
      "date": "2026-12-31",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.2954,
      "pb": 7.3524,
      "evEbitdaTTM": 10.1457
    },
    {
      "date": "2027-01-01",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.2449,
      "pb": 7.1906,
      "evEbitdaTTM": 9.9875
    },
    {
      "date": "2027-01-02",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.2449,
      "pb": 7.1906,
      "evEbitdaTTM": 9.9875
    },
    {
      "date": "2027-01-03",
      "roeTTM": 48.16,
      "roicTTM": 10.190000000000001,
      "psTTM": 2.208,
      "pb": 7.0725,
      "evEbitdaTTM": 9.8719
    }
  ],
  "ETN": [
    {
      "date": "2026-09-02",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.9037,
      "pb": 8.7518,
      "evEbitdaTTM": 30.612
    },
    {
      "date": "2026-09-03",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.9037,
      "pb": 8.7518,
      "evEbitdaTTM": 30.612
    },
    {
      "date": "2026-09-04",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.9037,
      "pb": 8.7518,
      "evEbitdaTTM": 30.612
    },
    {
      "date": "2026-09-05",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0244,
      "pb": 7.4483,
      "evEbitdaTTM": 26.5177
    },
    {
      "date": "2026-09-06",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0244,
      "pb": 7.4483,
      "evEbitdaTTM": 26.5177
    },
    {
      "date": "2026-09-07",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.3147,
      "pb": 7.8786,
      "evEbitdaTTM": 27.8694
    },
    {
      "date": "2026-09-08",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.3147,
      "pb": 7.8786,
      "evEbitdaTTM": 27.8694
    },
    {
      "date": "2026-09-09",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.3147,
      "pb": 7.8786,
      "evEbitdaTTM": 27.8694
    },
    {
      "date": "2026-09-10",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.3147,
      "pb": 7.8786,
      "evEbitdaTTM": 27.8694
    },
    {
      "date": "2026-09-11",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.3869,
      "pb": 7.9857,
      "evEbitdaTTM": 28.2056
    },
    {
      "date": "2026-09-12",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.4952,
      "pb": 8.1462,
      "evEbitdaTTM": 28.7097
    },
    {
      "date": "2026-09-13",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.4952,
      "pb": 8.1462,
      "evEbitdaTTM": 28.7097
    },
    {
      "date": "2026-09-14",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5025,
      "pb": 8.1571,
      "evEbitdaTTM": 28.7441
    },
    {
      "date": "2026-09-15",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5025,
      "pb": 8.1571,
      "evEbitdaTTM": 28.7441
    },
    {
      "date": "2026-09-16",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5025,
      "pb": 8.1571,
      "evEbitdaTTM": 28.7441
    },
    {
      "date": "2026-09-17",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0592,
      "pb": 7.4999,
      "evEbitdaTTM": 26.6798
    },
    {
      "date": "2026-09-18",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0592,
      "pb": 7.4999,
      "evEbitdaTTM": 26.6798
    },
    {
      "date": "2026-09-19",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0592,
      "pb": 7.4999,
      "evEbitdaTTM": 26.6798
    },
    {
      "date": "2026-09-20",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.4948,
      "pb": 8.1456,
      "evEbitdaTTM": 28.7079
    },
    {
      "date": "2026-09-21",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.4948,
      "pb": 8.1456,
      "evEbitdaTTM": 28.7079
    },
    {
      "date": "2026-09-22",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.4948,
      "pb": 8.1456,
      "evEbitdaTTM": 28.7079
    },
    {
      "date": "2026-09-23",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6063,
      "pb": 8.3109,
      "evEbitdaTTM": 29.2272
    },
    {
      "date": "2026-09-24",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6063,
      "pb": 8.3109,
      "evEbitdaTTM": 29.2272
    },
    {
      "date": "2026-09-25",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6848,
      "pb": 8.4273,
      "evEbitdaTTM": 29.5928
    },
    {
      "date": "2026-09-26",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6375,
      "pb": 8.3572,
      "evEbitdaTTM": 29.3727
    },
    {
      "date": "2026-09-27",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6756,
      "pb": 8.4137,
      "evEbitdaTTM": 29.55
    },
    {
      "date": "2026-09-28",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6915,
      "pb": 8.4373,
      "evEbitdaTTM": 29.6241
    },
    {
      "date": "2026-09-29",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6915,
      "pb": 8.4373,
      "evEbitdaTTM": 29.6241
    },
    {
      "date": "2026-09-30",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5057,
      "pb": 8.1618,
      "evEbitdaTTM": 28.7588
    },
    {
      "date": "2026-10-01",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5819,
      "pb": 8.2747,
      "evEbitdaTTM": 29.1136
    },
    {
      "date": "2026-10-02",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5745,
      "pb": 8.2637,
      "evEbitdaTTM": 29.079
    },
    {
      "date": "2026-10-03",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5564,
      "pb": 8.237,
      "evEbitdaTTM": 28.9949
    },
    {
      "date": "2026-10-04",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.7281,
      "pb": 8.4915,
      "evEbitdaTTM": 29.7946
    },
    {
      "date": "2026-10-05",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.7281,
      "pb": 8.4915,
      "evEbitdaTTM": 29.7946
    },
    {
      "date": "2026-10-06",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6415,
      "pb": 8.363,
      "evEbitdaTTM": 29.391
    },
    {
      "date": "2026-10-07",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6715,
      "pb": 8.4075,
      "evEbitdaTTM": 29.5307
    },
    {
      "date": "2026-10-08",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.6671,
      "pb": 8.401,
      "evEbitdaTTM": 29.5103
    },
    {
      "date": "2026-10-09",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5474,
      "pb": 8.2235,
      "evEbitdaTTM": 28.9528
    },
    {
      "date": "2026-10-10",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5474,
      "pb": 8.2235,
      "evEbitdaTTM": 28.9528
    },
    {
      "date": "2026-10-11",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.4818,
      "pb": 8.1264,
      "evEbitdaTTM": 28.6477
    },
    {
      "date": "2026-10-12",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5579,
      "pb": 8.2392,
      "evEbitdaTTM": 29.0019
    },
    {
      "date": "2026-10-13",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5579,
      "pb": 8.2392,
      "evEbitdaTTM": 29.0019
    },
    {
      "date": "2026-10-14",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5406,
      "pb": 8.2135,
      "evEbitdaTTM": 28.9212
    },
    {
      "date": "2026-10-15",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.5406,
      "pb": 8.2135,
      "evEbitdaTTM": 28.9212
    },
    {
      "date": "2026-10-16",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.4198,
      "pb": 8.0345,
      "evEbitdaTTM": 28.3589
    },
    {
      "date": "2026-10-17",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0631,
      "pb": 7.5057,
      "evEbitdaTTM": 26.6979
    },
    {
      "date": "2026-10-18",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0631,
      "pb": 7.5057,
      "evEbitdaTTM": 26.6979
    },
    {
      "date": "2026-10-19",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0612,
      "pb": 7.5028,
      "evEbitdaTTM": 26.6888
    },
    {
      "date": "2026-10-20",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0612,
      "pb": 7.5028,
      "evEbitdaTTM": 26.6888
    },
    {
      "date": "2026-10-21",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0612,
      "pb": 7.5028,
      "evEbitdaTTM": 26.6888
    },
    {
      "date": "2026-10-22",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.9462,
      "pb": 7.3323,
      "evEbitdaTTM": 26.1533
    },
    {
      "date": "2026-10-23",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0603,
      "pb": 7.5014,
      "evEbitdaTTM": 26.6846
    },
    {
      "date": "2026-10-24",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.8192,
      "pb": 7.1441,
      "evEbitdaTTM": 25.5621
    },
    {
      "date": "2026-10-25",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.7547,
      "pb": 7.0485,
      "evEbitdaTTM": 25.2617
    },
    {
      "date": "2026-10-26",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.7547,
      "pb": 7.0485,
      "evEbitdaTTM": 25.2617
    },
    {
      "date": "2026-10-27",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.736,
      "pb": 7.0207,
      "evEbitdaTTM": 25.1745
    },
    {
      "date": "2026-10-28",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.8551,
      "pb": 7.1973,
      "evEbitdaTTM": 25.7293
    },
    {
      "date": "2026-10-29",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.9669,
      "pb": 7.363,
      "evEbitdaTTM": 26.2497
    },
    {
      "date": "2026-10-30",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0878,
      "pb": 7.5423,
      "evEbitdaTTM": 26.8129
    },
    {
      "date": "2026-10-31",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.1242,
      "pb": 7.5962,
      "evEbitdaTTM": 26.9822
    },
    {
      "date": "2026-11-01",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.9222,
      "pb": 7.2967,
      "evEbitdaTTM": 26.0416
    },
    {
      "date": "2026-11-02",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.7859,
      "pb": 7.0947,
      "evEbitdaTTM": 25.407
    },
    {
      "date": "2026-11-03",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.7859,
      "pb": 7.0947,
      "evEbitdaTTM": 25.407
    },
    {
      "date": "2026-11-04",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.8723,
      "pb": 7.2228,
      "evEbitdaTTM": 25.8094
    },
    {
      "date": "2026-11-05",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 5.0962,
      "pb": 7.5547,
      "evEbitdaTTM": 26.8518
    },
    {
      "date": "2026-11-06",
      "roeTTM": 19.59,
      "roicTTM": 10.9,
      "psTTM": 4.5994,
      "pb": 6.8183,
      "evEbitdaTTM": 24.5387
    },
    {
      "date": "2026-11-07",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.2888,
      "pb": 6.5395,
      "evEbitdaTTM": 22.7801
    },
    {
      "date": "2026-11-08",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.9722,
      "pb": 6.0568,
      "evEbitdaTTM": 21.3087
    },
    {
      "date": "2026-11-09",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.1508,
      "pb": 6.3291,
      "evEbitdaTTM": 22.1387
    },
    {
      "date": "2026-11-10",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.1508,
      "pb": 6.3291,
      "evEbitdaTTM": 22.1387
    },
    {
      "date": "2026-11-11",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.3797,
      "pb": 6.6781,
      "evEbitdaTTM": 23.2027
    },
    {
      "date": "2026-11-12",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.3026,
      "pb": 6.5606,
      "evEbitdaTTM": 22.8444
    },
    {
      "date": "2026-11-13",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.3026,
      "pb": 6.5606,
      "evEbitdaTTM": 22.8444
    },
    {
      "date": "2026-11-14",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.3292,
      "pb": 6.6011,
      "evEbitdaTTM": 22.9681
    },
    {
      "date": "2026-11-15",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.24,
      "pb": 6.4652,
      "evEbitdaTTM": 22.5537
    },
    {
      "date": "2026-11-16",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.2874,
      "pb": 6.5374,
      "evEbitdaTTM": 22.7738
    },
    {
      "date": "2026-11-17",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.2874,
      "pb": 6.5374,
      "evEbitdaTTM": 22.7738
    },
    {
      "date": "2026-11-18",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.1488,
      "pb": 6.3261,
      "evEbitdaTTM": 22.1296
    },
    {
      "date": "2026-11-19",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0532,
      "pb": 6.1803,
      "evEbitdaTTM": 21.6853
    },
    {
      "date": "2026-11-20",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0948,
      "pb": 6.2437,
      "evEbitdaTTM": 21.8784
    },
    {
      "date": "2026-11-21",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.1282,
      "pb": 6.2947,
      "evEbitdaTTM": 22.0339
    },
    {
      "date": "2026-11-22",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.864,
      "pb": 5.8918,
      "evEbitdaTTM": 20.8057
    },
    {
      "date": "2026-11-23",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.864,
      "pb": 5.8918,
      "evEbitdaTTM": 20.8057
    },
    {
      "date": "2026-11-24",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.7816,
      "pb": 5.7662,
      "evEbitdaTTM": 20.4229
    },
    {
      "date": "2026-11-25",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0728,
      "pb": 6.2101,
      "evEbitdaTTM": 21.7762
    },
    {
      "date": "2026-11-26",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.8654,
      "pb": 5.894,
      "evEbitdaTTM": 20.8124
    },
    {
      "date": "2026-11-27",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.8781,
      "pb": 5.9133,
      "evEbitdaTTM": 20.8712
    },
    {
      "date": "2026-11-28",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.8781,
      "pb": 5.9133,
      "evEbitdaTTM": 20.8712
    },
    {
      "date": "2026-11-29",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.8603,
      "pb": 5.8862,
      "evEbitdaTTM": 20.7887
    },
    {
      "date": "2026-11-30",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.9589,
      "pb": 6.0364,
      "evEbitdaTTM": 21.2466
    },
    {
      "date": "2026-12-01",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.9589,
      "pb": 6.0364,
      "evEbitdaTTM": 21.2466
    },
    {
      "date": "2026-12-02",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0219,
      "pb": 6.1325,
      "evEbitdaTTM": 21.5396
    },
    {
      "date": "2026-12-03",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.1922,
      "pb": 6.3922,
      "evEbitdaTTM": 22.3312
    },
    {
      "date": "2026-12-04",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.2707,
      "pb": 6.5119,
      "evEbitdaTTM": 22.6962
    },
    {
      "date": "2026-12-05",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.3697,
      "pb": 6.6628,
      "evEbitdaTTM": 23.1561
    },
    {
      "date": "2026-12-06",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.2003,
      "pb": 6.4046,
      "evEbitdaTTM": 22.369
    },
    {
      "date": "2026-12-07",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.1636,
      "pb": 6.3487,
      "evEbitdaTTM": 22.1985
    },
    {
      "date": "2026-12-08",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.1636,
      "pb": 6.3487,
      "evEbitdaTTM": 22.1985
    },
    {
      "date": "2026-12-09",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0302,
      "pb": 6.1451,
      "evEbitdaTTM": 21.578
    },
    {
      "date": "2026-12-10",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.899,
      "pb": 5.9452,
      "evEbitdaTTM": 20.9685
    },
    {
      "date": "2026-12-11",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0339,
      "pb": 6.1509,
      "evEbitdaTTM": 21.5955
    },
    {
      "date": "2026-12-12",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0295,
      "pb": 6.1441,
      "evEbitdaTTM": 21.5749
    },
    {
      "date": "2026-12-13",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.9083,
      "pb": 5.9594,
      "evEbitdaTTM": 21.0117
    },
    {
      "date": "2026-12-14",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.8914,
      "pb": 5.9336,
      "evEbitdaTTM": 20.9333
    },
    {
      "date": "2026-12-15",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.8914,
      "pb": 5.9336,
      "evEbitdaTTM": 20.9333
    },
    {
      "date": "2026-12-16",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.953,
      "pb": 6.0275,
      "evEbitdaTTM": 21.2195
    },
    {
      "date": "2026-12-17",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.7833,
      "pb": 5.7687,
      "evEbitdaTTM": 20.4305
    },
    {
      "date": "2026-12-18",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 3.7347,
      "pb": 5.6946,
      "evEbitdaTTM": 20.2046
    },
    {
      "date": "2026-12-19",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.028,
      "pb": 6.1419,
      "evEbitdaTTM": 21.5681
    },
    {
      "date": "2026-12-20",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0683,
      "pb": 6.2033,
      "evEbitdaTTM": 21.7553
    },
    {
      "date": "2026-12-21",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0733,
      "pb": 6.2109,
      "evEbitdaTTM": 21.7785
    },
    {
      "date": "2026-12-22",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0733,
      "pb": 6.2109,
      "evEbitdaTTM": 21.7785
    },
    {
      "date": "2026-12-23",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0733,
      "pb": 6.2109,
      "evEbitdaTTM": 21.7785
    },
    {
      "date": "2026-12-24",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0939,
      "pb": 6.2424,
      "evEbitdaTTM": 21.8744
    },
    {
      "date": "2026-12-25",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0016,
      "pb": 6.1016,
      "evEbitdaTTM": 21.4453
    },
    {
      "date": "2026-12-26",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.08,
      "pb": 6.2211,
      "evEbitdaTTM": 21.8095
    },
    {
      "date": "2026-12-27",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0725,
      "pb": 6.2098,
      "evEbitdaTTM": 21.7751
    },
    {
      "date": "2026-12-28",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0725,
      "pb": 6.2098,
      "evEbitdaTTM": 21.7751
    },
    {
      "date": "2026-12-29",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0725,
      "pb": 6.2098,
      "evEbitdaTTM": 21.7751
    },
    {
      "date": "2026-12-30",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0725,
      "pb": 6.2098,
      "evEbitdaTTM": 21.7751
    },
    {
      "date": "2026-12-31",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0821,
      "pb": 6.2244,
      "evEbitdaTTM": 21.8197
    },
    {
      "date": "2027-01-01",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0468,
      "pb": 6.1705,
      "evEbitdaTTM": 21.6554
    },
    {
      "date": "2027-01-02",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0468,
      "pb": 6.1705,
      "evEbitdaTTM": 21.6554
    },
    {
      "date": "2027-01-03",
      "roeTTM": 19.400000000000002,
      "roicTTM": 10.25,
      "psTTM": 4.0223,
      "pb": 6.1331,
      "evEbitdaTTM": 21.5413
    }
  ],
  "PWR": [
    {
      "date": "2026-09-02",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.095,
      "pb": 10.5668,
      "evEbitdaTTM": 40.99
    },
    {
      "date": "2026-09-03",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.095,
      "pb": 10.5668,
      "evEbitdaTTM": 40.99
    },
    {
      "date": "2026-09-04",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.095,
      "pb": 10.5668,
      "evEbitdaTTM": 40.99
    },
    {
      "date": "2026-09-05",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.779,
      "pb": 9.4877,
      "evEbitdaTTM": 37.022
    },
    {
      "date": "2026-09-06",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.779,
      "pb": 9.4877,
      "evEbitdaTTM": 37.022
    },
    {
      "date": "2026-09-07",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8529,
      "pb": 9.7402,
      "evEbitdaTTM": 37.9506
    },
    {
      "date": "2026-09-08",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8529,
      "pb": 9.7402,
      "evEbitdaTTM": 37.9506
    },
    {
      "date": "2026-09-09",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8529,
      "pb": 9.7402,
      "evEbitdaTTM": 37.9506
    },
    {
      "date": "2026-09-10",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8529,
      "pb": 9.7402,
      "evEbitdaTTM": 37.9506
    },
    {
      "date": "2026-09-11",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9282,
      "pb": 9.9971,
      "evEbitdaTTM": 38.895
    },
    {
      "date": "2026-09-12",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9238,
      "pb": 9.9823,
      "evEbitdaTTM": 38.8408
    },
    {
      "date": "2026-09-13",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9238,
      "pb": 9.9823,
      "evEbitdaTTM": 38.8408
    },
    {
      "date": "2026-09-14",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9725,
      "pb": 10.1485,
      "evEbitdaTTM": 39.4517
    },
    {
      "date": "2026-09-15",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9725,
      "pb": 10.1485,
      "evEbitdaTTM": 39.4517
    },
    {
      "date": "2026-09-16",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8501,
      "pb": 9.7306,
      "evEbitdaTTM": 37.9151
    },
    {
      "date": "2026-09-17",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.7941,
      "pb": 9.5393,
      "evEbitdaTTM": 37.2116
    },
    {
      "date": "2026-09-18",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.863,
      "pb": 9.7746,
      "evEbitdaTTM": 38.0771
    },
    {
      "date": "2026-09-19",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.863,
      "pb": 9.7746,
      "evEbitdaTTM": 38.0771
    },
    {
      "date": "2026-09-20",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.863,
      "pb": 9.7746,
      "evEbitdaTTM": 38.0771
    },
    {
      "date": "2026-09-21",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9091,
      "pb": 9.9321,
      "evEbitdaTTM": 38.6561
    },
    {
      "date": "2026-09-22",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9091,
      "pb": 9.9321,
      "evEbitdaTTM": 38.6561
    },
    {
      "date": "2026-09-23",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8955,
      "pb": 9.8857,
      "evEbitdaTTM": 38.4855
    },
    {
      "date": "2026-09-24",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8955,
      "pb": 9.8857,
      "evEbitdaTTM": 38.4855
    },
    {
      "date": "2026-09-25",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9263,
      "pb": 9.9909,
      "evEbitdaTTM": 38.8724
    },
    {
      "date": "2026-09-26",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8891,
      "pb": 9.8637,
      "evEbitdaTTM": 38.4046
    },
    {
      "date": "2026-09-27",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9751,
      "pb": 10.1575,
      "evEbitdaTTM": 39.4849
    },
    {
      "date": "2026-09-28",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9659,
      "pb": 10.1259,
      "evEbitdaTTM": 39.3685
    },
    {
      "date": "2026-09-29",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9659,
      "pb": 10.1259,
      "evEbitdaTTM": 39.3685
    },
    {
      "date": "2026-09-30",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9812,
      "pb": 10.1783,
      "evEbitdaTTM": 39.5612
    },
    {
      "date": "2026-10-01",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.0018,
      "pb": 10.2486,
      "evEbitdaTTM": 39.8199
    },
    {
      "date": "2026-10-02",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9456,
      "pb": 10.0566,
      "evEbitdaTTM": 39.1138
    },
    {
      "date": "2026-10-03",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9342,
      "pb": 10.0178,
      "evEbitdaTTM": 38.9714
    },
    {
      "date": "2026-10-04",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.114,
      "pb": 10.6314,
      "evEbitdaTTM": 41.2275
    },
    {
      "date": "2026-10-05",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.114,
      "pb": 10.6314,
      "evEbitdaTTM": 41.2275
    },
    {
      "date": "2026-10-06",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.0912,
      "pb": 10.5537,
      "evEbitdaTTM": 40.9418
    },
    {
      "date": "2026-10-07",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.0694,
      "pb": 10.4793,
      "evEbitdaTTM": 40.668
    },
    {
      "date": "2026-10-08",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.215,
      "pb": 10.9763,
      "evEbitdaTTM": 42.4957
    },
    {
      "date": "2026-10-09",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.2323,
      "pb": 11.0356,
      "evEbitdaTTM": 42.7136
    },
    {
      "date": "2026-10-10",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.2323,
      "pb": 11.0356,
      "evEbitdaTTM": 42.7136
    },
    {
      "date": "2026-10-11",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.143,
      "pb": 10.7306,
      "evEbitdaTTM": 41.5923
    },
    {
      "date": "2026-10-12",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.2254,
      "pb": 11.012,
      "evEbitdaTTM": 42.627
    },
    {
      "date": "2026-10-13",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.2254,
      "pb": 11.012,
      "evEbitdaTTM": 42.627
    },
    {
      "date": "2026-10-14",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.2199,
      "pb": 10.9932,
      "evEbitdaTTM": 42.5576
    },
    {
      "date": "2026-10-15",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.2199,
      "pb": 10.9932,
      "evEbitdaTTM": 42.5576
    },
    {
      "date": "2026-10-16",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.1117,
      "pb": 10.6238,
      "evEbitdaTTM": 41.1994
    },
    {
      "date": "2026-10-17",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8763,
      "pb": 9.82,
      "evEbitdaTTM": 38.2437
    },
    {
      "date": "2026-10-18",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8763,
      "pb": 9.82,
      "evEbitdaTTM": 38.2437
    },
    {
      "date": "2026-10-19",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.887,
      "pb": 9.8565,
      "evEbitdaTTM": 38.3779
    },
    {
      "date": "2026-10-20",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.887,
      "pb": 9.8565,
      "evEbitdaTTM": 38.3779
    },
    {
      "date": "2026-10-21",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.887,
      "pb": 9.8565,
      "evEbitdaTTM": 38.3779
    },
    {
      "date": "2026-10-22",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.6984,
      "pb": 9.2125,
      "evEbitdaTTM": 36.0102
    },
    {
      "date": "2026-10-23",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.7714,
      "pb": 9.4618,
      "evEbitdaTTM": 36.9268
    },
    {
      "date": "2026-10-24",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.6208,
      "pb": 8.9477,
      "evEbitdaTTM": 35.0364
    },
    {
      "date": "2026-10-25",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.4529,
      "pb": 8.3745,
      "evEbitdaTTM": 32.9287
    },
    {
      "date": "2026-10-26",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.4529,
      "pb": 8.3745,
      "evEbitdaTTM": 32.9287
    },
    {
      "date": "2026-10-27",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.4966,
      "pb": 8.5238,
      "evEbitdaTTM": 33.4779
    },
    {
      "date": "2026-10-28",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.531,
      "pb": 8.6411,
      "evEbitdaTTM": 33.9092
    },
    {
      "date": "2026-10-29",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.6158,
      "pb": 8.9308,
      "evEbitdaTTM": 34.9743
    },
    {
      "date": "2026-10-30",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.6853,
      "pb": 9.1681,
      "evEbitdaTTM": 35.8467
    },
    {
      "date": "2026-10-31",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9111,
      "pb": 9.9388,
      "evEbitdaTTM": 38.6808
    },
    {
      "date": "2026-11-01",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.9074,
      "pb": 9.9262,
      "evEbitdaTTM": 38.6343
    },
    {
      "date": "2026-11-02",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8361,
      "pb": 9.6828,
      "evEbitdaTTM": 37.7396
    },
    {
      "date": "2026-11-03",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8361,
      "pb": 9.6828,
      "evEbitdaTTM": 37.7396
    },
    {
      "date": "2026-11-04",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8424,
      "pb": 9.7043,
      "evEbitdaTTM": 37.8186
    },
    {
      "date": "2026-11-05",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.8445,
      "pb": 9.7114,
      "evEbitdaTTM": 37.8445
    },
    {
      "date": "2026-11-06",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 3.0085,
      "pb": 10.2714,
      "evEbitdaTTM": 39.9036
    },
    {
      "date": "2026-11-07",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.6579,
      "pb": 9.0745,
      "evEbitdaTTM": 35.5025
    },
    {
      "date": "2026-11-08",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.3311,
      "pb": 7.9585,
      "evEbitdaTTM": 31.3992
    },
    {
      "date": "2026-11-09",
      "roeTTM": 14.74,
      "roicTTM": 8.9,
      "psTTM": 2.4769,
      "pb": 8.4563,
      "evEbitdaTTM": 33.2296
    },
    {
      "date": "2026-11-10",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.1857,
      "pb": 7.7358,
      "evEbitdaTTM": 27.0494
    },
    {
      "date": "2026-11-11",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.1857,
      "pb": 7.7358,
      "evEbitdaTTM": 27.0494
    },
    {
      "date": "2026-11-12",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3901,
      "pb": 8.4592,
      "evEbitdaTTM": 29.4415
    },
    {
      "date": "2026-11-13",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3901,
      "pb": 8.4592,
      "evEbitdaTTM": 29.4415
    },
    {
      "date": "2026-11-14",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4566,
      "pb": 8.6946,
      "evEbitdaTTM": 30.22
    },
    {
      "date": "2026-11-15",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4494,
      "pb": 8.6691,
      "evEbitdaTTM": 30.1358
    },
    {
      "date": "2026-11-16",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4326,
      "pb": 8.6098,
      "evEbitdaTTM": 29.9395
    },
    {
      "date": "2026-11-17",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4326,
      "pb": 8.6098,
      "evEbitdaTTM": 29.9395
    },
    {
      "date": "2026-11-18",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4326,
      "pb": 8.6098,
      "evEbitdaTTM": 29.9395
    },
    {
      "date": "2026-11-19",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3675,
      "pb": 8.3794,
      "evEbitdaTTM": 29.1776
    },
    {
      "date": "2026-11-20",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4186,
      "pb": 8.56,
      "evEbitdaTTM": 29.775
    },
    {
      "date": "2026-11-21",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.435,
      "pb": 8.6182,
      "evEbitdaTTM": 29.9674
    },
    {
      "date": "2026-11-22",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3737,
      "pb": 8.4012,
      "evEbitdaTTM": 29.25
    },
    {
      "date": "2026-11-23",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3737,
      "pb": 8.4012,
      "evEbitdaTTM": 29.25
    },
    {
      "date": "2026-11-24",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.2589,
      "pb": 7.9951,
      "evEbitdaTTM": 27.9068
    },
    {
      "date": "2026-11-25",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.2589,
      "pb": 7.9951,
      "evEbitdaTTM": 27.9068
    },
    {
      "date": "2026-11-26",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4609,
      "pb": 8.7097,
      "evEbitdaTTM": 30.2701
    },
    {
      "date": "2026-11-27",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3826,
      "pb": 8.4329,
      "evEbitdaTTM": 29.3545
    },
    {
      "date": "2026-11-28",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3826,
      "pb": 8.4329,
      "evEbitdaTTM": 29.3545
    },
    {
      "date": "2026-11-29",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.285,
      "pb": 8.0872,
      "evEbitdaTTM": 28.2114
    },
    {
      "date": "2026-11-30",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3461,
      "pb": 8.3036,
      "evEbitdaTTM": 28.927
    },
    {
      "date": "2026-12-01",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3461,
      "pb": 8.3036,
      "evEbitdaTTM": 28.927
    },
    {
      "date": "2026-12-02",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3461,
      "pb": 8.3036,
      "evEbitdaTTM": 28.927
    },
    {
      "date": "2026-12-03",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4093,
      "pb": 8.5274,
      "evEbitdaTTM": 29.6671
    },
    {
      "date": "2026-12-04",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6364,
      "pb": 9.3309,
      "evEbitdaTTM": 32.3241
    },
    {
      "date": "2026-12-05",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.7468,
      "pb": 9.7216,
      "evEbitdaTTM": 33.6162
    },
    {
      "date": "2026-12-06",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.7489,
      "pb": 9.7292,
      "evEbitdaTTM": 33.6413
    },
    {
      "date": "2026-12-07",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6461,
      "pb": 9.3655,
      "evEbitdaTTM": 32.4386
    },
    {
      "date": "2026-12-08",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6461,
      "pb": 9.3655,
      "evEbitdaTTM": 32.4386
    },
    {
      "date": "2026-12-09",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6461,
      "pb": 9.3655,
      "evEbitdaTTM": 32.4386
    },
    {
      "date": "2026-12-10",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.5162,
      "pb": 8.9055,
      "evEbitdaTTM": 30.9176
    },
    {
      "date": "2026-12-11",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.5096,
      "pb": 8.8821,
      "evEbitdaTTM": 30.84
    },
    {
      "date": "2026-12-12",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.5874,
      "pb": 9.1575,
      "evEbitdaTTM": 31.7509
    },
    {
      "date": "2026-12-13",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4187,
      "pb": 8.5606,
      "evEbitdaTTM": 29.7768
    },
    {
      "date": "2026-12-14",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4086,
      "pb": 8.5248,
      "evEbitdaTTM": 29.6586
    },
    {
      "date": "2026-12-15",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4086,
      "pb": 8.5248,
      "evEbitdaTTM": 29.6586
    },
    {
      "date": "2026-12-16",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4086,
      "pb": 8.5248,
      "evEbitdaTTM": 29.6586
    },
    {
      "date": "2026-12-17",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.3807,
      "pb": 8.426,
      "evEbitdaTTM": 29.3318
    },
    {
      "date": "2026-12-18",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.349,
      "pb": 8.3137,
      "evEbitdaTTM": 28.9605
    },
    {
      "date": "2026-12-19",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.4488,
      "pb": 8.667,
      "evEbitdaTTM": 30.1287
    },
    {
      "date": "2026-12-20",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6367,
      "pb": 9.332,
      "evEbitdaTTM": 32.3279
    },
    {
      "date": "2026-12-21",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6589,
      "pb": 9.4107,
      "evEbitdaTTM": 32.588
    },
    {
      "date": "2026-12-22",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6589,
      "pb": 9.4107,
      "evEbitdaTTM": 32.588
    },
    {
      "date": "2026-12-23",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6589,
      "pb": 9.4107,
      "evEbitdaTTM": 32.588
    },
    {
      "date": "2026-12-24",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6776,
      "pb": 9.4769,
      "evEbitdaTTM": 32.807
    },
    {
      "date": "2026-12-25",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6558,
      "pb": 9.3998,
      "evEbitdaTTM": 32.5521
    },
    {
      "date": "2026-12-26",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6865,
      "pb": 9.5085,
      "evEbitdaTTM": 32.9115
    },
    {
      "date": "2026-12-27",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6987,
      "pb": 9.5514,
      "evEbitdaTTM": 33.0534
    },
    {
      "date": "2026-12-28",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6987,
      "pb": 9.5514,
      "evEbitdaTTM": 33.0534
    },
    {
      "date": "2026-12-29",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6987,
      "pb": 9.5514,
      "evEbitdaTTM": 33.0534
    },
    {
      "date": "2026-12-30",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.6987,
      "pb": 9.5514,
      "evEbitdaTTM": 33.0534
    },
    {
      "date": "2026-12-31",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.7039,
      "pb": 9.5698,
      "evEbitdaTTM": 33.1144
    },
    {
      "date": "2027-01-01",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.7042,
      "pb": 9.5708,
      "evEbitdaTTM": 33.1177
    },
    {
      "date": "2027-01-02",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.7042,
      "pb": 9.5708,
      "evEbitdaTTM": 33.1177
    },
    {
      "date": "2027-01-03",
      "roeTTM": 17.64,
      "roicTTM": 10.66,
      "psTTM": 2.7043,
      "pb": 9.5713,
      "evEbitdaTTM": 33.1192
    }
  ],
  "HUBB": [
    {
      "date": "2026-09-02",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.3187,
      "pb": 6.8708,
      "evEbitdaTTM": 21.3446
    },
    {
      "date": "2026-09-03",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.3187,
      "pb": 6.8708,
      "evEbitdaTTM": 21.3446
    },
    {
      "date": "2026-09-04",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.3187,
      "pb": 6.8708,
      "evEbitdaTTM": 21.3446
    },
    {
      "date": "2026-09-05",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9028,
      "pb": 6.2091,
      "evEbitdaTTM": 19.6112
    },
    {
      "date": "2026-09-06",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9028,
      "pb": 6.2091,
      "evEbitdaTTM": 19.6112
    },
    {
      "date": "2026-09-07",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9111,
      "pb": 6.2223,
      "evEbitdaTTM": 19.6457
    },
    {
      "date": "2026-09-08",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9111,
      "pb": 6.2223,
      "evEbitdaTTM": 19.6457
    },
    {
      "date": "2026-09-09",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9111,
      "pb": 6.2223,
      "evEbitdaTTM": 19.6457
    },
    {
      "date": "2026-09-10",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9111,
      "pb": 6.2223,
      "evEbitdaTTM": 19.6457
    },
    {
      "date": "2026-09-11",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.8694,
      "pb": 6.156,
      "evEbitdaTTM": 19.472
    },
    {
      "date": "2026-09-12",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9416,
      "pb": 6.2709,
      "evEbitdaTTM": 19.7729
    },
    {
      "date": "2026-09-13",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9416,
      "pb": 6.2709,
      "evEbitdaTTM": 19.7729
    },
    {
      "date": "2026-09-14",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9084,
      "pb": 6.218,
      "evEbitdaTTM": 19.6344
    },
    {
      "date": "2026-09-15",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9084,
      "pb": 6.218,
      "evEbitdaTTM": 19.6344
    },
    {
      "date": "2026-09-16",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.7546,
      "pb": 5.9734,
      "evEbitdaTTM": 18.9936
    },
    {
      "date": "2026-09-17",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.7227,
      "pb": 5.9226,
      "evEbitdaTTM": 18.8606
    },
    {
      "date": "2026-09-18",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.7227,
      "pb": 5.9226,
      "evEbitdaTTM": 18.8606
    },
    {
      "date": "2026-09-19",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.7227,
      "pb": 5.9226,
      "evEbitdaTTM": 18.8606
    },
    {
      "date": "2026-09-20",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.7626,
      "pb": 5.9861,
      "evEbitdaTTM": 19.0269
    },
    {
      "date": "2026-09-21",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.7939,
      "pb": 6.0359,
      "evEbitdaTTM": 19.1575
    },
    {
      "date": "2026-09-22",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.7939,
      "pb": 6.0359,
      "evEbitdaTTM": 19.1575
    },
    {
      "date": "2026-09-23",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.8585,
      "pb": 6.1386,
      "evEbitdaTTM": 19.4264
    },
    {
      "date": "2026-09-24",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.8585,
      "pb": 6.1386,
      "evEbitdaTTM": 19.4264
    },
    {
      "date": "2026-09-25",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9701,
      "pb": 6.3162,
      "evEbitdaTTM": 19.8918
    },
    {
      "date": "2026-09-26",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9323,
      "pb": 6.2561,
      "evEbitdaTTM": 19.7342
    },
    {
      "date": "2026-09-27",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9412,
      "pb": 6.2702,
      "evEbitdaTTM": 19.7712
    },
    {
      "date": "2026-09-28",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9612,
      "pb": 6.302,
      "evEbitdaTTM": 19.8545
    },
    {
      "date": "2026-09-29",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9612,
      "pb": 6.302,
      "evEbitdaTTM": 19.8545
    },
    {
      "date": "2026-09-30",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9714,
      "pb": 6.3183,
      "evEbitdaTTM": 19.8973
    },
    {
      "date": "2026-10-01",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.8864,
      "pb": 6.183,
      "evEbitdaTTM": 19.5428
    },
    {
      "date": "2026-10-02",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.8926,
      "pb": 6.1929,
      "evEbitdaTTM": 19.5688
    },
    {
      "date": "2026-10-03",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.946,
      "pb": 6.2778,
      "evEbitdaTTM": 19.7912
    },
    {
      "date": "2026-10-04",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0153,
      "pb": 6.3882,
      "evEbitdaTTM": 20.0802
    },
    {
      "date": "2026-10-05",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0153,
      "pb": 6.3882,
      "evEbitdaTTM": 20.0802
    },
    {
      "date": "2026-10-06",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0367,
      "pb": 6.4222,
      "evEbitdaTTM": 20.1694
    },
    {
      "date": "2026-10-07",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0965,
      "pb": 6.5173,
      "evEbitdaTTM": 20.4187
    },
    {
      "date": "2026-10-08",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.1437,
      "pb": 6.5924,
      "evEbitdaTTM": 20.6152
    },
    {
      "date": "2026-10-09",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0453,
      "pb": 6.4358,
      "evEbitdaTTM": 20.205
    },
    {
      "date": "2026-10-10",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0453,
      "pb": 6.4358,
      "evEbitdaTTM": 20.205
    },
    {
      "date": "2026-10-11",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0383,
      "pb": 6.4246,
      "evEbitdaTTM": 20.1758
    },
    {
      "date": "2026-10-12",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0248,
      "pb": 6.4031,
      "evEbitdaTTM": 20.1195
    },
    {
      "date": "2026-10-13",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0248,
      "pb": 6.4031,
      "evEbitdaTTM": 20.1195
    },
    {
      "date": "2026-10-14",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0293,
      "pb": 6.4104,
      "evEbitdaTTM": 20.1386
    },
    {
      "date": "2026-10-15",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 4.0293,
      "pb": 6.4104,
      "evEbitdaTTM": 20.1386
    },
    {
      "date": "2026-10-16",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9948,
      "pb": 6.3555,
      "evEbitdaTTM": 19.9946
    },
    {
      "date": "2026-10-17",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9433,
      "pb": 6.2735,
      "evEbitdaTTM": 19.7798
    },
    {
      "date": "2026-10-18",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9433,
      "pb": 6.2735,
      "evEbitdaTTM": 19.7798
    },
    {
      "date": "2026-10-19",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9143,
      "pb": 6.2274,
      "evEbitdaTTM": 19.6592
    },
    {
      "date": "2026-10-20",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9143,
      "pb": 6.2274,
      "evEbitdaTTM": 19.6592
    },
    {
      "date": "2026-10-21",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9143,
      "pb": 6.2274,
      "evEbitdaTTM": 19.6592
    },
    {
      "date": "2026-10-22",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9114,
      "pb": 6.2228,
      "evEbitdaTTM": 19.6472
    },
    {
      "date": "2026-10-23",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9387,
      "pb": 6.2662,
      "evEbitdaTTM": 19.7607
    },
    {
      "date": "2026-10-24",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.7613,
      "pb": 5.9841,
      "evEbitdaTTM": 19.0216
    },
    {
      "date": "2026-10-25",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.8098,
      "pb": 6.0612,
      "evEbitdaTTM": 19.2236
    },
    {
      "date": "2026-10-26",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.8098,
      "pb": 6.0612,
      "evEbitdaTTM": 19.2236
    },
    {
      "date": "2026-10-27",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.804,
      "pb": 6.0519,
      "evEbitdaTTM": 19.1992
    },
    {
      "date": "2026-10-28",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.9095,
      "pb": 6.2198,
      "evEbitdaTTM": 19.6392
    },
    {
      "date": "2026-10-29",
      "roeTTM": 23.72,
      "roicTTM": 13.13,
      "psTTM": 3.7046,
      "pb": 5.8938,
      "evEbitdaTTM": 18.7852
    },
    {
      "date": "2026-10-30",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4987,
      "pb": 5.619,
      "evEbitdaTTM": 17.2563
    },
    {
      "date": "2026-10-31",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4947,
      "pb": 5.6126,
      "evEbitdaTTM": 17.2399
    },
    {
      "date": "2026-11-01",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4097,
      "pb": 5.4761,
      "evEbitdaTTM": 16.8928
    },
    {
      "date": "2026-11-02",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.385,
      "pb": 5.4364,
      "evEbitdaTTM": 16.7918
    },
    {
      "date": "2026-11-03",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.385,
      "pb": 5.4364,
      "evEbitdaTTM": 16.7918
    },
    {
      "date": "2026-11-04",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4595,
      "pb": 5.5561,
      "evEbitdaTTM": 17.0962
    },
    {
      "date": "2026-11-05",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5509,
      "pb": 5.7028,
      "evEbitdaTTM": 17.4695
    },
    {
      "date": "2026-11-06",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5135,
      "pb": 5.6428,
      "evEbitdaTTM": 17.3168
    },
    {
      "date": "2026-11-07",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5135,
      "pb": 5.6428,
      "evEbitdaTTM": 17.3168
    },
    {
      "date": "2026-11-08",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4367,
      "pb": 5.5194,
      "evEbitdaTTM": 17.0029
    },
    {
      "date": "2026-11-09",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4412,
      "pb": 5.5266,
      "evEbitdaTTM": 17.0213
    },
    {
      "date": "2026-11-10",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4412,
      "pb": 5.5266,
      "evEbitdaTTM": 17.0213
    },
    {
      "date": "2026-11-11",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5602,
      "pb": 5.7178,
      "evEbitdaTTM": 17.5076
    },
    {
      "date": "2026-11-12",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4903,
      "pb": 5.6055,
      "evEbitdaTTM": 17.2219
    },
    {
      "date": "2026-11-13",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4903,
      "pb": 5.6055,
      "evEbitdaTTM": 17.2219
    },
    {
      "date": "2026-11-14",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.548,
      "pb": 5.6981,
      "evEbitdaTTM": 17.4576
    },
    {
      "date": "2026-11-15",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4941,
      "pb": 5.6117,
      "evEbitdaTTM": 17.2376
    },
    {
      "date": "2026-11-16",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5015,
      "pb": 5.6235,
      "evEbitdaTTM": 17.2677
    },
    {
      "date": "2026-11-17",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5015,
      "pb": 5.6235,
      "evEbitdaTTM": 17.2677
    },
    {
      "date": "2026-11-18",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5015,
      "pb": 5.6235,
      "evEbitdaTTM": 17.2677
    },
    {
      "date": "2026-11-19",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.3906,
      "pb": 5.4455,
      "evEbitdaTTM": 16.8149
    },
    {
      "date": "2026-11-20",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4383,
      "pb": 5.522,
      "evEbitdaTTM": 17.0095
    },
    {
      "date": "2026-11-21",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.3832,
      "pb": 5.4336,
      "evEbitdaTTM": 16.7846
    },
    {
      "date": "2026-11-22",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.2551,
      "pb": 5.2277,
      "evEbitdaTTM": 16.2611
    },
    {
      "date": "2026-11-23",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.2551,
      "pb": 5.2277,
      "evEbitdaTTM": 16.2611
    },
    {
      "date": "2026-11-24",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.2345,
      "pb": 5.1947,
      "evEbitdaTTM": 16.1771
    },
    {
      "date": "2026-11-25",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4369,
      "pb": 5.5198,
      "evEbitdaTTM": 17.0039
    },
    {
      "date": "2026-11-26",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4148,
      "pb": 5.4843,
      "evEbitdaTTM": 16.9137
    },
    {
      "date": "2026-11-27",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.405,
      "pb": 5.4686,
      "evEbitdaTTM": 16.8736
    },
    {
      "date": "2026-11-28",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.405,
      "pb": 5.4686,
      "evEbitdaTTM": 16.8736
    },
    {
      "date": "2026-11-29",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4355,
      "pb": 5.5175,
      "evEbitdaTTM": 16.998
    },
    {
      "date": "2026-11-30",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4777,
      "pb": 5.5853,
      "evEbitdaTTM": 17.1705
    },
    {
      "date": "2026-12-01",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4777,
      "pb": 5.5853,
      "evEbitdaTTM": 17.1705
    },
    {
      "date": "2026-12-02",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.488,
      "pb": 5.6019,
      "evEbitdaTTM": 17.2127
    },
    {
      "date": "2026-12-03",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5608,
      "pb": 5.7187,
      "evEbitdaTTM": 17.5098
    },
    {
      "date": "2026-12-04",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5968,
      "pb": 5.7765,
      "evEbitdaTTM": 17.6569
    },
    {
      "date": "2026-12-05",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.6542,
      "pb": 5.8688,
      "evEbitdaTTM": 17.8916
    },
    {
      "date": "2026-12-06",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.576,
      "pb": 5.7432,
      "evEbitdaTTM": 17.5721
    },
    {
      "date": "2026-12-07",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5485,
      "pb": 5.699,
      "evEbitdaTTM": 17.4599
    },
    {
      "date": "2026-12-08",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5485,
      "pb": 5.699,
      "evEbitdaTTM": 17.4599
    },
    {
      "date": "2026-12-09",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5034,
      "pb": 5.6266,
      "evEbitdaTTM": 17.2756
    },
    {
      "date": "2026-12-10",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4545,
      "pb": 5.548,
      "evEbitdaTTM": 17.0756
    },
    {
      "date": "2026-12-11",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5246,
      "pb": 5.6606,
      "evEbitdaTTM": 17.362
    },
    {
      "date": "2026-12-12",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4371,
      "pb": 5.52,
      "evEbitdaTTM": 17.0046
    },
    {
      "date": "2026-12-13",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4695,
      "pb": 5.572,
      "evEbitdaTTM": 17.1368
    },
    {
      "date": "2026-12-14",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4411,
      "pb": 5.5265,
      "evEbitdaTTM": 17.0209
    },
    {
      "date": "2026-12-15",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4411,
      "pb": 5.5265,
      "evEbitdaTTM": 17.0209
    },
    {
      "date": "2026-12-16",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4585,
      "pb": 5.5545,
      "evEbitdaTTM": 17.0921
    },
    {
      "date": "2026-12-17",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4585,
      "pb": 5.5545,
      "evEbitdaTTM": 17.0921
    },
    {
      "date": "2026-12-18",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.3458,
      "pb": 5.3734,
      "evEbitdaTTM": 16.6316
    },
    {
      "date": "2026-12-19",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4007,
      "pb": 5.4616,
      "evEbitdaTTM": 16.856
    },
    {
      "date": "2026-12-20",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.518,
      "pb": 5.65,
      "evEbitdaTTM": 17.3351
    },
    {
      "date": "2026-12-21",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4888,
      "pb": 5.6032,
      "evEbitdaTTM": 17.216
    },
    {
      "date": "2026-12-22",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4888,
      "pb": 5.6032,
      "evEbitdaTTM": 17.216
    },
    {
      "date": "2026-12-23",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4888,
      "pb": 5.6032,
      "evEbitdaTTM": 17.216
    },
    {
      "date": "2026-12-24",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5266,
      "pb": 5.6638,
      "evEbitdaTTM": 17.3702
    },
    {
      "date": "2026-12-25",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.4641,
      "pb": 5.5634,
      "evEbitdaTTM": 17.1149
    },
    {
      "date": "2026-12-26",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.55,
      "pb": 5.7014,
      "evEbitdaTTM": 17.4657
    },
    {
      "date": "2026-12-27",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5643,
      "pb": 5.7244,
      "evEbitdaTTM": 17.5243
    },
    {
      "date": "2026-12-28",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5643,
      "pb": 5.7244,
      "evEbitdaTTM": 17.5243
    },
    {
      "date": "2026-12-29",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5643,
      "pb": 5.7244,
      "evEbitdaTTM": 17.5243
    },
    {
      "date": "2026-12-30",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5643,
      "pb": 5.7244,
      "evEbitdaTTM": 17.5243
    },
    {
      "date": "2026-12-31",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5856,
      "pb": 5.7586,
      "evEbitdaTTM": 17.6114
    },
    {
      "date": "2027-01-01",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5692,
      "pb": 5.7322,
      "evEbitdaTTM": 17.5443
    },
    {
      "date": "2027-01-02",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.5692,
      "pb": 5.7322,
      "evEbitdaTTM": 17.5443
    },
    {
      "date": "2027-01-03",
      "roeTTM": 23.25,
      "roicTTM": 11.72,
      "psTTM": 3.528,
      "pb": 5.6661,
      "evEbitdaTTM": 17.3761
    }
  ],
  "VRT": [
    {
      "date": "2026-09-02",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.881,
      "pb": 21.4289,
      "evEbitdaTTM": 43.026
    },
    {
      "date": "2026-09-03",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.881,
      "pb": 21.4289,
      "evEbitdaTTM": 43.026
    },
    {
      "date": "2026-09-04",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.881,
      "pb": 21.4289,
      "evEbitdaTTM": 43.026
    },
    {
      "date": "2026-09-05",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.881,
      "pb": 21.4289,
      "evEbitdaTTM": 43.026
    },
    {
      "date": "2026-09-06",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 9.0157,
      "pb": 21.7539,
      "evEbitdaTTM": 43.6778
    },
    {
      "date": "2026-09-07",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 9.4081,
      "pb": 22.7007,
      "evEbitdaTTM": 45.5764
    },
    {
      "date": "2026-09-08",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 9.4081,
      "pb": 22.7007,
      "evEbitdaTTM": 45.5764
    },
    {
      "date": "2026-09-09",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 9.4081,
      "pb": 22.7007,
      "evEbitdaTTM": 45.5764
    },
    {
      "date": "2026-09-10",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 9.4081,
      "pb": 22.7007,
      "evEbitdaTTM": 45.5764
    },
    {
      "date": "2026-09-11",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.8165,
      "pb": 21.2732,
      "evEbitdaTTM": 42.7139
    },
    {
      "date": "2026-09-12",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.621,
      "pb": 20.8015,
      "evEbitdaTTM": 41.7679
    },
    {
      "date": "2026-09-13",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.621,
      "pb": 20.8015,
      "evEbitdaTTM": 41.7679
    },
    {
      "date": "2026-09-14",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.621,
      "pb": 20.8015,
      "evEbitdaTTM": 41.7679
    },
    {
      "date": "2026-09-15",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.621,
      "pb": 20.8015,
      "evEbitdaTTM": 41.7679
    },
    {
      "date": "2026-09-16",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.621,
      "pb": 20.8015,
      "evEbitdaTTM": 41.7679
    },
    {
      "date": "2026-09-17",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.621,
      "pb": 20.8015,
      "evEbitdaTTM": 41.7679
    },
    {
      "date": "2026-09-18",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.621,
      "pb": 20.8015,
      "evEbitdaTTM": 41.7679
    },
    {
      "date": "2026-09-19",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.621,
      "pb": 20.8015,
      "evEbitdaTTM": 41.7679
    },
    {
      "date": "2026-09-20",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.621,
      "pb": 20.8015,
      "evEbitdaTTM": 41.7679
    },
    {
      "date": "2026-09-21",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.3637,
      "pb": 20.1808,
      "evEbitdaTTM": 40.5232
    },
    {
      "date": "2026-09-22",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.3637,
      "pb": 20.1808,
      "evEbitdaTTM": 40.5232
    },
    {
      "date": "2026-09-23",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.5088,
      "pb": 20.5308,
      "evEbitdaTTM": 41.2251
    },
    {
      "date": "2026-09-24",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.5088,
      "pb": 20.5308,
      "evEbitdaTTM": 41.2251
    },
    {
      "date": "2026-09-25",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.5635,
      "pb": 20.6628,
      "evEbitdaTTM": 41.4899
    },
    {
      "date": "2026-09-26",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.341,
      "pb": 20.1259,
      "evEbitdaTTM": 40.4131
    },
    {
      "date": "2026-09-27",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.5581,
      "pb": 20.6497,
      "evEbitdaTTM": 41.4636
    },
    {
      "date": "2026-09-28",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.5581,
      "pb": 20.6497,
      "evEbitdaTTM": 41.4636
    },
    {
      "date": "2026-09-29",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.5581,
      "pb": 20.6497,
      "evEbitdaTTM": 41.4636
    },
    {
      "date": "2026-09-30",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.5581,
      "pb": 20.6497,
      "evEbitdaTTM": 41.4636
    },
    {
      "date": "2026-10-01",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.3785,
      "pb": 20.2164,
      "evEbitdaTTM": 40.5946
    },
    {
      "date": "2026-10-02",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.3285,
      "pb": 20.0958,
      "evEbitdaTTM": 40.3529
    },
    {
      "date": "2026-10-03",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.0927,
      "pb": 19.527,
      "evEbitdaTTM": 39.2121
    },
    {
      "date": "2026-10-04",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.316,
      "pb": 20.0657,
      "evEbitdaTTM": 40.2924
    },
    {
      "date": "2026-10-05",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.316,
      "pb": 20.0657,
      "evEbitdaTTM": 40.2924
    },
    {
      "date": "2026-10-06",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.316,
      "pb": 20.0657,
      "evEbitdaTTM": 40.2924
    },
    {
      "date": "2026-10-07",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.4384,
      "pb": 20.3609,
      "evEbitdaTTM": 40.8844
    },
    {
      "date": "2026-10-08",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.4955,
      "pb": 20.4987,
      "evEbitdaTTM": 41.1607
    },
    {
      "date": "2026-10-09",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.2148,
      "pb": 19.8215,
      "evEbitdaTTM": 39.8028
    },
    {
      "date": "2026-10-10",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.2148,
      "pb": 19.8215,
      "evEbitdaTTM": 39.8028
    },
    {
      "date": "2026-10-11",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.154,
      "pb": 19.6746,
      "evEbitdaTTM": 39.5082
    },
    {
      "date": "2026-10-12",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.142,
      "pb": 19.6459,
      "evEbitdaTTM": 39.4506
    },
    {
      "date": "2026-10-13",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.142,
      "pb": 19.6459,
      "evEbitdaTTM": 39.4506
    },
    {
      "date": "2026-10-14",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.0547,
      "pb": 19.4351,
      "evEbitdaTTM": 39.0279
    },
    {
      "date": "2026-10-15",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 8.0547,
      "pb": 19.4351,
      "evEbitdaTTM": 39.0279
    },
    {
      "date": "2026-10-16",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 7.4535,
      "pb": 17.9846,
      "evEbitdaTTM": 36.1192
    },
    {
      "date": "2026-10-17",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 7.1663,
      "pb": 17.2915,
      "evEbitdaTTM": 34.7294
    },
    {
      "date": "2026-10-18",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 7.1663,
      "pb": 17.2915,
      "evEbitdaTTM": 34.7294
    },
    {
      "date": "2026-10-19",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 6.9227,
      "pb": 16.7036,
      "evEbitdaTTM": 33.5505
    },
    {
      "date": "2026-10-20",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 6.9227,
      "pb": 16.7036,
      "evEbitdaTTM": 33.5505
    },
    {
      "date": "2026-10-21",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 6.9227,
      "pb": 16.7036,
      "evEbitdaTTM": 33.5505
    },
    {
      "date": "2026-10-22",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 6.9075,
      "pb": 16.6672,
      "evEbitdaTTM": 33.4773
    },
    {
      "date": "2026-10-23",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 7.19,
      "pb": 17.3488,
      "evEbitdaTTM": 34.8442
    },
    {
      "date": "2026-10-24",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 6.5559,
      "pb": 15.8188,
      "evEbitdaTTM": 31.776
    },
    {
      "date": "2026-10-25",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 6.5656,
      "pb": 15.8422,
      "evEbitdaTTM": 31.8231
    },
    {
      "date": "2026-10-26",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 6.5656,
      "pb": 15.8422,
      "evEbitdaTTM": 31.8231
    },
    {
      "date": "2026-10-27",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 6.5656,
      "pb": 15.8422,
      "evEbitdaTTM": 31.8231
    },
    {
      "date": "2026-10-28",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 6.7785,
      "pb": 16.3558,
      "evEbitdaTTM": 32.853
    },
    {
      "date": "2026-10-29",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 7.1331,
      "pb": 17.2114,
      "evEbitdaTTM": 34.5686
    },
    {
      "date": "2026-10-30",
      "roeTTM": 42.11,
      "roicTTM": 24.610000000000003,
      "psTTM": 7.1331,
      "pb": 17.2114,
      "evEbitdaTTM": 34.5686
    },
    {
      "date": "2026-10-31",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 7.5428,
      "pb": 17.9819,
      "evEbitdaTTM": 34.0059
    },
    {
      "date": "2026-11-01",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 7.5428,
      "pb": 17.9819,
      "evEbitdaTTM": 34.0059
    },
    {
      "date": "2026-11-02",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 7.1791,
      "pb": 17.1147,
      "evEbitdaTTM": 32.3562
    },
    {
      "date": "2026-11-03",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 7.1791,
      "pb": 17.1147,
      "evEbitdaTTM": 32.3562
    },
    {
      "date": "2026-11-04",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 7.1933,
      "pb": 17.1485,
      "evEbitdaTTM": 32.4206
    },
    {
      "date": "2026-11-05",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 7.1933,
      "pb": 17.1485,
      "evEbitdaTTM": 32.4206
    },
    {
      "date": "2026-11-06",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 6.6255,
      "pb": 15.7949,
      "evEbitdaTTM": 29.8456
    },
    {
      "date": "2026-11-07",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 6.6255,
      "pb": 15.7949,
      "evEbitdaTTM": 29.8456
    },
    {
      "date": "2026-11-08",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.7592,
      "pb": 13.7297,
      "evEbitdaTTM": 25.9167
    },
    {
      "date": "2026-11-09",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.7592,
      "pb": 13.7297,
      "evEbitdaTTM": 25.9167
    },
    {
      "date": "2026-11-10",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.3682,
      "pb": 12.7976,
      "evEbitdaTTM": 24.1435
    },
    {
      "date": "2026-11-11",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.9163,
      "pb": 14.1042,
      "evEbitdaTTM": 26.6292
    },
    {
      "date": "2026-11-12",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.687,
      "pb": 13.5576,
      "evEbitdaTTM": 25.5893
    },
    {
      "date": "2026-11-13",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.687,
      "pb": 13.5576,
      "evEbitdaTTM": 25.5893
    },
    {
      "date": "2026-11-14",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 6.2913,
      "pb": 14.9982,
      "evEbitdaTTM": 28.3299
    },
    {
      "date": "2026-11-15",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.9594,
      "pb": 14.2069,
      "evEbitdaTTM": 26.8246
    },
    {
      "date": "2026-11-16",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.9594,
      "pb": 14.2069,
      "evEbitdaTTM": 26.8246
    },
    {
      "date": "2026-11-17",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.9594,
      "pb": 14.2069,
      "evEbitdaTTM": 26.8246
    },
    {
      "date": "2026-11-18",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.9594,
      "pb": 14.2069,
      "evEbitdaTTM": 26.8246
    },
    {
      "date": "2026-11-19",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.5351,
      "pb": 13.1956,
      "evEbitdaTTM": 24.9006
    },
    {
      "date": "2026-11-20",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.5351,
      "pb": 13.1956,
      "evEbitdaTTM": 24.9006
    },
    {
      "date": "2026-11-21",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.6117,
      "pb": 13.3782,
      "evEbitdaTTM": 25.2481
    },
    {
      "date": "2026-11-22",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.144,
      "pb": 12.2631,
      "evEbitdaTTM": 23.1267
    },
    {
      "date": "2026-11-23",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.144,
      "pb": 12.2631,
      "evEbitdaTTM": 23.1267
    },
    {
      "date": "2026-11-24",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.8803,
      "pb": 11.6344,
      "evEbitdaTTM": 21.9307
    },
    {
      "date": "2026-11-25",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.5813,
      "pb": 13.3057,
      "evEbitdaTTM": 25.1101
    },
    {
      "date": "2026-11-26",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.0687,
      "pb": 12.0836,
      "evEbitdaTTM": 22.7853
    },
    {
      "date": "2026-11-27",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.7491,
      "pb": 11.3217,
      "evEbitdaTTM": 21.3359
    },
    {
      "date": "2026-11-28",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.7491,
      "pb": 11.3217,
      "evEbitdaTTM": 21.3359
    },
    {
      "date": "2026-11-29",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.7491,
      "pb": 11.3217,
      "evEbitdaTTM": 21.3359
    },
    {
      "date": "2026-11-30",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.8466,
      "pb": 11.5542,
      "evEbitdaTTM": 21.7781
    },
    {
      "date": "2026-12-01",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.8466,
      "pb": 11.5542,
      "evEbitdaTTM": 21.7781
    },
    {
      "date": "2026-12-02",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.0999,
      "pb": 12.158,
      "evEbitdaTTM": 22.9269
    },
    {
      "date": "2026-12-03",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.4099,
      "pb": 12.8971,
      "evEbitdaTTM": 24.3329
    },
    {
      "date": "2026-12-04",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.3112,
      "pb": 12.6616,
      "evEbitdaTTM": 23.8849
    },
    {
      "date": "2026-12-05",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.4951,
      "pb": 13.1002,
      "evEbitdaTTM": 24.7192
    },
    {
      "date": "2026-12-06",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.1116,
      "pb": 12.1859,
      "evEbitdaTTM": 22.9799
    },
    {
      "date": "2026-12-07",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.1116,
      "pb": 12.1859,
      "evEbitdaTTM": 22.9799
    },
    {
      "date": "2026-12-08",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.1116,
      "pb": 12.1859,
      "evEbitdaTTM": 22.9799
    },
    {
      "date": "2026-12-09",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.7282,
      "pb": 11.272,
      "evEbitdaTTM": 21.2413
    },
    {
      "date": "2026-12-10",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.6116,
      "pb": 10.994,
      "evEbitdaTTM": 20.7125
    },
    {
      "date": "2026-12-11",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.6917,
      "pb": 11.1849,
      "evEbitdaTTM": 21.0756
    },
    {
      "date": "2026-12-12",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.6917,
      "pb": 11.1849,
      "evEbitdaTTM": 21.0756
    },
    {
      "date": "2026-12-13",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.4877,
      "pb": 10.6986,
      "evEbitdaTTM": 20.1506
    },
    {
      "date": "2026-12-14",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.4877,
      "pb": 10.6986,
      "evEbitdaTTM": 20.1506
    },
    {
      "date": "2026-12-15",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.4877,
      "pb": 10.6986,
      "evEbitdaTTM": 20.1506
    },
    {
      "date": "2026-12-16",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.6003,
      "pb": 10.9669,
      "evEbitdaTTM": 20.6609
    },
    {
      "date": "2026-12-17",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.6003,
      "pb": 10.9669,
      "evEbitdaTTM": 20.6609
    },
    {
      "date": "2026-12-18",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.6763,
      "pb": 11.1482,
      "evEbitdaTTM": 21.0058
    },
    {
      "date": "2026-12-19",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.3542,
      "pb": 12.7642,
      "evEbitdaTTM": 24.0801
    },
    {
      "date": "2026-12-20",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.3363,
      "pb": 12.7216,
      "evEbitdaTTM": 23.9991
    },
    {
      "date": "2026-12-21",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.3363,
      "pb": 12.7216,
      "evEbitdaTTM": 23.9991
    },
    {
      "date": "2026-12-22",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.3363,
      "pb": 12.7216,
      "evEbitdaTTM": 23.9991
    },
    {
      "date": "2026-12-23",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.3363,
      "pb": 12.7216,
      "evEbitdaTTM": 23.9991
    },
    {
      "date": "2026-12-24",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.127,
      "pb": 12.2227,
      "evEbitdaTTM": 23.0498
    },
    {
      "date": "2026-12-25",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.1138,
      "pb": 12.191,
      "evEbitdaTTM": 22.9897
    },
    {
      "date": "2026-12-26",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.0981,
      "pb": 12.1537,
      "evEbitdaTTM": 22.9187
    },
    {
      "date": "2026-12-27",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.0981,
      "pb": 12.1537,
      "evEbitdaTTM": 22.9187
    },
    {
      "date": "2026-12-28",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.0981,
      "pb": 12.1537,
      "evEbitdaTTM": 22.9187
    },
    {
      "date": "2026-12-29",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.0981,
      "pb": 12.1537,
      "evEbitdaTTM": 22.9187
    },
    {
      "date": "2026-12-30",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.0704,
      "pb": 12.0876,
      "evEbitdaTTM": 22.7928
    },
    {
      "date": "2026-12-31",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.9762,
      "pb": 11.863,
      "evEbitdaTTM": 22.3656
    },
    {
      "date": "2027-01-01",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.8779,
      "pb": 11.6289,
      "evEbitdaTTM": 21.9202
    },
    {
      "date": "2027-01-02",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 4.8779,
      "pb": 11.6289,
      "evEbitdaTTM": 21.9202
    },
    {
      "date": "2027-01-03",
      "roeTTM": 45.5,
      "roicTTM": 27.83,
      "psTTM": 5.3012,
      "pb": 12.638,
      "evEbitdaTTM": 23.8399
    }
  ],
  "MOD": [
    {
      "date": "2026-09-02",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.1897,
      "pb": 8.9529,
      "evEbitdaTTM": 36.4727
    },
    {
      "date": "2026-09-03",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.1897,
      "pb": 8.9529,
      "evEbitdaTTM": 36.4727
    },
    {
      "date": "2026-09-04",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.1897,
      "pb": 8.9529,
      "evEbitdaTTM": 36.4727
    },
    {
      "date": "2026-09-05",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8991,
      "pb": 8.1373,
      "evEbitdaTTM": 33.2786
    },
    {
      "date": "2026-09-06",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8991,
      "pb": 8.1373,
      "evEbitdaTTM": 33.2786
    },
    {
      "date": "2026-09-07",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.0657,
      "pb": 8.605,
      "evEbitdaTTM": 35.1102
    },
    {
      "date": "2026-09-08",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.0657,
      "pb": 8.605,
      "evEbitdaTTM": 35.1102
    },
    {
      "date": "2026-09-09",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.0657,
      "pb": 8.605,
      "evEbitdaTTM": 35.1102
    },
    {
      "date": "2026-09-10",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.0657,
      "pb": 8.605,
      "evEbitdaTTM": 35.1102
    },
    {
      "date": "2026-09-11",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.9846,
      "pb": 8.3771,
      "evEbitdaTTM": 34.2178
    },
    {
      "date": "2026-09-12",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.03,
      "pb": 8.5047,
      "evEbitdaTTM": 34.7173
    },
    {
      "date": "2026-09-13",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.03,
      "pb": 8.5047,
      "evEbitdaTTM": 34.7173
    },
    {
      "date": "2026-09-14",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.9813,
      "pb": 8.3681,
      "evEbitdaTTM": 34.1823
    },
    {
      "date": "2026-09-15",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.9813,
      "pb": 8.3681,
      "evEbitdaTTM": 34.1823
    },
    {
      "date": "2026-09-16",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.84,
      "pb": 7.9713,
      "evEbitdaTTM": 32.6286
    },
    {
      "date": "2026-09-17",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8111,
      "pb": 7.8902,
      "evEbitdaTTM": 32.3109
    },
    {
      "date": "2026-09-18",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8111,
      "pb": 7.8902,
      "evEbitdaTTM": 32.3109
    },
    {
      "date": "2026-09-19",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8111,
      "pb": 7.8902,
      "evEbitdaTTM": 32.3109
    },
    {
      "date": "2026-09-20",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.9114,
      "pb": 8.1718,
      "evEbitdaTTM": 33.4137
    },
    {
      "date": "2026-09-21",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.9722,
      "pb": 8.3424,
      "evEbitdaTTM": 34.0819
    },
    {
      "date": "2026-09-22",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.9722,
      "pb": 8.3424,
      "evEbitdaTTM": 34.0819
    },
    {
      "date": "2026-09-23",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.1091,
      "pb": 8.7266,
      "evEbitdaTTM": 35.5863
    },
    {
      "date": "2026-09-24",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.1091,
      "pb": 8.7266,
      "evEbitdaTTM": 35.5863
    },
    {
      "date": "2026-09-25",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.065,
      "pb": 8.6028,
      "evEbitdaTTM": 35.1016
    },
    {
      "date": "2026-09-26",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.0317,
      "pb": 8.5095,
      "evEbitdaTTM": 34.7363
    },
    {
      "date": "2026-09-27",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.1026,
      "pb": 8.7085,
      "evEbitdaTTM": 35.5153
    },
    {
      "date": "2026-09-28",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.1194,
      "pb": 8.7557,
      "evEbitdaTTM": 35.7006
    },
    {
      "date": "2026-09-29",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.1194,
      "pb": 8.7557,
      "evEbitdaTTM": 35.7006
    },
    {
      "date": "2026-09-30",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.7579,
      "pb": 7.741,
      "evEbitdaTTM": 31.7266
    },
    {
      "date": "2026-10-01",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8879,
      "pb": 8.1057,
      "evEbitdaTTM": 33.1549
    },
    {
      "date": "2026-10-02",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.9121,
      "pb": 8.1738,
      "evEbitdaTTM": 33.4215
    },
    {
      "date": "2026-10-03",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.9221,
      "pb": 8.2019,
      "evEbitdaTTM": 33.5314
    },
    {
      "date": "2026-10-04",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8323,
      "pb": 7.9499,
      "evEbitdaTTM": 32.5446
    },
    {
      "date": "2026-10-05",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8323,
      "pb": 7.9499,
      "evEbitdaTTM": 32.5446
    },
    {
      "date": "2026-10-06",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8065,
      "pb": 7.8774,
      "evEbitdaTTM": 32.2607
    },
    {
      "date": "2026-10-07",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.9263,
      "pb": 8.2136,
      "evEbitdaTTM": 33.5773
    },
    {
      "date": "2026-10-08",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 3.0328,
      "pb": 8.5126,
      "evEbitdaTTM": 34.7484
    },
    {
      "date": "2026-10-09",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8879,
      "pb": 8.1059,
      "evEbitdaTTM": 33.1557
    },
    {
      "date": "2026-10-10",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8879,
      "pb": 8.1059,
      "evEbitdaTTM": 33.1557
    },
    {
      "date": "2026-10-11",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8775,
      "pb": 8.0768,
      "evEbitdaTTM": 33.0415
    },
    {
      "date": "2026-10-12",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8594,
      "pb": 8.0259,
      "evEbitdaTTM": 32.8424
    },
    {
      "date": "2026-10-13",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8594,
      "pb": 8.0259,
      "evEbitdaTTM": 32.8424
    },
    {
      "date": "2026-10-14",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8394,
      "pb": 7.9697,
      "evEbitdaTTM": 32.6221
    },
    {
      "date": "2026-10-15",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.8394,
      "pb": 7.9697,
      "evEbitdaTTM": 32.6221
    },
    {
      "date": "2026-10-16",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.555,
      "pb": 7.1714,
      "evEbitdaTTM": 29.496
    },
    {
      "date": "2026-10-17",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.384,
      "pb": 6.6916,
      "evEbitdaTTM": 27.6167
    },
    {
      "date": "2026-10-18",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.384,
      "pb": 6.6916,
      "evEbitdaTTM": 27.6167
    },
    {
      "date": "2026-10-19",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.3481,
      "pb": 6.5908,
      "evEbitdaTTM": 27.2223
    },
    {
      "date": "2026-10-20",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.3481,
      "pb": 6.5908,
      "evEbitdaTTM": 27.2223
    },
    {
      "date": "2026-10-21",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.3481,
      "pb": 6.5908,
      "evEbitdaTTM": 27.2223
    },
    {
      "date": "2026-10-22",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.3638,
      "pb": 6.6347,
      "evEbitdaTTM": 27.3939
    },
    {
      "date": "2026-10-23",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.3807,
      "pb": 6.6823,
      "evEbitdaTTM": 27.5803
    },
    {
      "date": "2026-10-24",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.1458,
      "pb": 6.0228,
      "evEbitdaTTM": 24.9976
    },
    {
      "date": "2026-10-25",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.1377,
      "pb": 6.0002,
      "evEbitdaTTM": 24.9092
    },
    {
      "date": "2026-10-26",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.1377,
      "pb": 6.0002,
      "evEbitdaTTM": 24.9092
    },
    {
      "date": "2026-10-27",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.1033,
      "pb": 5.9037,
      "evEbitdaTTM": 24.5312
    },
    {
      "date": "2026-10-28",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.1212,
      "pb": 5.9539,
      "evEbitdaTTM": 24.728
    },
    {
      "date": "2026-10-29",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.1704,
      "pb": 6.0919,
      "evEbitdaTTM": 25.2681
    },
    {
      "date": "2026-10-30",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.2611,
      "pb": 6.3464,
      "evEbitdaTTM": 26.2651
    },
    {
      "date": "2026-10-31",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.2411,
      "pb": 6.2904,
      "evEbitdaTTM": 26.0456
    },
    {
      "date": "2026-11-01",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.0702,
      "pb": 5.8107,
      "evEbitdaTTM": 24.1671
    },
    {
      "date": "2026-11-02",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.0469,
      "pb": 5.7452,
      "evEbitdaTTM": 23.9105
    },
    {
      "date": "2026-11-03",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.0469,
      "pb": 5.7452,
      "evEbitdaTTM": 23.9105
    },
    {
      "date": "2026-11-04",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 2.0961,
      "pb": 5.8833,
      "evEbitdaTTM": 24.4515
    },
    {
      "date": "2026-11-05",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 1.9624,
      "pb": 5.5081,
      "evEbitdaTTM": 22.982
    },
    {
      "date": "2026-11-06",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 1.4998,
      "pb": 4.2097,
      "evEbitdaTTM": 17.8972
    },
    {
      "date": "2026-11-07",
      "roeTTM": 12.620000000000001,
      "roicTTM": 8.57,
      "psTTM": 1.4998,
      "pb": 4.2097,
      "evEbitdaTTM": 17.8972
    },
    {
      "date": "2026-11-08",
      "roeTTM": 10.92,
      "roicTTM": 7.35,
      "psTTM": 1.3693,
      "pb": 4.0106,
      "evEbitdaTTM": 16.6553
    },
    {
      "date": "2026-11-09",
      "roeTTM": 10.92,
      "roicTTM": 7.35,
      "psTTM": 1.4166,
      "pb": 4.1493,
      "evEbitdaTTM": 17.1718
    },
    {
      "date": "2026-11-10",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.4166,
      "pb": 4.1756,
      "evEbitdaTTM": 17.1718
    },
    {
      "date": "2026-11-11",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.5534,
      "pb": 4.5789,
      "evEbitdaTTM": 18.6636
    },
    {
      "date": "2026-11-12",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.5182,
      "pb": 4.4749,
      "evEbitdaTTM": 18.2791
    },
    {
      "date": "2026-11-13",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.5182,
      "pb": 4.4749,
      "evEbitdaTTM": 18.2791
    },
    {
      "date": "2026-11-14",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.5537,
      "pb": 4.5797,
      "evEbitdaTTM": 18.6668
    },
    {
      "date": "2026-11-15",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.9967,
      "pb": 5.8855,
      "evEbitdaTTM": 23.4972
    },
    {
      "date": "2026-11-16",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.9892,
      "pb": 5.8634,
      "evEbitdaTTM": 23.4157
    },
    {
      "date": "2026-11-17",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.9892,
      "pb": 5.8634,
      "evEbitdaTTM": 23.4157
    },
    {
      "date": "2026-11-18",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.926,
      "pb": 5.6771,
      "evEbitdaTTM": 22.7265
    },
    {
      "date": "2026-11-19",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.8716,
      "pb": 5.5168,
      "evEbitdaTTM": 22.1333
    },
    {
      "date": "2026-11-20",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.9173,
      "pb": 5.6514,
      "evEbitdaTTM": 22.6314
    },
    {
      "date": "2026-11-21",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.0504,
      "pb": 6.0437,
      "evEbitdaTTM": 24.0824
    },
    {
      "date": "2026-11-22",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.8521,
      "pb": 5.4593,
      "evEbitdaTTM": 21.9207
    },
    {
      "date": "2026-11-23",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.8521,
      "pb": 5.4593,
      "evEbitdaTTM": 21.9207
    },
    {
      "date": "2026-11-24",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.8281,
      "pb": 5.3884,
      "evEbitdaTTM": 21.6584
    },
    {
      "date": "2026-11-25",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.0496,
      "pb": 6.0415,
      "evEbitdaTTM": 24.0744
    },
    {
      "date": "2026-11-26",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.9564,
      "pb": 5.7666,
      "evEbitdaTTM": 23.0575
    },
    {
      "date": "2026-11-27",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.8665,
      "pb": 5.5017,
      "evEbitdaTTM": 22.0774
    },
    {
      "date": "2026-11-28",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.8665,
      "pb": 5.5017,
      "evEbitdaTTM": 22.0774
    },
    {
      "date": "2026-11-29",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 1.9992,
      "pb": 5.8928,
      "evEbitdaTTM": 23.5244
    },
    {
      "date": "2026-11-30",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.0653,
      "pb": 6.0877,
      "evEbitdaTTM": 24.2455
    },
    {
      "date": "2026-12-01",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.0653,
      "pb": 6.0877,
      "evEbitdaTTM": 24.2455
    },
    {
      "date": "2026-12-02",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.0979,
      "pb": 6.1836,
      "evEbitdaTTM": 24.6003
    },
    {
      "date": "2026-12-03",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.1691,
      "pb": 6.3937,
      "evEbitdaTTM": 25.3776
    },
    {
      "date": "2026-12-04",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.1103,
      "pb": 6.2202,
      "evEbitdaTTM": 24.7356
    },
    {
      "date": "2026-12-05",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.1806,
      "pb": 6.4275,
      "evEbitdaTTM": 25.5023
    },
    {
      "date": "2026-12-06",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.049,
      "pb": 6.0398,
      "evEbitdaTTM": 24.068
    },
    {
      "date": "2026-12-07",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.0908,
      "pb": 6.1629,
      "evEbitdaTTM": 24.5237
    },
    {
      "date": "2026-12-08",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.0908,
      "pb": 6.1629,
      "evEbitdaTTM": 24.5237
    },
    {
      "date": "2026-12-09",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.8451,
      "pb": 8.3863,
      "evEbitdaTTM": 32.7487
    },
    {
      "date": "2026-12-10",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 2.8678,
      "pb": 8.4532,
      "evEbitdaTTM": 32.9966
    },
    {
      "date": "2026-12-11",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.6957,
      "pb": 10.8935,
      "evEbitdaTTM": 42.0242
    },
    {
      "date": "2026-12-12",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7035,
      "pb": 10.9164,
      "evEbitdaTTM": 42.1089
    },
    {
      "date": "2026-12-13",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7191,
      "pb": 10.9625,
      "evEbitdaTTM": 42.2792
    },
    {
      "date": "2026-12-14",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7102,
      "pb": 10.9361,
      "evEbitdaTTM": 42.1817
    },
    {
      "date": "2026-12-15",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7102,
      "pb": 10.9361,
      "evEbitdaTTM": 42.1817
    },
    {
      "date": "2026-12-16",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7278,
      "pb": 10.988,
      "evEbitdaTTM": 42.3736
    },
    {
      "date": "2026-12-17",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7228,
      "pb": 10.9733,
      "evEbitdaTTM": 42.3192
    },
    {
      "date": "2026-12-18",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7152,
      "pb": 10.9508,
      "evEbitdaTTM": 42.236
    },
    {
      "date": "2026-12-19",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.716,
      "pb": 10.9534,
      "evEbitdaTTM": 42.2456
    },
    {
      "date": "2026-12-20",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7184,
      "pb": 10.9603,
      "evEbitdaTTM": 42.2712
    },
    {
      "date": "2026-12-21",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.6955,
      "pb": 10.8929,
      "evEbitdaTTM": 42.0218
    },
    {
      "date": "2026-12-22",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.6955,
      "pb": 10.8929,
      "evEbitdaTTM": 42.0218
    },
    {
      "date": "2026-12-23",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.6955,
      "pb": 10.8929,
      "evEbitdaTTM": 42.0218
    },
    {
      "date": "2026-12-24",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7014,
      "pb": 10.9102,
      "evEbitdaTTM": 42.0857
    },
    {
      "date": "2026-12-25",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7152,
      "pb": 10.9508,
      "evEbitdaTTM": 42.236
    },
    {
      "date": "2026-12-26",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7197,
      "pb": 10.9642,
      "evEbitdaTTM": 42.2856
    },
    {
      "date": "2026-12-27",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7025,
      "pb": 10.9136,
      "evEbitdaTTM": 42.0985
    },
    {
      "date": "2026-12-28",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7025,
      "pb": 10.9136,
      "evEbitdaTTM": 42.0985
    },
    {
      "date": "2026-12-29",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7025,
      "pb": 10.9136,
      "evEbitdaTTM": 42.0985
    },
    {
      "date": "2026-12-30",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7025,
      "pb": 10.9136,
      "evEbitdaTTM": 42.0985
    },
    {
      "date": "2026-12-31",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7212,
      "pb": 10.9685,
      "evEbitdaTTM": 42.3016
    },
    {
      "date": "2027-01-01",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7215,
      "pb": 10.9694,
      "evEbitdaTTM": 42.3048
    },
    {
      "date": "2027-01-02",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7215,
      "pb": 10.9694,
      "evEbitdaTTM": 42.3048
    },
    {
      "date": "2027-01-03",
      "roeTTM": 10.93,
      "roicTTM": 7.359999999999999,
      "psTTM": 3.7181,
      "pb": 10.9594,
      "evEbitdaTTM": 42.268
    }
  ],
  "STX": [
    {
      "date": "2026-09-02",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.1237,
      "pb": 96.3652,
      "evEbitdaTTM": 49.9371
    },
    {
      "date": "2026-09-03",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.1237,
      "pb": 96.3652,
      "evEbitdaTTM": 49.9371
    },
    {
      "date": "2026-09-04",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.1237,
      "pb": 96.3652,
      "evEbitdaTTM": 49.9371
    },
    {
      "date": "2026-09-05",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.1237,
      "pb": 96.3652,
      "evEbitdaTTM": 49.9371
    },
    {
      "date": "2026-09-06",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 14.8422,
      "pb": 83.5259,
      "evEbitdaTTM": 43.3424
    },
    {
      "date": "2026-09-07",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.7839,
      "pb": 88.8254,
      "evEbitdaTTM": 46.0644
    },
    {
      "date": "2026-09-08",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.7839,
      "pb": 88.8254,
      "evEbitdaTTM": 46.0644
    },
    {
      "date": "2026-09-09",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.7839,
      "pb": 88.8254,
      "evEbitdaTTM": 46.0644
    },
    {
      "date": "2026-09-10",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.7839,
      "pb": 88.8254,
      "evEbitdaTTM": 46.0644
    },
    {
      "date": "2026-09-11",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 16.4649,
      "pb": 92.6575,
      "evEbitdaTTM": 48.0327
    },
    {
      "date": "2026-09-12",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.4797,
      "pb": 87.1135,
      "evEbitdaTTM": 45.1851
    },
    {
      "date": "2026-09-13",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.4797,
      "pb": 87.1135,
      "evEbitdaTTM": 45.1851
    },
    {
      "date": "2026-09-14",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.4797,
      "pb": 87.1135,
      "evEbitdaTTM": 45.1851
    },
    {
      "date": "2026-09-15",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.4797,
      "pb": 87.1135,
      "evEbitdaTTM": 45.1851
    },
    {
      "date": "2026-09-16",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.4797,
      "pb": 87.1135,
      "evEbitdaTTM": 45.1851
    },
    {
      "date": "2026-09-17",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.0206,
      "pb": 84.53,
      "evEbitdaTTM": 43.8581
    },
    {
      "date": "2026-09-18",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.0206,
      "pb": 84.53,
      "evEbitdaTTM": 43.8581
    },
    {
      "date": "2026-09-19",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.0206,
      "pb": 84.53,
      "evEbitdaTTM": 43.8581
    },
    {
      "date": "2026-09-20",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.1782,
      "pb": 85.4167,
      "evEbitdaTTM": 44.3136
    },
    {
      "date": "2026-09-21",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 16.0134,
      "pb": 90.1167,
      "evEbitdaTTM": 46.7276
    },
    {
      "date": "2026-09-22",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 16.0134,
      "pb": 90.1167,
      "evEbitdaTTM": 46.7276
    },
    {
      "date": "2026-09-23",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 16.359,
      "pb": 92.0616,
      "evEbitdaTTM": 47.7266
    },
    {
      "date": "2026-09-24",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 16.359,
      "pb": 92.0616,
      "evEbitdaTTM": 47.7266
    },
    {
      "date": "2026-09-25",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.2267,
      "pb": 96.9448,
      "evEbitdaTTM": 50.2347
    },
    {
      "date": "2026-09-26",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 16.8922,
      "pb": 95.0622,
      "evEbitdaTTM": 49.2678
    },
    {
      "date": "2026-09-27",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 16.8922,
      "pb": 95.0622,
      "evEbitdaTTM": 49.2678
    },
    {
      "date": "2026-09-28",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.0956,
      "pb": 96.2071,
      "evEbitdaTTM": 49.8558
    },
    {
      "date": "2026-09-29",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.0956,
      "pb": 96.2071,
      "evEbitdaTTM": 49.8558
    },
    {
      "date": "2026-09-30",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.0956,
      "pb": 96.2071,
      "evEbitdaTTM": 49.8558
    },
    {
      "date": "2026-10-01",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.0326,
      "pb": 95.8524,
      "evEbitdaTTM": 49.6737
    },
    {
      "date": "2026-10-02",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.1983,
      "pb": 96.7853,
      "evEbitdaTTM": 50.1528
    },
    {
      "date": "2026-10-03",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 17.6315,
      "pb": 99.2229,
      "evEbitdaTTM": 51.4048
    },
    {
      "date": "2026-10-04",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.8306,
      "pb": 89.0883,
      "evEbitdaTTM": 46.1994
    },
    {
      "date": "2026-10-05",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.8306,
      "pb": 89.0883,
      "evEbitdaTTM": 46.1994
    },
    {
      "date": "2026-10-06",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.8306,
      "pb": 89.0883,
      "evEbitdaTTM": 46.1994
    },
    {
      "date": "2026-10-07",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 16.541,
      "pb": 93.0863,
      "evEbitdaTTM": 48.2529
    },
    {
      "date": "2026-10-08",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.0221,
      "pb": 84.5384,
      "evEbitdaTTM": 43.8624
    },
    {
      "date": "2026-10-09",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.0583,
      "pb": 84.7419,
      "evEbitdaTTM": 43.967
    },
    {
      "date": "2026-10-10",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 15.0583,
      "pb": 84.7419,
      "evEbitdaTTM": 43.967
    },
    {
      "date": "2026-10-11",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 14.6001,
      "pb": 82.1637,
      "evEbitdaTTM": 42.6427
    },
    {
      "date": "2026-10-12",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 14.6001,
      "pb": 82.1637,
      "evEbitdaTTM": 42.6427
    },
    {
      "date": "2026-10-13",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 14.6001,
      "pb": 82.1637,
      "evEbitdaTTM": 42.6427
    },
    {
      "date": "2026-10-14",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 14.0454,
      "pb": 79.0419,
      "evEbitdaTTM": 41.0393
    },
    {
      "date": "2026-10-15",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 14.0454,
      "pb": 79.0419,
      "evEbitdaTTM": 41.0393
    },
    {
      "date": "2026-10-16",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 13.305,
      "pb": 74.875,
      "evEbitdaTTM": 38.899
    },
    {
      "date": "2026-10-17",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 12.8811,
      "pb": 72.4898,
      "evEbitdaTTM": 37.6739
    },
    {
      "date": "2026-10-18",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 12.8811,
      "pb": 72.4898,
      "evEbitdaTTM": 37.6739
    },
    {
      "date": "2026-10-19",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 11.9152,
      "pb": 67.0542,
      "evEbitdaTTM": 34.8821
    },
    {
      "date": "2026-10-20",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 11.9152,
      "pb": 67.0542,
      "evEbitdaTTM": 34.8821
    },
    {
      "date": "2026-10-21",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 11.9152,
      "pb": 67.0542,
      "evEbitdaTTM": 34.8821
    },
    {
      "date": "2026-10-22",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 12.5888,
      "pb": 70.8444,
      "evEbitdaTTM": 36.8288
    },
    {
      "date": "2026-10-23",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 12.9945,
      "pb": 73.1278,
      "evEbitdaTTM": 38.0016
    },
    {
      "date": "2026-10-24",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 11.9736,
      "pb": 67.3826,
      "evEbitdaTTM": 35.0508
    },
    {
      "date": "2026-10-25",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 11.7564,
      "pb": 66.1601,
      "evEbitdaTTM": 34.4229
    },
    {
      "date": "2026-10-26",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 11.7564,
      "pb": 66.1601,
      "evEbitdaTTM": 34.4229
    },
    {
      "date": "2026-10-27",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 11.7564,
      "pb": 66.1601,
      "evEbitdaTTM": 34.4229
    },
    {
      "date": "2026-10-28",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 12.0122,
      "pb": 67.5998,
      "evEbitdaTTM": 35.1623
    },
    {
      "date": "2026-10-29",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 12.453,
      "pb": 70.0805,
      "evEbitdaTTM": 36.4365
    },
    {
      "date": "2026-10-30",
      "roeTTM": 212.44,
      "roicTTM": 50.519999999999996,
      "psTTM": 12.453,
      "pb": 70.0805,
      "evEbitdaTTM": 36.4365
    },
    {
      "date": "2026-10-31",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 11.543,
      "pb": 46.1286,
      "evEbitdaTTM": 28.8704
    },
    {
      "date": "2026-11-01",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 11.543,
      "pb": 46.1286,
      "evEbitdaTTM": 28.8704
    },
    {
      "date": "2026-11-02",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.622,
      "pb": 42.448,
      "evEbitdaTTM": 26.5825
    },
    {
      "date": "2026-11-03",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.622,
      "pb": 42.448,
      "evEbitdaTTM": 26.5825
    },
    {
      "date": "2026-11-04",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.8778,
      "pb": 39.4741,
      "evEbitdaTTM": 24.734
    },
    {
      "date": "2026-11-05",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.0878,
      "pb": 40.3131,
      "evEbitdaTTM": 25.2555
    },
    {
      "date": "2026-11-06",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.2673,
      "pb": 37.0343,
      "evEbitdaTTM": 23.2173
    },
    {
      "date": "2026-11-07",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.2673,
      "pb": 37.0343,
      "evEbitdaTTM": 23.2173
    },
    {
      "date": "2026-11-08",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 7.6691,
      "pb": 30.6474,
      "evEbitdaTTM": 19.2472
    },
    {
      "date": "2026-11-09",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 7.6691,
      "pb": 30.6474,
      "evEbitdaTTM": 19.2472
    },
    {
      "date": "2026-11-10",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 7.6691,
      "pb": 30.6474,
      "evEbitdaTTM": 19.2472
    },
    {
      "date": "2026-11-11",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.4202,
      "pb": 33.649,
      "evEbitdaTTM": 21.1131
    },
    {
      "date": "2026-11-12",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.345,
      "pb": 33.3485,
      "evEbitdaTTM": 20.9263
    },
    {
      "date": "2026-11-13",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.345,
      "pb": 33.3485,
      "evEbitdaTTM": 20.9263
    },
    {
      "date": "2026-11-14",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.069,
      "pb": 36.2418,
      "evEbitdaTTM": 22.7247
    },
    {
      "date": "2026-11-15",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.7887,
      "pb": 35.1216,
      "evEbitdaTTM": 22.0284
    },
    {
      "date": "2026-11-16",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.7887,
      "pb": 35.1216,
      "evEbitdaTTM": 22.0284
    },
    {
      "date": "2026-11-17",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.7887,
      "pb": 35.1216,
      "evEbitdaTTM": 22.0284
    },
    {
      "date": "2026-11-18",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.7887,
      "pb": 35.1216,
      "evEbitdaTTM": 22.0284
    },
    {
      "date": "2026-11-19",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.3912,
      "pb": 33.5333,
      "evEbitdaTTM": 21.0412
    },
    {
      "date": "2026-11-20",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.5825,
      "pb": 34.2979,
      "evEbitdaTTM": 21.5164
    },
    {
      "date": "2026-11-21",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.6739,
      "pb": 34.6629,
      "evEbitdaTTM": 21.7433
    },
    {
      "date": "2026-11-22",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 7.6029,
      "pb": 30.3828,
      "evEbitdaTTM": 19.0828
    },
    {
      "date": "2026-11-23",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 7.6029,
      "pb": 30.3828,
      "evEbitdaTTM": 19.0828
    },
    {
      "date": "2026-11-24",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 7.6028,
      "pb": 30.3828,
      "evEbitdaTTM": 19.0828
    },
    {
      "date": "2026-11-25",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.6524,
      "pb": 34.5771,
      "evEbitdaTTM": 21.69
    },
    {
      "date": "2026-11-26",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.0266,
      "pb": 32.0761,
      "evEbitdaTTM": 20.1353
    },
    {
      "date": "2026-11-27",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 7.8577,
      "pb": 31.4013,
      "evEbitdaTTM": 19.7159
    },
    {
      "date": "2026-11-28",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 7.8577,
      "pb": 31.4013,
      "evEbitdaTTM": 19.7159
    },
    {
      "date": "2026-11-29",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 7.8577,
      "pb": 31.4013,
      "evEbitdaTTM": 19.7159
    },
    {
      "date": "2026-11-30",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.4787,
      "pb": 33.883,
      "evEbitdaTTM": 21.2585
    },
    {
      "date": "2026-12-01",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.4787,
      "pb": 33.883,
      "evEbitdaTTM": 21.2585
    },
    {
      "date": "2026-12-02",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.3759,
      "pb": 37.4684,
      "evEbitdaTTM": 23.4872
    },
    {
      "date": "2026-12-03",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.876,
      "pb": 39.4668,
      "evEbitdaTTM": 24.7294
    },
    {
      "date": "2026-12-04",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.6053,
      "pb": 38.3852,
      "evEbitdaTTM": 24.0571
    },
    {
      "date": "2026-12-05",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.6053,
      "pb": 38.3852,
      "evEbitdaTTM": 24.0571
    },
    {
      "date": "2026-12-06",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.0354,
      "pb": 36.1075,
      "evEbitdaTTM": 22.6413
    },
    {
      "date": "2026-12-07",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.0354,
      "pb": 36.1075,
      "evEbitdaTTM": 22.6413
    },
    {
      "date": "2026-12-08",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.0354,
      "pb": 36.1075,
      "evEbitdaTTM": 22.6413
    },
    {
      "date": "2026-12-09",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.4782,
      "pb": 33.881,
      "evEbitdaTTM": 21.2573
    },
    {
      "date": "2026-12-10",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.5474,
      "pb": 34.1576,
      "evEbitdaTTM": 21.4292
    },
    {
      "date": "2026-12-11",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.9489,
      "pb": 35.7618,
      "evEbitdaTTM": 22.4264
    },
    {
      "date": "2026-12-12",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.9489,
      "pb": 35.7618,
      "evEbitdaTTM": 22.4264
    },
    {
      "date": "2026-12-13",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.4767,
      "pb": 33.8751,
      "evEbitdaTTM": 21.2536
    },
    {
      "date": "2026-12-14",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.4767,
      "pb": 33.8751,
      "evEbitdaTTM": 21.2536
    },
    {
      "date": "2026-12-15",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.4767,
      "pb": 33.8751,
      "evEbitdaTTM": 21.2536
    },
    {
      "date": "2026-12-16",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.7457,
      "pb": 34.9501,
      "evEbitdaTTM": 21.9218
    },
    {
      "date": "2026-12-17",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 8.7457,
      "pb": 34.9501,
      "evEbitdaTTM": 21.9218
    },
    {
      "date": "2026-12-18",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.442,
      "pb": 37.7323,
      "evEbitdaTTM": 23.6513
    },
    {
      "date": "2026-12-19",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.442,
      "pb": 37.7323,
      "evEbitdaTTM": 23.6513
    },
    {
      "date": "2026-12-20",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.2074,
      "pb": 40.7911,
      "evEbitdaTTM": 25.5526
    },
    {
      "date": "2026-12-21",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.2074,
      "pb": 40.7911,
      "evEbitdaTTM": 25.5526
    },
    {
      "date": "2026-12-22",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.2074,
      "pb": 40.7911,
      "evEbitdaTTM": 25.5526
    },
    {
      "date": "2026-12-23",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.2074,
      "pb": 40.7911,
      "evEbitdaTTM": 25.5526
    },
    {
      "date": "2026-12-24",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.176,
      "pb": 40.6655,
      "evEbitdaTTM": 25.4745
    },
    {
      "date": "2026-12-25",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.176,
      "pb": 40.6655,
      "evEbitdaTTM": 25.4745
    },
    {
      "date": "2026-12-26",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.0833,
      "pb": 40.2952,
      "evEbitdaTTM": 25.2443
    },
    {
      "date": "2026-12-27",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.9988,
      "pb": 39.9575,
      "evEbitdaTTM": 25.0344
    },
    {
      "date": "2026-12-28",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.9988,
      "pb": 39.9575,
      "evEbitdaTTM": 25.0344
    },
    {
      "date": "2026-12-29",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.9988,
      "pb": 39.9575,
      "evEbitdaTTM": 25.0344
    },
    {
      "date": "2026-12-30",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 9.9988,
      "pb": 39.9575,
      "evEbitdaTTM": 25.0344
    },
    {
      "date": "2026-12-31",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.0899,
      "pb": 40.3218,
      "evEbitdaTTM": 25.2609
    },
    {
      "date": "2027-01-01",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.0276,
      "pb": 40.0725,
      "evEbitdaTTM": 25.1059
    },
    {
      "date": "2027-01-02",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.0276,
      "pb": 40.0725,
      "evEbitdaTTM": 25.1059
    },
    {
      "date": "2027-01-03",
      "roeTTM": 245.10999999999999,
      "roicTTM": 81.97,
      "psTTM": 10.0276,
      "pb": 40.0725,
      "evEbitdaTTM": 25.1059
    }
  ],
  "EME": [
    {
      "date": "2026-09-02",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.9859,
      "pb": 9.0549,
      "evEbitdaTTM": 17.9754
    },
    {
      "date": "2026-09-03",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.9859,
      "pb": 9.0549,
      "evEbitdaTTM": 17.9754
    },
    {
      "date": "2026-09-04",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.9859,
      "pb": 9.0549,
      "evEbitdaTTM": 17.9754
    },
    {
      "date": "2026-09-05",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7641,
      "pb": 8.0432,
      "evEbitdaTTM": 15.9159
    },
    {
      "date": "2026-09-06",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7641,
      "pb": 8.0432,
      "evEbitdaTTM": 15.9159
    },
    {
      "date": "2026-09-07",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7887,
      "pb": 8.1556,
      "evEbitdaTTM": 16.1446
    },
    {
      "date": "2026-09-08",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7887,
      "pb": 8.1556,
      "evEbitdaTTM": 16.1446
    },
    {
      "date": "2026-09-09",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7887,
      "pb": 8.1556,
      "evEbitdaTTM": 16.1446
    },
    {
      "date": "2026-09-10",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7887,
      "pb": 8.1556,
      "evEbitdaTTM": 16.1446
    },
    {
      "date": "2026-09-11",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8044,
      "pb": 8.2269,
      "evEbitdaTTM": 16.2899
    },
    {
      "date": "2026-09-12",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8479,
      "pb": 8.4256,
      "evEbitdaTTM": 16.6943
    },
    {
      "date": "2026-09-13",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8479,
      "pb": 8.4256,
      "evEbitdaTTM": 16.6943
    },
    {
      "date": "2026-09-14",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8516,
      "pb": 8.4422,
      "evEbitdaTTM": 16.728
    },
    {
      "date": "2026-09-15",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8516,
      "pb": 8.4422,
      "evEbitdaTTM": 16.728
    },
    {
      "date": "2026-09-16",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7781,
      "pb": 8.1071,
      "evEbitdaTTM": 16.0459
    },
    {
      "date": "2026-09-17",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7445,
      "pb": 7.954,
      "evEbitdaTTM": 15.7342
    },
    {
      "date": "2026-09-18",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7538,
      "pb": 7.9966,
      "evEbitdaTTM": 15.821
    },
    {
      "date": "2026-09-19",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7538,
      "pb": 7.9966,
      "evEbitdaTTM": 15.821
    },
    {
      "date": "2026-09-20",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7296,
      "pb": 7.8863,
      "evEbitdaTTM": 15.5964
    },
    {
      "date": "2026-09-21",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7791,
      "pb": 8.1116,
      "evEbitdaTTM": 16.055
    },
    {
      "date": "2026-09-22",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7791,
      "pb": 8.1116,
      "evEbitdaTTM": 16.055
    },
    {
      "date": "2026-09-23",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8017,
      "pb": 8.2148,
      "evEbitdaTTM": 16.265
    },
    {
      "date": "2026-09-24",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8017,
      "pb": 8.2148,
      "evEbitdaTTM": 16.265
    },
    {
      "date": "2026-09-25",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7957,
      "pb": 8.1876,
      "evEbitdaTTM": 16.2097
    },
    {
      "date": "2026-09-26",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7778,
      "pb": 8.1059,
      "evEbitdaTTM": 16.0433
    },
    {
      "date": "2026-09-27",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8033,
      "pb": 8.2221,
      "evEbitdaTTM": 16.28
    },
    {
      "date": "2026-09-28",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8078,
      "pb": 8.2427,
      "evEbitdaTTM": 16.3218
    },
    {
      "date": "2026-09-29",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8078,
      "pb": 8.2427,
      "evEbitdaTTM": 16.3218
    },
    {
      "date": "2026-09-30",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7958,
      "pb": 8.1881,
      "evEbitdaTTM": 16.2108
    },
    {
      "date": "2026-10-01",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7992,
      "pb": 8.2035,
      "evEbitdaTTM": 16.2421
    },
    {
      "date": "2026-10-02",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7834,
      "pb": 8.1313,
      "evEbitdaTTM": 16.0952
    },
    {
      "date": "2026-10-03",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8039,
      "pb": 8.2249,
      "evEbitdaTTM": 16.2857
    },
    {
      "date": "2026-10-04",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8805,
      "pb": 8.574,
      "evEbitdaTTM": 16.9964
    },
    {
      "date": "2026-10-05",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8805,
      "pb": 8.574,
      "evEbitdaTTM": 16.9964
    },
    {
      "date": "2026-10-06",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8657,
      "pb": 8.5065,
      "evEbitdaTTM": 16.859
    },
    {
      "date": "2026-10-07",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8655,
      "pb": 8.5055,
      "evEbitdaTTM": 16.857
    },
    {
      "date": "2026-10-08",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.9475,
      "pb": 8.8798,
      "evEbitdaTTM": 17.619
    },
    {
      "date": "2026-10-09",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8338,
      "pb": 8.3612,
      "evEbitdaTTM": 16.5632
    },
    {
      "date": "2026-10-10",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8338,
      "pb": 8.3612,
      "evEbitdaTTM": 16.5632
    },
    {
      "date": "2026-10-11",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8641,
      "pb": 8.4993,
      "evEbitdaTTM": 16.8444
    },
    {
      "date": "2026-10-12",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8724,
      "pb": 8.5372,
      "evEbitdaTTM": 16.9215
    },
    {
      "date": "2026-10-13",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8724,
      "pb": 8.5372,
      "evEbitdaTTM": 16.9215
    },
    {
      "date": "2026-10-14",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8667,
      "pb": 8.5113,
      "evEbitdaTTM": 16.8688
    },
    {
      "date": "2026-10-15",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8667,
      "pb": 8.5113,
      "evEbitdaTTM": 16.8688
    },
    {
      "date": "2026-10-16",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.8008,
      "pb": 8.2109,
      "evEbitdaTTM": 16.2571
    },
    {
      "date": "2026-10-17",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7123,
      "pb": 7.8072,
      "evEbitdaTTM": 15.4353
    },
    {
      "date": "2026-10-18",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7123,
      "pb": 7.8072,
      "evEbitdaTTM": 15.4353
    },
    {
      "date": "2026-10-19",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7116,
      "pb": 7.8041,
      "evEbitdaTTM": 15.4291
    },
    {
      "date": "2026-10-20",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7116,
      "pb": 7.8041,
      "evEbitdaTTM": 15.4291
    },
    {
      "date": "2026-10-21",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.7116,
      "pb": 7.8041,
      "evEbitdaTTM": 15.4291
    },
    {
      "date": "2026-10-22",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.6693,
      "pb": 7.6113,
      "evEbitdaTTM": 15.0366
    },
    {
      "date": "2026-10-23",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.6294,
      "pb": 7.4294,
      "evEbitdaTTM": 14.6663
    },
    {
      "date": "2026-10-24",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.5621,
      "pb": 7.1223,
      "evEbitdaTTM": 14.0411
    },
    {
      "date": "2026-10-25",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.5463,
      "pb": 7.0502,
      "evEbitdaTTM": 13.8942
    },
    {
      "date": "2026-10-26",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.5463,
      "pb": 7.0502,
      "evEbitdaTTM": 13.8942
    },
    {
      "date": "2026-10-27",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.5361,
      "pb": 7.0039,
      "evEbitdaTTM": 13.8
    },
    {
      "date": "2026-10-28",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.5763,
      "pb": 7.1873,
      "evEbitdaTTM": 14.1734
    },
    {
      "date": "2026-10-29",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.5802,
      "pb": 7.205,
      "evEbitdaTTM": 14.2095
    },
    {
      "date": "2026-10-30",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.6101,
      "pb": 7.3412,
      "evEbitdaTTM": 14.4866
    },
    {
      "date": "2026-10-31",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.6547,
      "pb": 7.5447,
      "evEbitdaTTM": 14.901
    },
    {
      "date": "2026-11-01",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.6128,
      "pb": 7.3535,
      "evEbitdaTTM": 14.5117
    },
    {
      "date": "2026-11-02",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.6117,
      "pb": 7.3488,
      "evEbitdaTTM": 14.5021
    },
    {
      "date": "2026-11-03",
      "roeTTM": 38.49,
      "roicTTM": 38.43,
      "psTTM": 1.6117,
      "pb": 7.3488,
      "evEbitdaTTM": 14.5021
    },
    {
      "date": "2026-11-04",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5288,
      "pb": 7.0927,
      "evEbitdaTTM": 13.7699
    },
    {
      "date": "2026-11-05",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.55,
      "pb": 7.1911,
      "evEbitdaTTM": 13.9658
    },
    {
      "date": "2026-11-06",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4037,
      "pb": 6.5122,
      "evEbitdaTTM": 12.6135
    },
    {
      "date": "2026-11-07",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4037,
      "pb": 6.5122,
      "evEbitdaTTM": 12.6135
    },
    {
      "date": "2026-11-08",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3428,
      "pb": 6.23,
      "evEbitdaTTM": 12.0514
    },
    {
      "date": "2026-11-09",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3429,
      "pb": 6.2301,
      "evEbitdaTTM": 12.0516
    },
    {
      "date": "2026-11-10",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3429,
      "pb": 6.2301,
      "evEbitdaTTM": 12.0516
    },
    {
      "date": "2026-11-11",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4178,
      "pb": 6.578,
      "evEbitdaTTM": 12.7447
    },
    {
      "date": "2026-11-12",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4184,
      "pb": 6.5805,
      "evEbitdaTTM": 12.7497
    },
    {
      "date": "2026-11-13",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4184,
      "pb": 6.5805,
      "evEbitdaTTM": 12.7497
    },
    {
      "date": "2026-11-14",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4618,
      "pb": 6.7818,
      "evEbitdaTTM": 13.1506
    },
    {
      "date": "2026-11-15",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.443,
      "pb": 6.6946,
      "evEbitdaTTM": 12.977
    },
    {
      "date": "2026-11-16",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4552,
      "pb": 6.7514,
      "evEbitdaTTM": 13.09
    },
    {
      "date": "2026-11-17",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4552,
      "pb": 6.7514,
      "evEbitdaTTM": 13.09
    },
    {
      "date": "2026-11-18",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4552,
      "pb": 6.7514,
      "evEbitdaTTM": 13.09
    },
    {
      "date": "2026-11-19",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4033,
      "pb": 6.5107,
      "evEbitdaTTM": 12.6107
    },
    {
      "date": "2026-11-20",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4307,
      "pb": 6.6376,
      "evEbitdaTTM": 12.8634
    },
    {
      "date": "2026-11-21",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4229,
      "pb": 6.6016,
      "evEbitdaTTM": 12.7916
    },
    {
      "date": "2026-11-22",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3505,
      "pb": 6.2657,
      "evEbitdaTTM": 12.1226
    },
    {
      "date": "2026-11-23",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3505,
      "pb": 6.2657,
      "evEbitdaTTM": 12.1226
    },
    {
      "date": "2026-11-24",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3315,
      "pb": 6.1776,
      "evEbitdaTTM": 11.947
    },
    {
      "date": "2026-11-25",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4382,
      "pb": 6.6724,
      "evEbitdaTTM": 12.9327
    },
    {
      "date": "2026-11-26",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3794,
      "pb": 6.3995,
      "evEbitdaTTM": 12.3892
    },
    {
      "date": "2026-11-27",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3426,
      "pb": 6.2291,
      "evEbitdaTTM": 12.0497
    },
    {
      "date": "2026-11-28",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3426,
      "pb": 6.2291,
      "evEbitdaTTM": 12.0497
    },
    {
      "date": "2026-11-29",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.3876,
      "pb": 6.4376,
      "evEbitdaTTM": 12.465
    },
    {
      "date": "2026-11-30",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4014,
      "pb": 6.5016,
      "evEbitdaTTM": 12.5925
    },
    {
      "date": "2026-12-01",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4014,
      "pb": 6.5016,
      "evEbitdaTTM": 12.5925
    },
    {
      "date": "2026-12-02",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4168,
      "pb": 6.5733,
      "evEbitdaTTM": 12.7353
    },
    {
      "date": "2026-12-03",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4703,
      "pb": 6.8215,
      "evEbitdaTTM": 13.2296
    },
    {
      "date": "2026-12-04",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5189,
      "pb": 7.0471,
      "evEbitdaTTM": 13.679
    },
    {
      "date": "2026-12-05",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5552,
      "pb": 7.2153,
      "evEbitdaTTM": 14.0141
    },
    {
      "date": "2026-12-06",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.473,
      "pb": 6.8337,
      "evEbitdaTTM": 13.2539
    },
    {
      "date": "2026-12-07",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4783,
      "pb": 6.8585,
      "evEbitdaTTM": 13.3033
    },
    {
      "date": "2026-12-08",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4783,
      "pb": 6.8585,
      "evEbitdaTTM": 13.3033
    },
    {
      "date": "2026-12-09",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4485,
      "pb": 6.7204,
      "evEbitdaTTM": 13.0283
    },
    {
      "date": "2026-12-10",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.421,
      "pb": 6.5928,
      "evEbitdaTTM": 12.774
    },
    {
      "date": "2026-12-11",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4724,
      "pb": 6.831,
      "evEbitdaTTM": 13.2486
    },
    {
      "date": "2026-12-12",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4401,
      "pb": 6.6814,
      "evEbitdaTTM": 12.9507
    },
    {
      "date": "2026-12-13",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.417,
      "pb": 6.5739,
      "evEbitdaTTM": 12.7365
    },
    {
      "date": "2026-12-14",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4113,
      "pb": 6.5478,
      "evEbitdaTTM": 12.6845
    },
    {
      "date": "2026-12-15",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4113,
      "pb": 6.5478,
      "evEbitdaTTM": 12.6845
    },
    {
      "date": "2026-12-16",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4208,
      "pb": 6.5919,
      "evEbitdaTTM": 12.7723
    },
    {
      "date": "2026-12-17",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4191,
      "pb": 6.5839,
      "evEbitdaTTM": 12.7563
    },
    {
      "date": "2026-12-18",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4103,
      "pb": 6.5431,
      "evEbitdaTTM": 12.6751
    },
    {
      "date": "2026-12-19",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4919,
      "pb": 6.9216,
      "evEbitdaTTM": 13.429
    },
    {
      "date": "2026-12-20",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5067,
      "pb": 6.9902,
      "evEbitdaTTM": 13.5658
    },
    {
      "date": "2026-12-21",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5167,
      "pb": 7.0366,
      "evEbitdaTTM": 13.6582
    },
    {
      "date": "2026-12-22",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5167,
      "pb": 7.0366,
      "evEbitdaTTM": 13.6582
    },
    {
      "date": "2026-12-23",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5167,
      "pb": 7.0366,
      "evEbitdaTTM": 13.6582
    },
    {
      "date": "2026-12-24",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5235,
      "pb": 7.0682,
      "evEbitdaTTM": 13.721
    },
    {
      "date": "2026-12-25",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.4952,
      "pb": 6.9369,
      "evEbitdaTTM": 13.4595
    },
    {
      "date": "2026-12-26",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5271,
      "pb": 7.085,
      "evEbitdaTTM": 13.7544
    },
    {
      "date": "2026-12-27",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.523,
      "pb": 7.066,
      "evEbitdaTTM": 13.7167
    },
    {
      "date": "2026-12-28",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.523,
      "pb": 7.066,
      "evEbitdaTTM": 13.7167
    },
    {
      "date": "2026-12-29",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.523,
      "pb": 7.066,
      "evEbitdaTTM": 13.7167
    },
    {
      "date": "2026-12-30",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.523,
      "pb": 7.066,
      "evEbitdaTTM": 13.7167
    },
    {
      "date": "2026-12-31",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5279,
      "pb": 7.0884,
      "evEbitdaTTM": 13.7614
    },
    {
      "date": "2027-01-01",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5187,
      "pb": 7.046,
      "evEbitdaTTM": 13.6767
    },
    {
      "date": "2027-01-02",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5187,
      "pb": 7.046,
      "evEbitdaTTM": 13.6767
    },
    {
      "date": "2027-01-03",
      "roeTTM": 38.85,
      "roicTTM": 38.79,
      "psTTM": 1.5112,
      "pb": 7.0113,
      "evEbitdaTTM": 13.6078
    }
  ],
  "FIX": [
    {
      "date": "2026-09-02",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.4548,
      "pb": 19.037,
      "evEbitdaTTM": 31.0474
    },
    {
      "date": "2026-09-03",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.4548,
      "pb": 19.037,
      "evEbitdaTTM": 31.0474
    },
    {
      "date": "2026-09-04",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.4548,
      "pb": 19.037,
      "evEbitdaTTM": 31.0474
    },
    {
      "date": "2026-09-05",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.0179,
      "pb": 17.5121,
      "evEbitdaTTM": 28.4852
    },
    {
      "date": "2026-09-06",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.0179,
      "pb": 17.5121,
      "evEbitdaTTM": 28.4852
    },
    {
      "date": "2026-09-07",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.0476,
      "pb": 17.6158,
      "evEbitdaTTM": 28.6594
    },
    {
      "date": "2026-09-08",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.0476,
      "pb": 17.6158,
      "evEbitdaTTM": 28.6594
    },
    {
      "date": "2026-09-09",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.0476,
      "pb": 17.6158,
      "evEbitdaTTM": 28.6594
    },
    {
      "date": "2026-09-10",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.0476,
      "pb": 17.6158,
      "evEbitdaTTM": 28.6594
    },
    {
      "date": "2026-09-11",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.0476,
      "pb": 17.6158,
      "evEbitdaTTM": 28.6594
    },
    {
      "date": "2026-09-12",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.2906,
      "pb": 18.4638,
      "evEbitdaTTM": 30.0843
    },
    {
      "date": "2026-09-13",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.2906,
      "pb": 18.4638,
      "evEbitdaTTM": 30.0843
    },
    {
      "date": "2026-09-14",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.2999,
      "pb": 18.4962,
      "evEbitdaTTM": 30.1387
    },
    {
      "date": "2026-09-15",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.2999,
      "pb": 18.4962,
      "evEbitdaTTM": 30.1387
    },
    {
      "date": "2026-09-16",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.2999,
      "pb": 18.4962,
      "evEbitdaTTM": 30.1387
    },
    {
      "date": "2026-09-17",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.9308,
      "pb": 17.2082,
      "evEbitdaTTM": 27.9745
    },
    {
      "date": "2026-09-18",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.9308,
      "pb": 17.2082,
      "evEbitdaTTM": 27.9745
    },
    {
      "date": "2026-09-19",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.9308,
      "pb": 17.2082,
      "evEbitdaTTM": 27.9745
    },
    {
      "date": "2026-09-20",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.9336,
      "pb": 17.2179,
      "evEbitdaTTM": 27.9907
    },
    {
      "date": "2026-09-21",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.1762,
      "pb": 18.0647,
      "evEbitdaTTM": 29.4136
    },
    {
      "date": "2026-09-22",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.1762,
      "pb": 18.0647,
      "evEbitdaTTM": 29.4136
    },
    {
      "date": "2026-09-23",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.1489,
      "pb": 17.9693,
      "evEbitdaTTM": 29.2533
    },
    {
      "date": "2026-09-24",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.1489,
      "pb": 17.9693,
      "evEbitdaTTM": 29.2533
    },
    {
      "date": "2026-09-25",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.0928,
      "pb": 17.7736,
      "evEbitdaTTM": 28.9246
    },
    {
      "date": "2026-09-26",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.0726,
      "pb": 17.7031,
      "evEbitdaTTM": 28.8061
    },
    {
      "date": "2026-09-27",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.1057,
      "pb": 17.8186,
      "evEbitdaTTM": 29.0001
    },
    {
      "date": "2026-09-28",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.1999,
      "pb": 18.1471,
      "evEbitdaTTM": 29.5522
    },
    {
      "date": "2026-09-29",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.1999,
      "pb": 18.1471,
      "evEbitdaTTM": 29.5522
    },
    {
      "date": "2026-09-30",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.1615,
      "pb": 18.0133,
      "evEbitdaTTM": 29.3273
    },
    {
      "date": "2026-10-01",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.166,
      "pb": 18.0289,
      "evEbitdaTTM": 29.3534
    },
    {
      "date": "2026-10-02",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.165,
      "pb": 18.0255,
      "evEbitdaTTM": 29.3478
    },
    {
      "date": "2026-10-03",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.1844,
      "pb": 18.0931,
      "evEbitdaTTM": 29.4614
    },
    {
      "date": "2026-10-04",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.4668,
      "pb": 19.0788,
      "evEbitdaTTM": 31.1176
    },
    {
      "date": "2026-10-05",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.4668,
      "pb": 19.0788,
      "evEbitdaTTM": 31.1176
    },
    {
      "date": "2026-10-06",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.4165,
      "pb": 18.903,
      "evEbitdaTTM": 30.8223
    },
    {
      "date": "2026-10-07",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.4039,
      "pb": 18.8592,
      "evEbitdaTTM": 30.7486
    },
    {
      "date": "2026-10-08",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.6547,
      "pb": 19.7343,
      "evEbitdaTTM": 32.2191
    },
    {
      "date": "2026-10-09",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.3473,
      "pb": 18.6615,
      "evEbitdaTTM": 30.4165
    },
    {
      "date": "2026-10-10",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.3473,
      "pb": 18.6615,
      "evEbitdaTTM": 30.4165
    },
    {
      "date": "2026-10-11",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.3898,
      "pb": 18.8099,
      "evEbitdaTTM": 30.6659
    },
    {
      "date": "2026-10-12",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.3778,
      "pb": 18.7683,
      "evEbitdaTTM": 30.5959
    },
    {
      "date": "2026-10-13",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.3778,
      "pb": 18.7683,
      "evEbitdaTTM": 30.5959
    },
    {
      "date": "2026-10-14",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.2687,
      "pb": 18.3875,
      "evEbitdaTTM": 29.956
    },
    {
      "date": "2026-10-15",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 5.2687,
      "pb": 18.3875,
      "evEbitdaTTM": 29.956
    },
    {
      "date": "2026-10-16",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.9179,
      "pb": 17.163,
      "evEbitdaTTM": 27.8986
    },
    {
      "date": "2026-10-17",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.5388,
      "pb": 15.84,
      "evEbitdaTTM": 25.6754
    },
    {
      "date": "2026-10-18",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.5388,
      "pb": 15.84,
      "evEbitdaTTM": 25.6754
    },
    {
      "date": "2026-10-19",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.5108,
      "pb": 15.7423,
      "evEbitdaTTM": 25.5113
    },
    {
      "date": "2026-10-20",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.5108,
      "pb": 15.7423,
      "evEbitdaTTM": 25.5113
    },
    {
      "date": "2026-10-21",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.5108,
      "pb": 15.7423,
      "evEbitdaTTM": 25.5113
    },
    {
      "date": "2026-10-22",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.4306,
      "pb": 15.4623,
      "evEbitdaTTM": 25.0409
    },
    {
      "date": "2026-10-23",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.3835,
      "pb": 15.2979,
      "evEbitdaTTM": 24.7646
    },
    {
      "date": "2026-10-24",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 4.0055,
      "pb": 13.979,
      "evEbitdaTTM": 22.5484
    },
    {
      "date": "2026-10-25",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 3.6859,
      "pb": 12.8636,
      "evEbitdaTTM": 20.6743
    },
    {
      "date": "2026-10-26",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 3.6859,
      "pb": 12.8636,
      "evEbitdaTTM": 20.6743
    },
    {
      "date": "2026-10-27",
      "roeTTM": 53.55,
      "roicTTM": 51.739999999999995,
      "psTTM": 3.6387,
      "pb": 12.6989,
      "evEbitdaTTM": 20.3975
    },
    {
      "date": "2026-10-28",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.506,
      "pb": 13.1856,
      "evEbitdaTTM": 19.3465
    },
    {
      "date": "2026-10-29",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.5723,
      "pb": 13.4351,
      "evEbitdaTTM": 19.7309
    },
    {
      "date": "2026-10-30",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.7211,
      "pb": 13.9945,
      "evEbitdaTTM": 20.593
    },
    {
      "date": "2026-10-31",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.8377,
      "pb": 14.4329,
      "evEbitdaTTM": 21.2686
    },
    {
      "date": "2026-11-01",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.4751,
      "pb": 13.0692,
      "evEbitdaTTM": 19.167
    },
    {
      "date": "2026-11-02",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.4381,
      "pb": 12.9303,
      "evEbitdaTTM": 18.953
    },
    {
      "date": "2026-11-03",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.4381,
      "pb": 12.9303,
      "evEbitdaTTM": 18.953
    },
    {
      "date": "2026-11-04",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.4825,
      "pb": 13.097,
      "evEbitdaTTM": 19.2099
    },
    {
      "date": "2026-11-05",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.551,
      "pb": 13.3549,
      "evEbitdaTTM": 19.6074
    },
    {
      "date": "2026-11-06",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.0122,
      "pb": 11.3284,
      "evEbitdaTTM": 16.4842
    },
    {
      "date": "2026-11-07",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.0122,
      "pb": 11.3284,
      "evEbitdaTTM": 16.4842
    },
    {
      "date": "2026-11-08",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.7996,
      "pb": 10.5288,
      "evEbitdaTTM": 15.252
    },
    {
      "date": "2026-11-09",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.838,
      "pb": 10.6733,
      "evEbitdaTTM": 15.4747
    },
    {
      "date": "2026-11-10",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.838,
      "pb": 10.6733,
      "evEbitdaTTM": 15.4747
    },
    {
      "date": "2026-11-11",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.044,
      "pb": 11.448,
      "evEbitdaTTM": 16.6685
    },
    {
      "date": "2026-11-12",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1297,
      "pb": 11.7703,
      "evEbitdaTTM": 17.1653
    },
    {
      "date": "2026-11-13",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1297,
      "pb": 11.7703,
      "evEbitdaTTM": 17.1653
    },
    {
      "date": "2026-11-14",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1584,
      "pb": 11.8784,
      "evEbitdaTTM": 17.3318
    },
    {
      "date": "2026-11-15",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.0546,
      "pb": 11.4878,
      "evEbitdaTTM": 16.7298
    },
    {
      "date": "2026-11-16",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.103,
      "pb": 11.6699,
      "evEbitdaTTM": 17.0105
    },
    {
      "date": "2026-11-17",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.103,
      "pb": 11.6699,
      "evEbitdaTTM": 17.0105
    },
    {
      "date": "2026-11-18",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.9822,
      "pb": 11.2155,
      "evEbitdaTTM": 16.3103
    },
    {
      "date": "2026-11-19",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.9635,
      "pb": 11.1451,
      "evEbitdaTTM": 16.2018
    },
    {
      "date": "2026-11-20",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1919,
      "pb": 12.0044,
      "evEbitdaTTM": 17.5261
    },
    {
      "date": "2026-11-21",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.164,
      "pb": 11.8994,
      "evEbitdaTTM": 17.3642
    },
    {
      "date": "2026-11-22",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.8896,
      "pb": 10.8674,
      "evEbitdaTTM": 15.7738
    },
    {
      "date": "2026-11-23",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.8896,
      "pb": 10.8674,
      "evEbitdaTTM": 15.7738
    },
    {
      "date": "2026-11-24",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.9077,
      "pb": 10.9353,
      "evEbitdaTTM": 15.8784
    },
    {
      "date": "2026-11-25",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.2392,
      "pb": 12.1822,
      "evEbitdaTTM": 17.8001
    },
    {
      "date": "2026-11-26",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.0303,
      "pb": 11.3966,
      "evEbitdaTTM": 16.5893
    },
    {
      "date": "2026-11-27",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.8865,
      "pb": 10.8556,
      "evEbitdaTTM": 15.7556
    },
    {
      "date": "2026-11-28",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 2.8865,
      "pb": 10.8556,
      "evEbitdaTTM": 15.7556
    },
    {
      "date": "2026-11-29",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.0669,
      "pb": 11.5343,
      "evEbitdaTTM": 16.8016
    },
    {
      "date": "2026-11-30",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.148,
      "pb": 11.8392,
      "evEbitdaTTM": 17.2714
    },
    {
      "date": "2026-12-01",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.148,
      "pb": 11.8392,
      "evEbitdaTTM": 17.2714
    },
    {
      "date": "2026-12-02",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1718,
      "pb": 11.9287,
      "evEbitdaTTM": 17.4094
    },
    {
      "date": "2026-12-03",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3194,
      "pb": 12.4839,
      "evEbitdaTTM": 18.2649
    },
    {
      "date": "2026-12-04",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.4334,
      "pb": 12.9127,
      "evEbitdaTTM": 18.9258
    },
    {
      "date": "2026-12-05",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.5098,
      "pb": 13.2,
      "evEbitdaTTM": 19.3686
    },
    {
      "date": "2026-12-06",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.2759,
      "pb": 12.3203,
      "evEbitdaTTM": 18.0129
    },
    {
      "date": "2026-12-07",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3001,
      "pb": 12.4112,
      "evEbitdaTTM": 18.1529
    },
    {
      "date": "2026-12-08",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3001,
      "pb": 12.4112,
      "evEbitdaTTM": 18.1529
    },
    {
      "date": "2026-12-09",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1862,
      "pb": 11.9827,
      "evEbitdaTTM": 17.4925
    },
    {
      "date": "2026-12-10",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1467,
      "pb": 11.8343,
      "evEbitdaTTM": 17.2639
    },
    {
      "date": "2026-12-11",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.242,
      "pb": 12.1926,
      "evEbitdaTTM": 17.816
    },
    {
      "date": "2026-12-12",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1245,
      "pb": 11.7509,
      "evEbitdaTTM": 17.1354
    },
    {
      "date": "2026-12-13",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.0235,
      "pb": 11.3711,
      "evEbitdaTTM": 16.5501
    },
    {
      "date": "2026-12-14",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.0638,
      "pb": 11.5227,
      "evEbitdaTTM": 16.7837
    },
    {
      "date": "2026-12-15",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.0638,
      "pb": 11.5227,
      "evEbitdaTTM": 16.7837
    },
    {
      "date": "2026-12-16",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.0995,
      "pb": 11.6567,
      "evEbitdaTTM": 16.9903
    },
    {
      "date": "2026-12-17",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1057,
      "pb": 11.6801,
      "evEbitdaTTM": 17.0263
    },
    {
      "date": "2026-12-18",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.1134,
      "pb": 11.709,
      "evEbitdaTTM": 17.0708
    },
    {
      "date": "2026-12-19",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3857,
      "pb": 12.7331,
      "evEbitdaTTM": 18.6491
    },
    {
      "date": "2026-12-20",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3733,
      "pb": 12.6865,
      "evEbitdaTTM": 18.5772
    },
    {
      "date": "2026-12-21",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3955,
      "pb": 12.77,
      "evEbitdaTTM": 18.706
    },
    {
      "date": "2026-12-22",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3955,
      "pb": 12.77,
      "evEbitdaTTM": 18.706
    },
    {
      "date": "2026-12-23",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3955,
      "pb": 12.77,
      "evEbitdaTTM": 18.706
    },
    {
      "date": "2026-12-24",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3956,
      "pb": 12.7703,
      "evEbitdaTTM": 18.7064
    },
    {
      "date": "2026-12-25",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.272,
      "pb": 12.3056,
      "evEbitdaTTM": 17.9903
    },
    {
      "date": "2026-12-26",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.369,
      "pb": 12.6704,
      "evEbitdaTTM": 18.5524
    },
    {
      "date": "2026-12-27",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3229,
      "pb": 12.4968,
      "evEbitdaTTM": 18.2848
    },
    {
      "date": "2026-12-28",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3229,
      "pb": 12.4968,
      "evEbitdaTTM": 18.2848
    },
    {
      "date": "2026-12-29",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3229,
      "pb": 12.4968,
      "evEbitdaTTM": 18.2848
    },
    {
      "date": "2026-12-30",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3229,
      "pb": 12.4968,
      "evEbitdaTTM": 18.2848
    },
    {
      "date": "2026-12-31",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3081,
      "pb": 12.4412,
      "evEbitdaTTM": 18.1992
    },
    {
      "date": "2027-01-01",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3016,
      "pb": 12.4168,
      "evEbitdaTTM": 18.1616
    },
    {
      "date": "2027-01-02",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.3016,
      "pb": 12.4168,
      "evEbitdaTTM": 18.1616
    },
    {
      "date": "2027-01-03",
      "roeTTM": 55.24,
      "roicTTM": 53.93,
      "psTTM": 3.276,
      "pb": 12.3205,
      "evEbitdaTTM": 18.0132
    }
  ],
  "BE": [
    {
      "date": "2026-09-02",
      "roeTTM": 0.8200000000000001,
      "roicTTM": 0.21,
      "psTTM": 28.5474,
      "pb": 75.8717,
      "evEbitdaTTM": 598.6506
    },
    {
      "date": "2026-09-03",
      "roeTTM": 0.8200000000000001,
      "roicTTM": 0.21,
      "psTTM": 28.5474,
      "pb": 75.8717,
      "evEbitdaTTM": 598.6506
    },
    {
      "date": "2026-09-04",
      "roeTTM": 0.8200000000000001,
      "roicTTM": 0.21,
      "psTTM": 28.5474,
      "pb": 75.8717,
      "evEbitdaTTM": 598.6506
    },
    {
      "date": "2026-09-05",
      "roeTTM": 0.8200000000000001,
      "roicTTM": 0.21,
      "psTTM": 28.5474,
      "pb": 75.8717,
      "evEbitdaTTM": 598.6506
    },
    {
      "date": "2026-09-06",
      "roeTTM": 0.8200000000000001,
      "roicTTM": 0.21,
      "psTTM": 28.4326,
      "pb": 75.5665,
      "evEbitdaTTM": 596.2536
    },
    {
      "date": "2026-09-07",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 23.9234,
      "pb": 46.2018,
      "evEbitdaTTM": 221.3491
    },
    {
      "date": "2026-09-08",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 23.9234,
      "pb": 46.2018,
      "evEbitdaTTM": 221.3491
    },
    {
      "date": "2026-09-09",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 23.9234,
      "pb": 46.2018,
      "evEbitdaTTM": 221.3491
    },
    {
      "date": "2026-09-10",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 23.9234,
      "pb": 46.2018,
      "evEbitdaTTM": 221.3491
    },
    {
      "date": "2026-09-11",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 25.79,
      "pb": 49.8066,
      "evEbitdaTTM": 238.6146
    },
    {
      "date": "2026-09-12",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 25.8993,
      "pb": 50.0176,
      "evEbitdaTTM": 239.6252
    },
    {
      "date": "2026-09-13",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 25.8993,
      "pb": 50.0176,
      "evEbitdaTTM": 239.6252
    },
    {
      "date": "2026-09-14",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 26.088,
      "pb": 50.3821,
      "evEbitdaTTM": 241.371
    },
    {
      "date": "2026-09-15",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 26.088,
      "pb": 50.3821,
      "evEbitdaTTM": 241.371
    },
    {
      "date": "2026-09-16",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 24.3189,
      "pb": 46.9655,
      "evEbitdaTTM": 225.007
    },
    {
      "date": "2026-09-17",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 24.3189,
      "pb": 46.9655,
      "evEbitdaTTM": 225.007
    },
    {
      "date": "2026-09-18",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 24.3189,
      "pb": 46.9655,
      "evEbitdaTTM": 225.007
    },
    {
      "date": "2026-09-19",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 24.3189,
      "pb": 46.9655,
      "evEbitdaTTM": 225.007
    },
    {
      "date": "2026-09-20",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 26.562,
      "pb": 51.2975,
      "evEbitdaTTM": 245.7552
    },
    {
      "date": "2026-09-21",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 25.1306,
      "pb": 48.5331,
      "evEbitdaTTM": 232.5152
    },
    {
      "date": "2026-09-22",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 25.1306,
      "pb": 48.5331,
      "evEbitdaTTM": 232.5152
    },
    {
      "date": "2026-09-23",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 25.9267,
      "pb": 50.0706,
      "evEbitdaTTM": 239.879
    },
    {
      "date": "2026-09-24",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 25.9267,
      "pb": 50.0706,
      "evEbitdaTTM": 239.879
    },
    {
      "date": "2026-09-25",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 25.9083,
      "pb": 50.035,
      "evEbitdaTTM": 239.7084
    },
    {
      "date": "2026-09-26",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 25.1566,
      "pb": 48.5834,
      "evEbitdaTTM": 232.7559
    },
    {
      "date": "2026-09-27",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.5232,
      "pb": 53.1538,
      "evEbitdaTTM": 254.6461
    },
    {
      "date": "2026-09-28",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.3132,
      "pb": 52.7482,
      "evEbitdaTTM": 252.7034
    },
    {
      "date": "2026-09-29",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.3132,
      "pb": 52.7482,
      "evEbitdaTTM": 252.7034
    },
    {
      "date": "2026-09-30",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.3132,
      "pb": 52.7482,
      "evEbitdaTTM": 252.7034
    },
    {
      "date": "2026-10-01",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.535,
      "pb": 53.1767,
      "evEbitdaTTM": 254.7555
    },
    {
      "date": "2026-10-02",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 26.273,
      "pb": 50.7393,
      "evEbitdaTTM": 243.0819
    },
    {
      "date": "2026-10-03",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 26.2063,
      "pb": 50.6105,
      "evEbitdaTTM": 242.4649
    },
    {
      "date": "2026-10-04",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.5639,
      "pb": 53.2324,
      "evEbitdaTTM": 255.0224
    },
    {
      "date": "2026-10-05",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.5639,
      "pb": 53.2324,
      "evEbitdaTTM": 255.0224
    },
    {
      "date": "2026-10-06",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.3558,
      "pb": 52.8305,
      "evEbitdaTTM": 253.0972
    },
    {
      "date": "2026-10-07",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.2006,
      "pb": 52.5308,
      "evEbitdaTTM": 251.662
    },
    {
      "date": "2026-10-08",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 28.3302,
      "pb": 54.7124,
      "evEbitdaTTM": 262.1106
    },
    {
      "date": "2026-10-09",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.4102,
      "pb": 52.9355,
      "evEbitdaTTM": 253.6004
    },
    {
      "date": "2026-10-10",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 27.4102,
      "pb": 52.9355,
      "evEbitdaTTM": 253.6004
    },
    {
      "date": "2026-10-11",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 26.2465,
      "pb": 50.6882,
      "evEbitdaTTM": 242.8368
    },
    {
      "date": "2026-10-12",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 26.5374,
      "pb": 51.25,
      "evEbitdaTTM": 245.5277
    },
    {
      "date": "2026-10-13",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 26.5374,
      "pb": 51.25,
      "evEbitdaTTM": 245.5277
    },
    {
      "date": "2026-10-14",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 24.5989,
      "pb": 47.5063,
      "evEbitdaTTM": 227.5972
    },
    {
      "date": "2026-10-15",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 24.5989,
      "pb": 47.5063,
      "evEbitdaTTM": 227.5972
    },
    {
      "date": "2026-10-16",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 22.6585,
      "pb": 43.7589,
      "evEbitdaTTM": 209.6492
    },
    {
      "date": "2026-10-17",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 21.9536,
      "pb": 42.3977,
      "evEbitdaTTM": 203.1296
    },
    {
      "date": "2026-10-18",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 21.9536,
      "pb": 42.3977,
      "evEbitdaTTM": 203.1296
    },
    {
      "date": "2026-10-19",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 20.9376,
      "pb": 40.4354,
      "evEbitdaTTM": 193.7314
    },
    {
      "date": "2026-10-20",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 20.9376,
      "pb": 40.4354,
      "evEbitdaTTM": 193.7314
    },
    {
      "date": "2026-10-21",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 20.9376,
      "pb": 40.4354,
      "evEbitdaTTM": 193.7314
    },
    {
      "date": "2026-10-22",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 21.1145,
      "pb": 40.7771,
      "evEbitdaTTM": 195.3678
    },
    {
      "date": "2026-10-23",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 22.6434,
      "pb": 43.7297,
      "evEbitdaTTM": 209.5092
    },
    {
      "date": "2026-10-24",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 20.1741,
      "pb": 38.961,
      "evEbitdaTTM": 186.6695
    },
    {
      "date": "2026-10-25",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 18.3047,
      "pb": 35.3506,
      "evEbitdaTTM": 169.3778
    },
    {
      "date": "2026-10-26",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 18.3047,
      "pb": 35.3506,
      "evEbitdaTTM": 169.3778
    },
    {
      "date": "2026-10-27",
      "roeTTM": 24.77,
      "roicTTM": 7.140000000000001,
      "psTTM": 18.2876,
      "pb": 35.3177,
      "evEbitdaTTM": 169.2203
    },
    {
      "date": "2026-10-28",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.9063,
      "pb": 31.5178,
      "evEbitdaTTM": 110.0421
    },
    {
      "date": "2026-10-29",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.9392,
      "pb": 33.5644,
      "evEbitdaTTM": 117.1675
    },
    {
      "date": "2026-10-30",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 17.703,
      "pb": 35.078,
      "evEbitdaTTM": 122.4371
    },
    {
      "date": "2026-10-31",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 17.0569,
      "pb": 33.7977,
      "evEbitdaTTM": 117.9797
    },
    {
      "date": "2026-11-01",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 17.0569,
      "pb": 33.7977,
      "evEbitdaTTM": 117.9797
    },
    {
      "date": "2026-11-02",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.6839,
      "pb": 31.0773,
      "evEbitdaTTM": 108.5084
    },
    {
      "date": "2026-11-03",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.6839,
      "pb": 31.0773,
      "evEbitdaTTM": 108.5084
    },
    {
      "date": "2026-11-04",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.2447,
      "pb": 30.2069,
      "evEbitdaTTM": 105.4782
    },
    {
      "date": "2026-11-05",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.5098,
      "pb": 32.7138,
      "evEbitdaTTM": 114.2059
    },
    {
      "date": "2026-11-06",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.3067,
      "pb": 30.3299,
      "evEbitdaTTM": 105.9062
    },
    {
      "date": "2026-11-07",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.3067,
      "pb": 30.3299,
      "evEbitdaTTM": 105.9062
    },
    {
      "date": "2026-11-08",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.4152,
      "pb": 26.5817,
      "evEbitdaTTM": 92.8569
    },
    {
      "date": "2026-11-09",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.3735,
      "pb": 26.4991,
      "evEbitdaTTM": 92.5693
    },
    {
      "date": "2026-11-10",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.3735,
      "pb": 26.4991,
      "evEbitdaTTM": 92.5693
    },
    {
      "date": "2026-11-11",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.1262,
      "pb": 29.9721,
      "evEbitdaTTM": 104.6608
    },
    {
      "date": "2026-11-12",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.1987,
      "pb": 28.1343,
      "evEbitdaTTM": 98.2622
    },
    {
      "date": "2026-11-13",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.1987,
      "pb": 28.1343,
      "evEbitdaTTM": 98.2622
    },
    {
      "date": "2026-11-14",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.7094,
      "pb": 31.1278,
      "evEbitdaTTM": 108.6841
    },
    {
      "date": "2026-11-15",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.736,
      "pb": 29.1989,
      "evEbitdaTTM": 101.9687
    },
    {
      "date": "2026-11-16",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.8209,
      "pb": 29.3672,
      "evEbitdaTTM": 102.5545
    },
    {
      "date": "2026-11-17",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.8209,
      "pb": 29.3672,
      "evEbitdaTTM": 102.5545
    },
    {
      "date": "2026-11-18",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.8209,
      "pb": 29.3672,
      "evEbitdaTTM": 102.5545
    },
    {
      "date": "2026-11-19",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.121,
      "pb": 25.9989,
      "evEbitdaTTM": 90.8279
    },
    {
      "date": "2026-11-20",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.3495,
      "pb": 26.4517,
      "evEbitdaTTM": 92.4043
    },
    {
      "date": "2026-11-21",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.2762,
      "pb": 26.3064,
      "evEbitdaTTM": 91.8983
    },
    {
      "date": "2026-11-22",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 11.1618,
      "pb": 22.1168,
      "evEbitdaTTM": 77.312
    },
    {
      "date": "2026-11-23",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 11.1618,
      "pb": 22.1168,
      "evEbitdaTTM": 77.312
    },
    {
      "date": "2026-11-24",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 10.992,
      "pb": 21.7803,
      "evEbitdaTTM": 76.1404
    },
    {
      "date": "2026-11-25",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 12.9759,
      "pb": 25.7114,
      "evEbitdaTTM": 89.8267
    },
    {
      "date": "2026-11-26",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 12.0187,
      "pb": 23.8146,
      "evEbitdaTTM": 83.2232
    },
    {
      "date": "2026-11-27",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 11.9234,
      "pb": 23.6258,
      "evEbitdaTTM": 82.5656
    },
    {
      "date": "2026-11-28",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 11.9234,
      "pb": 23.6258,
      "evEbitdaTTM": 82.5656
    },
    {
      "date": "2026-11-29",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 11.8025,
      "pb": 23.3864,
      "evEbitdaTTM": 81.7321
    },
    {
      "date": "2026-11-30",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 12.5845,
      "pb": 24.9359,
      "evEbitdaTTM": 87.1267
    },
    {
      "date": "2026-12-01",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 12.5845,
      "pb": 24.9359,
      "evEbitdaTTM": 87.1267
    },
    {
      "date": "2026-12-02",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.568,
      "pb": 26.8846,
      "evEbitdaTTM": 93.9113
    },
    {
      "date": "2026-12-03",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 17.7953,
      "pb": 35.2608,
      "evEbitdaTTM": 123.0734
    },
    {
      "date": "2026-12-04",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 17.5181,
      "pb": 34.7117,
      "evEbitdaTTM": 121.1616
    },
    {
      "date": "2026-12-05",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 17.6472,
      "pb": 34.9675,
      "evEbitdaTTM": 122.0522
    },
    {
      "date": "2026-12-06",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.8002,
      "pb": 33.2891,
      "evEbitdaTTM": 116.209
    },
    {
      "date": "2026-12-07",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.6365,
      "pb": 32.9648,
      "evEbitdaTTM": 115.08
    },
    {
      "date": "2026-12-08",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.6365,
      "pb": 32.9648,
      "evEbitdaTTM": 115.08
    },
    {
      "date": "2026-12-09",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.01,
      "pb": 29.7419,
      "evEbitdaTTM": 103.8593
    },
    {
      "date": "2026-12-10",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.5157,
      "pb": 28.7624,
      "evEbitdaTTM": 100.4489
    },
    {
      "date": "2026-12-11",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.7333,
      "pb": 29.1937,
      "evEbitdaTTM": 101.9505
    },
    {
      "date": "2026-12-12",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.7333,
      "pb": 29.1937,
      "evEbitdaTTM": 101.9505
    },
    {
      "date": "2026-12-13",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.6177,
      "pb": 26.9831,
      "evEbitdaTTM": 94.2543
    },
    {
      "date": "2026-12-14",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.5819,
      "pb": 26.9121,
      "evEbitdaTTM": 94.0072
    },
    {
      "date": "2026-12-15",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.5819,
      "pb": 26.9121,
      "evEbitdaTTM": 94.0072
    },
    {
      "date": "2026-12-16",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.8698,
      "pb": 27.4827,
      "evEbitdaTTM": 95.9936
    },
    {
      "date": "2026-12-17",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 13.8698,
      "pb": 27.4827,
      "evEbitdaTTM": 95.9936
    },
    {
      "date": "2026-12-18",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 14.7383,
      "pb": 29.2035,
      "evEbitdaTTM": 101.9847
    },
    {
      "date": "2026-12-19",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.4493,
      "pb": 32.5939,
      "evEbitdaTTM": 113.7886
    },
    {
      "date": "2026-12-20",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.2282,
      "pb": 32.1557,
      "evEbitdaTTM": 112.2628
    },
    {
      "date": "2026-12-21",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.4328,
      "pb": 32.561,
      "evEbitdaTTM": 113.6741
    },
    {
      "date": "2026-12-22",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.4328,
      "pb": 32.561,
      "evEbitdaTTM": 113.6741
    },
    {
      "date": "2026-12-23",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.4328,
      "pb": 32.561,
      "evEbitdaTTM": 113.6741
    },
    {
      "date": "2026-12-24",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.2668,
      "pb": 32.2321,
      "evEbitdaTTM": 112.5291
    },
    {
      "date": "2026-12-25",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 15.9804,
      "pb": 31.6647,
      "evEbitdaTTM": 110.5533
    },
    {
      "date": "2026-12-26",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.7909,
      "pb": 33.2708,
      "evEbitdaTTM": 116.1451
    },
    {
      "date": "2026-12-27",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.398,
      "pb": 32.4922,
      "evEbitdaTTM": 113.4344
    },
    {
      "date": "2026-12-28",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.398,
      "pb": 32.4922,
      "evEbitdaTTM": 113.4344
    },
    {
      "date": "2026-12-29",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.398,
      "pb": 32.4922,
      "evEbitdaTTM": 113.4344
    },
    {
      "date": "2026-12-30",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.398,
      "pb": 32.4922,
      "evEbitdaTTM": 113.4344
    },
    {
      "date": "2026-12-31",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.5308,
      "pb": 32.7553,
      "evEbitdaTTM": 114.3504
    },
    {
      "date": "2027-01-01",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.0962,
      "pb": 31.8941,
      "evEbitdaTTM": 111.3522
    },
    {
      "date": "2027-01-02",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.0962,
      "pb": 31.8941,
      "evEbitdaTTM": 111.3522
    },
    {
      "date": "2027-01-03",
      "roeTTM": 39.6,
      "roicTTM": 12.740000000000002,
      "psTTM": 16.239,
      "pb": 32.1771,
      "evEbitdaTTM": 112.3374
    }
  ]
};
