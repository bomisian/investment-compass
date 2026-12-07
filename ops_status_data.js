// ops_status_report.py가 자동 생성합니다. 직접 수정하지 마세요.
const OPS_STATUS_DATA = {
  "generatedAt": "2026-12-07T20:15:44+09:00",
  "items": [
    {
      "key": "last_success",
      "status": "red",
      "label": "마지막 정상 완료",
      "detail": "2026-12-01 08:32 (155.7시간 전, 기준 3시간)",
      "kind": "system"
    },
    {
      "key": "public_verify",
      "status": "green",
      "label": "공개 페이지 일치",
      "detail": "matched",
      "kind": "system"
    },
    {
      "key": "loop_progress",
      "status": "red",
      "label": "루프 진행",
      "detail": "'generate_dashboard_connection' 단계에서 9313분째 멈춤(기준 45분)",
      "kind": "system"
    },
    {
      "key": "loop_count",
      "status": "red",
      "label": "루프 개수",
      "detail": "꺼져 있음 - watchdog 루프가 돌고 있지 않음",
      "kind": "system"
    },
    {
      "key": "scheduler",
      "status": "unknown",
      "label": "작업 스케줄러 결과",
      "detail": "확인불가(schtasks 조회 실패 또는 작업 이름 불일치)",
      "kind": "system"
    },
    {
      "key": "compass_asof",
      "status": "green",
      "label": "나침반 피드 기준일",
      "detail": "2026-12-04 (최신 거래일 기준, 놓친 거래일 0개)",
      "kind": "system"
    },
    {
      "key": "market_expectation_asof",
      "status": "green",
      "label": "시장 기대 기준일",
      "detail": "2026-12-07 09:01 생성 → 거래일 2026-12-04 (최신 거래일 기준, 놓친 거래일 0개)",
      "kind": "system"
    },
    {
      "key": "eps",
      "status": "red",
      "label": "EPS 수집",
      "detail": "COHR 54일째(기준 14일)",
      "kind": "data"
    },
    {
      "key": "data_audit",
      "status": "green",
      "label": "데이터 감사",
      "detail": "A급 0건",
      "kind": "data"
    },
    {
      "key": "git_lock_recovery",
      "status": "green",
      "label": "git 잠금파일 복구",
      "detail": "최근 기록 없음",
      "kind": "system"
    },
    {
      "key": "deploy_whitelist_watch",
      "status": "green",
      "label": "배포 목록 의도적 제외 감시",
      "detail": "연속 3사이클 넘게 제외된 파일 없음",
      "kind": "data"
    },
    {
      "key": "smart_money_quarter",
      "status": "green",
      "label": "13F 신규 분기 반영",
      "detail": "41개 전부 2026-09-30 이후 분기로 반영됨",
      "kind": "data"
    },
    {
      "key": "smart_money_quarter_auto",
      "status": "green",
      "label": "13F 자동 수집 실행",
      "detail": "2026-11-21 정상 실행됨(성공 시각 2026-11-21T09:58:24.193121+09:00)",
      "kind": "data"
    },
    {
      "key": "evidence_10q_crosscheck",
      "status": "yellow",
      "label": "8-K 승인분 대조만(10-Q)",
      "detail": "META(8-K 2026-10-21 승인), TSLA(8-K 2026-10-21 승인), LRCX(8-K 2026-10-21 승인) — 10-Q는 8-K 승인분과 대조만 남음(승인 대기·72시간 알림 집계 제외, 큐 status 그대로)",
      "kind": "data"
    },
    {
      "key": "evidence_review_backlog",
      "status": "yellow",
      "label": "근거 승인 대기",
      "detail": "32종목: FIX(46일), BE(46일), WDC(45일), HUBB(41일·2건), STX(41일·2건), GEV(40일), VRT(40일·2건), MSFT(40일), GOOGL(40일·2건), KLAC(40일·2건), PWR(39일), EME(39일·2건), AMZN(39일·2건), INTC(39일·2건), SNDK(39일·2건), MRVL(35일·2건), LITE(35일·2건), AAPL(35일·2건), PLTR(35일·2건), ETN(34일), AMD(34일·2건), ANET(34일·2건), MOD(34일·2건), QCOM(33일), ARM(33일·2건), COHR(33일), VST(31일·2건), CEG(28일·2건), TSM(27일·3건), AMAT(25일), NVDA(20일), CRM(4일) — approve_evidence.py 실행 필요",
      "kind": "data"
    },
    {
      "key": "target_consensus_freshness",
      "status": "green",
      "label": "목표가 컨센서스 수집일",
      "detail": "39종목 3거래일 이내 수집",
      "kind": "data"
    },
    {
      "key": "quarterly_cashflow_gap",
      "status": "yellow",
      "label": "최신 분기 현금흐름(OCF·CAPEX·FCF)",
      "detail": "3거래일 넘게 빈 종목: NVDA Q4'26(ocf·capex·fcf 없음, 2026-11-20부터 9거래일), AMAT Q4'26(ocf·capex·fcf 없음, 2026-11-15부터 14거래일)",
      "kind": "data"
    },
    {
      "key": "ttm_eps_rule",
      "status": "yellow",
      "label": "TTM EPS 공통 규칙(분기 합/Finnhub)",
      "detail": "분기 합 32종목 · 기존 값·없음 7종목 · 적정가 변화 10종목 / 자동 복귀(검증 미완): ASML",
      "kind": "data"
    },
    {
      "key": "earnings_reflection",
      "status": "yellow",
      "label": "실적 반영 상태(가격지도)",
      "detail": "가격지도 반영 대기 3종목: AMAT(11/12 발표, 최신 2026-12-31 / 반영 2026-10-31), NVDA(11/17 발표, 최신 2026-12-31 / 반영 2026-07-26), MRVL(11/02 발표, 최신 2026-09-30 / 반영 2026-08-01) / EPS 컨센서스가 발표 전 추정치 1종목: NVDA",
      "kind": "data"
    },
    {
      "key": "wacc_roic",
      "status": "green",
      "label": "자본 효율(ROIC·WACC) 계산",
      "detail": "계산 33/39종목 · 계산 불가 0종목 · 10년물 5.1%(2026-11-17, fresh) · 생성 2026-11-19T06:22",
      "kind": "data"
    },
    {
      "key": "telegram_send",
      "status": "green",
      "label": "알림 전송(텔레그램)",
      "detail": "정상(마지막 성공 12/07 20:15)",
      "kind": "system"
    },
    {
      "key": "disk_space",
      "status": "green",
      "label": "디스크 여유 공간",
      "detail": "D:\\ 여유 32.9GB / 전체 237GB",
      "kind": "system"
    },
    {
      "key": "zero_byte_files",
      "status": "red",
      "label": "핵심 파일 손상(0바이트)",
      "detail": "eps_input_history.json(0바이트) - 읽는 작업이 실패함, 확인 필요",
      "kind": "system"
    },
    {
      "key": "required_tools",
      "status": "green",
      "label": "필수 실행 파일(git·node)",
      "detail": "git C:\\Program Files\\Git\\cmd\\git.EXE, node C:\\Program Files\\nodejs\\node.EXE",
      "kind": "system"
    },
    {
      "key": "price_map_daily_run",
      "status": "red",
      "label": "가격 지도 일일 실행",
      "detail": "마지막 성공 세션 2026-11-18(기대 2026-12-04, 11거래일 뒤처짐) / 39종목 확정 봉 준비됨(엔진 실행 실패 가능 - buy_signal.log 확인) / 최근 실패 242회+, 마지막 2026-12-07 09:01: 이력 쓰기 전 정합성 검증: 통과 / ne 352, in loads",
      "kind": "system"
    },
    {
      "key": "external_peer_cache_freshness",
      "status": "green",
      "label": "외부보충 비교군 캐시 신선도",
      "detail": "2026-12-07 09:00 KST 정상 갱신(실패 0개)",
      "kind": "data"
    }
  ]
};
