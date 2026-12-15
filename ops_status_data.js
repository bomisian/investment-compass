// ops_status_report.py가 자동 생성합니다. 직접 수정하지 마세요.
const OPS_STATUS_DATA = {
  "generatedAt": "2026-12-15T11:35:43+09:00",
  "items": [
    {
      "key": "last_success",
      "status": "green",
      "label": "마지막 정상 완료",
      "detail": "2026-12-15 11:24",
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
      "status": "green",
      "label": "루프 진행",
      "detail": "대기 중(다음 주기, 11분 전부터)",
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
      "detail": "2026-12-14 (최신 거래일 기준, 놓친 거래일 0개)",
      "kind": "system"
    },
    {
      "key": "market_expectation_asof",
      "status": "green",
      "label": "시장 기대 기준일",
      "detail": "2026-12-15 11:23 생성 → 거래일 2026-12-14 (최신 거래일 기준, 놓친 거래일 0개)",
      "kind": "system"
    },
    {
      "key": "eps",
      "status": "green",
      "label": "EPS 수집",
      "detail": "가장 오래된 종목 KLAC 8일 전",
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
      "detail": "34종목: FIX(54일), BE(54일), WDC(53일), HUBB(49일·2건), STX(49일·2건), GEV(48일), VRT(48일·2건), MSFT(48일), GOOGL(48일·2건), KLAC(48일·2건), PWR(47일), EME(47일·2건), AMZN(47일·2건), INTC(47일·2건), SNDK(47일·2건), MRVL(43일·2건), LITE(43일·2건), AAPL(43일·2건), PLTR(43일·2건), ETN(42일), AMD(42일·2건), ANET(42일·2건), MOD(42일·2건), QCOM(41일), ARM(41일·2건), COHR(41일), VST(39일·2건), CEG(36일·2건), TSM(35일·3건), AMAT(33일·2건), NVDA(28일·2건), CRM(12일), AVGO(6일), ORCL(1일) — approve_evidence.py 실행 필요",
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
      "detail": "비어 있음(아직 기다리는 중): NVDA Q4'26(2026-12-09부터 3거래일), AMAT Q4'26(2026-12-09부터 3거래일)",
      "kind": "data"
    },
    {
      "key": "ttm_eps_rule",
      "status": "yellow",
      "label": "TTM EPS 공통 규칙(분기 합/Finnhub)",
      "detail": "분기 합 32종목 · 기존 값·없음 7종목 · 적정가 변화 10종목 / 승인 대기(SEC 검증 분기 합이 판정 바꿈): WDC",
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
      "status": "yellow",
      "label": "마지막 SEC 대조(분기 EPS)",
      "detail": "이번 시도 2026-12-12 06:34 · 새로 검증 31 · 직전 값 유지 0(가장 오래된 검증 2026-12-12) · 실패 0",
      "kind": "data"
    },
    {
      "key": "top100_outcome_pending",
      "status": "yellow",
      "label": "TOP100 확정 요약",
      "detail": "재계산 대기 2건(MSFT 11-20, TXN 11-20) · 확정 요약 제외 0개 값 · 2사이클 넘게 대기: MSFT, TXN · 확정 기준 2026-12-11",
      "kind": "data"
    },
    {
      "key": "financials_refetch_guard",
      "status": "yellow",
      "label": "재무자료 재조회 보호",
      "detail": "재조회가 값을 비우거나 최신 분기를 되돌림 → 기존 값 유지 29종목(AMAT, AMD, AMZN, ANET, CEG, COHR, CRM, EME 등)",
      "kind": "data"
    },
    {
      "key": "price_map_data_deficit",
      "status": "green",
      "label": "가격지도 결측 상향 보류",
      "detail": "결측 상향 보류 없음 · 세션 2026-12-11",
      "kind": "data"
    },
    {
      "key": "wacc_roic",
      "status": "green",
      "label": "자본 효율(ROIC·WACC) 계산",
      "detail": "계산 34/39종목 · 계산 불가 0종목 · 10년물 4.93%(2026-12-10, fresh) · 생성 2026-12-12T06:35",
      "kind": "data"
    },
    {
      "key": "telegram_send",
      "status": "green",
      "label": "알림 전송(텔레그램)",
      "detail": "정상(마지막 성공 12/15 11:35)",
      "kind": "system"
    },
    {
      "key": "disk_space",
      "status": "green",
      "label": "디스크 여유 공간",
      "detail": "D:\\ 여유 241.9GB / 전체 465GB",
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
      "status": "yellow",
      "label": "가격 지도 일일 실행",
      "detail": "마지막 성공 세션 2026-12-11(기대 2026-12-14, 1거래일 뒤처짐) / 확정 봉 없음 39종목: AMAT(마지막 봉 2026-12-11), LRCX(마지막 봉 2026-12-11), KLAC(마지막 봉 2026-12-11), ASML(마지막 봉 2026-12-11), MU(마지막 봉 2026-12-11), SNDK(마지막 봉 2026-12-11), WDC(마지막 봉 2026-12-11), STX(마지막 봉 2026-12-11) 외 / 최근 실패 3회+, 마지막 2026-12-07 09:01: 이력 쓰기 전 정합성 검증: 통과 / ne 352, in loads",
      "kind": "system"
    },
    {
      "key": "external_peer_cache_freshness",
      "status": "green",
      "label": "외부보충 비교군 캐시 신선도",
      "detail": "2026-12-15 11:22 KST 정상 갱신(실패 0개)",
      "kind": "data"
    }
  ]
};
