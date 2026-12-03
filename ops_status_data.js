// ops_status_report.py가 자동 생성합니다. 직접 수정하지 마세요.
const OPS_STATUS_DATA = {
  "generatedAt": "2026-12-04T07:35:49+09:00",
  "items": [
    {
      "key": "last_success",
      "status": "red",
      "label": "마지막 정상 완료",
      "detail": "2026-12-01 08:32 (71.1시간 전, 기준 3시간)"
    },
    {
      "key": "public_verify",
      "status": "green",
      "label": "공개 페이지 일치",
      "detail": "matched"
    },
    {
      "key": "loop_progress",
      "status": "red",
      "label": "루프 진행",
      "detail": "'generate_dashboard_connection' 단계에서 4233분째 멈춤(기준 45분)"
    },
    {
      "key": "loop_count",
      "status": "red",
      "label": "루프 개수",
      "detail": "꺼져 있음 - watchdog 루프가 돌고 있지 않음"
    },
    {
      "key": "scheduler",
      "status": "unknown",
      "label": "작업 스케줄러 결과",
      "detail": "확인불가(schtasks 조회 실패 또는 작업 이름 불일치)"
    },
    {
      "key": "compass_asof",
      "status": "green",
      "label": "나침반 피드 기준일",
      "detail": "2026-12-03 (최신 거래일 기준, 놓친 거래일 0개)"
    },
    {
      "key": "market_expectation_asof",
      "status": "green",
      "label": "시장 기대 기준일",
      "detail": "2026-12-04 07:01 생성 → 거래일 2026-12-03 (최신 거래일 기준, 놓친 거래일 0개)"
    },
    {
      "key": "eps",
      "status": "red",
      "label": "EPS 수집",
      "detail": "COHR 50일째(기준 14일)"
    },
    {
      "key": "data_audit",
      "status": "green",
      "label": "데이터 감사",
      "detail": "A급 0건"
    },
    {
      "key": "git_lock_recovery",
      "status": "green",
      "label": "git 잠금파일 복구",
      "detail": "최근 기록 없음"
    },
    {
      "key": "deploy_whitelist_watch",
      "status": "green",
      "label": "배포 목록 의도적 제외 감시",
      "detail": "연속 3사이클 넘게 제외된 파일 없음"
    },
    {
      "key": "smart_money_quarter",
      "status": "green",
      "label": "13F 신규 분기 반영",
      "detail": "41개 전부 2026-09-30 이후 분기로 반영됨"
    },
    {
      "key": "smart_money_quarter_auto",
      "status": "green",
      "label": "13F 자동 수집 실행",
      "detail": "2026-11-21 정상 실행됨(성공 시각 2026-11-21T09:58:24.193121+09:00)"
    },
    {
      "key": "evidence_10q_crosscheck",
      "status": "yellow",
      "label": "8-K 승인분 대조만(10-Q)",
      "detail": "META(8-K 2026-10-21 승인), TSLA(8-K 2026-10-21 승인), LRCX(8-K 2026-10-21 승인) — 10-Q는 8-K 승인분과 대조만 남음(승인 대기·72시간 알림 집계 제외, 큐 status 그대로)"
    },
    {
      "key": "evidence_review_backlog",
      "status": "yellow",
      "label": "근거 승인 대기",
      "detail": "WDC(42일), FIX(43일), BE(43일), HUBB(38일), STX(38일), GEV(37일), HUBB(37일), VRT(37일), MSFT(37일), GOOGL(37일), KLAC(37일), VRT(37일), GOOGL(36일), PWR(36일), EME(36일), AMZN(36일), INTC(36일), KLAC(36일), SNDK(36일), STX(36일), AMZN(35일), INTC(35일), SNDK(35일), MRVL(32일), LITE(32일), AAPL(32일), PLTR(32일), PLTR(31일), AAPL(31일), ETN(31일), AMD(31일), ANET(31일), LITE(31일), MOD(31일), AMD(30일), ANET(30일), MOD(30일), QCOM(30일), ARM(30일), COHR(30일), EME(36일), VST(28일), CEG(25일), VST(25일), CEG(25일), TSM(24일), TSM(22일), TSM(21일), AMAT(22일), NVDA(17일), ARM(11일), MRVL(3일), CRM(1일) — approve_evidence.py 실행 필요"
    },
    {
      "key": "target_consensus_freshness",
      "status": "green",
      "label": "목표가 컨센서스 수집일",
      "detail": "39종목 3거래일 이내 수집"
    },
    {
      "key": "quarterly_cashflow_gap",
      "status": "yellow",
      "label": "최신 분기 현금흐름(OCF·CAPEX·FCF)",
      "detail": "3거래일 넘게 빈 종목: NVDA Q4'26(ocf·capex·fcf 없음, 2026-11-20부터 8거래일), AMAT Q4'26(ocf·capex·fcf 없음, 2026-11-15부터 13거래일)"
    },
    {
      "key": "ttm_eps_rule",
      "status": "yellow",
      "label": "TTM EPS 공통 규칙(분기 합/Finnhub)",
      "detail": "분기 합 32종목 · 기존 값·없음 7종목 · 적정가 변화 10종목 / 자동 복귀(검증 미완): ASML"
    },
    {
      "key": "earnings_reflection",
      "status": "yellow",
      "label": "실적 반영 상태(가격지도)",
      "detail": "가격지도 반영 대기 3종목: AMAT(11/12 발표, 최신 2026-12-31 / 반영 2026-10-31), NVDA(11/17 발표, 최신 2026-12-31 / 반영 2026-07-26), MRVL(11/02 발표, 최신 2026-09-30 / 반영 2026-08-01) / EPS 컨센서스가 발표 전 추정치 1종목: NVDA"
    },
    {
      "key": "wacc_roic",
      "status": "green",
      "label": "자본 효율(ROIC·WACC) 계산",
      "detail": "계산 33/39종목 · 계산 불가 0종목 · 10년물 5.1%(2026-11-17, fresh) · 생성 2026-11-19T06:22"
    },
    {
      "key": "required_tools",
      "status": "green",
      "label": "필수 실행 파일(git·node)",
      "detail": "git C:\\Program Files\\Git\\cmd\\git.EXE, node C:\\Program Files\\nodejs\\node.EXE"
    },
    {
      "key": "price_map_daily_run",
      "status": "yellow",
      "label": "가격 지도 일일 실행",
      "detail": "마지막 성공 세션 2026-11-18(기대 2026-12-03, 10거래일 뒤처짐) / 39종목 확정 봉 준비됨(엔진 실행 실패 가능 - buy_signal.log 확인)"
    },
    {
      "key": "external_peer_cache_freshness",
      "status": "green",
      "label": "외부보충 비교군 캐시 신선도",
      "detail": "2026-12-04 07:00 KST 정상 갱신(실패 0개)"
    }
  ]
};
