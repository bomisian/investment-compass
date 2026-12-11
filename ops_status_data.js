// ops_status_report.py가 자동 생성합니다. 직접 수정하지 마세요.
const OPS_STATUS_DATA = {
  "generatedAt": "2026-12-11T10:35:44+09:00",
  "items": [
    {
      "key": "last_success",
      "status": "green",
      "label": "마지막 정상 완료",
      "detail": "2026-12-11 10:26",
      "kind": "system"
    },
    {
      "key": "public_verify",
      "status": "yellow",
      "label": "공개 페이지 일치",
      "detail": "mismatch_or_cdn_lag (아직 24시간 안쪽, 지켜보는 중)",
      "kind": "system"
    },
    {
      "key": "loop_progress",
      "status": "green",
      "label": "루프 진행",
      "detail": "대기 중(다음 주기, 9분 전부터)",
      "kind": "system"
    },
    {
      "key": "loop_count",
      "status": "green",
      "label": "루프 개수",
      "detail": "실행 중(정상) - watchdog_loop.bat 자신의 잠금으로 중복 실행은 별도 방지됨",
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
      "detail": "2026-12-10 (최신 거래일 기준, 놓친 거래일 0개)",
      "kind": "system"
    },
    {
      "key": "market_expectation_asof",
      "status": "green",
      "label": "시장 기대 기준일",
      "detail": "2026-12-11 10:25 생성 → 거래일 2026-12-10 (최신 거래일 기준, 놓친 거래일 0개)",
      "kind": "system"
    },
    {
      "key": "eps",
      "status": "green",
      "label": "EPS 수집",
      "detail": "가장 오래된 종목 MSFT 4일 전",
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
      "detail": "33종목: FIX(50일), BE(50일), WDC(49일), HUBB(45일·2건), STX(45일·2건), GEV(44일), VRT(44일·2건), MSFT(44일), GOOGL(44일·2건), KLAC(44일·2건), PWR(43일), EME(43일·2건), AMZN(43일·2건), INTC(43일·2건), SNDK(43일·2건), MRVL(39일·2건), LITE(39일·2건), AAPL(39일·2건), PLTR(39일·2건), ETN(38일), AMD(38일·2건), ANET(38일·2건), MOD(38일·2건), QCOM(37일), ARM(37일·2건), COHR(37일), VST(35일·2건), CEG(32일·2건), TSM(31일·3건), AMAT(29일), NVDA(24일·2건), CRM(8일), AVGO(2일) — approve_evidence.py 실행 필요",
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
      "status": "green",
      "label": "최신 분기 현금흐름(OCF·CAPEX·FCF)",
      "detail": "비어 있음(아직 기다리는 중): NVDA Q4'26(2026-12-09부터 1거래일), AMAT Q4'26(2026-12-09부터 1거래일)",
      "kind": "data"
    },
    {
      "key": "ttm_eps_rule",
      "status": "green",
      "label": "TTM EPS 공통 규칙(분기 합/Finnhub)",
      "detail": "분기 합 33종목 · 기존 값·없음 6종목 · 적정가 변화 11종목",
      "kind": "data"
    },
    {
      "key": "earnings_reflection",
      "status": "yellow",
      "label": "실적 반영 상태(가격지도)",
      "detail": "가격지도 반영 대기 1종목: AVGO(12/09 발표, 최신 2026-12-31 / 반영 2026-08-02)",
      "kind": "data"
    },
    {
      "key": "ttm_one_off_near_zero",
      "status": "yellow",
      "label": "TTM 일회성 보정 결과",
      "detail": "INTC TTM 일회성 보정 후 +$0.04 — 과거 후보 사실상 0, 검토 필요",
      "kind": "data"
    },
    {
      "key": "sec_ttm_autoverify",
      "status": "green",
      "label": "마지막 SEC 대조(분기 EPS)",
      "detail": "이번 시도 2026-12-11 06:43 · 새로 검증 30 · 직전 값 유지 0(가장 오래된 검증 2026-12-11) · 실패 0",
      "kind": "data"
    },
    {
      "key": "top100_outcome_pending",
      "status": "green",
      "label": "TOP100 확정 요약",
      "detail": "확정 기준 2026-12-10 · 대기 0 · 10일 표본 22건",
      "kind": "data"
    },
    {
      "key": "financials_refetch_guard",
      "status": "yellow",
      "label": "재무자료 재조회 보호",
      "detail": "재조회가 값을 비우거나 최신 분기를 되돌림 → 기존 값 유지 21종목(AMD, ANET, CEG, CRM, EME, ETN, FIX, GEV 등)",
      "kind": "data"
    },
    {
      "key": "price_map_data_deficit",
      "status": "green",
      "label": "가격지도 결측 상향 보류",
      "detail": "결측 상향 보류 없음 · 세션 2026-12-10",
      "kind": "data"
    },
    {
      "key": "wacc_roic",
      "status": "green",
      "label": "자본 효율(ROIC·WACC) 계산",
      "detail": "계산 34/39종목 · 계산 불가 0종목 · 10년물 4.92%(2026-12-09, fresh) · 생성 2026-12-11T06:44",
      "kind": "data"
    },
    {
      "key": "telegram_send",
      "status": "green",
      "label": "알림 전송(텔레그램)",
      "detail": "정상(마지막 성공 12/11 10:35)",
      "kind": "system"
    },
    {
      "key": "disk_space",
      "status": "green",
      "label": "디스크 여유 공간",
      "detail": "D:\\ 여유 244.1GB / 전체 465GB",
      "kind": "system"
    },
    {
      "key": "zero_byte_files",
      "status": "green",
      "label": "핵심 파일 손상(0바이트)",
      "detail": "16개 핵심 파일 정상",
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
      "status": "green",
      "label": "가격 지도 일일 실행",
      "detail": "마지막 성공 세션 2026-12-10(기대 2026-12-10, 실행 2026-12-11 06:44:08)",
      "kind": "system"
    },
    {
      "key": "external_peer_cache_freshness",
      "status": "green",
      "label": "외부보충 비교군 캐시 신선도",
      "detail": "2026-12-11 10:24 KST 정상 갱신(실패 0개)",
      "kind": "data"
    }
  ]
};
