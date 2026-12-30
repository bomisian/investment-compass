// 자동 생성 파일 - buy_signal_telegram.py 실행 시마다 갱신됨. 직접 수정하지 마세요.
// 출처: FINRA Equity Short Interest(cdn.finra.org, 무료·비상업 이용). 격주 갱신, 참고용 지표이며 매수·매도 신호 아님.
const SHORT_INTEREST_DATA = {
  "MSFT": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 68544953.0,
      "prevShortShares": 81311791.0,
      "avgDailyVolume": 33441152.0,
      "daysToCover": 2.05
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 74451155.0,
      "prevShortShares": 68544953.0,
      "avgDailyVolume": 23419047.0,
      "daysToCover": 3.18
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 67346414.0,
      "prevShortShares": 74451155.0,
      "avgDailyVolume": 18052501.0,
      "daysToCover": 3.73
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 61133927.0,
      "prevShortShares": 67346414.0,
      "avgDailyVolume": 23981233.0,
      "daysToCover": 2.55
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 65674557.0,
      "prevShortShares": 61133927.0,
      "avgDailyVolume": 20635757.0,
      "daysToCover": 3.18
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 60941334.0,
      "prevShortShares": 65674557.0,
      "avgDailyVolume": 22292201.0,
      "daysToCover": 2.73
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 66905913.0,
      "prevShortShares": 60941334.0,
      "avgDailyVolume": 29687370.0,
      "daysToCover": 2.25
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 80190741.0,
      "prevShortShares": 66905913.0,
      "avgDailyVolume": 28652365.0,
      "daysToCover": 2.8
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 73359792.0,
      "prevShortShares": 80190741.0,
      "avgDailyVolume": 26269812.0,
      "daysToCover": 2.79
    }
  ],
  "GOOGL": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 72705550.0,
      "prevShortShares": 70493725.0,
      "avgDailyVolume": 27228699.0,
      "daysToCover": 2.67
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 77698668.0,
      "prevShortShares": 72705550.0,
      "avgDailyVolume": 22338252.0,
      "daysToCover": 3.48
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 87393404.0,
      "prevShortShares": 77698668.0,
      "avgDailyVolume": 24952578.0,
      "daysToCover": 3.5
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 80391960.0,
      "prevShortShares": 87393404.0,
      "avgDailyVolume": 27456069.0,
      "daysToCover": 2.93
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 78436901.0,
      "prevShortShares": 80391960.0,
      "avgDailyVolume": 22960469.0,
      "daysToCover": 3.42
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 87622276.0,
      "prevShortShares": 78436901.0,
      "avgDailyVolume": 41361703.0,
      "daysToCover": 2.12
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 78649008.0,
      "prevShortShares": 87622276.0,
      "avgDailyVolume": 37542395.0,
      "daysToCover": 2.09
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 87515524.0,
      "prevShortShares": 78649008.0,
      "avgDailyVolume": 40892835.0,
      "daysToCover": 2.14
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 87542289.0,
      "prevShortShares": 87515524.0,
      "avgDailyVolume": 32912662.0,
      "daysToCover": 2.66
    }
  ],
  "AMZN": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 95300129.0,
      "prevShortShares": 98434174.0,
      "avgDailyVolume": 42070694.0,
      "daysToCover": 2.27
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 92067423.0,
      "prevShortShares": 95300129.0,
      "avgDailyVolume": 34419346.0,
      "daysToCover": 2.67
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 81440414.0,
      "prevShortShares": 92067423.0,
      "avgDailyVolume": 29391336.0,
      "daysToCover": 2.77
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 86657682.0,
      "prevShortShares": 81440414.0,
      "avgDailyVolume": 37732132.0,
      "daysToCover": 2.3
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 93656399.0,
      "prevShortShares": 86657682.0,
      "avgDailyVolume": 33293284.0,
      "daysToCover": 2.81
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 94358323.0,
      "prevShortShares": 93656399.0,
      "avgDailyVolume": 47155663.0,
      "daysToCover": 2.0
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 101201166.0,
      "prevShortShares": 94358323.0,
      "avgDailyVolume": 50070205.0,
      "daysToCover": 2.02
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 101693563.0,
      "prevShortShares": 101201166.0,
      "avgDailyVolume": 46895907.0,
      "daysToCover": 2.17
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 106380880.0,
      "prevShortShares": 101693563.0,
      "avgDailyVolume": 37858746.0,
      "daysToCover": 2.81
    }
  ],
  "META": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 28048106.0,
      "prevShortShares": 31458758.0,
      "avgDailyVolume": 14456921.0,
      "daysToCover": 1.94
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 28807174.0,
      "prevShortShares": 28048106.0,
      "avgDailyVolume": 16851459.0,
      "daysToCover": 1.71
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 30990107.0,
      "prevShortShares": 28807174.0,
      "avgDailyVolume": 19680893.0,
      "daysToCover": 1.57
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 33572792.0,
      "prevShortShares": 30990107.0,
      "avgDailyVolume": 26851312.0,
      "daysToCover": 1.25
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 28417942.0,
      "prevShortShares": 33572792.0,
      "avgDailyVolume": 15787146.0,
      "daysToCover": 1.8
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 75483549.0,
      "prevShortShares": 28417942.0,
      "avgDailyVolume": 27812646.0,
      "daysToCover": 2.71
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 59889736.0,
      "prevShortShares": 75483549.0,
      "avgDailyVolume": 18038443.0,
      "daysToCover": 3.32
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 59306095.0,
      "prevShortShares": 59889736.0,
      "avgDailyVolume": 15409697.0,
      "daysToCover": 3.85
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 56445257.0,
      "prevShortShares": 59306095.0,
      "avgDailyVolume": 14460085.0,
      "daysToCover": 3.9
    }
  ],
  "AAPL": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 116327753.0,
      "prevShortShares": 141606163.0,
      "avgDailyVolume": 46065396.0,
      "daysToCover": 2.53
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 139749097.0,
      "prevShortShares": 116327753.0,
      "avgDailyVolume": 39537335.0,
      "daysToCover": 3.53
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 128753092.0,
      "prevShortShares": 139749097.0,
      "avgDailyVolume": 45135477.0,
      "daysToCover": 2.85
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 120763539.0,
      "prevShortShares": 128753092.0,
      "avgDailyVolume": 39858260.0,
      "daysToCover": 3.03
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 131591865.0,
      "prevShortShares": 120763539.0,
      "avgDailyVolume": 35498663.0,
      "daysToCover": 3.71
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 144791472.0,
      "prevShortShares": 131591865.0,
      "avgDailyVolume": 43085075.0,
      "daysToCover": 3.36
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 143471087.0,
      "prevShortShares": 144791472.0,
      "avgDailyVolume": 51185713.0,
      "daysToCover": 2.8
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 164838306.0,
      "prevShortShares": 143471087.0,
      "avgDailyVolume": 47351383.0,
      "daysToCover": 3.48
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 149531875.0,
      "prevShortShares": 164838306.0,
      "avgDailyVolume": 36441469.0,
      "daysToCover": 4.1
    }
  ],
  "TSLA": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 69196896.0,
      "prevShortShares": 68501639.0,
      "avgDailyVolume": 32128184.0,
      "daysToCover": 2.15
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 74230933.0,
      "prevShortShares": 69196896.0,
      "avgDailyVolume": 36423555.0,
      "daysToCover": 2.04
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 68862357.0,
      "prevShortShares": 74230933.0,
      "avgDailyVolume": 40108176.0,
      "daysToCover": 1.72
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 70931312.0,
      "prevShortShares": 68862357.0,
      "avgDailyVolume": 36582381.0,
      "daysToCover": 1.94
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 69350469.0,
      "prevShortShares": 70931312.0,
      "avgDailyVolume": 31287736.0,
      "daysToCover": 2.22
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 65956693.0,
      "prevShortShares": 69350469.0,
      "avgDailyVolume": 41974798.0,
      "daysToCover": 1.57
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 63648572.0,
      "prevShortShares": 65956693.0,
      "avgDailyVolume": 37931656.0,
      "daysToCover": 1.68
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 63279086.0,
      "prevShortShares": 63648572.0,
      "avgDailyVolume": 33222699.0,
      "daysToCover": 1.9
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 57382164.0,
      "prevShortShares": 63279086.0,
      "avgDailyVolume": 36696096.0,
      "daysToCover": 1.56
    }
  ],
  "ORCL": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 47767442.0,
      "prevShortShares": 50143917.0,
      "avgDailyVolume": 30712339.0,
      "daysToCover": 1.56
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 44597874.0,
      "prevShortShares": 47767442.0,
      "avgDailyVolume": 19206990.0,
      "daysToCover": 2.32
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 50840436.0,
      "prevShortShares": 44597874.0,
      "avgDailyVolume": 37506615.0,
      "daysToCover": 1.36
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 48486262.0,
      "prevShortShares": 50840436.0,
      "avgDailyVolume": 32926003.0,
      "daysToCover": 1.47
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 47521444.0,
      "prevShortShares": 48486262.0,
      "avgDailyVolume": 28583284.0,
      "daysToCover": 1.66
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 46405138.0,
      "prevShortShares": 47521444.0,
      "avgDailyVolume": 34561038.0,
      "daysToCover": 1.34
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 52367533.0,
      "prevShortShares": 46405138.0,
      "avgDailyVolume": 49445160.0,
      "daysToCover": 1.06
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 51259257.0,
      "prevShortShares": 52367533.0,
      "avgDailyVolume": 28821201.0,
      "daysToCover": 1.78
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 55258790.0,
      "prevShortShares": 51259257.0,
      "avgDailyVolume": 42564673.0,
      "daysToCover": 1.3
    }
  ],
  "CRM": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 26502629.0,
      "prevShortShares": 29406370.0,
      "avgDailyVolume": 11392045.0,
      "daysToCover": 2.33
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 29211825.0,
      "prevShortShares": 26502629.0,
      "avgDailyVolume": 19496361.0,
      "daysToCover": 1.5
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 32348247.0,
      "prevShortShares": 29211825.0,
      "avgDailyVolume": 13111473.0,
      "daysToCover": 2.47
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 32888398.0,
      "prevShortShares": 32348247.0,
      "avgDailyVolume": 12679263.0,
      "daysToCover": 2.59
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 27934805.0,
      "prevShortShares": 32888398.0,
      "avgDailyVolume": 7278434.0,
      "daysToCover": 3.84
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 26242468.0,
      "prevShortShares": 27934805.0,
      "avgDailyVolume": 7274009.0,
      "daysToCover": 3.61
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 22161030.0,
      "prevShortShares": 26242468.0,
      "avgDailyVolume": 6418170.0,
      "daysToCover": 3.45
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 22535240.0,
      "prevShortShares": 22161030.0,
      "avgDailyVolume": 8157787.0,
      "daysToCover": 2.76
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 20460741.0,
      "prevShortShares": 22535240.0,
      "avgDailyVolume": 10719486.0,
      "daysToCover": 1.91
    }
  ],
  "PLTR": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 68278633.0,
      "prevShortShares": 68066419.0,
      "avgDailyVolume": 62118852.0,
      "daysToCover": 1.1
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 65131893.0,
      "prevShortShares": 68278633.0,
      "avgDailyVolume": 30209883.0,
      "daysToCover": 2.16
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 60184903.0,
      "prevShortShares": 65131893.0,
      "avgDailyVolume": 26895890.0,
      "daysToCover": 2.24
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 55587983.0,
      "prevShortShares": 60184903.0,
      "avgDailyVolume": 22911439.0,
      "daysToCover": 2.43
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 56092550.0,
      "prevShortShares": 55587983.0,
      "avgDailyVolume": 23210277.0,
      "daysToCover": 2.42
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 55905800.0,
      "prevShortShares": 56092550.0,
      "avgDailyVolume": 21463961.0,
      "daysToCover": 2.6
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 53902634.0,
      "prevShortShares": 55905800.0,
      "avgDailyVolume": 28025929.0,
      "daysToCover": 1.92
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 52661487.0,
      "prevShortShares": 53902634.0,
      "avgDailyVolume": 22385635.0,
      "daysToCover": 2.35
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 50408287.0,
      "prevShortShares": 52661487.0,
      "avgDailyVolume": 17004495.0,
      "daysToCover": 2.96
    }
  ],
  "NVDA": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 285956804.0,
      "prevShortShares": 292667375.0,
      "avgDailyVolume": 113580992.0,
      "daysToCover": 2.52
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 298301619.0,
      "prevShortShares": 285956804.0,
      "avgDailyVolume": 139118326.0,
      "daysToCover": 2.14
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 294225803.0,
      "prevShortShares": 298301619.0,
      "avgDailyVolume": 115324892.0,
      "daysToCover": 2.55
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 311389688.0,
      "prevShortShares": 294225803.0,
      "avgDailyVolume": 110290688.0,
      "daysToCover": 2.82
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 301622687.0,
      "prevShortShares": 311389688.0,
      "avgDailyVolume": 103633729.0,
      "daysToCover": 2.91
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 279579505.0,
      "prevShortShares": 301622687.0,
      "avgDailyVolume": 99940095.0,
      "daysToCover": 2.8
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 305326286.0,
      "prevShortShares": 279579505.0,
      "avgDailyVolume": 312384862.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 333748482.0,
      "prevShortShares": 305326286.0,
      "avgDailyVolume": 397322858.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 368321563.0,
      "prevShortShares": 333748482.0,
      "avgDailyVolume": 262574395.0,
      "daysToCover": 1.4
    }
  ],
  "AMD": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 40065798.0,
      "prevShortShares": 37752132.0,
      "avgDailyVolume": 26911002.0,
      "daysToCover": 1.49
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 41712630.0,
      "prevShortShares": 40065798.0,
      "avgDailyVolume": 16772687.0,
      "daysToCover": 2.49
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 39975696.0,
      "prevShortShares": 41712630.0,
      "avgDailyVolume": 18735987.0,
      "daysToCover": 2.13
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 39281942.0,
      "prevShortShares": 39975696.0,
      "avgDailyVolume": 24170241.0,
      "daysToCover": 1.63
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 38117463.0,
      "prevShortShares": 39281942.0,
      "avgDailyVolume": 19291226.0,
      "daysToCover": 1.98
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 38603935.0,
      "prevShortShares": 38117463.0,
      "avgDailyVolume": 20801617.0,
      "daysToCover": 1.86
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 49011074.0,
      "prevShortShares": 38603935.0,
      "avgDailyVolume": 47488453.0,
      "daysToCover": 1.03
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 45076565.0,
      "prevShortShares": 49011074.0,
      "avgDailyVolume": 44484100.0,
      "daysToCover": 1.01
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 41422282.0,
      "prevShortShares": 45076565.0,
      "avgDailyVolume": 25028620.0,
      "daysToCover": 1.65
    }
  ],
  "AVGO": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 56209128.0,
      "prevShortShares": 61196152.0,
      "avgDailyVolume": 17502436.0,
      "daysToCover": 3.21
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 50451889.0,
      "prevShortShares": 56209128.0,
      "avgDailyVolume": 20841544.0,
      "daysToCover": 2.42
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 51922175.0,
      "prevShortShares": 50451889.0,
      "avgDailyVolume": 30566178.0,
      "daysToCover": 1.7
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 54197605.0,
      "prevShortShares": 51922175.0,
      "avgDailyVolume": 23378908.0,
      "daysToCover": 2.32
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 53611331.0,
      "prevShortShares": 54197605.0,
      "avgDailyVolume": 22301295.0,
      "daysToCover": 2.4
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 51943604.0,
      "prevShortShares": 53611331.0,
      "avgDailyVolume": 21966567.0,
      "daysToCover": 2.36
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 57820222.0,
      "prevShortShares": 51943604.0,
      "avgDailyVolume": 31439415.0,
      "daysToCover": 1.84
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 60409816.0,
      "prevShortShares": 57820222.0,
      "avgDailyVolume": 31859797.0,
      "daysToCover": 1.9
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 63680572.0,
      "prevShortShares": 60409816.0,
      "avgDailyVolume": 32056229.0,
      "daysToCover": 1.99
    }
  ],
  "QCOM": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 33274306.0,
      "prevShortShares": 34577216.0,
      "avgDailyVolume": 9221663.0,
      "daysToCover": 3.61
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 33718025.0,
      "prevShortShares": 33274306.0,
      "avgDailyVolume": 10182988.0,
      "daysToCover": 3.31
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 38316643.0,
      "prevShortShares": 33718025.0,
      "avgDailyVolume": 12517227.0,
      "daysToCover": 3.06
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 35328275.0,
      "prevShortShares": 38316643.0,
      "avgDailyVolume": 15903468.0,
      "daysToCover": 2.22
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 29809851.0,
      "prevShortShares": 35328275.0,
      "avgDailyVolume": 9785644.0,
      "daysToCover": 3.05
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 28923930.0,
      "prevShortShares": 29809851.0,
      "avgDailyVolume": 11018772.0,
      "daysToCover": 2.62
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 35685738.0,
      "prevShortShares": 28923930.0,
      "avgDailyVolume": 16054847.0,
      "daysToCover": 2.22
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 34946254.0,
      "prevShortShares": 35685738.0,
      "avgDailyVolume": 14518791.0,
      "daysToCover": 2.41
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 40413256.0,
      "prevShortShares": 34946254.0,
      "avgDailyVolume": 8751263.0,
      "daysToCover": 4.62
    }
  ],
  "ARM": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 18264105.0,
      "prevShortShares": 16867253.0,
      "avgDailyVolume": 4430142.0,
      "daysToCover": 4.12
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 16740615.0,
      "prevShortShares": 18264105.0,
      "avgDailyVolume": 3817181.0,
      "daysToCover": 4.39
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 15521694.0,
      "prevShortShares": 16740615.0,
      "avgDailyVolume": 3942824.0,
      "daysToCover": 3.94
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 16189965.0,
      "prevShortShares": 15521694.0,
      "avgDailyVolume": 7051648.0,
      "daysToCover": 2.3
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 17701475.0,
      "prevShortShares": 16189965.0,
      "avgDailyVolume": 4724795.0,
      "daysToCover": 3.75
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 15769527.0,
      "prevShortShares": 17701475.0,
      "avgDailyVolume": 4732924.0,
      "daysToCover": 3.33
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 16865282.0,
      "prevShortShares": 15769527.0,
      "avgDailyVolume": 6528500.0,
      "daysToCover": 2.58
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 19308873.0,
      "prevShortShares": 16865282.0,
      "avgDailyVolume": 5862042.0,
      "daysToCover": 3.29
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 22669028.0,
      "prevShortShares": 19308873.0,
      "avgDailyVolume": 5224557.0,
      "daysToCover": 4.34
    }
  ],
  "MRVL": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 28388438.0,
      "prevShortShares": 35826090.0,
      "avgDailyVolume": 20010395.0,
      "daysToCover": 1.42
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 38175634.0,
      "prevShortShares": 28388438.0,
      "avgDailyVolume": 28197801.0,
      "daysToCover": 1.35
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 31342713.0,
      "prevShortShares": 38175634.0,
      "avgDailyVolume": 18388631.0,
      "daysToCover": 1.7
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 24051742.0,
      "prevShortShares": 31342713.0,
      "avgDailyVolume": 16865037.0,
      "daysToCover": 1.43
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 24588610.0,
      "prevShortShares": 24051742.0,
      "avgDailyVolume": 22798561.0,
      "daysToCover": 1.08
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 26088002.0,
      "prevShortShares": 24588610.0,
      "avgDailyVolume": 21497539.0,
      "daysToCover": 1.21
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 32730872.0,
      "prevShortShares": 26088002.0,
      "avgDailyVolume": 37672509.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 35980548.0,
      "prevShortShares": 32730872.0,
      "avgDailyVolume": 28049393.0,
      "daysToCover": 1.28
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 40917882.0,
      "prevShortShares": 35980548.0,
      "avgDailyVolume": 27681032.0,
      "daysToCover": 1.48
    }
  ],
  "INTC": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 135685200.0,
      "prevShortShares": 125100834.0,
      "avgDailyVolume": 107891781.0,
      "daysToCover": 1.26
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 152248752.0,
      "prevShortShares": 135685200.0,
      "avgDailyVolume": 90250656.0,
      "daysToCover": 1.69
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 158808750.0,
      "prevShortShares": 152248752.0,
      "avgDailyVolume": 90284162.0,
      "daysToCover": 1.76
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 167199908.0,
      "prevShortShares": 158808750.0,
      "avgDailyVolume": 120610361.0,
      "daysToCover": 1.39
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 148504504.0,
      "prevShortShares": 167199908.0,
      "avgDailyVolume": 96644158.0,
      "daysToCover": 1.54
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 152855264.0,
      "prevShortShares": 148504504.0,
      "avgDailyVolume": 129841521.0,
      "daysToCover": 1.18
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 169995067.0,
      "prevShortShares": 152855264.0,
      "avgDailyVolume": 155477060.0,
      "daysToCover": 1.09
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 179277408.0,
      "prevShortShares": 169995067.0,
      "avgDailyVolume": 124240174.0,
      "daysToCover": 1.44
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 187186120.0,
      "prevShortShares": 179277408.0,
      "avgDailyVolume": 89409429.0,
      "daysToCover": 2.09
    }
  ],
  "TSM": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 30161233.0,
      "prevShortShares": 33191967.0,
      "avgDailyVolume": 10471757.0,
      "daysToCover": 2.88
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 29835409.0,
      "prevShortShares": 30161233.0,
      "avgDailyVolume": 9533524.0,
      "daysToCover": 3.13
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 27789695.0,
      "prevShortShares": 29835409.0,
      "avgDailyVolume": 9770373.0,
      "daysToCover": 2.84
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 30492512.0,
      "prevShortShares": 27789695.0,
      "avgDailyVolume": 9954640.0,
      "daysToCover": 3.06
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 29310548.0,
      "prevShortShares": 30492512.0,
      "avgDailyVolume": 11131330.0,
      "daysToCover": 2.63
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 32199918.0,
      "prevShortShares": 29310548.0,
      "avgDailyVolume": 12307460.0,
      "daysToCover": 2.62
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 33382777.0,
      "prevShortShares": 32199918.0,
      "avgDailyVolume": 17072801.0,
      "daysToCover": 1.96
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 32411038.0,
      "prevShortShares": 33382777.0,
      "avgDailyVolume": 21093947.0,
      "daysToCover": 1.54
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 32410950.0,
      "prevShortShares": 32411038.0,
      "avgDailyVolume": 13952161.0,
      "daysToCover": 2.32
    }
  ],
  "ASML": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 1352364.0,
      "prevShortShares": 1068098.0,
      "avgDailyVolume": 1222298.0,
      "daysToCover": 1.11
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 1524269.0,
      "prevShortShares": 1352364.0,
      "avgDailyVolume": 1117823.0,
      "daysToCover": 1.36
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 1477623.0,
      "prevShortShares": 1524269.0,
      "avgDailyVolume": 1236034.0,
      "daysToCover": 1.2
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 1450298.0,
      "prevShortShares": 1477623.0,
      "avgDailyVolume": 1378510.0,
      "daysToCover": 1.05
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 1327923.0,
      "prevShortShares": 1450298.0,
      "avgDailyVolume": 1576026.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 1143226.0,
      "prevShortShares": 1327923.0,
      "avgDailyVolume": 1455961.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 1528745.0,
      "prevShortShares": 1143226.0,
      "avgDailyVolume": 1885091.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 2122507.0,
      "prevShortShares": 1528745.0,
      "avgDailyVolume": 1856168.0,
      "daysToCover": 1.14
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 2920091.0,
      "prevShortShares": 2122507.0,
      "avgDailyVolume": 1736713.0,
      "daysToCover": 1.68
    }
  ],
  "AMAT": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 11875178.0,
      "prevShortShares": 14231996.0,
      "avgDailyVolume": 7421603.0,
      "daysToCover": 1.6
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 15615253.0,
      "prevShortShares": 11875178.0,
      "avgDailyVolume": 6764180.0,
      "daysToCover": 2.31
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 14108387.0,
      "prevShortShares": 15615253.0,
      "avgDailyVolume": 5784106.0,
      "daysToCover": 2.44
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 13530729.0,
      "prevShortShares": 14108387.0,
      "avgDailyVolume": 6753107.0,
      "daysToCover": 2.0
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 14179138.0,
      "prevShortShares": 13530729.0,
      "avgDailyVolume": 6367526.0,
      "daysToCover": 2.23
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 14452231.0,
      "prevShortShares": 14179138.0,
      "avgDailyVolume": 7588290.0,
      "daysToCover": 1.9
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 16762244.0,
      "prevShortShares": 14452231.0,
      "avgDailyVolume": 9165854.0,
      "daysToCover": 1.83
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 21932224.0,
      "prevShortShares": 16762244.0,
      "avgDailyVolume": 8593162.0,
      "daysToCover": 2.55
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 24338737.0,
      "prevShortShares": 21932224.0,
      "avgDailyVolume": 6691784.0,
      "daysToCover": 3.64
    }
  ],
  "LRCX": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 28419138.0,
      "prevShortShares": 26963996.0,
      "avgDailyVolume": 8678868.0,
      "daysToCover": 3.27
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 27751158.0,
      "prevShortShares": 28419138.0,
      "avgDailyVolume": 7312752.0,
      "daysToCover": 3.79
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 26081081.0,
      "prevShortShares": 27751158.0,
      "avgDailyVolume": 8455032.0,
      "daysToCover": 3.08
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 25810795.0,
      "prevShortShares": 26081081.0,
      "avgDailyVolume": 9844598.0,
      "daysToCover": 2.62
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 28325154.0,
      "prevShortShares": 25810795.0,
      "avgDailyVolume": 7885386.0,
      "daysToCover": 3.59
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 27501835.0,
      "prevShortShares": 28325154.0,
      "avgDailyVolume": 12676522.0,
      "daysToCover": 2.17
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 29390451.0,
      "prevShortShares": 27501835.0,
      "avgDailyVolume": 14100854.0,
      "daysToCover": 2.08
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 32195567.0,
      "prevShortShares": 29390451.0,
      "avgDailyVolume": 14347507.0,
      "daysToCover": 2.24
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 35490736.0,
      "prevShortShares": 32195567.0,
      "avgDailyVolume": 11168338.0,
      "daysToCover": 3.18
    }
  ],
  "KLAC": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 25337831.0,
      "prevShortShares": 27024003.0,
      "avgDailyVolume": 10039327.0,
      "daysToCover": 2.52
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 29401138.0,
      "prevShortShares": 25337831.0,
      "avgDailyVolume": 8756827.0,
      "daysToCover": 3.36
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 23554039.0,
      "prevShortShares": 29401138.0,
      "avgDailyVolume": 9415932.0,
      "daysToCover": 2.5
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 24261297.0,
      "prevShortShares": 23554039.0,
      "avgDailyVolume": 9194438.0,
      "daysToCover": 2.64
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 24883449.0,
      "prevShortShares": 24261297.0,
      "avgDailyVolume": 9162726.0,
      "daysToCover": 2.72
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 21541175.0,
      "prevShortShares": 24883449.0,
      "avgDailyVolume": 13244986.0,
      "daysToCover": 1.63
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 23337809.0,
      "prevShortShares": 21541175.0,
      "avgDailyVolume": 15594624.0,
      "daysToCover": 1.5
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 26098109.0,
      "prevShortShares": 23337809.0,
      "avgDailyVolume": 14171244.0,
      "daysToCover": 1.84
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 29802185.0,
      "prevShortShares": 26098109.0,
      "avgDailyVolume": 10314971.0,
      "daysToCover": 2.89
    }
  ],
  "MU": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 30016025.0,
      "prevShortShares": 29892897.0,
      "avgDailyVolume": 33755659.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 29705339.0,
      "prevShortShares": 30016025.0,
      "avgDailyVolume": 25645506.0,
      "daysToCover": 1.16
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 27633780.0,
      "prevShortShares": 29705339.0,
      "avgDailyVolume": 25064802.0,
      "daysToCover": 1.1
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 26023190.0,
      "prevShortShares": 27633780.0,
      "avgDailyVolume": 24483420.0,
      "daysToCover": 1.06
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 22533635.0,
      "prevShortShares": 26023190.0,
      "avgDailyVolume": 28111623.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 23385015.0,
      "prevShortShares": 22533635.0,
      "avgDailyVolume": 25306210.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 23925635.0,
      "prevShortShares": 23385015.0,
      "avgDailyVolume": 35770735.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 24407771.0,
      "prevShortShares": 23925635.0,
      "avgDailyVolume": 38676176.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 26195695.0,
      "prevShortShares": 24407771.0,
      "avgDailyVolume": 37740746.0,
      "daysToCover": 1.0
    }
  ],
  "SNDK": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 7676558.0,
      "prevShortShares": 6823953.0,
      "avgDailyVolume": 15207988.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 5996105.0,
      "prevShortShares": 7676558.0,
      "avgDailyVolume": 12961159.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 5618213.0,
      "prevShortShares": 5996105.0,
      "avgDailyVolume": 9998178.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 4819278.0,
      "prevShortShares": 5618213.0,
      "avgDailyVolume": 8938814.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 4704783.0,
      "prevShortShares": 4819278.0,
      "avgDailyVolume": 8315919.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 4911149.0,
      "prevShortShares": 4704783.0,
      "avgDailyVolume": 8843450.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 5326599.0,
      "prevShortShares": 4911149.0,
      "avgDailyVolume": 14602965.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 58099017.0,
      "prevShortShares": 5326599.0,
      "avgDailyVolume": 111841220.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 57670627.0,
      "prevShortShares": 58099017.0,
      "avgDailyVolume": 113778111.0,
      "daysToCover": 1.0
    }
  ],
  "WDC": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 20281115.0,
      "prevShortShares": 24599617.0,
      "avgDailyVolume": 8969172.0,
      "daysToCover": 2.26
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 19887791.0,
      "prevShortShares": 20281115.0,
      "avgDailyVolume": 6339096.0,
      "daysToCover": 3.14
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 17280387.0,
      "prevShortShares": 19887791.0,
      "avgDailyVolume": 5513875.0,
      "daysToCover": 3.13
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 18293625.0,
      "prevShortShares": 17280387.0,
      "avgDailyVolume": 7454522.0,
      "daysToCover": 2.45
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 19446763.0,
      "prevShortShares": 18293625.0,
      "avgDailyVolume": 10371049.0,
      "daysToCover": 1.88
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 19373548.0,
      "prevShortShares": 19446763.0,
      "avgDailyVolume": 9044612.0,
      "daysToCover": 2.14
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 18272084.0,
      "prevShortShares": 19373548.0,
      "avgDailyVolume": 8105454.0,
      "daysToCover": 2.25
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 12105870.0,
      "prevShortShares": 18272084.0,
      "avgDailyVolume": 7779346.0,
      "daysToCover": 1.56
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 10193836.0,
      "prevShortShares": 12105870.0,
      "avgDailyVolume": 5194120.0,
      "daysToCover": 1.96
    }
  ],
  "ANET": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 12873977.0,
      "prevShortShares": 12815409.0,
      "avgDailyVolume": 9197845.0,
      "daysToCover": 1.4
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 14510842.0,
      "prevShortShares": 12873977.0,
      "avgDailyVolume": 5708665.0,
      "daysToCover": 2.54
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 13245323.0,
      "prevShortShares": 14510842.0,
      "avgDailyVolume": 4353595.0,
      "daysToCover": 3.04
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 11934591.0,
      "prevShortShares": 13245323.0,
      "avgDailyVolume": 5162420.0,
      "daysToCover": 2.31
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 12206661.0,
      "prevShortShares": 11934591.0,
      "avgDailyVolume": 5518091.0,
      "daysToCover": 2.21
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 12032297.0,
      "prevShortShares": 12206661.0,
      "avgDailyVolume": 6170494.0,
      "daysToCover": 1.95
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 16479037.0,
      "prevShortShares": 12032297.0,
      "avgDailyVolume": 11174673.0,
      "daysToCover": 1.47
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 13989666.0,
      "prevShortShares": 16479037.0,
      "avgDailyVolume": 8216859.0,
      "daysToCover": 1.7
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 14328547.0,
      "prevShortShares": 13989666.0,
      "avgDailyVolume": 7279663.0,
      "daysToCover": 1.97
    }
  ],
  "COHR": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 10032446.0,
      "prevShortShares": 9047021.0,
      "avgDailyVolume": 8821687.0,
      "daysToCover": 1.14
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 10764076.0,
      "prevShortShares": 10032446.0,
      "avgDailyVolume": 6272083.0,
      "daysToCover": 1.72
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 10178444.0,
      "prevShortShares": 10764076.0,
      "avgDailyVolume": 5993518.0,
      "daysToCover": 1.7
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 11041145.0,
      "prevShortShares": 10178444.0,
      "avgDailyVolume": 6604484.0,
      "daysToCover": 1.67
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 9048189.0,
      "prevShortShares": 11041145.0,
      "avgDailyVolume": 7745378.0,
      "daysToCover": 1.17
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 10021335.0,
      "prevShortShares": 9048189.0,
      "avgDailyVolume": 7763085.0,
      "daysToCover": 1.29
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 11808878.0,
      "prevShortShares": 10021335.0,
      "avgDailyVolume": 11583809.0,
      "daysToCover": 1.02
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 11727807.0,
      "prevShortShares": 11808878.0,
      "avgDailyVolume": 9936752.0,
      "daysToCover": 1.18
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 12631485.0,
      "prevShortShares": 11727807.0,
      "avgDailyVolume": 7276977.0,
      "daysToCover": 1.74
    }
  ],
  "LITE": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 7270171.0,
      "prevShortShares": 8551325.0,
      "avgDailyVolume": 5595730.0,
      "daysToCover": 1.3
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 7122028.0,
      "prevShortShares": 7270171.0,
      "avgDailyVolume": 4143406.0,
      "daysToCover": 1.72
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 6513349.0,
      "prevShortShares": 7122028.0,
      "avgDailyVolume": 3999348.0,
      "daysToCover": 1.63
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 7446554.0,
      "prevShortShares": 6513349.0,
      "avgDailyVolume": 4952668.0,
      "daysToCover": 1.5
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 7740045.0,
      "prevShortShares": 7446554.0,
      "avgDailyVolume": 5096807.0,
      "daysToCover": 1.52
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 8111548.0,
      "prevShortShares": 7740045.0,
      "avgDailyVolume": 5312223.0,
      "daysToCover": 1.53
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 7141504.0,
      "prevShortShares": 8111548.0,
      "avgDailyVolume": 7123630.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 6772454.0,
      "prevShortShares": 7141504.0,
      "avgDailyVolume": 4643015.0,
      "daysToCover": 1.46
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 7118795.0,
      "prevShortShares": 6772454.0,
      "avgDailyVolume": 3955375.0,
      "daysToCover": 1.8
    }
  ],
  "GEV": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 7936921.0,
      "prevShortShares": 8528212.0,
      "avgDailyVolume": 1806164.0,
      "daysToCover": 4.39
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 8763426.0,
      "prevShortShares": 7936921.0,
      "avgDailyVolume": 2236245.0,
      "daysToCover": 3.92
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 8757218.0,
      "prevShortShares": 8763426.0,
      "avgDailyVolume": 1916784.0,
      "daysToCover": 4.57
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 7376507.0,
      "prevShortShares": 8757218.0,
      "avgDailyVolume": 2300016.0,
      "daysToCover": 3.21
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 7383835.0,
      "prevShortShares": 7376507.0,
      "avgDailyVolume": 2264007.0,
      "daysToCover": 3.26
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 7478372.0,
      "prevShortShares": 7383835.0,
      "avgDailyVolume": 3706643.0,
      "daysToCover": 2.02
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 9544969.0,
      "prevShortShares": 7478372.0,
      "avgDailyVolume": 4797284.0,
      "daysToCover": 1.99
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 10638054.0,
      "prevShortShares": 9544969.0,
      "avgDailyVolume": 4072754.0,
      "daysToCover": 2.61
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 11507567.0,
      "prevShortShares": 10638054.0,
      "avgDailyVolume": 3554804.0,
      "daysToCover": 3.24
    }
  ],
  "CEG": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 9408275.0,
      "prevShortShares": 10429475.0,
      "avgDailyVolume": 2817270.0,
      "daysToCover": 3.34
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 11572494.0,
      "prevShortShares": 9408275.0,
      "avgDailyVolume": 2314865.0,
      "daysToCover": 5.0
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 11740256.0,
      "prevShortShares": 11572494.0,
      "avgDailyVolume": 2779480.0,
      "daysToCover": 4.22
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 11837140.0,
      "prevShortShares": 11740256.0,
      "avgDailyVolume": 3022342.0,
      "daysToCover": 3.92
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 11892121.0,
      "prevShortShares": 11837140.0,
      "avgDailyVolume": 4959514.0,
      "daysToCover": 2.4
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 10489817.0,
      "prevShortShares": 11892121.0,
      "avgDailyVolume": 3141894.0,
      "daysToCover": 3.34
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 11927796.0,
      "prevShortShares": 10489817.0,
      "avgDailyVolume": 4435915.0,
      "daysToCover": 2.69
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 11485943.0,
      "prevShortShares": 11927796.0,
      "avgDailyVolume": 3821983.0,
      "daysToCover": 3.01
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 11707591.0,
      "prevShortShares": 11485943.0,
      "avgDailyVolume": 3728308.0,
      "daysToCover": 3.14
    }
  ],
  "VST": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 9636577.0,
      "prevShortShares": 8680253.0,
      "avgDailyVolume": 5142596.0,
      "daysToCover": 1.87
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 10778003.0,
      "prevShortShares": 9636577.0,
      "avgDailyVolume": 4031700.0,
      "daysToCover": 2.67
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 9701865.0,
      "prevShortShares": 10778003.0,
      "avgDailyVolume": 4746115.0,
      "daysToCover": 2.04
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 10482914.0,
      "prevShortShares": 9701865.0,
      "avgDailyVolume": 4788550.0,
      "daysToCover": 2.19
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 9946752.0,
      "prevShortShares": 10482914.0,
      "avgDailyVolume": 9389454.0,
      "daysToCover": 1.06
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 10349565.0,
      "prevShortShares": 9946752.0,
      "avgDailyVolume": 5585319.0,
      "daysToCover": 1.85
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 9273289.0,
      "prevShortShares": 10349565.0,
      "avgDailyVolume": 8181005.0,
      "daysToCover": 1.13
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 9185153.0,
      "prevShortShares": 9273289.0,
      "avgDailyVolume": 4810408.0,
      "daysToCover": 1.91
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 9092251.0,
      "prevShortShares": 9185153.0,
      "avgDailyVolume": 4468202.0,
      "daysToCover": 2.03
    }
  ],
  "ETN": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 6406253.0,
      "prevShortShares": 6836616.0,
      "avgDailyVolume": 2018286.0,
      "daysToCover": 3.17
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 7208626.0,
      "prevShortShares": 6406253.0,
      "avgDailyVolume": 1764865.0,
      "daysToCover": 4.08
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 7755755.0,
      "prevShortShares": 7208626.0,
      "avgDailyVolume": 1987288.0,
      "daysToCover": 3.9
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 7987517.0,
      "prevShortShares": 7755755.0,
      "avgDailyVolume": 2168611.0,
      "daysToCover": 3.68
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 7518178.0,
      "prevShortShares": 7987517.0,
      "avgDailyVolume": 2143351.0,
      "daysToCover": 3.51
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 7170485.0,
      "prevShortShares": 7518178.0,
      "avgDailyVolume": 2800794.0,
      "daysToCover": 2.56
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 8439306.0,
      "prevShortShares": 7170485.0,
      "avgDailyVolume": 3655830.0,
      "daysToCover": 2.31
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 8537753.0,
      "prevShortShares": 8439306.0,
      "avgDailyVolume": 3193687.0,
      "daysToCover": 2.67
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 8552414.0,
      "prevShortShares": 8537753.0,
      "avgDailyVolume": 2715818.0,
      "daysToCover": 3.15
    }
  ],
  "PWR": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 2762674.0,
      "prevShortShares": 3102301.0,
      "avgDailyVolume": 904324.0,
      "daysToCover": 3.05
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 3125973.0,
      "prevShortShares": 2762674.0,
      "avgDailyVolume": 1253924.0,
      "daysToCover": 2.49
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 3143949.0,
      "prevShortShares": 3125973.0,
      "avgDailyVolume": 808635.0,
      "daysToCover": 3.89
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 3197336.0,
      "prevShortShares": 3143949.0,
      "avgDailyVolume": 846646.0,
      "daysToCover": 3.78
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 3459110.0,
      "prevShortShares": 3197336.0,
      "avgDailyVolume": 975770.0,
      "daysToCover": 3.55
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 3485268.0,
      "prevShortShares": 3459110.0,
      "avgDailyVolume": 1512478.0,
      "daysToCover": 2.3
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 3393671.0,
      "prevShortShares": 3485268.0,
      "avgDailyVolume": 1926402.0,
      "daysToCover": 1.76
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 3965889.0,
      "prevShortShares": 3393671.0,
      "avgDailyVolume": 1566196.0,
      "daysToCover": 2.53
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 4413435.0,
      "prevShortShares": 3965889.0,
      "avgDailyVolume": 1445746.0,
      "daysToCover": 3.05
    }
  ],
  "HUBB": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 2675983.0,
      "prevShortShares": 2722611.0,
      "avgDailyVolume": 475105.0,
      "daysToCover": 5.63
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 3040421.0,
      "prevShortShares": 2675983.0,
      "avgDailyVolume": 465317.0,
      "daysToCover": 6.53
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 2848108.0,
      "prevShortShares": 3040421.0,
      "avgDailyVolume": 483587.0,
      "daysToCover": 5.89
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 2553948.0,
      "prevShortShares": 2848108.0,
      "avgDailyVolume": 488880.0,
      "daysToCover": 5.22
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 2670469.0,
      "prevShortShares": 2553948.0,
      "avgDailyVolume": 501128.0,
      "daysToCover": 5.33
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 2640789.0,
      "prevShortShares": 2670469.0,
      "avgDailyVolume": 807112.0,
      "daysToCover": 3.27
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 2859162.0,
      "prevShortShares": 2640789.0,
      "avgDailyVolume": 690713.0,
      "daysToCover": 4.14
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 3205414.0,
      "prevShortShares": 2859162.0,
      "avgDailyVolume": 519182.0,
      "daysToCover": 6.17
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 2748964.0,
      "prevShortShares": 3205414.0,
      "avgDailyVolume": 494884.0,
      "daysToCover": 5.55
    }
  ],
  "VRT": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 13058621.0,
      "prevShortShares": 12335478.0,
      "avgDailyVolume": 4710166.0,
      "daysToCover": 2.77
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 13764719.0,
      "prevShortShares": 13058621.0,
      "avgDailyVolume": 4380575.0,
      "daysToCover": 3.14
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 14150447.0,
      "prevShortShares": 13764719.0,
      "avgDailyVolume": 6089282.0,
      "daysToCover": 2.32
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 14384504.0,
      "prevShortShares": 14150447.0,
      "avgDailyVolume": 4571874.0,
      "daysToCover": 3.15
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 13957913.0,
      "prevShortShares": 14384504.0,
      "avgDailyVolume": 5349196.0,
      "daysToCover": 2.61
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 11071450.0,
      "prevShortShares": 13957913.0,
      "avgDailyVolume": 8294462.0,
      "daysToCover": 1.33
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 12303803.0,
      "prevShortShares": 11071450.0,
      "avgDailyVolume": 8570497.0,
      "daysToCover": 1.44
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 14411390.0,
      "prevShortShares": 12303803.0,
      "avgDailyVolume": 7052484.0,
      "daysToCover": 2.04
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 15717504.0,
      "prevShortShares": 14411390.0,
      "avgDailyVolume": 5247422.0,
      "daysToCover": 3.0
    }
  ],
  "MOD": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 3119198.0,
      "prevShortShares": 3457872.0,
      "avgDailyVolume": 1145391.0,
      "daysToCover": 2.72
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 3302879.0,
      "prevShortShares": 3119198.0,
      "avgDailyVolume": 1412539.0,
      "daysToCover": 2.34
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 3363511.0,
      "prevShortShares": 3302879.0,
      "avgDailyVolume": 1160253.0,
      "daysToCover": 2.9
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 3111079.0,
      "prevShortShares": 3363511.0,
      "avgDailyVolume": 1481912.0,
      "daysToCover": 2.1
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 2501175.0,
      "prevShortShares": 3111079.0,
      "avgDailyVolume": 1388757.0,
      "daysToCover": 1.8
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 2444541.0,
      "prevShortShares": 2501175.0,
      "avgDailyVolume": 1346117.0,
      "daysToCover": 1.82
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 3846919.0,
      "prevShortShares": 2444541.0,
      "avgDailyVolume": 3855683.0,
      "daysToCover": 1.0
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 3319524.0,
      "prevShortShares": 3846919.0,
      "avgDailyVolume": 2196148.0,
      "daysToCover": 1.51
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 4073670.0,
      "prevShortShares": 3319524.0,
      "avgDailyVolume": 6962114.0,
      "daysToCover": 1.0
    }
  ],
  "STX": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 8161824.0,
      "prevShortShares": 8047106.0,
      "avgDailyVolume": 4733552.0,
      "daysToCover": 1.72
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 8482797.0,
      "prevShortShares": 8161824.0,
      "avgDailyVolume": 3590490.0,
      "daysToCover": 2.36
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 9129029.0,
      "prevShortShares": 8482797.0,
      "avgDailyVolume": 3417882.0,
      "daysToCover": 2.67
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 6972672.0,
      "prevShortShares": 9129029.0,
      "avgDailyVolume": 3901648.0,
      "daysToCover": 1.79
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 7859241.0,
      "prevShortShares": 6972672.0,
      "avgDailyVolume": 5652854.0,
      "daysToCover": 1.39
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 8440115.0,
      "prevShortShares": 7859241.0,
      "avgDailyVolume": 5858638.0,
      "daysToCover": 1.44
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 8698195.0,
      "prevShortShares": 8440115.0,
      "avgDailyVolume": 6047172.0,
      "daysToCover": 1.44
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 7827210.0,
      "prevShortShares": 8698195.0,
      "avgDailyVolume": 4364773.0,
      "daysToCover": 1.79
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 5705370.0,
      "prevShortShares": 7827210.0,
      "avgDailyVolume": 3500839.0,
      "daysToCover": 1.63
    }
  ],
  "EME": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 941124.0,
      "prevShortShares": 997545.0,
      "avgDailyVolume": 362309.0,
      "daysToCover": 2.6
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 912626.0,
      "prevShortShares": 941124.0,
      "avgDailyVolume": 376307.0,
      "daysToCover": 2.43
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 942104.0,
      "prevShortShares": 912626.0,
      "avgDailyVolume": 304323.0,
      "daysToCover": 3.1
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 763942.0,
      "prevShortShares": 942104.0,
      "avgDailyVolume": 399691.0,
      "daysToCover": 1.91
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 755353.0,
      "prevShortShares": 763942.0,
      "avgDailyVolume": 355076.0,
      "daysToCover": 2.13
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 752243.0,
      "prevShortShares": 755353.0,
      "avgDailyVolume": 470422.0,
      "daysToCover": 1.6
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 972928.0,
      "prevShortShares": 752243.0,
      "avgDailyVolume": 604258.0,
      "daysToCover": 1.61
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 949383.0,
      "prevShortShares": 972928.0,
      "avgDailyVolume": 401698.0,
      "daysToCover": 2.36
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 972726.0,
      "prevShortShares": 949383.0,
      "avgDailyVolume": 337932.0,
      "daysToCover": 2.88
    }
  ],
  "FIX": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 915049.0,
      "prevShortShares": 695921.0,
      "avgDailyVolume": 378680.0,
      "daysToCover": 2.42
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 910248.0,
      "prevShortShares": 915049.0,
      "avgDailyVolume": 412116.0,
      "daysToCover": 2.21
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 857812.0,
      "prevShortShares": 910248.0,
      "avgDailyVolume": 304182.0,
      "daysToCover": 2.82
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 849979.0,
      "prevShortShares": 857812.0,
      "avgDailyVolume": 325655.0,
      "daysToCover": 2.61
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 757613.0,
      "prevShortShares": 849979.0,
      "avgDailyVolume": 385889.0,
      "daysToCover": 1.96
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 864696.0,
      "prevShortShares": 757613.0,
      "avgDailyVolume": 684519.0,
      "daysToCover": 1.26
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 1075557.0,
      "prevShortShares": 864696.0,
      "avgDailyVolume": 882302.0,
      "daysToCover": 1.22
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 1364656.0,
      "prevShortShares": 1075557.0,
      "avgDailyVolume": 614294.0,
      "daysToCover": 2.22
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 1379510.0,
      "prevShortShares": 1364656.0,
      "avgDailyVolume": 431302.0,
      "daysToCover": 3.2
    }
  ],
  "SBGSY": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 282883.0,
      "prevShortShares": 171781.0,
      "avgDailyVolume": 340387.0,
      "daysToCover": 1.0
    }
  ],
  "BE": [
    {
      "settlementDate": "2026-08-14",
      "shortShares": 18260304.0,
      "prevShortShares": 20361513.0,
      "avgDailyVolume": 13480348.0,
      "daysToCover": 1.35
    },
    {
      "settlementDate": "2026-08-31",
      "shortShares": 19210585.0,
      "prevShortShares": 18260304.0,
      "avgDailyVolume": 11867000.0,
      "daysToCover": 1.62
    },
    {
      "settlementDate": "2026-09-15",
      "shortShares": 18994065.0,
      "prevShortShares": 19210585.0,
      "avgDailyVolume": 14246300.0,
      "daysToCover": 1.33
    },
    {
      "settlementDate": "2026-09-30",
      "shortShares": 20982242.0,
      "prevShortShares": 18994065.0,
      "avgDailyVolume": 20410825.0,
      "daysToCover": 1.03
    },
    {
      "settlementDate": "2026-10-15",
      "shortShares": 17191709.0,
      "prevShortShares": 20982242.0,
      "avgDailyVolume": 12933595.0,
      "daysToCover": 1.33
    },
    {
      "settlementDate": "2026-10-30",
      "shortShares": 17686328.0,
      "prevShortShares": 17191709.0,
      "avgDailyVolume": 16752807.0,
      "daysToCover": 1.06
    },
    {
      "settlementDate": "2026-11-13",
      "shortShares": 20875563.0,
      "prevShortShares": 17686328.0,
      "avgDailyVolume": 19400173.0,
      "daysToCover": 1.08
    },
    {
      "settlementDate": "2026-11-30",
      "shortShares": 24776484.0,
      "prevShortShares": 20875563.0,
      "avgDailyVolume": 17667612.0,
      "daysToCover": 1.4
    },
    {
      "settlementDate": "2026-12-15",
      "shortShares": 23825751.0,
      "prevShortShares": 24776484.0,
      "avgDailyVolume": 14871214.0,
      "daysToCover": 1.6
    }
  ]
};
