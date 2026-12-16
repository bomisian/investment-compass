// 자동 생성 파일 - buy_signal_telegram.py 실행 시마다 갱신됨. 직접 수정하지 마세요.
// Finnhub SEC 공시(financials-reported) 기반 최선 추정치 - 일부 종목/분기는 조회/계산이 안 될 수 있음.
const FINANCIALS_DATA = {
  "NVDA": {
    "annual": [
      {
        "period": "2019",
        "revenue": 11716000000,
        "netIncome": 4141000000,
        "opIncome": 3804000000,
        "eps": 0.16575,
        "ocf": 3743000000,
        "capex": -600000000,
        "fcf": 3143000000,
        "endDate": "2019-01-27"
      },
      {
        "period": "2020",
        "revenue": 10918000000.0,
        "netIncome": 2796000000.0,
        "opIncome": 2846000000.0,
        "eps": 0.11299999999999999,
        "ocf": 4761000000,
        "capex": -489000000,
        "fcf": 4272000000,
        "endDate": "2020-01-26"
      },
      {
        "period": "2021",
        "revenue": 16675000000.0,
        "netIncome": 4332000000.0,
        "opIncome": 4532000000.0,
        "eps": 0.173,
        "ocf": 5822000000.0,
        "capex": null,
        "fcf": null,
        "endDate": "2021-01-31"
      },
      {
        "period": "2022",
        "revenue": 26914000000.0,
        "netIncome": 9752000000.0,
        "opIncome": 10041000000.0,
        "eps": 0.385,
        "ocf": 9108000000.0,
        "capex": -976000000,
        "fcf": 8132000000,
        "endDate": "2022-01-30",
        "_fcfIsProxy": true,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "specialIncomeCharges": 0.0,
        "restructuring": 0.0
      },
      {
        "period": "2023",
        "revenue": 26974000000.0,
        "netIncome": 4368000000.0,
        "opIncome": 4224000000.0,
        "eps": 0.17,
        "ocf": 5641000000,
        "capex": -1833000000,
        "fcf": 3808000000.0,
        "endDate": "2023-01-29",
        "_fcfIsProxy": false,
        "pretaxIncome": 4181000000.0,
        "taxProvision": -187000000.0,
        "normalizedIncome": 5372331900.0,
        "unusualItems": -1353000000.0,
        "unusualItemsExGoodwill": -1353000000.0,
        "unusualTaxEffect": -348668100.0,
        "specialIncomeCharges": -1353000000.0,
        "otherNonOperating": -48000000.0,
        "restructuring": 1353000000.0,
        "stockComp": 2709000000.0
      },
      {
        "period": "2024",
        "revenue": 60922000000.0,
        "netIncome": 29760000000.0,
        "opIncome": 32972000000.0,
        "eps": 1.19,
        "ocf": 28090000000,
        "capex": -1069000000,
        "fcf": 27021000000.0,
        "endDate": "2024-01-28",
        "_fcfIsProxy": false,
        "pretaxIncome": 33818000000.0,
        "taxProvision": 4058000000.0,
        "normalizedIncome": 29760000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 237000000.0,
        "restructuring": 0.0,
        "stockComp": 3549000000.0
      },
      {
        "period": "2025",
        "revenue": 130497000000.0,
        "netIncome": 72880000000.0,
        "opIncome": 81453000000.0,
        "eps": 2.94,
        "ocf": 64089000000,
        "capex": -3236000000,
        "fcf": 60853000000.0,
        "endDate": "2025-01-26",
        "_fcfIsProxy": false,
        "pretaxIncome": 84026000000.0,
        "taxProvision": 11146000000.0,
        "normalizedIncome": 72880000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 1034000000.0,
        "restructuring": 0.0,
        "stockComp": 4737000000.0
      },
      {
        "period": "2026",
        "revenue": 215938000000.0,
        "netIncome": 120067000000.0,
        "opIncome": 130387000000,
        "eps": 4.9,
        "ocf": 102718000000,
        "capex": -6042000000,
        "fcf": 96676000000.0,
        "endDate": "2026-01-25",
        "_fcfIsProxy": false,
        "pretaxIncome": 141450000000.0,
        "taxProvision": 21383000000.0,
        "normalizedIncome": 120067000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 9022000000.0,
        "stockComp": 6386000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q1'24",
        "revenue": 22103000000.0,
        "netIncome": 12285000000.0,
        "opIncome": 13614000000.0,
        "endDate": "2024-01-28",
        "ocf": 11499000000,
        "capex": -254000000,
        "fcf": 11245000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 26044000000.0,
        "netIncome": 14881000000.0,
        "opIncome": 16909000000.0,
        "endDate": "2024-04-28",
        "eps": 0.6,
        "ocf": 15345000000,
        "capex": -369000000,
        "fcf": 14976000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 30040000000.0,
        "netIncome": 16599000000.0,
        "opIncome": 18642000000.0,
        "endDate": "2024-07-28",
        "eps": 0.67,
        "ocf": 14488000000,
        "capex": -977000000,
        "fcf": 13511000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 35082000000.0,
        "netIncome": 19309000000.0,
        "opIncome": 21869000000,
        "endDate": "2024-10-27",
        "eps": 0.78,
        "ocf": 17627000000,
        "capex": -813000000,
        "fcf": 16814000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 39331000000.0,
        "netIncome": 22091000000.0,
        "opIncome": 24034000000.0,
        "endDate": "2025-01-26",
        "ocf": 16629000000,
        "capex": -1077000000,
        "fcf": 15552000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 44062000000.0,
        "netIncome": 18775000000.0,
        "opIncome": 21638000000.0,
        "endDate": "2025-04-27",
        "eps": 0.76,
        "ocf": 27414000000,
        "capex": -1227000000,
        "fcf": 26187000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 46743000000.0,
        "netIncome": 26422000000.0,
        "opIncome": 28440000000.0,
        "endDate": "2025-07-27",
        "eps": 1.08,
        "ocf": 15365000000,
        "capex": -1895000000,
        "fcf": 13470000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 31206000000.0,
        "taxProvision": 4784000000.0,
        "normalizedIncome": 24518791000.0,
        "unusualItems": 2247000000.0,
        "unusualItemsExGoodwill": 2247000000.0,
        "unusualTaxEffect": 343791000.0,
        "otherNonOperating": -11000000.0,
        "stockComp": 1625000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 57006000000.0,
        "netIncome": 31910000000.0,
        "opIncome": 36010000000,
        "endDate": "2025-10-26",
        "eps": 1.3,
        "ocf": 23751000000,
        "capex": -1636000000,
        "fcf": 22115000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 37936000000.0,
        "taxProvision": 6026000000.0,
        "normalizedIncome": 31910000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 1363000000.0,
        "stockComp": 1654000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 68127000000.0,
        "netIncome": 42960000000.0,
        "opIncome": 44299000000,
        "endDate": "2026-01-25",
        "ocf": 36188000000,
        "capex": -1284000000,
        "fcf": 34904000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 50398000000.0,
        "taxProvision": 7438000000.0,
        "normalizedIncome": 42960000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 5604000000.0,
        "stockComp": 1633000000.0,
        "eps": 1.76
      },
      {
        "period": "Q2'26",
        "revenue": 81615000000.0,
        "netIncome": 58321000000.0,
        "opIncome": 53536000000,
        "endDate": "2026-04-26",
        "eps": 2.39,
        "ocf": 50344000000,
        "capex": -1757000000,
        "fcf": 48587000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 69903000000.0,
        "taxProvision": 11582000000.0,
        "normalizedIncome": 58321000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 15929000000.0,
        "stockComp": 1928000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 96221000000,
        "netIncome": 59688000000,
        "opIncome": 63734000000,
        "endDate": "2026-07-26",
        "eps": 2.46,
        "ocf": 24077000000,
        "capex": -2677000000,
        "fcf": 21400000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 71507000000.0,
        "taxProvision": 11819000000.0,
        "normalizedIncome": 53199215000.0,
        "unusualItems": 7771000000.0,
        "unusualItemsExGoodwill": 7771000000.0,
        "unusualTaxEffect": 1282215000.0,
        "otherNonOperating": -267000000.0,
        "stockComp": 2026000000.0
      },
      {
        "period": "Q4'26",
        "revenue": 115844000000.0,
        "netIncome": 65287000000.0,
        "opIncome": 77520000000,
        "endDate": "2026-10-25",
        "eps": 2.7,
        "ocf": 48254000000,
        "capex": -4422000000,
        "fcf": 43832000000,
        "_fcfIsProxy": true
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-19",
        "shares": 24800000000.0
      },
      {
        "date": "2021-05-21",
        "shares": 24920000000.0
      },
      {
        "date": "2021-08-13",
        "shares": 25000000000.0
      },
      {
        "date": "2021-11-12",
        "shares": 25000000000.0
      },
      {
        "date": "2022-03-11",
        "shares": 25100000000.0
      },
      {
        "date": "2022-05-20",
        "shares": 25000000000.0
      },
      {
        "date": "2022-08-19",
        "shares": 24900000000.0
      },
      {
        "date": "2022-11-11",
        "shares": 24600000000.0
      },
      {
        "date": "2023-02-17",
        "shares": 24700000000.0
      },
      {
        "date": "2023-05-19",
        "shares": 24700000000.0
      },
      {
        "date": "2023-08-18",
        "shares": 24700000000.0
      },
      {
        "date": "2023-11-17",
        "shares": 24700000000.0
      },
      {
        "date": "2024-02-16",
        "shares": 25000000000.0
      },
      {
        "date": "2024-05-24",
        "shares": 24600000000.0
      },
      {
        "date": "2024-08-23",
        "shares": 24530000000.0
      },
      {
        "date": "2024-11-15",
        "shares": 24490000000.0
      },
      {
        "date": "2025-02-21",
        "shares": 24400000000.0
      },
      {
        "date": "2025-05-23",
        "shares": 24400000000.0
      },
      {
        "date": "2025-08-22",
        "shares": 24300000000.0
      },
      {
        "date": "2025-11-14",
        "shares": 24300000000.0
      },
      {
        "date": "2026-02-20",
        "shares": 24300000000.0
      },
      {
        "date": "2026-05-15",
        "shares": 24200000000.0
      },
      {
        "date": "2026-08-21",
        "shares": 24100000000.0
      },
      {
        "date": "2026-12-07",
        "shares": 24000000000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797345863.6242518,
    "_updated_label": "2026-12-15 23:45",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-10-31",
        "eps": 1.3
      },
      {
        "endDate": "2026-01-31",
        "eps": 1.76
      },
      {
        "endDate": "2026-04-30",
        "eps": 2.39
      },
      {
        "endDate": "2026-07-31",
        "eps": 2.46
      },
      {
        "endDate": "2026-10-31",
        "eps": 2.7
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-01-25 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 11,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-31",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-25",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-25",
        "currency": "USD"
      }
    },
    "_collection_note": "같은 기간 날짜 정정 채택: 2026-10-31→2026-10-25",
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797345900.1502094,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "AAPL": {
    "annual": [
      {
        "period": "2019",
        "revenue": 260174000000.0,
        "netIncome": 55256000000.0,
        "opIncome": 63930000000.0,
        "eps": 2.97,
        "ocf": 69391000000,
        "capex": -10495000000,
        "fcf": 58896000000,
        "endDate": "2019-09-28",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 274515000000.0,
        "netIncome": 57411000000.0,
        "opIncome": 66288000000.0,
        "eps": 3.28,
        "ocf": 80674000000,
        "capex": -7309000000,
        "fcf": 73365000000,
        "endDate": "2020-09-26",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 365817000000.0,
        "netIncome": 94680000000.0,
        "opIncome": 108949000000.0,
        "eps": 5.61,
        "ocf": 104038000000,
        "capex": -11085000000,
        "fcf": 92953000000,
        "endDate": "2021-09-25",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 394328000000.0,
        "netIncome": 99803000000.0,
        "opIncome": 119437000000.0,
        "eps": 6.11,
        "ocf": 122151000000,
        "capex": -10708000000,
        "fcf": 111443000000,
        "endDate": "2022-09-24",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 383285000000.0,
        "netIncome": 96995000000.0,
        "opIncome": 114301000000.0,
        "eps": 6.13,
        "ocf": 110543000000,
        "capex": -10959000000,
        "fcf": 99584000000.0,
        "endDate": "2023-09-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 113736000000.0,
        "taxProvision": 16741000000.0,
        "normalizedIncome": 96995000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -565000000.0,
        "stockComp": 10833000000.0
      },
      {
        "period": "2024",
        "revenue": 391035000000.0,
        "netIncome": 93736000000.0,
        "opIncome": 123216000000.0,
        "eps": 6.08,
        "ocf": 118254000000,
        "capex": -9447000000,
        "fcf": 108807000000.0,
        "endDate": "2024-09-28",
        "_fcfIsProxy": false,
        "pretaxIncome": 123485000000.0,
        "taxProvision": 29749000000.0,
        "normalizedIncome": 93736000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 269000000.0,
        "stockComp": 11688000000.0
      },
      {
        "period": "2025",
        "revenue": 416161000000.0,
        "netIncome": 112010000000.0,
        "opIncome": 133050000000.0,
        "eps": 7.46,
        "ocf": 111482000000,
        "capex": -12715000000,
        "fcf": 98767000000.0,
        "endDate": "2025-09-27",
        "_fcfIsProxy": false,
        "pretaxIncome": 132729000000.0,
        "taxProvision": 20719000000.0,
        "normalizedIncome": 112010000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -321000000.0,
        "stockComp": 12863000000.0
      },
      {
        "period": "2026",
        "revenue": 478834000000.0,
        "netIncome": 132175000000.0,
        "opIncome": 158063000000.0,
        "eps": 8.98,
        "ocf": 145097000000,
        "capex": -9041000000,
        "fcf": 136056000000.0,
        "endDate": "2026-09-26",
        "_fcfIsProxy": false,
        "pretaxIncome": 159237000000.0,
        "taxProvision": 27062000000.0,
        "normalizedIncome": 132175000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 1174000000.0,
        "stockComp": 13789000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 119575000000.0,
        "netIncome": 33916000000.0,
        "opIncome": 40373000000.0,
        "endDate": "2023-12-30",
        "eps": 2.18,
        "ocf": 39895000000,
        "capex": -2392000000,
        "fcf": 37503000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 90753000000.0,
        "netIncome": 23636000000.0,
        "opIncome": 27900000000.0,
        "endDate": "2024-03-30",
        "eps": 1.53,
        "ocf": 22690000000,
        "capex": -1996000000,
        "fcf": 20694000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 85777000000.0,
        "netIncome": 21448000000.0,
        "opIncome": 25352000000.0,
        "endDate": "2024-06-29",
        "eps": 1.4,
        "ocf": 28858000000,
        "capex": -2151000000,
        "fcf": 26707000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 94930000000.0,
        "netIncome": 14736000000.0,
        "opIncome": 29591000000.0,
        "endDate": "2024-09-28",
        "ocf": 26811000000,
        "capex": -2908000000,
        "fcf": 23903000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 124300000000.0,
        "netIncome": 36330000000.0,
        "opIncome": 42832000000.0,
        "endDate": "2024-12-28",
        "eps": 2.4,
        "ocf": 29935000000,
        "capex": -2940000000,
        "fcf": 26995000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 95359000000.0,
        "netIncome": 24780000000.0,
        "opIncome": 29589000000.0,
        "endDate": "2025-03-29",
        "eps": 1.65,
        "ocf": 23952000000,
        "capex": -3071000000,
        "fcf": 20881000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 94036000000.0,
        "netIncome": 23434000000.0,
        "opIncome": 28202000000.0,
        "endDate": "2025-06-28",
        "eps": 1.57,
        "ocf": 27867000000,
        "capex": -3462000000,
        "fcf": 24405000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 102466000000.0,
        "netIncome": 27466000000.0,
        "opIncome": 32427000000.0,
        "endDate": "2025-09-27",
        "ocf": 29728000000,
        "capex": -3242000000,
        "fcf": 26486000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 32804000000.0,
        "taxProvision": 5338000000.0,
        "normalizedIncome": 27466000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 377000000.0,
        "stockComp": 3183000000.0,
        "eps": 1.85
      },
      {
        "period": "Q4'25",
        "revenue": 143756000000.0,
        "netIncome": 42097000000.0,
        "opIncome": 50852000000.0,
        "endDate": "2025-12-27",
        "eps": 2.84,
        "ocf": 53925000000,
        "capex": -2373000000,
        "fcf": 51552000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 51002000000.0,
        "taxProvision": 8905000000.0,
        "normalizedIncome": 42097000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 150000000.0,
        "stockComp": 3594000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 111184000000.0,
        "netIncome": 29578000000.0,
        "opIncome": 35885000000.0,
        "endDate": "2026-03-28",
        "eps": 2.01,
        "ocf": 28702000000,
        "capex": -1971000000,
        "fcf": 26731000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 35833000000.0,
        "taxProvision": 6255000000.0,
        "normalizedIncome": 29578000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -52000000.0,
        "stockComp": 3528000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 109417000000.0,
        "netIncome": 29789000000.0,
        "opIncome": 35695000000.0,
        "endDate": "2026-06-27",
        "eps": 2.02,
        "ocf": 34369000000,
        "capex": -2455000000,
        "fcf": 31914000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 36267000000.0,
        "taxProvision": 6478000000.0,
        "normalizedIncome": 29789000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 572000000.0,
        "stockComp": 3401000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 114477000000.0,
        "netIncome": 30711000000.0,
        "opIncome": 35631000000.0,
        "endDate": "2026-09-26",
        "ocf": 28101000000,
        "capex": -2242000000,
        "fcf": 25859000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 36135000000.0,
        "taxProvision": 5424000000.0,
        "normalizedIncome": 30711000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 504000000.0,
        "stockComp": 3266000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-15",
        "shares": 16788096000.0
      },
      {
        "date": "2021-04-16",
        "shares": 16687631000.0
      },
      {
        "date": "2021-07-16",
        "shares": 16530166000.0
      },
      {
        "date": "2021-10-15",
        "shares": 16406397000.0
      },
      {
        "date": "2022-01-14",
        "shares": 16319441000.0
      },
      {
        "date": "2022-04-15",
        "shares": 16185181000.0
      },
      {
        "date": "2022-07-15",
        "shares": 16070752000.0
      },
      {
        "date": "2022-10-14",
        "shares": 15908118000.0
      },
      {
        "date": "2023-01-20",
        "shares": 15821946000.0
      },
      {
        "date": "2023-04-21",
        "shares": 15728702000.0
      },
      {
        "date": "2023-07-21",
        "shares": 15634232000.0
      },
      {
        "date": "2023-10-20",
        "shares": 15552752000.0
      },
      {
        "date": "2024-01-19",
        "shares": 15441881000.0
      },
      {
        "date": "2024-04-19",
        "shares": 15334082000.0
      },
      {
        "date": "2024-07-19",
        "shares": 15204137000.0
      },
      {
        "date": "2024-10-18",
        "shares": 15115823000.0
      },
      {
        "date": "2025-01-17",
        "shares": 15022073000.0
      },
      {
        "date": "2025-04-18",
        "shares": 14935826000.0
      },
      {
        "date": "2025-07-18",
        "shares": 14840390000.0
      },
      {
        "date": "2025-10-17",
        "shares": 14776353000.0
      },
      {
        "date": "2026-01-16",
        "shares": 14681140000.0
      },
      {
        "date": "2026-04-17",
        "shares": 14687356000.0
      },
      {
        "date": "2026-07-17",
        "shares": 14594180000.0
      },
      {
        "date": "2026-10-23",
        "shares": 14532182000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797370101.0537212,
    "_updated_label": "2026-12-16 06:28",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-06-30",
        "eps": 1.57
      },
      {
        "endDate": "2025-09-30",
        "eps": 1.85
      },
      {
        "endDate": "2025-12-31",
        "eps": 2.84
      },
      {
        "endDate": "2026-03-31",
        "eps": 2.01
      },
      {
        "endDate": "2026-06-30",
        "eps": 2.02
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-09-27 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797370114.025398,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "GOOGL": {
    "annual": [
      {
        "period": "2018",
        "revenue": 136819000000,
        "netIncome": 30736000000,
        "opIncome": 27524000000,
        "eps": 2.185,
        "ocf": 47971000000,
        "capex": -25139000000,
        "fcf": 22832000000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 161857000000.0,
        "netIncome": 34343000000.0,
        "opIncome": 34231000000.0,
        "eps": 2.4579999999999997,
        "ocf": 54520000000,
        "capex": -23548000000.0,
        "fcf": 30972000000.0,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 182527000000.0,
        "netIncome": 40269000000.0,
        "opIncome": 41224000000.0,
        "eps": 2.93,
        "ocf": 65124000000,
        "capex": -22281000000,
        "fcf": 42843000000,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 257637000000.0,
        "netIncome": 76033000000.0,
        "opIncome": 78714000000.0,
        "eps": 5.61,
        "ocf": 91652000000,
        "capex": -24640000000,
        "fcf": 67012000000,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 282836000000.0,
        "netIncome": 59972000000.0,
        "opIncome": 74842000000.0,
        "eps": 4.56,
        "ocf": 91495000000,
        "capex": -31485000000,
        "fcf": 60010000000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 71328000000.0,
        "taxProvision": 11356000000.0,
        "normalizedIncome": 65163493000.0,
        "unusualItems": -6173000000.0,
        "unusualItemsExGoodwill": -6173000000.0,
        "unusualTaxEffect": -981507000.0,
        "specialIncomeCharges": -337000000.0,
        "otherNonOperating": 1179000000.0,
        "stockComp": 19362000000.0
      },
      {
        "period": "2023",
        "revenue": 307394000000.0,
        "netIncome": 73795000000.0,
        "opIncome": 84293000000.0,
        "eps": 5.8,
        "ocf": 101746000000,
        "capex": -32251000000,
        "fcf": 69495000000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 85717000000.0,
        "taxProvision": 11922000000.0,
        "normalizedIncome": 75569521000.0,
        "unusualItems": -2061000000.0,
        "unusualItemsExGoodwill": -2061000000.0,
        "unusualTaxEffect": -286479000.0,
        "specialIncomeCharges": -628000000.0,
        "otherNonOperating": 556000000.0,
        "stockComp": 22460000000.0
      },
      {
        "period": "2024",
        "revenue": 350018000000.0,
        "netIncome": 100118000000.0,
        "opIncome": 112390000000.0,
        "eps": 8.04,
        "ocf": 125299000000,
        "capex": -52535000000,
        "fcf": 72764000000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 119815000000.0,
        "taxProvision": 19697000000.0,
        "normalizedIncome": 98226968000.0,
        "unusualItems": 2262000000.0,
        "unusualItemsExGoodwill": 2262000000.0,
        "unusualTaxEffect": 370968000.0,
        "specialIncomeCharges": -188000000.0,
        "otherNonOperating": 1137000000.0,
        "stockComp": 22785000000.0
      },
      {
        "period": "2025",
        "revenue": 402836000000.0,
        "netIncome": 132170000000.0,
        "opIncome": 129039000000.0,
        "eps": 10.81,
        "ocf": 164713000000,
        "capex": -91447000000,
        "fcf": 73266000000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 158826000000.0,
        "taxProvision": 26656000000.0,
        "normalizedIncome": 112003984000.0,
        "unusualItems": 24238000000.0,
        "unusualItemsExGoodwill": 24238000000.0,
        "unusualTaxEffect": 4071984000.0,
        "specialIncomeCharges": 281000000.0,
        "otherNonOperating": 1667000000.0,
        "stockComp": 24953000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 86310000000.0,
        "netIncome": 20687000000.0,
        "opIncome": 23697000000.0,
        "endDate": "2023-12-31",
        "ocf": 18915000000,
        "capex": -11019000000,
        "fcf": 7896000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 80539000000.0,
        "netIncome": 23662000000.0,
        "opIncome": 25472000000.0,
        "endDate": "2024-03-31",
        "eps": 1.89,
        "ocf": 28848000000,
        "capex": -12012000000,
        "fcf": 16836000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 84742000000.0,
        "netIncome": 23619000000.0,
        "opIncome": 27425000000.0,
        "endDate": "2024-06-30",
        "eps": 1.89,
        "ocf": 26640000000,
        "capex": -13186000000,
        "fcf": 13454000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 88268000000.0,
        "netIncome": 26301000000.0,
        "opIncome": 28521000000.0,
        "endDate": "2024-09-30",
        "eps": 2.12,
        "ocf": 30698000000,
        "capex": -13061000000,
        "fcf": 17637000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 96469000000.0,
        "netIncome": 26536000000.0,
        "opIncome": 30972000000.0,
        "endDate": "2024-12-31",
        "ocf": 39113000000,
        "capex": -14276000000,
        "fcf": 24837000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 90234000000.0,
        "netIncome": 34540000000.0,
        "opIncome": 30606000000.0,
        "endDate": "2025-03-31",
        "eps": 2.81,
        "ocf": 36150000000,
        "capex": -17197000000,
        "fcf": 18953000000,
        "_fcfIsProxy": true,
        "specialIncomeCharges": -22000000.0
      },
      {
        "period": "Q2'25",
        "revenue": 96428000000.0,
        "netIncome": 28196000000.0,
        "opIncome": 31271000000.0,
        "endDate": "2025-06-30",
        "eps": 2.31,
        "ocf": 27747000000,
        "capex": -22446000000,
        "fcf": 5301000000,
        "_fcfIsProxy": true,
        "specialIncomeCharges": 419000000.0
      },
      {
        "period": "Q3'25",
        "revenue": 102346000000,
        "netIncome": 34979000000.0,
        "opIncome": 31228000000.0,
        "endDate": "2025-09-30",
        "eps": 2.87,
        "ocf": 48414000000,
        "capex": -23953000000,
        "fcf": 24461000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 43987000000.0,
        "taxProvision": 9008000000.0,
        "normalizedIncome": 26459891467.93371,
        "unusualItems": 10713000000.0,
        "unusualItemsExGoodwill": 10713000000.0,
        "unusualTaxEffect": 2193891467.933708,
        "specialIncomeCharges": -30000000.0,
        "otherNonOperating": 1143000000.0,
        "stockComp": 6368000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 113829000000.0,
        "netIncome": 34455000000.0,
        "opIncome": 35934000000.0,
        "endDate": "2025-12-31",
        "ocf": 52402000000,
        "capex": -27851000000,
        "fcf": 24551000000,
        "_fcfIsProxy": true,
        "eps": 2.82,
        "pretaxIncome": 39117000000.0,
        "taxProvision": 4662000000.0,
        "normalizedIncome": 32438805123.092262,
        "unusualItems": 2289000000.0,
        "unusualItemsExGoodwill": 2289000000.0,
        "unusualTaxEffect": 272805123.092262,
        "specialIncomeCharges": -86000000.0,
        "otherNonOperating": 69000000.0,
        "stockComp": 7071000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 109896000000.0,
        "netIncome": 62578000000.0,
        "opIncome": 39696000000.0,
        "endDate": "2026-03-31",
        "eps": 5.11,
        "ocf": 45790000000,
        "capex": -35674000000,
        "fcf": 10116000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 77412000000.0,
        "taxProvision": 14834000000.0,
        "normalizedIncome": 32708508189.94471,
        "unusualItems": 36950000000.0,
        "unusualItemsExGoodwill": 36950000000.0,
        "unusualTaxEffect": 7080508189.944711,
        "otherNonOperating": -142000000.0,
        "stockComp": 6751000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 119796000000,
        "netIncome": 112107000000,
        "opIncome": 40770000000,
        "eps": 9.11,
        "endDate": "2026-06-30",
        "ocf": 39069000000,
        "capex": -44924000000,
        "fcf": -5855000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 138753000000.0,
        "taxProvision": 26560000000.0,
        "normalizedIncome": 32232249000.0,
        "unusualItems": 98839000000.0,
        "unusualItemsExGoodwill": 98839000000.0,
        "unusualTaxEffect": 18878249000.0,
        "otherNonOperating": -973000000.0,
        "stockComp": 7957000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 127577000000,
        "netIncome": 26170000000,
        "opIncome": 40576000000,
        "eps": 2.12,
        "endDate": "2026-09-30",
        "ocf": 42290000000,
        "capex": -51355000000,
        "fcf": -9065000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 32355000000.0,
        "taxProvision": 5887000000.0,
        "normalizedIncome": 33850450000.0,
        "unusualItems": -9025000000.0,
        "unusualItemsExGoodwill": -9025000000.0,
        "unusualTaxEffect": -1642550000.0,
        "otherNonOperating": 146000000.0,
        "stockComp": 8630000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "_fetched_at": 1796922672.2754853,
    "_updated_label": "2026-12-11 02:11",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 2.87
      },
      {
        "endDate": "2025-12-31",
        "eps": 2.82
      },
      {
        "endDate": "2026-03-31",
        "eps": 5.11
      },
      {
        "endDate": "2026-06-30",
        "eps": 9.11
      },
      {
        "endDate": "2026-09-30",
        "eps": 2.12
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "MSFT": {
    "annual": [
      {
        "period": "2019",
        "revenue": 125843000000.0,
        "netIncome": 39240000000,
        "opIncome": 42959000000,
        "eps": 5.06,
        "ocf": 52185000000,
        "capex": -13925000000,
        "fcf": 38260000000,
        "endDate": "2019-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 143015000000.0,
        "netIncome": 44281000000.0,
        "opIncome": 52959000000.0,
        "eps": 5.76,
        "ocf": 60675000000,
        "capex": -15441000000,
        "fcf": 45234000000,
        "endDate": "2020-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 168088000000.0,
        "netIncome": 61271000000.0,
        "opIncome": 69916000000.0,
        "eps": 8.05,
        "ocf": 76740000000,
        "capex": -20622000000,
        "fcf": 56118000000,
        "endDate": "2021-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 198270000000.0,
        "netIncome": 72738000000.0,
        "opIncome": 83383000000.0,
        "eps": 9.65,
        "ocf": 89035000000,
        "capex": -23886000000,
        "fcf": 65149000000,
        "endDate": "2022-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 211915000000.0,
        "netIncome": 72361000000.0,
        "opIncome": 88523000000.0,
        "eps": 9.68,
        "ocf": 87582000000,
        "capex": -28107000000,
        "fcf": 59475000000.0,
        "endDate": "2023-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 89311000000.0,
        "taxProvision": 16950000000.0,
        "normalizedIncome": 72373150000.0,
        "unusualItems": -15000000.0,
        "unusualItemsExGoodwill": -15000000.0,
        "unusualTaxEffect": -2850000.0,
        "specialIncomeCharges": -30000000.0,
        "otherNonOperating": -223000000.0,
        "stockComp": 9611000000.0
      },
      {
        "period": "2024",
        "revenue": 245122000000.0,
        "netIncome": 88136000000.0,
        "opIncome": 109433000000.0,
        "eps": 11.8,
        "ocf": 118548000000,
        "capex": -44477000000,
        "fcf": 74071000000.0,
        "endDate": "2024-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 107787000000.0,
        "taxProvision": 19651000000.0,
        "normalizedIncome": 88584910016.97794,
        "unusualItems": -549000000.0,
        "unusualItemsExGoodwill": -549000000.0,
        "unusualTaxEffect": -100089983.022071,
        "specialIncomeCharges": -206000000.0,
        "otherNonOperating": -1319000000.0,
        "stockComp": 10734000000.0
      },
      {
        "period": "2025",
        "revenue": 281724000000.0,
        "netIncome": 101832000000.0,
        "opIncome": 128528000000.0,
        "eps": 13.64,
        "ocf": 136162000000,
        "capex": -64551000000,
        "fcf": 71611000000.0,
        "endDate": "2025-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 123627000000.0,
        "taxProvision": 21795000000.0,
        "normalizedIncome": 102192782159.23706,
        "unusualItems": -438000000.0,
        "unusualItemsExGoodwill": -438000000.0,
        "unusualTaxEffect": -77217840.76294,
        "specialIncomeCharges": -943000000.0,
        "otherNonOperating": -4725000000.0,
        "stockComp": 11974000000.0
      },
      {
        "period": "2026",
        "revenue": 331839000000.0,
        "netIncome": 133749000000.0,
        "opIncome": 155237000000.0,
        "eps": 17.95,
        "ocf": 182935000000,
        "capex": -115948000000,
        "fcf": 66987000000.0,
        "endDate": "2026-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 165934000000.0,
        "taxProvision": 32185000000.0,
        "normalizedIncome": 129134650000.0,
        "unusualItems": 5725000000.0,
        "unusualItemsExGoodwill": 5725000000.0,
        "unusualTaxEffect": 1110650000.0,
        "specialIncomeCharges": -178000000.0,
        "otherNonOperating": 4722000000.0,
        "stockComp": 12405000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 62020000000,
        "netIncome": 21870000000,
        "opIncome": 27032000000,
        "eps": 2.93,
        "endDate": "2023-12-31",
        "ocf": 18853000000,
        "capex": -9735000000,
        "fcf": 9118000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 61858000000,
        "netIncome": 21939000000,
        "opIncome": 27581000000,
        "eps": 2.94,
        "endDate": "2024-03-31",
        "ocf": 31917000000,
        "capex": -10952000000,
        "fcf": 20965000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 64727000000,
        "netIncome": 22036000000,
        "opIncome": 27925000000,
        "endDate": "2024-06-30",
        "ocf": 37195000000,
        "capex": -13873000000,
        "fcf": 23322000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 65585000000.0,
        "netIncome": 24667000000.0,
        "opIncome": 30552000000.0,
        "endDate": "2024-09-30",
        "eps": 3.3,
        "ocf": 34180000000,
        "capex": -14923000000,
        "fcf": 19257000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 69632000000.0,
        "netIncome": 24108000000.0,
        "opIncome": 31653000000.0,
        "endDate": "2024-12-31",
        "eps": 3.23,
        "ocf": 22291000000,
        "capex": -15804000000,
        "fcf": 6487000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 70066000000.0,
        "netIncome": 25824000000.0,
        "opIncome": 32000000000.0,
        "endDate": "2025-03-31",
        "eps": 3.46,
        "ocf": 37044000000,
        "capex": -16745000000,
        "fcf": 20299000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 76441000000.0,
        "netIncome": 27233000000.0,
        "opIncome": 34323000000.0,
        "endDate": "2025-06-30",
        "ocf": 42647000000,
        "capex": -17079000000,
        "fcf": 25568000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 77673000000.0,
        "netIncome": 27747000000.0,
        "opIncome": 37961000000.0,
        "endDate": "2025-09-30",
        "eps": 3.72,
        "ocf": 45057000000,
        "capex": -19394000000,
        "fcf": 25663000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 34301000000.0,
        "taxProvision": 6554000000.0,
        "normalizedIncome": 26950207049.357162,
        "unusualItems": 985000000.0,
        "unusualItemsExGoodwill": 985000000.0,
        "unusualTaxEffect": 188207049.357162,
        "specialIncomeCharges": -14000000.0,
        "otherNonOperating": -4923000000.0,
        "stockComp": 2983000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 81273000000.0,
        "netIncome": 38458000000.0,
        "opIncome": 38275000000.0,
        "endDate": "2025-12-31",
        "eps": 5.16,
        "ocf": 35758000000,
        "capex": -29876000000,
        "fcf": 5882000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 48246000000.0,
        "taxProvision": 9788000000.0,
        "normalizedIncome": 38197200000.0,
        "unusualItems": 326000000.0,
        "unusualItemsExGoodwill": 326000000.0,
        "unusualTaxEffect": 65200000.0,
        "specialIncomeCharges": -59000000.0,
        "otherNonOperating": 9541000000.0,
        "stockComp": 3219000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 82886000000.0,
        "netIncome": 31778000000.0,
        "opIncome": 38398000000.0,
        "endDate": "2026-03-31",
        "eps": 4.27,
        "ocf": 46679000000,
        "capex": -30876000000,
        "fcf": 15803000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 39340000000.0,
        "taxProvision": 7562000000.0,
        "normalizedIncome": 30578390000.0,
        "unusualItems": 1481000000.0,
        "unusualItemsExGoodwill": 1481000000.0,
        "unusualTaxEffect": 281390000.0,
        "specialIncomeCharges": -37000000.0,
        "otherNonOperating": -491000000.0,
        "stockComp": 3081000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 90007000000.0,
        "netIncome": 35766000000.0,
        "opIncome": 40603000000.0,
        "endDate": "2026-06-30",
        "ocf": 55441000000,
        "capex": -35802000000,
        "fcf": 19639000000,
        "_fcfIsProxy": true,
        "eps": 4.81,
        "pretaxIncome": 44047000000.0,
        "taxProvision": 8281000000.0,
        "normalizedIncome": 33384414920.425907,
        "unusualItems": 2933000000.0,
        "unusualItemsExGoodwill": 2933000000.0,
        "unusualTaxEffect": 551414920.425909,
        "specialIncomeCharges": -68000000.0,
        "otherNonOperating": 595000000.0,
        "stockComp": 3122000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 92279000000.0,
        "netIncome": 36629000000.0,
        "opIncome": 45915000000.0,
        "endDate": "2026-09-30",
        "eps": 4.92,
        "ocf": 58000000000,
        "capex": -39367000000,
        "fcf": 18633000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 45953000000.0,
        "taxProvision": 9324000000.0,
        "normalizedIncome": 36723400000.0,
        "unusualItems": -118000000.0,
        "unusualItemsExGoodwill": -118000000.0,
        "unusualTaxEffect": -23600000.0,
        "specialIncomeCharges": -54000000.0,
        "otherNonOperating": 282000000.0,
        "stockComp": 3134000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-21",
        "shares": 7542215767.0
      },
      {
        "date": "2021-04-22",
        "shares": 7531574551.0
      },
      {
        "date": "2021-07-26",
        "shares": 7514891248.0
      },
      {
        "date": "2021-10-21",
        "shares": 7507980444.0
      },
      {
        "date": "2022-01-20",
        "shares": 7496866428.0
      },
      {
        "date": "2022-04-21",
        "shares": 7479033135.0
      },
      {
        "date": "2022-07-25",
        "shares": 7457891872.0
      },
      {
        "date": "2022-10-20",
        "shares": 7454473144.0
      },
      {
        "date": "2023-01-19",
        "shares": 7443803533.0
      },
      {
        "date": "2023-04-20",
        "shares": 7435487575.0
      },
      {
        "date": "2023-07-24",
        "shares": 7429763722.0
      },
      {
        "date": "2023-10-19",
        "shares": 7432262329.0
      },
      {
        "date": "2024-01-25",
        "shares": 7430436229.0
      },
      {
        "date": "2024-04-22",
        "shares": 7432305794.0
      },
      {
        "date": "2024-07-25",
        "shares": 7433038381.0
      },
      {
        "date": "2024-10-24",
        "shares": 7434880776.0
      },
      {
        "date": "2025-01-23",
        "shares": 7433982235.0
      },
      {
        "date": "2025-04-24",
        "shares": 7432543865.0
      },
      {
        "date": "2025-07-24",
        "shares": 7433166379.0
      },
      {
        "date": "2025-10-23",
        "shares": 7432377655.0
      },
      {
        "date": "2026-01-22",
        "shares": 7425629076.0
      },
      {
        "date": "2026-04-23",
        "shares": 7428434704.0
      },
      {
        "date": "2026-07-23",
        "shares": 7425545491.0
      },
      {
        "date": "2026-10-22",
        "shares": 7426194552.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796904580.0586398,
    "_updated_label": "2026-12-10 21:09",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 3.72
      },
      {
        "endDate": "2025-12-31",
        "eps": 5.16
      },
      {
        "endDate": "2026-03-31",
        "eps": 4.27
      },
      {
        "endDate": "2026-06-30",
        "eps": 4.81
      },
      {
        "endDate": "2026-09-30",
        "eps": 4.92
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-06-30 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "AMZN": {
    "annual": [
      {
        "period": "2018",
        "revenue": 232887000000,
        "netIncome": 10073000000,
        "opIncome": 12421000000,
        "eps": 1.0070000000000001,
        "ocf": 30723000000,
        "capex": -13427000000,
        "fcf": 17296000000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 280522000000.0,
        "netIncome": 11588000000.0,
        "opIncome": 14541000000.0,
        "eps": 1.1505,
        "ocf": 38514000000,
        "capex": -16861000000,
        "fcf": 21653000000,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 386064000000.0,
        "netIncome": 21331000000.0,
        "opIncome": 22899000000.0,
        "eps": 2.09,
        "ocf": 66064000000.0,
        "capex": -40140000000.0,
        "fcf": 25924000000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 469822000000.0,
        "netIncome": 33364000000.0,
        "opIncome": 24879000000.0,
        "eps": 3.24,
        "ocf": 46327000000.0,
        "capex": -61053000000.0,
        "fcf": -14726000000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 513983000000.0,
        "netIncome": -2722000000.0,
        "opIncome": 12248000000.0,
        "eps": -0.27,
        "ocf": 46752000000,
        "capex": -63645000000,
        "fcf": -16893000000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": -5936000000.0,
        "taxProvision": -3217000000.0,
        "normalizedIncome": 9345745400.0,
        "unusualItems": -16266000000.0,
        "unusualItemsExGoodwill": -16266000000.0,
        "unusualTaxEffect": -4198254600.0,
        "otherNonOperating": -540000000.0,
        "stockComp": 19621000000.0
      },
      {
        "period": "2023",
        "revenue": 574785000000.0,
        "netIncome": 30425000000.0,
        "opIncome": 36852000000.0,
        "eps": 2.9,
        "ocf": 84946000000,
        "capex": -52729000000,
        "fcf": 32217000000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 37557000000.0,
        "taxProvision": 7120000000.0,
        "normalizedIncome": 29574057432.702293,
        "unusualItems": 1050000000.0,
        "unusualItemsExGoodwill": 1050000000.0,
        "unusualTaxEffect": 199057432.702293,
        "otherNonOperating": -112000000.0,
        "stockComp": 24023000000.0
      },
      {
        "period": "2024",
        "revenue": 637959000000.0,
        "netIncome": 59248000000.0,
        "opIncome": 68593000000.0,
        "eps": 5.53,
        "ocf": 115877000000,
        "capex": -82999000000,
        "fcf": 32878000000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 68614000000.0,
        "taxProvision": 9265000000.0,
        "normalizedIncome": 60836083539.802376,
        "unusualItems": -1836000000.0,
        "unusualItemsExGoodwill": -1836000000.0,
        "unusualTaxEffect": -247916460.197627,
        "otherNonOperating": -414000000.0,
        "stockComp": 22011000000.0
      },
      {
        "period": "2025",
        "revenue": 716924000000.0,
        "netIncome": 77670000000.0,
        "opIncome": 79975000000.0,
        "eps": 7.17,
        "ocf": 139514000000,
        "capex": -131819000000,
        "fcf": 7695000000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 97311000000.0,
        "taxProvision": 19087000000.0,
        "normalizedIncome": 65354930994.440506,
        "unusualItems": 15320000000.0,
        "unusualItemsExGoodwill": 15320000000.0,
        "unusualTaxEffect": 3004930994.440505,
        "otherNonOperating": -91000000.0,
        "stockComp": 19467000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 169961000000.0,
        "netIncome": 10624000000.0,
        "opIncome": 13209000000.0,
        "endDate": "2023-12-31",
        "ocf": 42465000000,
        "capex": -14588000000,
        "fcf": 27877000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 143313000000.0,
        "netIncome": 10431000000.0,
        "opIncome": 15307000000.0,
        "endDate": "2024-03-31",
        "eps": 0.98,
        "ocf": 18989000000,
        "capex": -14925000000,
        "fcf": 4064000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 147977000000.0,
        "netIncome": 13485000000.0,
        "opIncome": 14672000000.0,
        "endDate": "2024-06-30",
        "eps": 1.26,
        "ocf": 25281000000,
        "capex": -17620000000,
        "fcf": 7661000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 158877000000,
        "netIncome": 15328000000,
        "opIncome": 17411000000,
        "eps": 1.43,
        "endDate": "2024-09-30",
        "ocf": 25971000000,
        "capex": -22620000000,
        "fcf": 3351000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 187792000000,
        "netIncome": 20004000000,
        "opIncome": 21203000000,
        "endDate": "2024-12-31",
        "ocf": 45636000000,
        "capex": -27834000000,
        "fcf": 17802000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 155667000000.0,
        "netIncome": 17127000000.0,
        "opIncome": 18405000000.0,
        "endDate": "2025-03-31",
        "eps": 1.59,
        "ocf": 17015000000,
        "capex": -25019000000,
        "fcf": -8004000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 167702000000.0,
        "netIncome": 18164000000.0,
        "opIncome": 19171000000.0,
        "endDate": "2025-06-30",
        "eps": 1.68,
        "ocf": 32515000000,
        "capex": -32183000000,
        "fcf": 332000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 20857000000.0,
        "taxProvision": 2678000000.0,
        "normalizedIncome": 17188677518.33917,
        "unusualItems": 1119000000.0,
        "unusualItemsExGoodwill": 1119000000.0,
        "unusualTaxEffect": 143677518.339167,
        "otherNonOperating": -2000000.0,
        "stockComp": 6534000000.0
      },
      {
        "period": "Q3'25",
        "revenue": 180169000000.0,
        "netIncome": 21187000000.0,
        "opIncome": 17422000000.0,
        "endDate": "2025-09-30",
        "eps": 1.95,
        "ocf": 35525000000,
        "capex": -35095000000,
        "fcf": 430000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 28170000000.0,
        "taxProvision": 6910000000.0,
        "normalizedIncome": 13492796947.106852,
        "unusualItems": 10195000000.0,
        "unusualItemsExGoodwill": 10195000000.0,
        "unusualTaxEffect": 2500796947.106851,
        "otherNonOperating": -9000000.0,
        "stockComp": 4847000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 213386000000.0,
        "netIncome": 21192000000.0,
        "opIncome": 24977000000.0,
        "endDate": "2025-12-31",
        "ocf": 54459000000,
        "capex": -39522000000,
        "fcf": 14937000000,
        "_fcfIsProxy": true,
        "eps": 1.95,
        "pretaxIncome": 26605000000.0,
        "taxProvision": 4946000000.0,
        "normalizedIncome": 20195547603.833866,
        "unusualItems": 1224000000.0,
        "unusualItemsExGoodwill": 1224000000.0,
        "unusualTaxEffect": 227547603.833866,
        "otherNonOperating": -47000000.0,
        "stockComp": 4397000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 181519000000.0,
        "netIncome": 30255000000.0,
        "opIncome": 23852000000.0,
        "endDate": "2026-03-31",
        "eps": 2.78,
        "ocf": 26032000000,
        "capex": -44203000000,
        "fcf": -18171000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 39834000000.0,
        "taxProvision": 9560000000.0,
        "normalizedIncome": 18338137018.627304,
        "unusualItems": 15680000000.0,
        "unusualItemsExGoodwill": 15680000000.0,
        "unusualTaxEffect": 3763137018.627303,
        "otherNonOperating": -33000000.0,
        "stockComp": 4032000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 200606000000.0,
        "netIncome": 62647000000.0,
        "opIncome": 27461000000.0,
        "endDate": "2026-06-30",
        "eps": 5.75,
        "ocf": 45387000000,
        "capex": -54208000000,
        "fcf": -8821000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'26",
        "revenue": 201944000000.0,
        "netIncome": 20685000000.0,
        "opIncome": 28076000000.0,
        "endDate": "2026-09-30",
        "eps": 1.89,
        "ocf": 42422000000,
        "capex": -77259000000,
        "fcf": -34837000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 26869000000.0,
        "taxProvision": 6180000000.0,
        "normalizedIncome": 21227076593.844208,
        "unusualItems": -704000000.0,
        "unusualItemsExGoodwill": -704000000.0,
        "unusualTaxEffect": -161923406.155793,
        "otherNonOperating": 1000000.0,
        "stockComp": 5406000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-20",
        "shares": 9567730117.0
      },
      {
        "date": "2021-04-21",
        "shares": 9582150984.0
      },
      {
        "date": "2021-07-21",
        "shares": 9622369880.0
      },
      {
        "date": "2021-10-20",
        "shares": 9635804780.0
      },
      {
        "date": "2022-01-26",
        "shares": 9668043790.0
      },
      {
        "date": "2022-04-20",
        "shares": 9665689139.0
      },
      {
        "date": "2022-07-20",
        "shares": 10187554818.0
      },
      {
        "date": "2022-10-19",
        "shares": 10201654176.0
      },
      {
        "date": "2023-01-25",
        "shares": 10247259757.0
      },
      {
        "date": "2023-04-19",
        "shares": 10260353688.0
      },
      {
        "date": "2023-07-21",
        "shares": 10317750796.0
      },
      {
        "date": "2023-10-18",
        "shares": 10334030586.0
      },
      {
        "date": "2024-01-24",
        "shares": 10387381291.0
      },
      {
        "date": "2024-04-24",
        "shares": 10406627415.0
      },
      {
        "date": "2024-07-24",
        "shares": 10495566881.0
      },
      {
        "date": "2024-10-18",
        "shares": 10515011008.0
      },
      {
        "date": "2025-01-29",
        "shares": 10597729352.0
      },
      {
        "date": "2025-04-23",
        "shares": 10616352407.0
      },
      {
        "date": "2025-07-23",
        "shares": 10664912097.0
      },
      {
        "date": "2025-10-22",
        "shares": 10690216011.0
      },
      {
        "date": "2026-01-28",
        "shares": 10734920870.0
      },
      {
        "date": "2026-04-22",
        "shares": 10757109436.0
      },
      {
        "date": "2026-07-22",
        "shares": 10786313572.0
      },
      {
        "date": "2026-10-21",
        "shares": 10813138306.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797010930.7744167,
    "_updated_label": "2026-12-12 02:42",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 1.95
      },
      {
        "endDate": "2025-12-31",
        "eps": 1.95
      },
      {
        "endDate": "2026-03-31",
        "eps": 2.78
      },
      {
        "endDate": "2026-06-30",
        "eps": 5.75
      },
      {
        "endDate": "2026-09-30",
        "eps": 1.89
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "TSM": {
    "annual": [
      {
        "period": "2022",
        "endDate": "2022-12-31",
        "revenue": 2263891300000.0,
        "netIncome": 992923400000.0,
        "opIncome": 1121226500000.0,
        "eps": 196.0,
        "ocf": 1610599200000.0,
        "capex": -1089626400000.0,
        "fcf": 520972800000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 1144072200000.0,
        "taxProvision": 150777500000.0,
        "normalizedIncome": 989907933710.3375,
        "unusualItems": 3473200000.0,
        "unusualItemsExGoodwill": 3473200000.0,
        "unusualTaxEffect": 457733710.337512,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 1020500000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 302400000.0
      },
      {
        "period": "2023",
        "endDate": "2023-12-31",
        "revenue": 2161735800000.0,
        "netIncome": 851740000000.0,
        "opIncome": 921429900000.0,
        "eps": 161.7,
        "ocf": 1241967300000.0,
        "capex": -955398400000.0,
        "fcf": 286568900000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 979316500000.0,
        "taxProvision": 128288800000.0,
        "normalizedIncome": 848803208766.3691,
        "unusualItems": 3379500000.0,
        "unusualItemsExGoodwill": 3379500000.0,
        "unusualTaxEffect": 442708766.369197,
        "specialIncomeCharges": 15700000.0,
        "otherNonOperating": 1412400000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 483000000.0
      },
      {
        "period": "2024",
        "endDate": "2024-12-31",
        "revenue": 2894307700000.0,
        "netIncome": 1158380200000.0,
        "opIncome": 1322003100000.0,
        "eps": 226.25,
        "ocf": 1826177100000.0,
        "capex": -964981600000.0,
        "fcf": 861195500000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 1405840000000.0,
        "taxProvision": 248316100000.0,
        "normalizedIncome": 1157457945319.2468,
        "unusualItems": 1120100000.0,
        "unusualItemsExGoodwill": 1120100000.0,
        "unusualTaxEffect": 197845319.246856,
        "specialIncomeCharges": 7100000.0,
        "otherNonOperating": 1118100000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 1242700000.0
      },
      {
        "period": "2025",
        "endDate": "2025-12-31",
        "revenue": 3809054300000.0,
        "netIncome": 1697604000000.0,
        "opIncome": 1936095600000.0,
        "eps": 327.35,
        "ocf": 2274975600000.0,
        "capex": -1282597200000.0,
        "fcf": 992378400000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 2041654700000.0,
        "taxProvision": 346529800000.0,
        "normalizedIncome": 1693137146735.3418,
        "unusualItems": 5380000000.0,
        "unusualItemsExGoodwill": 5380000000.0,
        "unusualTaxEffect": 913146735.341681,
        "specialIncomeCharges": -168000000.0,
        "otherNonOperating": 1321900000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 1246100000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q3'25",
        "endDate": "2025-09-30",
        "revenue": 989918318000.0,
        "netIncome": 452301407000.0,
        "opIncome": 500685080000.0,
        "eps": 87.2,
        "ocf": 426829081000.0,
        "capex": -288443339000.0,
        "fcf": 138385742000.0,
        "pretaxIncome": 525369023000.0,
        "taxProvision": 73613661000.0,
        "normalizedIncome": 452572205336.3112,
        "unusualItems": -314925000.0,
        "unusualItemsExGoodwill": -314925000.0,
        "unusualTaxEffect": -44126663.688782,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 352353000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 273416000.0
      },
      {
        "period": "Q4'25",
        "endDate": "2025-12-31",
        "revenue": 1046090449000.0,
        "netIncome": 485465363000.0,
        "opIncome": 564880854000.0,
        "eps": 97.5,
        "ocf": 725508762000.0,
        "capex": -361467698000.0,
        "fcf": 364041064000.0,
        "pretaxIncome": 592355061000.0,
        "taxProvision": 107211608000.0,
        "normalizedIncome": 486171967767.3727,
        "unusualItems": -862757000.0,
        "unusualItemsExGoodwill": -862757000.0,
        "unusualTaxEffect": -156152232.627343,
        "specialIncomeCharges": -14000.0,
        "otherNonOperating": 398475000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 173037000.0
      },
      {
        "period": "Q1'26",
        "endDate": "2026-03-31",
        "revenue": 1134103440000.0,
        "netIncome": 572479752000.0,
        "opIncome": 658948859000.0,
        "eps": 110.4,
        "ocf": 698976265000.0,
        "capex": -351706028000.0,
        "fcf": 347270237000.0,
        "pretaxIncome": 687799687000.0,
        "taxProvision": 114998383000.0,
        "normalizedIncome": 571614658408.061,
        "unusualItems": 1038774000.0,
        "unusualItemsExGoodwill": 1038774000.0,
        "unusualTaxEffect": 173680408.061078,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -18251000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 113979000.0
      },
      {
        "period": "Q2'26",
        "endDate": "2026-06-30",
        "revenue": 1270380250000.0,
        "netIncome": 706561938000.0,
        "opIncome": 766568191000.0,
        "eps": 136.25,
        "ocf": 783364977000.0,
        "capex": -508395083000.0,
        "fcf": 274969894000.0,
        "pretaxIncome": 862430086000.0,
        "taxProvision": 155649163000.0,
        "normalizedIncome": 653125865193.6471,
        "unusualItems": 65203906000.0,
        "unusualItemsExGoodwill": 65203906000.0,
        "unusualTaxEffect": 11767833193.647049,
        "specialIncomeCharges": 63202285000.0,
        "otherNonOperating": 2259846000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 123047000.0
      },
      {
        "period": "Q3'26",
        "endDate": "2026-09-30",
        "revenue": 1494243284000.0,
        "netIncome": 763064422000.0,
        "opIncome": 876431811000.0,
        "eps": 147.15,
        "ocf": 919775483000.0,
        "capex": -448472395000.0,
        "fcf": 471303088000.0,
        "pretaxIncome": 911038770000.0,
        "taxProvision": 147697943000.0,
        "normalizedIncome": 761904575392.6527,
        "unusualItems": 1384264000.0,
        "unusualItemsExGoodwill": 1384264000.0,
        "unusualTaxEffect": 224417392.652732,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 53713000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 103298000.0
      }
    ],
    "_currency": "TWD",
    "_source": "Yahoo Finance fundamentals-timeseries",
    "_fetched_at": 1796739826.0535626,
    "_updated_label": "2026-12-08 23:24",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 87.2
      },
      {
        "endDate": "2025-12-31",
        "eps": 97.5
      },
      {
        "endDate": "2026-03-31",
        "eps": 110.4
      },
      {
        "endDate": "2026-06-30",
        "eps": 136.25
      },
      {
        "endDate": "2026-09-30",
        "eps": 147.15
      }
    ],
    "_restored_note": "2026-12-09 복구: 12/08 23:24 재조회가 null·과거 분기로 덮은 값을 12/08 22:52 정상본(공개 fec0985)에서 되살림",
    "_collection_warning": [
      "통화 변경 TWD→USD - 새 기록 채택 안 함, 기존 기록 보존(확인 필요)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 5,
        "a_rows": 4,
        "q_eps": 5,
        "q_rev": 5,
        "a_eps": 4,
        "a_rev": 4,
        "q_last": "2026-09-30",
        "currency": "TWD"
      },
      "refetched": {
        "q_rows": 0,
        "a_rows": 0,
        "q_eps": 0,
        "q_rev": 0,
        "a_eps": 0,
        "a_rev": 0,
        "q_last": null,
        "currency": "USD"
      },
      "kept": {
        "q_rows": 5,
        "a_rows": 4,
        "q_eps": 5,
        "q_rev": 5,
        "a_eps": 4,
        "a_rev": 4,
        "q_last": "2026-09-30",
        "currency": "TWD"
      }
    }
  },
  "AVGO": {
    "annual": [
      {
        "period": "2018",
        "revenue": 20848000000,
        "netIncome": 12259000000,
        "opIncome": 5135000000,
        "eps": 2.8440000000000003,
        "ocf": 8880000000,
        "capex": -635000000,
        "fcf": 8245000000,
        "endDate": "2018-11-04",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 22597000000.0,
        "netIncome": 2695000000,
        "opIncome": 3444000000.0,
        "eps": 0.643,
        "ocf": 9697000000.0,
        "capex": -432000000.0,
        "fcf": 9265000000.0,
        "endDate": "2019-11-03",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 23888000000.0,
        "netIncome": 2663000000,
        "opIncome": 4014000000.0,
        "eps": 0.633,
        "ocf": 12061000000,
        "capex": -463000000,
        "fcf": 11598000000,
        "endDate": "2020-11-01",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 27450000000.0,
        "netIncome": 6437000000,
        "opIncome": 8519000000.0,
        "eps": 1.5,
        "ocf": 13764000000.0,
        "capex": -443000000.0,
        "fcf": 13321000000.0,
        "endDate": "2021-10-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 33203000000.0,
        "netIncome": 11223000000,
        "opIncome": 14225000000.0,
        "eps": 2.65,
        "ocf": 16736000000,
        "capex": -424000000,
        "fcf": 16312000000.0,
        "endDate": "2022-10-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 12434000000.0,
        "taxProvision": 939000000.0,
        "normalizedIncome": 11704050000.0,
        "unusualItems": -226000000.0,
        "unusualItemsExGoodwill": -226000000.0,
        "unusualTaxEffect": -16950000.0,
        "specialIncomeCharges": -57000000.0,
        "otherNonOperating": 15000000.0,
        "restructuring": 57000000.0,
        "stockComp": 1533000000.0
      },
      {
        "period": "2023",
        "revenue": 35819000000.0,
        "netIncome": 14082000000.0,
        "opIncome": 16207000000.0,
        "eps": 3.3,
        "ocf": 18085000000,
        "capex": -452000000,
        "fcf": 17633000000.0,
        "endDate": "2023-10-29",
        "_fcfIsProxy": false,
        "pretaxIncome": 15097000000.0,
        "taxProvision": 1015000000.0,
        "normalizedIncome": 14299389000.0,
        "unusualItems": -233000000.0,
        "unusualItemsExGoodwill": -233000000.0,
        "unusualTaxEffect": -15611000.0,
        "specialIncomeCharges": -244000000.0,
        "otherNonOperating": -34000000.0,
        "restructuring": 244000000.0,
        "stockComp": 2171000000.0
      },
      {
        "period": "2024",
        "revenue": 51574000000.0,
        "netIncome": 5895000000.0,
        "opIncome": 13463000000.0,
        "eps": 1.23,
        "ocf": 19962000000,
        "capex": -548000000,
        "fcf": 19414000000.0,
        "endDate": "2024-11-03",
        "_fcfIsProxy": false,
        "pretaxIncome": 9916000000.0,
        "taxProvision": 3748000000.0,
        "normalizedIncome": 7128990000.0,
        "unusualItems": -1545000000.0,
        "unusualItemsExGoodwill": -1545000000.0,
        "unusualTaxEffect": -584010000.0,
        "specialIncomeCharges": -1533000000.0,
        "otherNonOperating": -43000000.0,
        "restructuring": 1533000000.0,
        "stockComp": 5741000000.0
      },
      {
        "period": "2025",
        "revenue": 63887000000.0,
        "netIncome": 23126000000.0,
        "opIncome": 25484000000.0,
        "eps": 4.77,
        "ocf": 27537000000,
        "capex": -623000000,
        "fcf": 26914000000.0,
        "endDate": "2025-11-02",
        "_fcfIsProxy": false,
        "pretaxIncome": 22729000000.0,
        "taxProvision": -397000000.0,
        "normalizedIncome": 23578534400.0,
        "unusualItems": -608000000.0,
        "unusualItemsExGoodwill": -608000000.0,
        "unusualTaxEffect": -155465600.0,
        "specialIncomeCharges": -591000000.0,
        "otherNonOperating": 125000000.0,
        "restructuring": 591000000.0,
        "stockComp": 7568000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 9295000000.0,
        "netIncome": 3524000000.0,
        "opIncome": 4240000000.0,
        "endDate": "2023-10-29",
        "ocf": 4828000000,
        "capex": -105000000,
        "fcf": 4723000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 11961000000.0,
        "netIncome": 1325000000.0,
        "opIncome": 2083000000.0,
        "endDate": "2024-02-04",
        "eps": 0.28,
        "ocf": 4815000000,
        "capex": -122000000,
        "fcf": 4693000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 12487000000.0,
        "netIncome": 2121000000.0,
        "opIncome": 2965000000.0,
        "endDate": "2024-05-05",
        "eps": 0.44,
        "ocf": 4580000000,
        "capex": -132000000,
        "fcf": 4448000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 13072000000.0,
        "netIncome": -1875000000.0,
        "opIncome": 3788000000.0,
        "endDate": "2024-08-04",
        "eps": -0.4,
        "ocf": 4963000000,
        "capex": -172000000,
        "fcf": 4791000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 14054000000.0,
        "netIncome": 4324000000.0,
        "opIncome": 4627000000.0,
        "endDate": "2024-11-03",
        "ocf": 5604000000,
        "capex": -122000000,
        "fcf": 5482000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 14916000000.0,
        "netIncome": 5503000000.0,
        "opIncome": 6260000000.0,
        "endDate": "2025-02-02",
        "eps": 1.14,
        "ocf": 6113000000,
        "capex": -100000000,
        "fcf": 6013000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 15004000000.0,
        "netIncome": 4965000000.0,
        "opIncome": 5829000000.0,
        "endDate": "2025-05-04",
        "eps": 1.03,
        "ocf": 6555000000,
        "capex": -144000000,
        "fcf": 6411000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 15952000000.0,
        "netIncome": 4140000000.0,
        "opIncome": 5887000000.0,
        "endDate": "2025-08-03",
        "eps": 0.85,
        "ocf": 7166000000,
        "capex": -142000000,
        "fcf": 7024000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 5285000000.0,
        "taxProvision": 1145000000.0,
        "normalizedIncome": 4286486281.929991,
        "unusualItems": -187000000.0,
        "unusualItemsExGoodwill": -187000000.0,
        "unusualTaxEffect": -40513718.070009,
        "specialIncomeCharges": -187000000.0,
        "otherNonOperating": 205000000.0,
        "restructuring": 187000000.0,
        "stockComp": 2322000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 18015000000.0,
        "netIncome": 8518000000.0,
        "opIncome": 7508000000.0,
        "endDate": "2025-11-02",
        "ocf": 7703000000,
        "capex": -237000000,
        "fcf": 7466000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 6869000000.0,
        "taxProvision": -1649000000.0,
        "normalizedIncome": 8639320900.0,
        "unusualItems": -163000000.0,
        "unusualItemsExGoodwill": -163000000.0,
        "unusualTaxEffect": -41679100.0,
        "specialIncomeCharges": -146000000.0,
        "otherNonOperating": -208000000.0,
        "restructuring": 146000000.0,
        "stockComp": 2195000000.0,
        "eps": 1.74
      },
      {
        "period": "Q1'26",
        "revenue": 19311000000.0,
        "netIncome": 7349000000.0,
        "opIncome": 8563000000.0,
        "endDate": "2026-02-01",
        "eps": 1.5,
        "ocf": 8260000000,
        "capex": -250000000,
        "fcf": 8010000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 8195000000.0,
        "taxProvision": 846000000.0,
        "normalizedIncome": 7441366931.055522,
        "unusualItems": -103000000.0,
        "unusualItemsExGoodwill": -103000000.0,
        "unusualTaxEffect": -10633068.944478,
        "specialIncomeCharges": -103000000.0,
        "otherNonOperating": 433000000.0,
        "restructuring": 103000000.0,
        "stockComp": 2176000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 22187000000.0,
        "netIncome": 9310000000.0,
        "opIncome": 10788000000.0,
        "endDate": "2026-05-03",
        "eps": 1.91,
        "ocf": 10493000000,
        "capex": -231000000,
        "fcf": 10262000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 10130000000.0,
        "taxProvision": 820000000.0,
        "normalizedIncome": 9375252714.708786,
        "unusualItems": -71000000.0,
        "unusualItemsExGoodwill": -71000000.0,
        "unusualTaxEffect": -5747285.291214,
        "specialIncomeCharges": -71000000.0,
        "otherNonOperating": 118000000.0,
        "restructuring": 71000000.0,
        "stockComp": 2092000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 29591000000.0,
        "netIncome": 13088000000.0,
        "opIncome": 15955000000.0,
        "endDate": "2026-08-02",
        "eps": 2.68,
        "ocf": 14197000000,
        "capex": -532000000,
        "fcf": 13665000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 15275000000.0,
        "taxProvision": 2187000000.0,
        "normalizedIncome": 13176252962.356792,
        "unusualItems": -103000000.0,
        "unusualItemsExGoodwill": -103000000.0,
        "unusualTaxEffect": -14747037.643208,
        "specialIncomeCharges": -103000000.0,
        "otherNonOperating": 98000000.0,
        "restructuring": 103000000.0,
        "stockComp": 2019000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2020-11-27",
        "shares": 4067131180.0
      },
      {
        "date": "2021-02-26",
        "shares": 4083023260.0
      },
      {
        "date": "2021-05-28",
        "shares": 4102605600.0
      },
      {
        "date": "2021-08-27",
        "shares": 4116162880.0
      },
      {
        "date": "2021-11-26",
        "shares": 4128739680.0
      },
      {
        "date": "2022-02-25",
        "shares": 4082811700.0
      },
      {
        "date": "2022-05-27",
        "shares": 4038177000.0
      },
      {
        "date": "2022-08-26",
        "shares": 4050014560.0
      },
      {
        "date": "2022-11-25",
        "shares": 4178861400.0
      },
      {
        "date": "2023-02-24",
        "shares": 4169236640.0
      },
      {
        "date": "2023-05-26",
        "shares": 4126854050.0
      },
      {
        "date": "2023-08-25",
        "shares": 4127355040.0
      },
      {
        "date": "2023-11-24",
        "shares": 4681405690.0
      },
      {
        "date": "2024-03-01",
        "shares": 4634212370.0
      },
      {
        "date": "2024-05-31",
        "shares": 4654883740.0
      },
      {
        "date": "2024-08-30",
        "shares": 4670576083.0
      },
      {
        "date": "2024-11-29",
        "shares": 4687356156.0
      },
      {
        "date": "2025-02-28",
        "shares": 4701948717.0
      },
      {
        "date": "2025-05-30",
        "shares": 4703470979.0
      },
      {
        "date": "2025-08-29",
        "shares": 4722365022.0
      },
      {
        "date": "2025-11-28",
        "shares": 4741273799.0
      },
      {
        "date": "2026-02-27",
        "shares": 4734668184.0
      },
      {
        "date": "2026-05-29",
        "shares": 4757580198.0
      },
      {
        "date": "2026-08-28",
        "shares": 4773629865.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797345863.6242518,
    "_updated_label": "2026-12-15 23:45",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-07-31",
        "eps": 0.85
      },
      {
        "endDate": "2025-10-31",
        "eps": 1.74
      },
      {
        "endDate": "2026-01-31",
        "eps": 1.5
      },
      {
        "endDate": "2026-04-30",
        "eps": 1.91
      },
      {
        "endDate": "2026-07-31",
        "eps": 2.68
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-11-02 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-08-02",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-08-02",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-08-02",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797345900.1502094,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "META": {
    "annual": [
      {
        "period": "2018",
        "revenue": 55838000000,
        "netIncome": 22111000000,
        "opIncome": 24913000000,
        "eps": 7.57,
        "ocf": 29274000000,
        "capex": -13915000000,
        "fcf": 15359000000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 70697000000.0,
        "netIncome": 18485000000.0,
        "opIncome": 23986000000,
        "eps": 6.43,
        "ocf": 36314000000,
        "capex": -15102000000,
        "fcf": 21212000000,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 85965000000.0,
        "netIncome": 29146000000.0,
        "opIncome": 32671000000,
        "eps": 10.09,
        "ocf": 38747000000,
        "capex": -15163000000,
        "fcf": 23584000000,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 117929000000.0,
        "netIncome": 39370000000.0,
        "opIncome": 46753000000.0,
        "eps": 13.77,
        "ocf": 57683000000,
        "capex": -18690000000,
        "fcf": 38993000000,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true,
        "specialIncomeCharges": 0.0
      },
      {
        "period": "2022",
        "revenue": 116609000000.0,
        "netIncome": 23200000000.0,
        "opIncome": 28944000000.0,
        "eps": 8.59,
        "ocf": 50475000000,
        "capex": -31186000000,
        "fcf": 19289000000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 28819000000.0,
        "taxProvision": 5619000000.0,
        "normalizedIncome": 23265205000.0,
        "unusualItems": -81000000.0,
        "unusualItemsExGoodwill": -81000000.0,
        "unusualTaxEffect": -15795000.0,
        "otherNonOperating": -320000000.0,
        "stockComp": 11992000000.0
      },
      {
        "period": "2023",
        "revenue": 134902000000.0,
        "netIncome": 39098000000.0,
        "opIncome": 46751000000.0,
        "eps": 14.87,
        "ocf": 71113000000,
        "capex": -27045000000,
        "fcf": 44068000000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 47428000000.0,
        "taxProvision": 8330000000.0,
        "normalizedIncome": 39399584000.0,
        "unusualItems": -366000000.0,
        "unusualItemsExGoodwill": -366000000.0,
        "unusualTaxEffect": -64416000.0,
        "otherNonOperating": -150000000.0,
        "stockComp": 14027000000.0
      },
      {
        "period": "2024",
        "revenue": 164501000000.0,
        "netIncome": 62360000000.0,
        "opIncome": 69380000000.0,
        "eps": 23.86,
        "ocf": 91328000000,
        "capex": -37256000000,
        "fcf": 54072000000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 70663000000.0,
        "taxProvision": 8303000000.0,
        "normalizedIncome": 62968924047.945885,
        "unusualItems": -690000000.0,
        "unusualItemsExGoodwill": -690000000.0,
        "unusualTaxEffect": -81075952.054116,
        "otherNonOperating": 171000000.0,
        "stockComp": 16690000000.0
      },
      {
        "period": "2025",
        "revenue": 200966000000.0,
        "netIncome": 60458000000.0,
        "opIncome": 83276000000.0,
        "eps": 23.49,
        "ocf": 115800000000,
        "capex": -69691000000,
        "fcf": 46109000000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 85932000000.0,
        "taxProvision": 25474000000.0,
        "normalizedIncome": 60210348182.28367,
        "unusualItems": 352000000.0,
        "unusualItemsExGoodwill": 352000000.0,
        "unusualTaxEffect": 104348182.283666,
        "otherNonOperating": 1346000000.0,
        "stockComp": 20427000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 40111000000.0,
        "netIncome": 14017000000.0,
        "opIncome": 16384000000.0,
        "endDate": "2023-12-31",
        "ocf": 19404000000,
        "capex": -7592000000,
        "fcf": 11812000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 36455000000.0,
        "netIncome": 12369000000.0,
        "opIncome": 13818000000.0,
        "endDate": "2024-03-31",
        "eps": 4.71,
        "ocf": 19246000000,
        "capex": -6400000000,
        "fcf": 12846000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 39071000000,
        "netIncome": 13465000000.0,
        "opIncome": 14847000000.0,
        "endDate": "2024-06-30",
        "eps": 5.16,
        "ocf": 19370000000,
        "capex": -8173000000,
        "fcf": 11197000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 40589000000.0,
        "netIncome": 15688000000.0,
        "opIncome": 17350000000,
        "endDate": "2024-09-30",
        "eps": 6.03,
        "ocf": 24724000000,
        "capex": -8258000000,
        "fcf": 16466000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 48385000000.0,
        "netIncome": 20838000000.0,
        "opIncome": 23364000000.0,
        "endDate": "2024-12-31",
        "ocf": 27988000000,
        "capex": -14425000000,
        "fcf": 13563000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 42314000000.0,
        "netIncome": 16644000000.0,
        "opIncome": 17555000000.0,
        "endDate": "2025-03-31",
        "eps": 6.43,
        "ocf": 24026000000,
        "capex": -12941000000,
        "fcf": 11085000000,
        "_fcfIsProxy": true,
        "otherNonOperating": 177000000.0
      },
      {
        "period": "Q2'25",
        "revenue": 47516000000.0,
        "netIncome": 18337000000.0,
        "opIncome": 20441000000,
        "endDate": "2025-06-30",
        "eps": 7.14,
        "ocf": 25561000000,
        "capex": -16538000000,
        "fcf": 9023000000,
        "_fcfIsProxy": true,
        "otherNonOperating": -343000000.0
      },
      {
        "period": "Q3'25",
        "revenue": 51242000000,
        "netIncome": 2709000000.0,
        "opIncome": 20535000000,
        "endDate": "2025-09-30",
        "eps": 1.05,
        "ocf": 29999000000,
        "capex": -18829000000,
        "fcf": 11170000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 21663000000.0,
        "taxProvision": 18954000000.0,
        "normalizedIncome": 1967677200.0,
        "unusualItems": 996000000.0,
        "unusualItemsExGoodwill": 996000000.0,
        "unusualTaxEffect": 254677200.0,
        "otherNonOperating": 954000000.0,
        "stockComp": 5556000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 59893000000.0,
        "netIncome": 22768000000.0,
        "opIncome": 24745000000.0,
        "endDate": "2025-12-31",
        "ocf": 36214000000,
        "capex": -21383000000,
        "fcf": 14831000000,
        "_fcfIsProxy": true,
        "eps": 8.88,
        "pretaxIncome": 25354000000.0,
        "taxProvision": 2586000000.0,
        "normalizedIncome": 22873964502.642582,
        "unusualItems": -118000000.0,
        "unusualItemsExGoodwill": -118000000.0,
        "unusualTaxEffect": -12035497.357419,
        "otherNonOperating": 558000000.0,
        "stockComp": 5890000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 56311000000.0,
        "netIncome": 26773000000.0,
        "opIncome": 22872000000.0,
        "endDate": "2026-03-31",
        "eps": 10.44,
        "ocf": 32226000000,
        "capex": -18997000000,
        "fcf": 13229000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 21752000000.0,
        "taxProvision": -5021000000.0,
        "normalizedIncome": 27554200000.0,
        "unusualItems": -1302000000.0,
        "unusualItemsExGoodwill": -1302000000.0,
        "unusualTaxEffect": -520800000.0,
        "stockComp": 6032000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 60801000000,
        "netIncome": 15848000000.0,
        "opIncome": 18775000000.0,
        "endDate": "2026-06-30",
        "eps": 6.18,
        "ocf": 31862000000,
        "capex": -30116000000,
        "fcf": 1746000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 18756000000.0,
        "taxProvision": 2908000000.0,
        "normalizedIncome": 15927800000.0,
        "unusualItems": -95000000.0,
        "unusualItemsExGoodwill": -95000000.0,
        "unusualTaxEffect": -15200000.0,
        "stockComp": 7658000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 64601000000.0,
        "netIncome": 9860000000.0,
        "opIncome": 12988000000.0,
        "endDate": "2026-09-30",
        "eps": 3.83,
        "ocf": 32785000000,
        "capex": -33942000000,
        "fcf": -1157000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 13001000000.0,
        "taxProvision": 3141000000.0,
        "normalizedIncome": 9817440000.0,
        "unusualItems": 56000000.0,
        "unusualItemsExGoodwill": 56000000.0,
        "unusualTaxEffect": 13440000.0,
        "stockComp": 7363000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "_fetched_at": 1796908359.8537624,
    "_updated_label": "2026-12-10 22:12",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 1.05
      },
      {
        "endDate": "2025-12-31",
        "eps": 8.88
      },
      {
        "endDate": "2026-03-31",
        "eps": 10.44
      },
      {
        "endDate": "2026-06-30",
        "eps": 6.18
      },
      {
        "endDate": "2026-09-30",
        "eps": 3.83
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "TSLA": {
    "annual": [
      {
        "period": "2018",
        "revenue": 21461000000,
        "netIncome": -976000000,
        "opIncome": -388000000,
        "eps": -1.14,
        "ocf": 2098000000,
        "capex": -2101000000,
        "fcf": -3000000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 24578000000.0,
        "netIncome": -870000000,
        "opIncome": -69000000,
        "eps": -0.98,
        "ocf": 2405000000,
        "capex": -1327000000,
        "fcf": 1078000000,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 31536000000.0,
        "netIncome": 690000000,
        "opIncome": 1994000000,
        "eps": 0.21,
        "ocf": 5943000000,
        "capex": -3157000000,
        "fcf": 2786000000,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 53823000000.0,
        "netIncome": 5524000000,
        "opIncome": 6523000000,
        "eps": 1.63,
        "ocf": 11497000000,
        "capex": -6482000000,
        "fcf": 5015000000,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 81462000000.0,
        "netIncome": 12583000000,
        "opIncome": 13656000000,
        "eps": 3.62,
        "ocf": 14724000000,
        "capex": -7158000000,
        "fcf": 7552000000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 13719000000.0,
        "taxProvision": 1132000000.0,
        "normalizedIncome": 12744920000.0,
        "unusualItems": -176000000.0,
        "unusualItemsExGoodwill": -176000000.0,
        "unusualTaxEffect": -14080000.0,
        "specialIncomeCharges": -176000000.0,
        "otherNonOperating": -43000000.0,
        "restructuring": 176000000.0,
        "stockComp": 1560000000.0
      },
      {
        "period": "2023",
        "revenue": 96773000000.0,
        "netIncome": 14999000000,
        "opIncome": 8891000000,
        "eps": 4.3,
        "ocf": 13256000000,
        "capex": -8899000000,
        "fcf": 4357000000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 9973000000.0,
        "taxProvision": -5001000000.0,
        "normalizedIncome": 14999000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 172000000.0,
        "restructuring": 0.0,
        "stockComp": 1812000000.0
      },
      {
        "period": "2024",
        "revenue": 97690000000.0,
        "netIncome": 7130000000,
        "opIncome": 7076000000,
        "eps": 2.04,
        "ocf": 14923000000,
        "capex": -11342000000,
        "fcf": 3581000000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 8990000000.0,
        "taxProvision": 1837000000.0,
        "normalizedIncome": 7677200000.0,
        "unusualItems": -684000000.0,
        "unusualItemsExGoodwill": -684000000.0,
        "unusualTaxEffect": -136800000.0,
        "specialIncomeCharges": -684000000.0,
        "otherNonOperating": 695000000.0,
        "restructuring": 684000000.0,
        "stockComp": 1999000000.0
      },
      {
        "period": "2025",
        "revenue": 94827000000.0,
        "netIncome": 3794000000.0,
        "opIncome": 4355000000,
        "eps": 1.08,
        "ocf": 14747000000,
        "capex": -8527000000,
        "fcf": 6220000000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 5278000000.0,
        "taxProvision": 1423000000.0,
        "normalizedIncome": 4154620000.0,
        "unusualItems": -494000000.0,
        "unusualItemsExGoodwill": -494000000.0,
        "unusualTaxEffect": -133380000.0,
        "specialIncomeCharges": -494000000.0,
        "otherNonOperating": -419000000.0,
        "restructuring": 494000000.0,
        "stockComp": 2825000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 25167000000.0,
        "netIncome": 7927000000,
        "opIncome": 2064000000,
        "endDate": "2023-12-31",
        "ocf": 4370000000,
        "capex": -2307000000,
        "fcf": 2063000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 21301000000.0,
        "netIncome": 1432000000,
        "opIncome": 1171000000,
        "endDate": "2024-03-31",
        "eps": 0.41,
        "ocf": 242000000,
        "capex": -2777000000,
        "fcf": -2535000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 25500000000.0,
        "netIncome": 1400000000,
        "opIncome": 1605000000,
        "endDate": "2024-06-30",
        "eps": 0.4,
        "ocf": 3612000000,
        "capex": -2272000000,
        "fcf": 1340000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 25182000000.0,
        "netIncome": 2173000000,
        "opIncome": 2717000000,
        "endDate": "2024-09-30",
        "eps": 0.62,
        "ocf": 6255000000,
        "capex": -3513000000,
        "fcf": 2742000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 25707000000.0,
        "netIncome": 2125000000,
        "opIncome": 1583000000,
        "endDate": "2024-12-31",
        "ocf": 4814000000,
        "capex": -2780000000,
        "fcf": 2034000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 19335000000.0,
        "netIncome": 409000000.0,
        "opIncome": 399000000,
        "endDate": "2025-03-31",
        "eps": 0.12,
        "ocf": 2156000000,
        "capex": -1492000000,
        "fcf": 664000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 22496000000.0,
        "netIncome": 1172000000.0,
        "opIncome": 923000000,
        "endDate": "2025-06-30",
        "eps": 0.33,
        "ocf": 2540000000,
        "capex": -2394000000,
        "fcf": 146000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 28095000000.0,
        "netIncome": 1373000000.0,
        "opIncome": 1624000000,
        "endDate": "2025-09-30",
        "eps": 0.39,
        "ocf": 6238000000,
        "capex": -2248000000,
        "fcf": 3990000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1959000000.0,
        "taxProvision": 570000000.0,
        "normalizedIncome": 1541750382.848392,
        "unusualItems": -238000000.0,
        "unusualItemsExGoodwill": -238000000.0,
        "unusualTaxEffect": -69249617.151608,
        "specialIncomeCharges": -238000000.0,
        "otherNonOperating": -28000000.0,
        "restructuring": 238000000.0,
        "stockComp": 663000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 24901000000.0,
        "netIncome": 840000000.0,
        "opIncome": 1409000000,
        "endDate": "2025-12-31",
        "ocf": 3813000000,
        "capex": -2393000000,
        "fcf": 1420000000,
        "_fcfIsProxy": true,
        "eps": 0.24,
        "pretaxIncome": 1181000000.0,
        "taxProvision": 325000000.0,
        "normalizedIncome": 957419136.325148,
        "unusualItems": -162000000.0,
        "unusualItemsExGoodwill": -162000000.0,
        "unusualTaxEffect": -44580863.674852,
        "specialIncomeCharges": -162000000.0,
        "otherNonOperating": -592000000.0,
        "restructuring": 162000000.0,
        "stockComp": 954000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 22387000000.0,
        "netIncome": 477000000,
        "opIncome": 941000000,
        "endDate": "2026-03-31",
        "eps": 0.13,
        "ocf": 3937000000,
        "capex": -2493000000,
        "fcf": 1444000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 748000000.0,
        "taxProvision": 257000000.0,
        "normalizedIncome": 477000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -535000000.0,
        "restructuring": 0.0,
        "stockComp": 1030000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 28236000000.0,
        "netIncome": 1116000000,
        "opIncome": 398000000,
        "endDate": "2026-06-30",
        "eps": 0.32,
        "ocf": 4697000000,
        "capex": -5789000000,
        "fcf": -1092000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1329000000.0,
        "taxProvision": 201000000.0,
        "normalizedIncome": 1114000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 590000000.0,
        "restructuring": 0.0,
        "stockComp": 1151000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 28046000000.0,
        "netIncome": 787000000.0,
        "opIncome": 718000000,
        "endDate": "2026-09-30",
        "eps": 0.22,
        "ocf": 6263000000,
        "capex": -4732000000,
        "fcf": 1531000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 956000000.0,
        "taxProvision": 152000000.0,
        "normalizedIncome": 787000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -117000000.0,
        "restructuring": 0.0,
        "stockComp": 1165000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-01",
        "shares": 2879560512.0
      },
      {
        "date": "2021-04-21",
        "shares": 2889991344.0
      },
      {
        "date": "2021-07-22",
        "shares": 2970045474.0
      },
      {
        "date": "2021-10-21",
        "shares": 3012794556.0
      },
      {
        "date": "2022-01-31",
        "shares": 3100522833.0
      },
      {
        "date": "2022-04-19",
        "shares": 3108029775.0
      },
      {
        "date": "2022-07-19",
        "shares": 3133470045.0
      },
      {
        "date": "2022-10-18",
        "shares": 3157752449.0
      },
      {
        "date": "2023-01-25",
        "shares": 3164102701.0
      },
      {
        "date": "2023-04-17",
        "shares": 3169504301.0
      },
      {
        "date": "2023-07-17",
        "shares": 3173994467.0
      },
      {
        "date": "2023-10-16",
        "shares": 3178921391.0
      },
      {
        "date": "2024-01-22",
        "shares": 3184790415.0
      },
      {
        "date": "2024-04-18",
        "shares": 3189196167.0
      },
      {
        "date": "2024-07-18",
        "shares": 3194640415.0
      },
      {
        "date": "2024-10-18",
        "shares": 3210059659.0
      },
      {
        "date": "2025-01-22",
        "shares": 3216517037.0
      },
      {
        "date": "2025-04-16",
        "shares": 3220956211.0
      },
      {
        "date": "2025-07-17",
        "shares": 3225448889.0
      },
      {
        "date": "2025-10-16",
        "shares": 3325819167.0
      },
      {
        "date": "2026-01-23",
        "shares": 3752431984.0
      },
      {
        "date": "2026-04-16",
        "shares": 3755723871.0
      },
      {
        "date": "2026-07-16",
        "shares": 3949547394.0
      },
      {
        "date": "2026-10-15",
        "shares": 3952757946.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796908359.8537624,
    "_updated_label": "2026-12-10 22:12",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.39
      },
      {
        "endDate": "2025-12-31",
        "eps": 0.24
      },
      {
        "endDate": "2026-03-31",
        "eps": 0.13
      },
      {
        "endDate": "2026-06-30",
        "eps": 0.32
      },
      {
        "endDate": "2026-09-30",
        "eps": 0.22
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "MU": {
    "annual": [
      {
        "period": "2019",
        "revenue": 23406000000,
        "netIncome": 6313000000,
        "opIncome": 7376000000,
        "eps": 5.51,
        "ocf": 13189000000,
        "capex": -9780000000,
        "fcf": 3409000000,
        "endDate": "2019-08-29",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 21435000000.0,
        "netIncome": 2687000000.0,
        "opIncome": 3003000000.0,
        "eps": 2.37,
        "ocf": 8306000000,
        "capex": -8223000000,
        "fcf": 83000000,
        "endDate": "2020-09-03",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 27705000000.0,
        "netIncome": 5861000000.0,
        "opIncome": 6283000000.0,
        "eps": 5.14,
        "ocf": 12468000000,
        "capex": -10030000000,
        "fcf": 2438000000,
        "endDate": "2021-09-02",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 30758000000.0,
        "netIncome": 8687000000.0,
        "opIncome": 9702000000.0,
        "eps": 7.75,
        "ocf": 15181000000,
        "capex": -12067000000,
        "fcf": 3114000000,
        "endDate": "2022-09-01",
        "_fcfIsProxy": true,
        "unusualItems": -64000000.0,
        "unusualItemsExGoodwill": -64000000.0,
        "specialIncomeCharges": -90000000.0,
        "impairment": 0.0,
        "restructuring": -15000000.0
      },
      {
        "period": "2023",
        "revenue": 15540000000.0,
        "netIncome": -5833000000.0,
        "opIncome": -5745000000.0,
        "eps": -5.34,
        "ocf": 1559000000,
        "capex": -7676000000,
        "fcf": -6117000000.0,
        "endDate": "2023-08-31",
        "_fcfIsProxy": false,
        "pretaxIncome": -5658000000.0,
        "taxProvision": 177000000.0,
        "normalizedIncome": -5588041000.0,
        "unusualItems": -330000000.0,
        "unusualItemsExGoodwill": -330000000.0,
        "unusualTaxEffect": -85041000.0,
        "specialIncomeCharges": -340000000.0,
        "otherNonOperating": -3000000.0,
        "impairment": 101000000.0,
        "restructuring": 157000000.0,
        "stockComp": 596000000.0
      },
      {
        "period": "2024",
        "revenue": 25111000000.0,
        "netIncome": 778000000.0,
        "opIncome": 1304000000.0,
        "eps": 0.7,
        "ocf": 8507000000,
        "capex": -8386000000,
        "fcf": 121000000.0,
        "endDate": "2024-08-29",
        "_fcfIsProxy": false,
        "pretaxIncome": 1240000000.0,
        "taxProvision": 451000000.0,
        "normalizedIncome": 778000000.0,
        "unusualItems": 58000000.0,
        "unusualItemsExGoodwill": 58000000.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 58000000.0,
        "otherNonOperating": -31000000.0,
        "impairment": 0.0,
        "restructuring": 1000000.0,
        "stockComp": 833000000.0
      },
      {
        "period": "2025",
        "revenue": 37378000000.0,
        "netIncome": 8539000000.0,
        "opIncome": 9770000000.0,
        "eps": 7.59,
        "ocf": 17525000000,
        "capex": -15857000000,
        "fcf": 1668000000.0,
        "endDate": "2025-08-28",
        "_fcfIsProxy": false,
        "pretaxIncome": 9654000000.0,
        "taxProvision": 1124000000.0,
        "normalizedIncome": 8539000000.0,
        "unusualItems": -170000000.0,
        "unusualItemsExGoodwill": -170000000.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": -98000000.0,
        "otherNonOperating": -135000000.0,
        "impairment": 0.0,
        "restructuring": 30000000.0,
        "stockComp": 972000000.0
      },
      {
        "period": "2026",
        "revenue": 133188000000.0,
        "netIncome": 84969000000.0,
        "opIncome": 99340000000.0,
        "eps": 74.33,
        "ocf": 89675000000,
        "capex": -30712000000,
        "fcf": 58963000000.0,
        "endDate": "2026-09-03",
        "_fcfIsProxy": false,
        "pretaxIncome": 99671000000.0,
        "taxProvision": 14761000000.0,
        "normalizedIncome": 84969000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -647000000.0,
        "stockComp": 1333000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 4726000000.0,
        "netIncome": -1234000000.0,
        "opIncome": -1128000000.0,
        "endDate": "2023-11-30",
        "eps": -1.12,
        "ocf": 1401000000,
        "capex": -1796000000,
        "fcf": -395000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 5824000000.0,
        "netIncome": 793000000.0,
        "opIncome": 191000000.0,
        "endDate": "2024-02-29",
        "eps": 0.71,
        "ocf": 1219000000,
        "capex": -1384000000,
        "fcf": -165000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 6811000000.0,
        "netIncome": 332000000.0,
        "opIncome": 719000000.0,
        "endDate": "2024-05-30",
        "eps": 0.3,
        "ocf": 2482000000,
        "capex": -2086000000,
        "fcf": 396000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 7750000000.0,
        "netIncome": 887000000.0,
        "opIncome": 1522000000.0,
        "endDate": "2024-08-29",
        "ocf": 3405000000,
        "capex": -3120000000,
        "fcf": 285000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 8709000000.0,
        "netIncome": 1870000000.0,
        "opIncome": 2174000000.0,
        "endDate": "2024-11-28",
        "eps": 1.67,
        "ocf": 3244000000,
        "capex": -3206000000,
        "fcf": 38000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 8053000000.0,
        "netIncome": 1583000000.0,
        "opIncome": 1773000000.0,
        "endDate": "2025-02-27",
        "eps": 1.41,
        "ocf": 3942000000,
        "capex": -4055000000,
        "fcf": -113000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 9301000000.0,
        "netIncome": 1885000000.0,
        "opIncome": 2169000000.0,
        "endDate": "2025-05-29",
        "eps": 1.68,
        "ocf": 4609000000,
        "capex": -2938000000,
        "fcf": 1671000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 11315000000.0,
        "netIncome": 3201000000.0,
        "opIncome": 3654000000.0,
        "endDate": "2025-08-28",
        "ocf": 5730000000,
        "capex": -5658000000,
        "fcf": 72000000,
        "_fcfIsProxy": true,
        "eps": 2.83,
        "pretaxIncome": 3631000000.0,
        "taxProvision": 429000000.0,
        "normalizedIncome": 3201000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 86000000.0,
        "stockComp": 250000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 13643000000.0,
        "netIncome": 5240000000.0,
        "opIncome": 6136000000.0,
        "endDate": "2025-11-27",
        "eps": 4.6,
        "ocf": 8411000000,
        "capex": -5389000000,
        "fcf": 3022000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 6061000000.0,
        "taxProvision": 829000000.0,
        "normalizedIncome": 5240000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -140000000.0,
        "stockComp": 290000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 23860000000.0,
        "netIncome": 13785000000.0,
        "opIncome": 16135000000.0,
        "endDate": "2026-02-26",
        "eps": 12.07,
        "ocf": 11903000000,
        "capex": -6387000000,
        "fcf": 5516000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 16160000000.0,
        "taxProvision": 2371000000.0,
        "normalizedIncome": 13785000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -98000000.0,
        "stockComp": 309000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 41456000000.0,
        "netIncome": 28243000000.0,
        "opIncome": 33318000000.0,
        "endDate": "2026-05-28",
        "eps": 24.67,
        "ocf": 25388000000,
        "capex": -7826000000,
        "fcf": 17562000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 33212000000.0,
        "taxProvision": 4978000000.0,
        "normalizedIncome": 28243000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -321000000.0,
        "stockComp": 355000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 54229000000.0,
        "netIncome": 37701000000.0,
        "opIncome": 43751000000.0,
        "endDate": "2026-09-03",
        "ocf": 43973000000,
        "capex": -11110000000,
        "fcf": 32863000000,
        "_fcfIsProxy": true,
        "eps": 32.87,
        "pretaxIncome": 44238000000.0,
        "taxProvision": 6583000000.0,
        "normalizedIncome": 37701000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -88000000.0,
        "stockComp": 379000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-04",
        "shares": 1118671492.0
      },
      {
        "date": "2021-03-25",
        "shares": 1121415561.0
      },
      {
        "date": "2021-06-24",
        "shares": 1125753560.0
      },
      {
        "date": "2021-10-01",
        "shares": 1118623738.0
      },
      {
        "date": "2022-01-03",
        "shares": 1119777110.0
      },
      {
        "date": "2022-03-24",
        "shares": 1116666857.0
      },
      {
        "date": "2022-06-24",
        "shares": 1103145108.0
      },
      {
        "date": "2022-09-30",
        "shares": 1087168584.0
      },
      {
        "date": "2022-12-16",
        "shares": 1091176552.0
      },
      {
        "date": "2023-03-23",
        "shares": 1094394354.0
      },
      {
        "date": "2023-06-22",
        "shares": 1095301608.0
      },
      {
        "date": "2023-09-29",
        "shares": 1098034471.0
      },
      {
        "date": "2023-12-14",
        "shares": 1103908880.0
      },
      {
        "date": "2024-03-14",
        "shares": 1107368110.0
      },
      {
        "date": "2024-06-20",
        "shares": 1108841326.0
      },
      {
        "date": "2024-09-27",
        "shares": 1108742682.0
      },
      {
        "date": "2024-12-12",
        "shares": 1114171932.0
      },
      {
        "date": "2025-03-13",
        "shares": 1117571525.0
      },
      {
        "date": "2025-06-18",
        "shares": 1119125101.0
      },
      {
        "date": "2025-09-26",
        "shares": 1122466035.0
      },
      {
        "date": "2025-12-10",
        "shares": 1125509261.0
      },
      {
        "date": "2026-03-11",
        "shares": 1127734051.0
      },
      {
        "date": "2026-06-17",
        "shares": 1129393151.0
      },
      {
        "date": "2026-10-02",
        "shares": 1131423212.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797002319.7292967,
    "_updated_label": "2026-12-12 00:18",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-08-31",
        "eps": 2.83
      },
      {
        "endDate": "2025-11-30",
        "eps": 4.6
      },
      {
        "endDate": "2026-02-28",
        "eps": 12.07
      },
      {
        "endDate": "2026-05-31",
        "eps": 24.67
      },
      {
        "endDate": "2026-08-31",
        "eps": 32.87
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 2칸(Q 2025-08-28 eps, Q 2026-09-03 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 11,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-03",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-03",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 11,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-03",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "AMD": {
    "annual": [
      {
        "period": "2018",
        "revenue": 6475000000,
        "netIncome": 337000000,
        "opIncome": 451000000,
        "eps": 0.32,
        "ocf": 34000000,
        "capex": -163000000,
        "fcf": -129000000,
        "endDate": "2018-12-29",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 6731000000.0,
        "netIncome": 341000000.0,
        "opIncome": 631000000.0,
        "eps": 0.3,
        "ocf": 493000000,
        "capex": -217000000,
        "fcf": 276000000,
        "endDate": "2019-12-28",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 9763000000.0,
        "netIncome": 2490000000.0,
        "opIncome": 1369000000.0,
        "eps": 2.06,
        "ocf": 1071000000,
        "capex": -294000000,
        "fcf": 777000000,
        "endDate": "2020-12-26",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 16434000000.0,
        "netIncome": 3162000000.0,
        "opIncome": 3648000000.0,
        "eps": 2.57,
        "ocf": 3521000000,
        "capex": -301000000,
        "fcf": 3220000000,
        "endDate": "2021-12-25",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 23601000000,
        "netIncome": 1320000000,
        "opIncome": 1264000000,
        "eps": 0.84,
        "ocf": 3565000000,
        "capex": -450000000,
        "fcf": 3115000000.0,
        "_fcfIsProxy": false,
        "endDate": "2022-12-31",
        "pretaxIncome": 1184000000.0,
        "taxProvision": -122000000.0,
        "normalizedIncome": 1320000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 5000000.0,
        "restructuring": 0.0,
        "stockComp": 1081000000.0
      },
      {
        "period": "2023",
        "revenue": 22680000000.0,
        "netIncome": 854000000.0,
        "opIncome": 401000000.0,
        "eps": 0.53,
        "ocf": 1667000000,
        "capex": -546000000,
        "fcf": 1121000000.0,
        "endDate": "2023-12-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 492000000.0,
        "taxProvision": -346000000.0,
        "normalizedIncome": 853257700.0,
        "unusualItems": 1000000.0,
        "unusualItemsExGoodwill": 1000000.0,
        "unusualTaxEffect": 257700.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -10000000.0,
        "restructuring": 0.0,
        "stockComp": 1384000000.0
      },
      {
        "period": "2024",
        "revenue": 25785000000.0,
        "netIncome": 1641000000.0,
        "opIncome": 1900000000.0,
        "eps": 1.0,
        "ocf": 3041000000,
        "capex": -636000000,
        "fcf": 2405000000.0,
        "endDate": "2024-12-28",
        "_fcfIsProxy": false,
        "pretaxIncome": 1989000000.0,
        "taxProvision": 381000000.0,
        "normalizedIncome": 1793280000.0,
        "unusualItems": -188000000.0,
        "unusualItemsExGoodwill": -188000000.0,
        "unusualTaxEffect": -35720000.0,
        "specialIncomeCharges": -186000000.0,
        "otherNonOperating": 1000000.0,
        "restructuring": 186000000.0,
        "stockComp": 1407000000.0
      },
      {
        "period": "2025",
        "revenue": 34639000000.0,
        "netIncome": 4335000000.0,
        "opIncome": 3694000000.0,
        "eps": 2.65,
        "ocf": 7709000000,
        "capex": -974000000,
        "fcf": 6735000000.0,
        "endDate": "2025-12-27",
        "_fcfIsProxy": false,
        "pretaxIncome": 4140000000.0,
        "taxProvision": -103000000.0,
        "normalizedIncome": 3996586200.0,
        "unusualItems": 366000000.0,
        "unusualItemsExGoodwill": 366000000.0,
        "unusualTaxEffect": 93586200.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -4000000.0,
        "restructuring": 0.0,
        "stockComp": 1638000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 6168000000.0,
        "netIncome": 667000000.0,
        "opIncome": 342000000.0,
        "endDate": "2023-12-30",
        "ocf": 381000000,
        "capex": -139000000,
        "fcf": 242000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 5473000000.0,
        "netIncome": 123000000.0,
        "opIncome": 36000000.0,
        "endDate": "2024-03-30",
        "eps": 0.07,
        "ocf": 521000000,
        "capex": -142000000,
        "fcf": 379000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 5835000000.0,
        "netIncome": 265000000.0,
        "opIncome": 269000000.0,
        "endDate": "2024-06-29",
        "eps": 0.16,
        "ocf": 593000000,
        "capex": -154000000,
        "fcf": 439000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 6819000000.0,
        "netIncome": 771000000.0,
        "opIncome": 724000000.0,
        "endDate": "2024-09-28",
        "eps": 0.47,
        "ocf": 628000000,
        "capex": -132000000,
        "fcf": 496000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 7658000000.0,
        "netIncome": 482000000.0,
        "opIncome": 871000000.0,
        "endDate": "2024-12-28",
        "ocf": 1299000000,
        "capex": -208000000,
        "fcf": 1091000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 7438000000.0,
        "netIncome": 709000000.0,
        "opIncome": 806000000.0,
        "endDate": "2025-03-29",
        "eps": 0.44,
        "ocf": 939000000,
        "capex": -212000000,
        "fcf": 727000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 7685000000.0,
        "netIncome": 872000000.0,
        "opIncome": -134000000.0,
        "endDate": "2025-06-28",
        "eps": 0.54,
        "ocf": 2011000000,
        "capex": -282000000,
        "fcf": 1729000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 9246000000.0,
        "netIncome": 1243000000.0,
        "opIncome": 1270000000.0,
        "endDate": "2025-09-27",
        "eps": 0.75,
        "ocf": 2159000000,
        "capex": -258000000,
        "fcf": 1901000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1315000000.0,
        "taxProvision": 153000000.0,
        "normalizedIncome": 1172000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 82000000.0,
        "stockComp": 419000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 10270000000.0,
        "netIncome": 1511000000.0,
        "opIncome": 1752000000.0,
        "endDate": "2025-12-27",
        "ocf": 2600000000,
        "capex": -222000000,
        "fcf": 2378000000,
        "_fcfIsProxy": true,
        "eps": 0.92,
        "pretaxIncome": 2074000000.0,
        "taxProvision": 455000000.0,
        "normalizedIncome": 1620000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -223000000.0,
        "stockComp": 486000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 10253000000.0,
        "netIncome": 1383000000.0,
        "opIncome": 1476000000.0,
        "endDate": "2026-03-28",
        "eps": 0.84,
        "ocf": 2955000000,
        "capex": -389000000,
        "fcf": 2566000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1604000000.0,
        "taxProvision": 238000000.0,
        "normalizedIncome": 1372000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 165000000.0,
        "stockComp": 487000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 11536000000.0,
        "netIncome": 2297000000.0,
        "opIncome": 1990000000.0,
        "endDate": "2026-06-27",
        "eps": 1.38,
        "ocf": 2366000000,
        "capex": -808000000,
        "fcf": 1558000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2551000000.0,
        "taxProvision": 252000000.0,
        "normalizedIncome": 2305000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 598000000.0,
        "stockComp": 503000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 13377000000.0,
        "netIncome": 2428000000.0,
        "opIncome": 2832000000.0,
        "endDate": "2026-09-26",
        "eps": 1.46,
        "ocf": 1202000000,
        "capex": -648000000,
        "fcf": 554000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1868000000.0,
        "taxProvision": -555000000.0,
        "normalizedIncome": 2428000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -902000000.0,
        "stockComp": 523000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-22",
        "shares": 1211280009.0
      },
      {
        "date": "2021-04-23",
        "shares": 1215020976.0
      },
      {
        "date": "2021-07-23",
        "shares": 1212965282.0
      },
      {
        "date": "2021-10-22",
        "shares": 1207610455.0
      },
      {
        "date": "2022-01-28",
        "shares": 1199303422.0
      },
      {
        "date": "2022-04-27",
        "shares": 1620507904.0
      },
      {
        "date": "2022-07-28",
        "shares": 1614320900.0
      },
      {
        "date": "2022-10-28",
        "shares": 1612356162.0
      },
      {
        "date": "2023-02-22",
        "shares": 1611388217.0
      },
      {
        "date": "2023-04-28",
        "shares": 1610361870.0
      },
      {
        "date": "2023-07-28",
        "shares": 1615671380.0
      },
      {
        "date": "2023-10-27",
        "shares": 1615498891.0
      },
      {
        "date": "2024-01-25",
        "shares": 1615786841.0
      },
      {
        "date": "2024-04-25",
        "shares": 1616313871.0
      },
      {
        "date": "2024-07-24",
        "shares": 1618481845.0
      },
      {
        "date": "2024-10-23",
        "shares": 1622807346.0
      },
      {
        "date": "2025-01-30",
        "shares": 1620477962.0
      },
      {
        "date": "2025-05-01",
        "shares": 1621404195.0
      },
      {
        "date": "2025-07-30",
        "shares": 1622843689.0
      },
      {
        "date": "2025-10-30",
        "shares": 1628041540.0
      },
      {
        "date": "2026-01-30",
        "shares": 1630410843.0
      },
      {
        "date": "2026-04-29",
        "shares": 1630600639.0
      },
      {
        "date": "2026-07-29",
        "shares": 1632475042.0
      },
      {
        "date": "2026-10-28",
        "shares": 1640087251.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796828652.8942018,
    "_updated_label": "2026-12-10 00:04",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.75
      },
      {
        "endDate": "2025-12-31",
        "eps": 0.92
      },
      {
        "endDate": "2026-03-31",
        "eps": 0.84
      },
      {
        "endDate": "2026-06-30",
        "eps": 1.38
      },
      {
        "endDate": "2026-09-30",
        "eps": 1.46
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-27 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "INTC": {
    "annual": [
      {
        "period": "2018",
        "revenue": 70848000000,
        "netIncome": 21053000000,
        "opIncome": 23316000000,
        "eps": 4.48,
        "ocf": 29432000000,
        "capex": -15181000000,
        "fcf": 14251000000,
        "endDate": "2018-12-29",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 71965000000.0,
        "netIncome": 21048000000.0,
        "opIncome": 22035000000.0,
        "eps": 4.71,
        "ocf": 33145000000,
        "capex": -16213000000,
        "fcf": 16932000000,
        "endDate": "2019-12-28",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 77867000000.0,
        "netIncome": 20899000000.0,
        "opIncome": 23678000000.0,
        "eps": 4.94,
        "ocf": 35864000000,
        "capex": -14259000000,
        "fcf": 21605000000,
        "endDate": "2020-12-26",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 79024000000.0,
        "netIncome": 19868000000.0,
        "opIncome": 19456000000.0,
        "eps": 4.86,
        "ocf": 29456000000,
        "capex": -18733000000,
        "fcf": 10723000000,
        "endDate": "2021-12-25",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 63054000000.0,
        "netIncome": 8014000000.0,
        "opIncome": 2334000000.0,
        "eps": 1.94,
        "ocf": 15433000000,
        "capex": -24844000000,
        "fcf": -9411000000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 7768000000.0,
        "taxProvision": -249000000.0,
        "normalizedIncome": 4107154600.0,
        "unusualItems": 5266000000.0,
        "unusualItemsExGoodwill": 5266000000.0,
        "unusualTaxEffect": 1359154600.0,
        "specialIncomeCharges": 808000000.0,
        "restructuring": 1038000000.0,
        "stockComp": 3128000000.0
      },
      {
        "period": "2023",
        "revenue": 54228000000.0,
        "netIncome": 1689000000.0,
        "opIncome": 93000000.0,
        "eps": 0.4,
        "ocf": 11471000000,
        "capex": -25750000000,
        "fcf": -14279000000.0,
        "endDate": "2023-12-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 762000000.0,
        "taxProvision": -913000000.0,
        "normalizedIncome": 1613285400.0,
        "unusualItems": 102000000.0,
        "unusualItemsExGoodwill": 102000000.0,
        "unusualTaxEffect": 26285400.0,
        "specialIncomeCharges": -152000000.0,
        "restructuring": 222000000.0,
        "stockComp": 3229000000.0
      },
      {
        "period": "2024",
        "revenue": 53101000000.0,
        "netIncome": -18756000000.0,
        "opIncome": -11678000000.0,
        "eps": -4.38,
        "ocf": 8288000000,
        "capex": -23944000000,
        "fcf": -15656000000.0,
        "endDate": "2024-12-28",
        "_fcfIsProxy": false,
        "pretaxIncome": -11210000000.0,
        "taxProvision": 8023000000.0,
        "normalizedIncome": -13190892900.0,
        "unusualItems": -7483000000.0,
        "unusualItemsExGoodwill": -7483000000.0,
        "unusualTaxEffect": -1917892900.0,
        "specialIncomeCharges": -7317000000.0,
        "restructuring": 2481000000.0,
        "stockComp": 3410000000.0
      },
      {
        "period": "2025",
        "revenue": 52853000000.0,
        "netIncome": -267000000.0,
        "opIncome": -2214000000.0,
        "eps": -0.06,
        "ocf": 9697000000,
        "capex": -14646000000,
        "fcf": -4949000000.0,
        "endDate": "2025-12-27",
        "_fcfIsProxy": false,
        "pretaxIncome": 1557000000.0,
        "taxProvision": 1531000000.0,
        "normalizedIncome": -1644699300.0,
        "unusualItems": 1851000000.0,
        "unusualItemsExGoodwill": 1851000000.0,
        "unusualTaxEffect": 473300700.0,
        "specialIncomeCharges": 2833000000.0,
        "restructuring": 1790000000.0,
        "stockComp": 2434000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 15406000000.0,
        "netIncome": 2669000000.0,
        "opIncome": 2585000000.0,
        "endDate": "2023-12-30",
        "ocf": 4624000000,
        "capex": -6696000000,
        "fcf": -2072000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 12724000000.0,
        "netIncome": -381000000.0,
        "opIncome": -1069000000.0,
        "endDate": "2024-03-30",
        "eps": -0.09,
        "ocf": -1223000000,
        "capex": -5970000000,
        "fcf": -7193000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 12833000000.0,
        "netIncome": -1610000000.0,
        "opIncome": -1964000000.0,
        "endDate": "2024-06-29",
        "eps": -0.38,
        "ocf": 2292000000,
        "capex": -5682000000,
        "fcf": -3390000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 13284000000.0,
        "netIncome": -16639000000.0,
        "opIncome": -9057000000.0,
        "endDate": "2024-09-28",
        "eps": -3.88,
        "ocf": 4054000000,
        "capex": -6458000000,
        "fcf": -2404000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 14260000000.0,
        "netIncome": -126000000.0,
        "opIncome": 412000000.0,
        "endDate": "2024-12-28",
        "ocf": 3165000000,
        "capex": -5834000000,
        "fcf": -2669000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 12667000000.0,
        "netIncome": -821000000.0,
        "opIncome": -301000000.0,
        "endDate": "2025-03-29",
        "eps": -0.19,
        "ocf": 813000000,
        "capex": -5183000000,
        "fcf": -4370000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 12859000000.0,
        "netIncome": -2918000000.0,
        "opIncome": -3176000000.0,
        "endDate": "2025-06-28",
        "eps": -0.67,
        "ocf": 2050000000,
        "capex": -3550000000,
        "fcf": -1500000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 13653000000.0,
        "netIncome": 4063000000.0,
        "opIncome": 683000000.0,
        "endDate": "2025-09-27",
        "eps": 0.9,
        "ocf": 2546000000,
        "capex": -2425000000,
        "fcf": 121000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 4574000000.0,
        "taxProvision": 304000000.0,
        "normalizedIncome": 417536510.712724,
        "unusualItems": 3905000000.0,
        "unusualItemsExGoodwill": 3905000000.0,
        "unusualTaxEffect": 259536510.712724,
        "specialIncomeCharges": 5295000000.0,
        "restructuring": 146000000.0,
        "stockComp": 548000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 13674000000.0,
        "netIncome": -591000000.0,
        "opIncome": 580000000.0,
        "endDate": "2025-12-27",
        "ocf": 4288000000,
        "capex": -3488000000,
        "fcf": 800000000,
        "_fcfIsProxy": true,
        "eps": -0.12,
        "pretaxIncome": 338000000.0,
        "taxProvision": 671000000.0,
        "normalizedIncome": -294768600.0,
        "unusualItems": -398000000.0,
        "unusualItemsExGoodwill": -398000000.0,
        "unusualTaxEffect": -101768600.0,
        "specialIncomeCharges": -260000000.0,
        "restructuring": 36000000.0,
        "stockComp": 538000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 13577000000.0,
        "netIncome": -3728000000.0,
        "opIncome": -3136000000.0,
        "endDate": "2026-03-28",
        "eps": -0.73,
        "ocf": 1096000000,
        "capex": -3636000000,
        "fcf": -2540000000,
        "_fcfIsProxy": true,
        "pretaxIncome": -3946000000.0,
        "taxProvision": 335000000.0,
        "normalizedIncome": -588800000.0,
        "unusualItems": -5232000000.0,
        "unusualItemsExGoodwill": -5232000000.0,
        "unusualTaxEffect": -2092800000.0,
        "specialIncomeCharges": -4132000000.0,
        "restructuring": 74000000.0,
        "stockComp": 621000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 16128000000.0,
        "netIncome": -11033000000.0,
        "opIncome": 1796000000.0,
        "endDate": "2026-06-27",
        "eps": -2.16,
        "ocf": 7006000000,
        "capex": -2556000000,
        "fcf": 4450000000,
        "_fcfIsProxy": true,
        "pretaxIncome": -10819000000.0,
        "taxProvision": 29000000.0,
        "normalizedIncome": -3390200000.0,
        "unusualItems": -12738000000.0,
        "unusualItemsExGoodwill": -12738000000.0,
        "unusualTaxEffect": -5095200000.0,
        "specialIncomeCharges": -262000000.0,
        "restructuring": 161000000.0,
        "stockComp": 686000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 16513000000.0,
        "netIncome": 3320000000.0,
        "opIncome": 2522000000.0,
        "endDate": "2026-09-26",
        "eps": 0.6,
        "ocf": 5082000000,
        "capex": -4024000000,
        "fcf": 1058000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 3982000000.0,
        "taxProvision": 462000000.0,
        "normalizedIncome": 2187596000.0,
        "unusualItems": 1281000000.0,
        "unusualItemsExGoodwill": 1281000000.0,
        "unusualTaxEffect": 148596000.0,
        "specialIncomeCharges": -109000000.0,
        "restructuring": 55000000.0,
        "stockComp": 587000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-15",
        "shares": 4063000000.0
      },
      {
        "date": "2021-03-27",
        "shares": 4038000000.0
      },
      {
        "date": "2021-06-26",
        "shares": 4057000000.0
      },
      {
        "date": "2021-09-25",
        "shares": 4067000000.0
      },
      {
        "date": "2022-01-21",
        "shares": 4072000000.0
      },
      {
        "date": "2022-04-02",
        "shares": 4089000000.0
      },
      {
        "date": "2022-07-02",
        "shares": 4106000000.0
      },
      {
        "date": "2022-10-01",
        "shares": 4127000000.0
      },
      {
        "date": "2023-01-20",
        "shares": 4137000000.0
      },
      {
        "date": "2023-04-21",
        "shares": 4171000000.0
      },
      {
        "date": "2023-07-21",
        "shares": 4188000000.0
      },
      {
        "date": "2023-10-20",
        "shares": 4216000000.0
      },
      {
        "date": "2024-01-19",
        "shares": 4228000000.0
      },
      {
        "date": "2024-04-19",
        "shares": 4257000000.0
      },
      {
        "date": "2024-07-26",
        "shares": 4276000000.0
      },
      {
        "date": "2024-10-25",
        "shares": 4313000000.0
      },
      {
        "date": "2025-01-24",
        "shares": 4330000000.0
      },
      {
        "date": "2025-04-18",
        "shares": 4362000000.0
      },
      {
        "date": "2025-07-18",
        "shares": 4377000000.0
      },
      {
        "date": "2025-10-17",
        "shares": 4770000000.0
      },
      {
        "date": "2026-01-16",
        "shares": 4995000000.0
      },
      {
        "date": "2026-04-17",
        "shares": 5026000000.0
      },
      {
        "date": "2026-07-17",
        "shares": 5044000000.0
      },
      {
        "date": "2026-10-23",
        "shares": 5315000000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797010930.7744167,
    "_updated_label": "2026-12-12 02:42",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.9
      },
      {
        "endDate": "2025-12-31",
        "eps": -0.12
      },
      {
        "endDate": "2026-03-31",
        "eps": -0.73
      },
      {
        "endDate": "2026-06-30",
        "eps": -2.16
      },
      {
        "endDate": "2026-09-30",
        "eps": 0.6
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-27 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "AMAT": {
    "annual": [
      {
        "period": "2019",
        "revenue": 14608000000.0,
        "netIncome": 2706000000.0,
        "opIncome": 3350000000.0,
        "eps": 2.86,
        "ocf": 3247000000,
        "capex": -441000000.0,
        "fcf": 2806000000.0,
        "endDate": "2019-10-27",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 17202000000.0,
        "netIncome": 3619000000.0,
        "opIncome": 4365000000.0,
        "eps": 3.92,
        "ocf": 3804000000,
        "capex": -422000000.0,
        "fcf": 3382000000.0,
        "endDate": "2020-10-25",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 23063000000.0,
        "netIncome": 5888000000.0,
        "opIncome": 6889000000.0,
        "eps": 6.4,
        "ocf": 5442000000.0,
        "capex": -668000000.0,
        "fcf": 4774000000.0,
        "endDate": "2021-10-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 25785000000.0,
        "netIncome": 6525000000.0,
        "opIncome": 7788000000.0,
        "eps": 7.44,
        "ocf": 5399000000,
        "capex": -787000000.0,
        "fcf": 4612000000.0,
        "endDate": "2022-10-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 7599000000.0,
        "taxProvision": 1074000000.0,
        "normalizedIncome": 6521564000.0,
        "unusualItems": 4000000.0,
        "unusualItemsExGoodwill": 4000000.0,
        "unusualTaxEffect": 564000.0,
        "specialIncomeCharges": 4000000.0,
        "restructuring": -4000000.0,
        "stockComp": 413000000.0
      },
      {
        "period": "2023",
        "revenue": 26517000000.0,
        "netIncome": 6856000000.0,
        "opIncome": 7654000000.0,
        "eps": 8.11,
        "ocf": 8700000000,
        "capex": -1106000000,
        "fcf": 7594000000.0,
        "endDate": "2023-10-29",
        "_fcfIsProxy": false,
        "pretaxIncome": 7716000000.0,
        "taxProvision": 860000000.0,
        "normalizedIncome": 6856000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "restructuring": 0.0,
        "stockComp": 490000000.0
      },
      {
        "period": "2024",
        "revenue": 27176000000.0,
        "netIncome": 7177000000.0,
        "opIncome": 7867000000.0,
        "eps": 8.61,
        "ocf": 8677000000,
        "capex": -1190000000,
        "fcf": 7487000000.0,
        "endDate": "2024-10-27",
        "_fcfIsProxy": false,
        "pretaxIncome": 8152000000.0,
        "taxProvision": 975000000.0,
        "normalizedIncome": 7177000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "restructuring": 0.0,
        "stockComp": 577000000.0
      },
      {
        "period": "2025",
        "revenue": 28368000000.0,
        "netIncome": 6998000000.0,
        "opIncome": 8289000000.0,
        "eps": 8.66,
        "ocf": 7958000000,
        "capex": -2260000000,
        "fcf": 5698000000.0,
        "endDate": "2025-10-26",
        "_fcfIsProxy": false,
        "pretaxIncome": 9271000000.0,
        "taxProvision": 2273000000.0,
        "normalizedIncome": 7134655000.0,
        "unusualItems": -181000000.0,
        "unusualItemsExGoodwill": -181000000.0,
        "unusualTaxEffect": -44345000.0,
        "specialIncomeCharges": -181000000.0,
        "restructuring": 181000000.0,
        "stockComp": 668000000.0
      },
      {
        "period": "2026",
        "revenue": 34446000000,
        "netIncome": 10088000000,
        "opIncome": 11087000000,
        "eps": 12.62,
        "ocf": 8868000000,
        "capex": -2672000000,
        "fcf": 6196000000,
        "_fcfIsProxy": true,
        "endDate": "2026-10-25"
      }
    ],
    "quarterly": [
      {
        "period": "Q1'24",
        "revenue": 6707000000.0,
        "netIncome": 2019000000.0,
        "opIncome": 1967000000.0,
        "endDate": "2024-01-28",
        "eps": 2.41,
        "ocf": 2325000000,
        "capex": -229000000,
        "fcf": 2096000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 6646000000.0,
        "netIncome": 1722000000.0,
        "opIncome": 1912000000.0,
        "endDate": "2024-04-28",
        "eps": 2.06,
        "ocf": 1392000000,
        "capex": -257000000,
        "fcf": 1135000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 6778000000.0,
        "netIncome": 1705000000.0,
        "opIncome": 1942000000.0,
        "endDate": "2024-07-28",
        "eps": 2.05,
        "ocf": 2385000000,
        "capex": -297000000,
        "fcf": 2088000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 7045000000.0,
        "netIncome": 1731000000.0,
        "opIncome": 2046000000.0,
        "endDate": "2024-10-27",
        "ocf": 2575000000,
        "capex": -407000000,
        "fcf": 2168000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 7166000000.0,
        "netIncome": 1185000000.0,
        "opIncome": 2175000000.0,
        "endDate": "2025-01-26",
        "eps": 1.45,
        "ocf": 925000000,
        "capex": -381000000,
        "fcf": 544000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 7100000000.0,
        "netIncome": 2137000000.0,
        "opIncome": 2169000000.0,
        "endDate": "2025-04-27",
        "eps": 2.63,
        "ocf": 1571000000,
        "capex": -510000000,
        "fcf": 1061000000,
        "_fcfIsProxy": true,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "specialIncomeCharges": 0.0,
        "restructuring": 0.0
      },
      {
        "period": "Q3'25",
        "revenue": 7302000000.0,
        "netIncome": 1779000000.0,
        "opIncome": 2233000000.0,
        "endDate": "2025-07-27",
        "eps": 2.22,
        "ocf": 2634000000,
        "capex": -584000000,
        "fcf": 2050000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2563000000.0,
        "taxProvision": 784000000.0,
        "normalizedIncome": 1779000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "restructuring": 0.0,
        "stockComp": 158000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 6800000000.0,
        "netIncome": 1897000000.0,
        "opIncome": 1712000000.0,
        "endDate": "2025-10-26",
        "ocf": 2828000000,
        "capex": -785000000,
        "fcf": 2043000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2267000000.0,
        "taxProvision": 370000000.0,
        "normalizedIncome": 1897000000.0,
        "unusualTaxEffect": 0.0,
        "stockComp": 156000000.0,
        "eps": 2.38
      },
      {
        "period": "Q1'26",
        "revenue": 7012000000.0,
        "netIncome": 2026000000.0,
        "opIncome": 1831000000.0,
        "endDate": "2026-01-25",
        "eps": 2.54,
        "ocf": 1686000000,
        "capex": -646000000,
        "fcf": 1040000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2328000000.0,
        "taxProvision": 302000000.0,
        "normalizedIncome": 2256622852.233677,
        "unusualItems": -265000000.0,
        "unusualItemsExGoodwill": -265000000.0,
        "unusualTaxEffect": -34377147.766323,
        "specialIncomeCharges": -265000000.0,
        "restructuring": 12000000.0,
        "stockComp": 207000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 7910000000.0,
        "netIncome": 2806000000.0,
        "opIncome": 2523000000.0,
        "endDate": "2026-04-26",
        "eps": 3.51,
        "ocf": 845000000,
        "capex": -635000000,
        "fcf": 210000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 3225000000.0,
        "taxProvision": 419000000.0,
        "normalizedIncome": 2806000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "restructuring": 0.0,
        "stockComp": 169000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 9115000000.0,
        "netIncome": 2538000000.0,
        "opIncome": 3075000000.0,
        "endDate": "2026-07-26",
        "eps": 3.17,
        "ocf": 3037000000,
        "capex": -707000000,
        "fcf": 2330000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2907000000.0,
        "taxProvision": 369000000.0,
        "normalizedIncome": 2538000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "restructuring": 0.0,
        "stockComp": 169000000.0
      },
      {
        "period": "Q4'26",
        "endDate": "2026-10-31",
        "revenue": null,
        "netIncome": null,
        "opIncome": null,
        "eps": 3.4,
        "ocf": null,
        "capex": null,
        "fcf": null,
        "pretaxIncome": null,
        "taxProvision": null,
        "normalizedIncome": null,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": null,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": null
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-31",
        "shares": 917660832.0
      },
      {
        "date": "2021-05-02",
        "shares": 913980756.0
      },
      {
        "date": "2021-08-01",
        "shares": 902928500.0
      },
      {
        "date": "2021-12-10",
        "shares": 888513248.0
      },
      {
        "date": "2022-01-30",
        "shares": 883394639.0
      },
      {
        "date": "2022-05-01",
        "shares": 869947277.0
      },
      {
        "date": "2022-07-31",
        "shares": 860309377.0
      },
      {
        "date": "2022-12-09",
        "shares": 844139722.0
      },
      {
        "date": "2023-01-29",
        "shares": 845118427.0
      },
      {
        "date": "2023-04-30",
        "shares": 839747415.0
      },
      {
        "date": "2023-07-30",
        "shares": 836533852.0
      },
      {
        "date": "2023-12-08",
        "shares": 831067105.0
      },
      {
        "date": "2024-01-28",
        "shares": 830897356.0
      },
      {
        "date": "2024-04-28",
        "shares": 827974828.0
      },
      {
        "date": "2024-07-28",
        "shares": 824404088.0
      },
      {
        "date": "2024-12-06",
        "shares": 813684638.0
      },
      {
        "date": "2025-01-26",
        "shares": 812440849.0
      },
      {
        "date": "2025-04-27",
        "shares": 802498217.0
      },
      {
        "date": "2025-07-27",
        "shares": 796642427.0
      },
      {
        "date": "2025-12-05",
        "shares": 792943366.0
      },
      {
        "date": "2026-01-25",
        "shares": 793609867.0
      },
      {
        "date": "2026-04-26",
        "shares": 793959430.0
      },
      {
        "date": "2026-07-26",
        "shares": 793597443.0
      },
      {
        "date": "2026-12-04",
        "shares": 787127571.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797032957.5054991,
    "_updated_label": "2026-12-12 08:49",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-10-31",
        "eps": 2.38
      },
      {
        "endDate": "2026-01-31",
        "eps": 2.54
      },
      {
        "endDate": "2026-04-30",
        "eps": 3.51
      },
      {
        "endDate": "2026-07-31",
        "eps": 3.17
      },
      {
        "endDate": "2026-10-31",
        "eps": 3.4
      }
    ],
    "_latest_quarter_incomplete": {
      "period": "Q4'26",
      "endDate": "2026-10-31"
    },
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-10-26 eps)",
      "같은 기간 날짜 변경 + 값 빔 → 기존 행 유지(Q 2026-10-31(새 2026-10-25 eps 빔))"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 11,
        "q_rev": 11,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-31",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-25",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 11,
        "q_rev": 11,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-31",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "QQQ": {
    "annual": [],
    "quarterly": [],
    "_not_applicable": true,
    "_source": "ETF - 기업 재무제표 대상 아님",
    "_fetched_at": 1797416911.8689954,
    "_updated_label": "2026-12-16 19:28"
  },
  "SPY": {
    "annual": [],
    "quarterly": [],
    "_not_applicable": true,
    "_source": "ETF - 기업 재무제표 대상 아님",
    "_fetched_at": 1797416911.8689954,
    "_updated_label": "2026-12-16 19:28"
  },
  "ORCL": {
    "annual": [
      {
        "period": "2019",
        "revenue": 39506000000,
        "netIncome": 11083000000,
        "opIncome": 13535000000,
        "eps": 2.97,
        "ocf": 14551000000,
        "capex": -1660000000,
        "fcf": 12891000000,
        "endDate": "2019-05-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 39068000000.0,
        "netIncome": 10135000000.0,
        "opIncome": 13896000000,
        "eps": 3.08,
        "ocf": 13139000000,
        "capex": -1564000000,
        "fcf": 11575000000,
        "endDate": "2020-05-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 40479000000.0,
        "netIncome": 13746000000.0,
        "opIncome": 15213000000.0,
        "eps": 4.55,
        "ocf": 15887000000.0,
        "capex": -2135000000.0,
        "fcf": 13752000000.0,
        "endDate": "2021-05-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 42440000000.0,
        "netIncome": 6717000000.0,
        "opIncome": 10926000000.0,
        "eps": 2.41,
        "ocf": 9539000000.0,
        "capex": -4511000000.0,
        "fcf": 5028000000.0,
        "endDate": "2022-05-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 49954000000,
        "netIncome": 8503000000,
        "opIncome": 13093000000,
        "eps": 3.07,
        "ocf": 17165000000,
        "capex": -8695000000,
        "fcf": 8470000000.0,
        "_fcfIsProxy": false,
        "endDate": "2023-05-31",
        "pretaxIncome": 9126000000.0,
        "taxProvision": 623000000.0,
        "normalizedIncome": 9673592000.0,
        "unusualItems": -1256000000.0,
        "unusualItemsExGoodwill": -1256000000.0,
        "unusualTaxEffect": -85408000.0,
        "specialIncomeCharges": -680000000.0,
        "otherNonOperating": -6000000.0,
        "restructuring": 680000000.0,
        "stockComp": 3547000000.0
      },
      {
        "period": "2024",
        "revenue": 52961000000,
        "netIncome": 10467000000,
        "opIncome": 15353000000,
        "eps": 3.71,
        "ocf": 18673000000,
        "capex": -6866000000,
        "fcf": 11807000000.0,
        "_fcfIsProxy": false,
        "endDate": "2024-05-31",
        "pretaxIncome": 11741000000.0,
        "taxProvision": 1274000000.0,
        "normalizedIncome": 11579859000.0,
        "unusualItems": -1249000000.0,
        "unusualItemsExGoodwill": -1249000000.0,
        "unusualTaxEffect": -136141000.0,
        "specialIncomeCharges": -718000000.0,
        "otherNonOperating": 168000000.0,
        "restructuring": 718000000.0,
        "stockComp": 3974000000.0
      },
      {
        "period": "2025",
        "revenue": 57399000000.0,
        "netIncome": 12443000000.0,
        "opIncome": 17678000000,
        "eps": 4.34,
        "ocf": 20821000000,
        "capex": -21215000000,
        "fcf": -394000000.0,
        "endDate": "2025-05-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 14160000000.0,
        "taxProvision": 1717000000.0,
        "normalizedIncome": 13145115607.344633,
        "unusualItems": -799000000.0,
        "unusualItemsExGoodwill": -799000000.0,
        "unusualTaxEffect": -96884392.655367,
        "specialIncomeCharges": -374000000.0,
        "otherNonOperating": 91000000.0,
        "restructuring": 374000000.0,
        "stockComp": 4674000000.0
      },
      {
        "period": "2026",
        "revenue": 67357000000.0,
        "netIncome": 16984000000,
        "opIncome": 20606000000,
        "eps": 5.83,
        "ocf": 31977000000,
        "capex": -55663000000,
        "fcf": -23686000000.0,
        "endDate": "2026-05-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 19554000000.0,
        "taxProvision": 2467000000.0,
        "normalizedIncome": 16351229620.537996,
        "unusualItems": 842000000.0,
        "unusualItemsExGoodwill": 842000000.0,
        "unusualTaxEffect": 106229620.537997,
        "specialIncomeCharges": -1838000000.0,
        "otherNonOperating": 309000000.0,
        "restructuring": 1838000000.0,
        "stockComp": 4811000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q1'24",
        "revenue": 13280000000,
        "netIncome": 2401000000,
        "opIncome": 3750000000,
        "eps": 0.85,
        "endDate": "2024-02-29",
        "ocf": 5475000000,
        "capex": -1674000000,
        "fcf": 3801000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 14287000000,
        "netIncome": 3144000000,
        "opIncome": 4686000000,
        "endDate": "2024-05-31",
        "ocf": 6081000000,
        "capex": -2798000000,
        "fcf": 3283000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 13307000000.0,
        "netIncome": 2929000000.0,
        "opIncome": 3991000000,
        "endDate": "2024-08-31",
        "eps": 1.03,
        "ocf": 7427000000,
        "capex": -2303000000,
        "fcf": 5124000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 14059000000.0,
        "netIncome": 3151000000.0,
        "opIncome": 4220000000,
        "endDate": "2024-11-30",
        "eps": 1.1,
        "ocf": 1304000000,
        "capex": -3970000000,
        "fcf": -2666000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 14130000000.0,
        "netIncome": 2936000000.0,
        "opIncome": 4358000000,
        "endDate": "2025-02-28",
        "eps": 1.02,
        "ocf": 5933000000,
        "capex": -5862000000,
        "fcf": 71000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 15903000000.0,
        "netIncome": 3427000000.0,
        "opIncome": 5109000000,
        "endDate": "2025-05-31",
        "ocf": 6157000000,
        "capex": -9080000000,
        "fcf": -2923000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 14926000000.0,
        "netIncome": 2927000000.0,
        "opIncome": 4277000000,
        "endDate": "2025-08-31",
        "eps": 1.01,
        "ocf": 8140000000,
        "capex": -8502000000,
        "fcf": -362000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 3427000000.0,
        "taxProvision": 500000000.0,
        "normalizedIncome": 3352341698.278378,
        "unusualItems": -498000000.0,
        "unusualItemsExGoodwill": -498000000.0,
        "unusualTaxEffect": -72658301.721622,
        "specialIncomeCharges": -415000000.0,
        "otherNonOperating": 100000000.0,
        "restructuring": 415000000.0,
        "stockComp": 1124000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 16058000000,
        "netIncome": 6135000000.0,
        "opIncome": 4731000000,
        "endDate": "2025-11-30",
        "eps": 2.1,
        "ocf": 2066000000,
        "capex": -12033000000,
        "fcf": -9967000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 6342000000.0,
        "taxProvision": 207000000.0,
        "normalizedIncome": 4163519394.512772,
        "unusualItems": 2038000000.0,
        "unusualItemsExGoodwill": 2038000000.0,
        "unusualTaxEffect": 66519394.512772,
        "specialIncomeCharges": -427000000.0,
        "otherNonOperating": 57000000.0,
        "restructuring": 427000000.0,
        "stockComp": 1156000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 17190000000.0,
        "netIncome": 3699000000,
        "opIncome": 5464000000,
        "endDate": "2026-02-28",
        "eps": 1.27,
        "ocf": 7151000000,
        "capex": -18635000000,
        "fcf": -11484000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 4416000000.0,
        "taxProvision": 695000000.0,
        "normalizedIncome": 3915644701.086957,
        "unusualItems": -231000000.0,
        "unusualItemsExGoodwill": -231000000.0,
        "unusualTaxEffect": -36355298.913043,
        "specialIncomeCharges": -173000000.0,
        "otherNonOperating": 47000000.0,
        "restructuring": 173000000.0,
        "stockComp": 1328000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 19184000000.0,
        "netIncome": 4223000000,
        "opIncome": 6133000000,
        "endDate": "2026-05-31",
        "ocf": 14620000000,
        "capex": -16493000000,
        "fcf": -1873000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 5369000000.0,
        "taxProvision": 1065000000.0,
        "normalizedIncome": 4677563792.140063,
        "unusualItems": -466000000.0,
        "unusualItemsExGoodwill": -466000000.0,
        "unusualTaxEffect": -92436207.859937,
        "specialIncomeCharges": -822000000.0,
        "otherNonOperating": 106000000.0,
        "restructuring": 822000000.0,
        "stockComp": 1203000000.0,
        "eps": 1.45
      },
      {
        "period": "Q3'26",
        "revenue": 19345000000,
        "netIncome": 4679000000,
        "opIncome": 6728000000,
        "eps": 1.56,
        "endDate": "2026-08-31",
        "ocf": 23103000000,
        "capex": -28499000000,
        "fcf": -5396000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 5607000000.0,
        "taxProvision": 847000000.0,
        "normalizedIncome": 4808389513.108614,
        "unusualItems": -57000000.0,
        "unusualItemsExGoodwill": -57000000.0,
        "unusualTaxEffect": -8610486.891386,
        "specialIncomeCharges": -94000000.0,
        "otherNonOperating": 17000000.0,
        "restructuring": 94000000.0,
        "stockComp": 1127000000.0
      },
      {
        "period": "Q4'26",
        "revenue": 22089000000,
        "netIncome": 4877000000,
        "opIncome": 7430000000,
        "eps": 1.58,
        "endDate": "2026-11-30",
        "ocf": 6407000000,
        "capex": -30825000000,
        "fcf": -24418000000,
        "_fcfIsProxy": true
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-03-05",
        "shares": 2883535000.0
      },
      {
        "date": "2021-06-15",
        "shares": 2792000000.0
      },
      {
        "date": "2021-09-06",
        "shares": 2738179000.0
      },
      {
        "date": "2021-12-06",
        "shares": 2670447000.0
      },
      {
        "date": "2022-03-07",
        "shares": 2668157000.0
      },
      {
        "date": "2022-06-13",
        "shares": 2664926000.0
      },
      {
        "date": "2022-09-08",
        "shares": 2695653000.0
      },
      {
        "date": "2022-12-07",
        "shares": 2696253000.0
      },
      {
        "date": "2023-03-06",
        "shares": 2699802000.0
      },
      {
        "date": "2023-06-12",
        "shares": 2714259000.0
      },
      {
        "date": "2023-09-07",
        "shares": 2739821000.0
      },
      {
        "date": "2023-12-07",
        "shares": 2748922000.0
      },
      {
        "date": "2024-03-07",
        "shares": 2748514000.0
      },
      {
        "date": "2024-06-13",
        "shares": 2755860000.0
      },
      {
        "date": "2024-09-06",
        "shares": 2770968000.0
      },
      {
        "date": "2024-12-06",
        "shares": 2796956000.0
      },
      {
        "date": "2025-03-07",
        "shares": 2804234000.0
      },
      {
        "date": "2025-06-13",
        "shares": 2808833000.0
      },
      {
        "date": "2025-09-05",
        "shares": 2841714000.0
      },
      {
        "date": "2025-12-05",
        "shares": 2873130000.0
      },
      {
        "date": "2026-03-05",
        "shares": 2876046000.0
      },
      {
        "date": "2026-06-12",
        "shares": 2880471000.0
      },
      {
        "date": "2026-09-07",
        "shares": 3023736000.0
      },
      {
        "date": "2026-12-10",
        "shares": 3139447000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797388072.8572764,
    "_updated_label": "2026-12-16 11:28",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-08-31",
        "eps": 1.01
      },
      {
        "endDate": "2025-11-30",
        "eps": 2.1
      },
      {
        "endDate": "2026-02-28",
        "eps": 1.27
      },
      {
        "endDate": "2026-05-31",
        "eps": 1.45
      },
      {
        "endDate": "2026-08-31",
        "eps": 1.56
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-05-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-08-31",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-11-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-11-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "CRM": {
    "annual": [
      {
        "period": "2019",
        "revenue": 13282000000,
        "netIncome": 1110000000,
        "opIncome": 535000000,
        "eps": 1.43,
        "ocf": 3398000000,
        "capex": -595000000,
        "fcf": 2803000000,
        "endDate": "2019-01-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 17098000000.0,
        "netIncome": 126000000.0,
        "opIncome": 297000000.0,
        "eps": 0.15,
        "ocf": 4331000000,
        "capex": -643000000,
        "fcf": 3688000000,
        "endDate": "2020-01-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 21252000000.0,
        "netIncome": 4072000000.0,
        "opIncome": 455000000.0,
        "eps": 4.38,
        "ocf": 4801000000.0,
        "capex": -710000000.0,
        "fcf": 4091000000.0,
        "endDate": "2021-01-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 26492000000.0,
        "netIncome": 1444000000.0,
        "opIncome": 548000000.0,
        "eps": 1.48,
        "ocf": 6000000000.0,
        "capex": -717000000.0,
        "fcf": 5283000000.0,
        "endDate": "2022-01-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 31352000000.0,
        "netIncome": 208000000.0,
        "opIncome": 1030000000,
        "eps": 0.21,
        "ocf": 7111000000,
        "capex": -798000000,
        "fcf": 6313000000.0,
        "endDate": "2023-01-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 660000000.0,
        "taxProvision": 452000000.0,
        "normalizedIncome": 1000034100.0,
        "unusualItems": -1067000000.0,
        "unusualItemsExGoodwill": -1067000000.0,
        "unusualTaxEffect": -274965900.0,
        "specialIncomeCharges": -1319000000.0,
        "otherNonOperating": -131000000.0,
        "restructuring": 828000000.0,
        "stockComp": 3279000000.0
      },
      {
        "period": "2024",
        "revenue": 34857000000.0,
        "netIncome": 4136000000.0,
        "opIncome": 5011000000,
        "eps": 4.2,
        "ocf": 10234000000,
        "capex": -736000000,
        "fcf": 9498000000.0,
        "endDate": "2024-01-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 4950000000.0,
        "taxProvision": 814000000.0,
        "normalizedIncome": 5193540000.0,
        "unusualItems": -1265000000.0,
        "unusualItemsExGoodwill": -1265000000.0,
        "unusualTaxEffect": -207460000.0,
        "specialIncomeCharges": -1454000000.0,
        "otherNonOperating": 216000000.0,
        "restructuring": 988000000.0,
        "stockComp": 2787000000.0
      },
      {
        "period": "2025",
        "revenue": 37895000000.0,
        "netIncome": 6197000000.0,
        "opIncome": 7205000000,
        "eps": 6.36,
        "ocf": 13092000000,
        "capex": -658000000,
        "fcf": 12434000000.0,
        "endDate": "2025-01-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 7438000000.0,
        "taxProvision": 1241000000.0,
        "normalizedIncome": 6681806000.0,
        "unusualItems": -582000000.0,
        "unusualItemsExGoodwill": -582000000.0,
        "unusualTaxEffect": -97194000.0,
        "specialIncomeCharges": -1043000000.0,
        "otherNonOperating": 354000000.0,
        "restructuring": 461000000.0,
        "stockComp": 3183000000.0
      },
      {
        "period": "2026",
        "revenue": 41525000000.0,
        "netIncome": 7457000000.0,
        "opIncome": 8331000000,
        "eps": 7.8,
        "ocf": 14996000000,
        "capex": -594000000,
        "fcf": 14402000000.0,
        "endDate": "2026-01-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 9520000000.0,
        "taxProvision": 2063000000.0,
        "normalizedIncome": 7118665000.0,
        "unusualItems": 431000000.0,
        "unusualItemsExGoodwill": 431000000.0,
        "unusualTaxEffect": 92665000.0,
        "specialIncomeCharges": -1082000000.0,
        "otherNonOperating": 172000000.0,
        "restructuring": 586000000.0,
        "stockComp": 3509000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q1'24",
        "revenue": 9287000000.0,
        "netIncome": 1446000000.0,
        "opIncome": 1622000000,
        "endDate": "2024-01-31",
        "ocf": 3403000000,
        "capex": -147000000,
        "fcf": 3256000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 9133000000.0,
        "netIncome": 1533000000.0,
        "opIncome": 1709000000,
        "endDate": "2024-04-30",
        "eps": 1.56,
        "ocf": 6247000000,
        "capex": -163000000,
        "fcf": 6084000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 9325000000.0,
        "netIncome": 1429000000.0,
        "opIncome": 1783000000,
        "endDate": "2024-07-31",
        "eps": 1.47,
        "ocf": 892000000,
        "capex": -137000000,
        "fcf": 755000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 9444000000.0,
        "netIncome": 1527000000.0,
        "opIncome": 1893000000,
        "endDate": "2024-10-31",
        "eps": 1.58,
        "ocf": 1983000000,
        "capex": -204000000,
        "fcf": 1779000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 9993000000,
        "netIncome": 1708000000,
        "opIncome": 1820000000,
        "endDate": "2025-01-31",
        "ocf": 3970000000,
        "capex": -154000000,
        "fcf": 3816000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 9829000000.0,
        "netIncome": 1541000000.0,
        "opIncome": 1942000000,
        "endDate": "2025-04-30",
        "eps": 1.59,
        "ocf": 6476000000,
        "capex": -179000000,
        "fcf": 6297000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 10236000000.0,
        "netIncome": 1887000000.0,
        "opIncome": 2332000000,
        "endDate": "2025-07-31",
        "eps": 1.96,
        "ocf": 740000000,
        "capex": -135000000,
        "fcf": 605000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2406000000.0,
        "taxProvision": 519000000.0,
        "normalizedIncome": 1885440000.0,
        "unusualItems": 2000000.0,
        "unusualItemsExGoodwill": 2000000.0,
        "unusualTaxEffect": 440000.0,
        "specialIncomeCharges": -90000000.0,
        "otherNonOperating": 135000000.0,
        "restructuring": 4000000.0,
        "stockComp": 793000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 10259000000.0,
        "netIncome": 2086000000.0,
        "opIncome": 2188000000,
        "endDate": "2025-10-31",
        "eps": 2.19,
        "ocf": 2316000000,
        "capex": -139000000,
        "fcf": 2177000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2512000000.0,
        "taxProvision": 426000000.0,
        "normalizedIncome": 2083510000.0,
        "unusualItems": 3000000.0,
        "unusualItemsExGoodwill": 3000000.0,
        "unusualTaxEffect": 510000.0,
        "specialIncomeCharges": -429000000.0,
        "otherNonOperating": 61000000.0,
        "restructuring": 260000000.0,
        "stockComp": 819000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 11201000000,
        "netIncome": 1943000000,
        "opIncome": 1869000000,
        "endDate": "2026-01-31",
        "ocf": 5464000000,
        "capex": -141000000,
        "fcf": 5323000000,
        "_fcfIsProxy": true,
        "eps": 2.07,
        "pretaxIncome": 2628000000.0,
        "taxProvision": 685000000.0,
        "normalizedIncome": 1554843607.305936,
        "unusualItems": 525000000.0,
        "unusualItemsExGoodwill": 525000000.0,
        "unusualTaxEffect": 136843607.305936,
        "specialIncomeCharges": -480000000.0,
        "otherNonOperating": -52000000.0,
        "restructuring": 286000000.0,
        "stockComp": 1083000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 11133000000.0,
        "netIncome": 2107000000.0,
        "opIncome": 2347000000,
        "endDate": "2026-04-30",
        "eps": 2.42,
        "ocf": 6701000000,
        "capex": -145000000,
        "fcf": 6556000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2721000000.0,
        "taxProvision": 614000000.0,
        "normalizedIncome": 1738940000.0,
        "unusualItems": 478000000.0,
        "unusualItemsExGoodwill": 478000000.0,
        "unusualTaxEffect": 109940000.0,
        "specialIncomeCharges": -199000000.0,
        "otherNonOperating": 133000000.0,
        "restructuring": 80000000.0,
        "stockComp": 857000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 11345000000.0,
        "netIncome": 3526000000.0,
        "opIncome": 2331000000,
        "endDate": "2026-07-31",
        "eps": 4.29,
        "ocf": 1269000000,
        "capex": -171000000,
        "fcf": 1098000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 4552000000.0,
        "taxProvision": 1026000000.0,
        "normalizedIncome": 1586370000.0,
        "unusualItems": 2519000000.0,
        "unusualItemsExGoodwill": 2519000000.0,
        "unusualTaxEffect": 579370000.0,
        "specialIncomeCharges": -379000000.0,
        "otherNonOperating": 81000000.0,
        "restructuring": 94000000.0,
        "stockComp": 906000000.0
      },
      {
        "period": "Q4'26",
        "revenue": 11630000000.0,
        "netIncome": 2034000000.0,
        "opIncome": 2657000000,
        "endDate": "2026-10-31",
        "eps": 2.47,
        "ocf": 1634000000,
        "capex": -168000000,
        "fcf": 1466000000,
        "_fcfIsProxy": true
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-03-15",
        "shares": 921000000.0
      },
      {
        "date": "2021-05-27",
        "shares": 926000000.0
      },
      {
        "date": "2021-08-25",
        "shares": 979000000.0
      },
      {
        "date": "2021-11-30",
        "shares": 985000000.0
      },
      {
        "date": "2022-03-01",
        "shares": 990000000.0
      },
      {
        "date": "2022-05-31",
        "shares": 995000000.0
      },
      {
        "date": "2022-08-24",
        "shares": 1000000000.0
      },
      {
        "date": "2022-11-29",
        "shares": 1000000000.0
      },
      {
        "date": "2023-03-07",
        "shares": 1000000000.0
      },
      {
        "date": "2023-05-30",
        "shares": 974000000.0
      },
      {
        "date": "2023-08-28",
        "shares": 973000000.0
      },
      {
        "date": "2023-11-27",
        "shares": 968000000.0
      },
      {
        "date": "2024-02-29",
        "shares": 970000000.0
      },
      {
        "date": "2024-05-24",
        "shares": 969000000.0
      },
      {
        "date": "2024-08-23",
        "shares": 956000000.0
      },
      {
        "date": "2024-11-27",
        "shares": 957000000.0
      },
      {
        "date": "2025-02-28",
        "shares": 961000000.0
      },
      {
        "date": "2025-05-22",
        "shares": 956000000.0
      },
      {
        "date": "2025-08-28",
        "shares": 952000000.0
      },
      {
        "date": "2025-11-28",
        "shares": 937000000.0
      },
      {
        "date": "2026-02-25",
        "shares": 923000000.0
      },
      {
        "date": "2026-05-21",
        "shares": 819000000.0
      },
      {
        "date": "2026-08-20",
        "shares": 823000000.0
      },
      {
        "date": "2026-11-27",
        "shares": 796000000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796908359.8537624,
    "_updated_label": "2026-12-10 22:12",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-07-31",
        "eps": 1.96
      },
      {
        "endDate": "2025-10-31",
        "eps": 2.19
      },
      {
        "endDate": "2026-01-31",
        "eps": 2.07
      },
      {
        "endDate": "2026-04-30",
        "eps": 2.42
      },
      {
        "endDate": "2026-07-31",
        "eps": 4.29
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-01-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-31",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-31",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-31",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "PLTR": {
    "annual": [
      {
        "period": "2018",
        "revenue": 595409000,
        "netIncome": -598125000,
        "opIncome": -623440000,
        "eps": -1.17,
        "ocf": -39012000,
        "capex": -13004000,
        "fcf": -52016000,
        "_fcfIsProxy": true,
        "endDate": "2018-12-31"
      },
      {
        "period": "2019",
        "revenue": 742555000,
        "netIncome": -588127000,
        "opIncome": -576444000,
        "eps": -1.02,
        "ocf": -165215000,
        "capex": -13096000,
        "fcf": -178311000,
        "_fcfIsProxy": true,
        "endDate": "2019-12-31"
      },
      {
        "period": "2020",
        "revenue": 1092673000.0,
        "netIncome": -1166391000.0,
        "opIncome": -1173679000.0,
        "eps": -1.2,
        "ocf": -296608000.0,
        "capex": -12236000.0,
        "fcf": -308844000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 1541889000.0,
        "netIncome": -520379000.0,
        "opIncome": -411046000.0,
        "eps": -0.27,
        "ocf": 333851000.0,
        "capex": -12627000.0,
        "fcf": 321224000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 1905871000,
        "netIncome": -373705000,
        "opIncome": -161201000,
        "eps": -0.18,
        "ocf": 223737000,
        "capex": -40027000,
        "fcf": 183710000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": -361027000.0,
        "taxProvision": 10067000.0,
        "normalizedIncome": -373705000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -220135000.0,
        "stockComp": 564798000.0
      },
      {
        "period": "2023",
        "revenue": 2225012000,
        "netIncome": 209825000,
        "opIncome": 119966000,
        "eps": 0.09,
        "ocf": 712183000,
        "capex": -15114000,
        "fcf": 697069000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 237091000.0,
        "taxProvision": 19716000.0,
        "normalizedIncome": 209825000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -15447000.0,
        "stockComp": 475903000.0
      },
      {
        "period": "2024",
        "revenue": 2865507000,
        "netIncome": 462190000,
        "opIncome": 310403000,
        "eps": 0.19,
        "ocf": 1153865000,
        "capex": -12634000,
        "fcf": 1141231000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 489173000.0,
        "taxProvision": 21255000.0,
        "normalizedIncome": 462190000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -18022000.0,
        "stockComp": 691638000.0
      },
      {
        "period": "2025",
        "revenue": 4475446000,
        "netIncome": 1625033000,
        "opIncome": 1414015000,
        "eps": 0.63,
        "ocf": 2134473000,
        "capex": -33882000,
        "fcf": 2100591000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1657368000.0,
        "taxProvision": 22724000.0,
        "normalizedIncome": 1625033000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 14172000.0,
        "stockComp": 684033000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 608350000,
        "netIncome": 93391000,
        "opIncome": 65794000,
        "endDate": "2023-12-31",
        "ocf": 301172000,
        "capex": -4860000,
        "fcf": 296312000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 634338000,
        "netIncome": 105530000,
        "opIncome": 80881000.0,
        "endDate": "2024-03-31",
        "eps": 0.04,
        "ocf": 129579000,
        "capex": -2664000,
        "fcf": 126915000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 678134000,
        "netIncome": 134126000,
        "opIncome": 105339000.0,
        "endDate": "2024-06-30",
        "eps": 0.06,
        "ocf": 144187000,
        "capex": -2879000,
        "fcf": 141308000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 725516000,
        "netIncome": 143525000,
        "opIncome": 113140000,
        "endDate": "2024-09-30",
        "eps": 0.06,
        "ocf": 419772000,
        "capex": -3985000,
        "fcf": 415787000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 827519000,
        "netIncome": 79009000,
        "opIncome": 11043000,
        "endDate": "2024-12-31",
        "ocf": 460327000,
        "capex": -3106000,
        "fcf": 457221000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 883855000,
        "netIncome": 214031000,
        "opIncome": 176048000,
        "endDate": "2025-03-31",
        "eps": 0.08,
        "ocf": 310263000,
        "capex": -6184000,
        "fcf": 304079000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 1003697000,
        "netIncome": 326727000,
        "opIncome": 269317000,
        "endDate": "2025-06-30",
        "eps": 0.13,
        "ocf": 539251000,
        "capex": -7634000,
        "fcf": 531617000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 1181092000,
        "netIncome": 475599000,
        "opIncome": 393256000,
        "endDate": "2025-09-30",
        "eps": 0.18,
        "ocf": 507664000,
        "capex": -6792000,
        "fcf": 500872000,
        "_fcfIsProxy": true,
        "pretaxIncome": 480501000.0,
        "taxProvision": 3753000.0,
        "normalizedIncome": 475599000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 27483000.0,
        "stockComp": 172318000.0
      },
      {
        "period": "Q4'25",
        "revenue": 1406802000,
        "netIncome": 608676000,
        "opIncome": 575394000,
        "endDate": "2025-12-31",
        "ocf": 777295000,
        "capex": -13272000,
        "fcf": 764023000,
        "_fcfIsProxy": true,
        "pretaxIncome": 621383000.0,
        "taxProvision": 9776000.0,
        "normalizedIncome": 608676000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -16734000.0,
        "stockComp": 196405000.0,
        "eps": 0.24
      },
      {
        "period": "Q1'26",
        "revenue": 1632583000,
        "netIncome": 870527000,
        "opIncome": 753998000,
        "endDate": "2026-03-31",
        "eps": 0.34,
        "ocf": 899165000,
        "capex": -7401000,
        "fcf": 891764000,
        "_fcfIsProxy": true,
        "pretaxIncome": 888601000.0,
        "taxProvision": 12199000.0,
        "normalizedIncome": 870527000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 68209000.0,
        "stockComp": 201592000.0
      },
      {
        "period": "Q2'26",
        "revenue": 1935464000,
        "netIncome": 1061890000,
        "opIncome": 912004000,
        "endDate": "2026-06-30",
        "eps": 0.41,
        "ocf": 1216167000,
        "capex": -14554000,
        "fcf": 1201613000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1081345000.0,
        "taxProvision": 15383000.0,
        "normalizedIncome": 1061890000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 91836000.0,
        "stockComp": 265209000.0
      },
      {
        "period": "Q3'26",
        "revenue": 2313411000,
        "netIncome": 1128012000,
        "opIncome": 1084845000,
        "endDate": "2026-09-30",
        "eps": 0.44,
        "ocf": 1204570000,
        "capex": -8014000,
        "fcf": 1196556000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1148001000.0,
        "taxProvision": 13560000.0,
        "normalizedIncome": 1128012000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -25780000.0,
        "stockComp": 318889000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "_fetched_at": 1797345863.6242518,
    "_updated_label": "2026-12-15 23:45",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.18
      },
      {
        "endDate": "2025-12-31",
        "eps": 0.24
      },
      {
        "endDate": "2026-03-31",
        "eps": 0.34
      },
      {
        "endDate": "2026-06-30",
        "eps": 0.41
      },
      {
        "endDate": "2026-09-30",
        "eps": 0.44
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797345900.1502094,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "QCOM": {
    "annual": [
      {
        "period": "2019",
        "revenue": 24273000000.0,
        "netIncome": 4386000000.0,
        "opIncome": 7667000000,
        "eps": 3.59,
        "ocf": 7286000000,
        "capex": -887000000,
        "fcf": 6399000000,
        "endDate": "2019-09-29",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 23531000000.0,
        "netIncome": 5198000000,
        "opIncome": 6255000000,
        "eps": 4.52,
        "ocf": 5814000000,
        "capex": -1407000000,
        "fcf": 4407000000,
        "endDate": "2020-09-27",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 33566000000.0,
        "netIncome": 9043000000.0,
        "opIncome": 9789000000.0,
        "eps": 7.87,
        "ocf": 10536000000.0,
        "capex": -1888000000.0,
        "fcf": 8648000000.0,
        "endDate": "2021-09-26",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 44200000000.0,
        "netIncome": 12936000000.0,
        "opIncome": 15860000000,
        "eps": 11.37,
        "ocf": 9096000000,
        "capex": -2262000000,
        "fcf": 6834000000,
        "endDate": "2022-09-25",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 35820000000.0,
        "netIncome": 7232000000.0,
        "opIncome": 7788000000,
        "eps": 6.42,
        "ocf": 11299000000,
        "capex": -1450000000,
        "fcf": 9849000000.0,
        "endDate": "2023-09-24",
        "_fcfIsProxy": false,
        "pretaxIncome": 7443000000.0,
        "taxProvision": 104000000.0,
        "normalizedIncome": 8241880000.0,
        "unusualItems": -912000000.0,
        "unusualItemsExGoodwill": -912000000.0,
        "unusualTaxEffect": -9120000.0,
        "specialIncomeCharges": -994000000.0,
        "otherNonOperating": 86000000.0,
        "stockComp": 2484000000.0
      },
      {
        "period": "2024",
        "revenue": 38962000000.0,
        "netIncome": 10142000000.0,
        "opIncome": 10071000000,
        "eps": 8.97,
        "ocf": 12202000000,
        "capex": -1041000000,
        "fcf": 11161000000.0,
        "endDate": "2024-09-29",
        "_fcfIsProxy": false,
        "pretaxIncome": 10336000000.0,
        "taxProvision": 226000000.0,
        "normalizedIncome": 10013164667.182663,
        "unusualItems": 99000000.0,
        "unusualItemsExGoodwill": 99000000.0,
        "unusualTaxEffect": 2164667.182663,
        "specialIncomeCharges": -79000000.0,
        "otherNonOperating": 198000000.0,
        "stockComp": 2648000000.0
      },
      {
        "period": "2025",
        "revenue": 44284000000.0,
        "netIncome": 5541000000.0,
        "opIncome": 12355000000,
        "eps": 5.01,
        "ocf": 14012000000,
        "capex": -1192000000,
        "fcf": 12820000000.0,
        "endDate": "2025-09-28",
        "_fcfIsProxy": false,
        "pretaxIncome": 12663000000.0,
        "taxProvision": 7122000000.0,
        "normalizedIncome": 5396605800.0,
        "unusualItems": 194000000.0,
        "unusualItemsExGoodwill": 194000000.0,
        "unusualTaxEffect": 49605800.0,
        "specialIncomeCharges": -113000000.0,
        "otherNonOperating": 127000000.0,
        "restructuring": 39000000.0,
        "stockComp": 2783000000.0
      },
      {
        "period": "2026",
        "revenue": 43120000000.0,
        "netIncome": 13628000000.0,
        "opIncome": 8658000000,
        "eps": 12.7,
        "ocf": 11145000000,
        "capex": -2494000000,
        "fcf": 8651000000.0,
        "endDate": "2026-09-27",
        "_fcfIsProxy": false,
        "pretaxIncome": 9414000000.0,
        "taxProvision": -4214000000.0,
        "normalizedIncome": 13275800000.0,
        "unusualItems": 587000000.0,
        "unusualItemsExGoodwill": 587000000.0,
        "unusualTaxEffect": 234800000.0,
        "specialIncomeCharges": -88000000.0,
        "otherNonOperating": 176000000.0,
        "stockComp": 3452000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 9935000000.0,
        "netIncome": 2767000000.0,
        "opIncome": 2928000000,
        "endDate": "2023-12-24",
        "eps": 2.46,
        "ocf": 2949000000,
        "capex": -214000000,
        "fcf": 2735000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 9389000000,
        "netIncome": 2326000000.0,
        "opIncome": 2340000000,
        "endDate": "2024-03-24",
        "eps": 2.06,
        "ocf": 3554000000,
        "capex": -184000000,
        "fcf": 3370000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 9393000000.0,
        "netIncome": 2129000000.0,
        "opIncome": 2221000000,
        "endDate": "2024-06-23",
        "eps": 1.88,
        "ocf": 3052000000,
        "capex": -387000000,
        "fcf": 2665000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 10244000000.0,
        "netIncome": 2920000000.0,
        "opIncome": 2582000000,
        "endDate": "2024-09-29",
        "ocf": 2647000000,
        "capex": -256000000,
        "fcf": 2391000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 11669000000.0,
        "netIncome": 3180000000.0,
        "opIncome": 3555000000,
        "endDate": "2024-12-29",
        "eps": 2.83,
        "ocf": 4587000000,
        "capex": -277000000,
        "fcf": 4310000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 10979000000,
        "netIncome": 2812000000.0,
        "opIncome": 3120000000,
        "endDate": "2025-03-30",
        "eps": 2.52,
        "ocf": 2554000000,
        "capex": -214000000,
        "fcf": 2340000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 10365000000,
        "netIncome": 2666000000.0,
        "opIncome": 2762000000,
        "endDate": "2025-06-29",
        "eps": 2.43,
        "ocf": 2875000000,
        "capex": -294000000,
        "fcf": 2581000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 11271000000.0,
        "netIncome": -3117000000.0,
        "opIncome": 2918000000,
        "endDate": "2025-09-28",
        "ocf": 3996000000,
        "capex": -407000000,
        "fcf": 3589000000,
        "_fcfIsProxy": true,
        "eps": -2.89,
        "pretaxIncome": 2971000000.0,
        "taxProvision": 6088000000.0,
        "normalizedIncome": -3101369700.0,
        "unusualItems": -21000000.0,
        "unusualItemsExGoodwill": -21000000.0,
        "unusualTaxEffect": -5369700.0,
        "specialIncomeCharges": -59000000.0,
        "otherNonOperating": 62000000.0,
        "stockComp": 663000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 12252000000.0,
        "netIncome": 3004000000.0,
        "opIncome": 3366000000,
        "endDate": "2025-12-28",
        "eps": 2.78,
        "ocf": 4965000000,
        "capex": -549000000,
        "fcf": 4416000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 3547000000.0,
        "taxProvision": 543000000.0,
        "normalizedIncome": 2859177896.814209,
        "unusualItems": 171000000.0,
        "unusualItemsExGoodwill": 171000000.0,
        "unusualTaxEffect": 26177896.814209,
        "specialIncomeCharges": -12000000.0,
        "otherNonOperating": 43000000.0,
        "stockComp": 888000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 10599000000.0,
        "netIncome": 7370000000,
        "opIncome": 2309000000,
        "endDate": "2026-03-29",
        "eps": 6.88,
        "ocf": 2449000000,
        "capex": -533000000,
        "fcf": 1916000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2232000000.0,
        "taxProvision": -5138000000.0,
        "normalizedIncome": 7347800000.0,
        "unusualItems": 37000000.0,
        "unusualItemsExGoodwill": 37000000.0,
        "unusualTaxEffect": 14800000.0,
        "specialIncomeCharges": -12000000.0,
        "otherNonOperating": -56000000.0,
        "stockComp": 861000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 9947000000.0,
        "netIncome": 2002000000,
        "opIncome": 1626000000,
        "endDate": "2026-06-28",
        "eps": 1.87,
        "ocf": 991000000,
        "capex": -496000000,
        "fcf": 495000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2462000000.0,
        "taxProvision": 460000000.0,
        "normalizedIncome": 1433380000.0,
        "unusualItems": 702000000.0,
        "unusualItemsExGoodwill": 702000000.0,
        "unusualTaxEffect": 133380000.0,
        "specialIncomeCharges": -38000000.0,
        "otherNonOperating": 149000000.0,
        "stockComp": 830000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 10322000000.0,
        "netIncome": 1251000000.0,
        "opIncome": 1356000000,
        "endDate": "2026-09-27",
        "ocf": 2740000000,
        "capex": -916000000,
        "fcf": 1824000000,
        "_fcfIsProxy": true,
        "eps": 1.17,
        "pretaxIncome": 1173000000.0,
        "taxProvision": -78000000.0,
        "normalizedIncome": 1395000000.0,
        "unusualItems": -240000000.0,
        "unusualItemsExGoodwill": -240000000.0,
        "unusualTaxEffect": -96000000.0,
        "specialIncomeCharges": -27000000.0,
        "otherNonOperating": 41000000.0,
        "stockComp": 873000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-01",
        "shares": 1136000000.0
      },
      {
        "date": "2021-04-26",
        "shares": 1128000000.0
      },
      {
        "date": "2021-07-26",
        "shares": 1128000000.0
      },
      {
        "date": "2021-11-01",
        "shares": 1120000000.0
      },
      {
        "date": "2022-01-31",
        "shares": 1127000000.0
      },
      {
        "date": "2022-04-25",
        "shares": 1120000000.0
      },
      {
        "date": "2022-07-25",
        "shares": 1123000000.0
      },
      {
        "date": "2022-10-31",
        "shares": 1121000000.0
      },
      {
        "date": "2023-01-31",
        "shares": 1115000000.0
      },
      {
        "date": "2023-05-01",
        "shares": 1114000000.0
      },
      {
        "date": "2023-07-31",
        "shares": 1116000000.0
      },
      {
        "date": "2023-10-30",
        "shares": 1113000000.0
      },
      {
        "date": "2024-01-29",
        "shares": 1116000000.0
      },
      {
        "date": "2024-04-29",
        "shares": 1116000000.0
      },
      {
        "date": "2024-07-29",
        "shares": 1114000000.0
      },
      {
        "date": "2024-11-04",
        "shares": 1111000000.0
      },
      {
        "date": "2025-02-03",
        "shares": 1106000000.0
      },
      {
        "date": "2025-04-28",
        "shares": 1098000000.0
      },
      {
        "date": "2025-07-28",
        "shares": 1079000000.0
      },
      {
        "date": "2025-11-03",
        "shares": 1071000000.0
      },
      {
        "date": "2026-02-02",
        "shares": 1067000000.0
      },
      {
        "date": "2026-04-27",
        "shares": 1054000000.0
      },
      {
        "date": "2026-07-27",
        "shares": 1050000000.0
      },
      {
        "date": "2026-11-02",
        "shares": 1070000000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796904580.0586398,
    "_updated_label": "2026-12-10 21:09",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": -2.89
      },
      {
        "endDate": "2025-12-31",
        "eps": 2.78
      },
      {
        "endDate": "2026-03-31",
        "eps": 6.88
      },
      {
        "endDate": "2026-06-30",
        "eps": 1.87
      },
      {
        "endDate": "2026-09-30",
        "eps": 1.17
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 2칸(Q 2025-09-28 eps, Q 2026-09-27 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 11,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-27",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-27",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 11,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-27",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "ARM": {
    "annual": [
      {
        "period": "2022",
        "endDate": "2022-03-31",
        "revenue": null,
        "netIncome": null,
        "opIncome": null,
        "eps": null,
        "ocf": null,
        "capex": null,
        "fcf": null,
        "_fcfIsProxy": false,
        "pretaxIncome": null,
        "taxProvision": null,
        "normalizedIncome": null,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": null,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": 21000000.0,
        "restructuring": 26000000.0,
        "stockComp": null
      },
      {
        "period": "2023",
        "endDate": "2023-03-31",
        "revenue": 2679000000.0,
        "netIncome": 524000000.0,
        "opIncome": 678000000.0,
        "eps": 0.510694,
        "ocf": 739000000.0,
        "capex": -93000000.0,
        "fcf": 646000000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 671000000.0,
        "taxProvision": 147000000.0,
        "normalizedIncome": 564560000.0,
        "unusualItems": -52000000.0,
        "unusualItemsExGoodwill": -52000000.0,
        "unusualTaxEffect": -11440000.0,
        "specialIncomeCharges": -7000000.0,
        "otherNonOperating": 3000000.0,
        "impairment": 0.0,
        "restructuring": 7000000.0,
        "stockComp": 79000000.0
      },
      {
        "period": "2024",
        "endDate": "2024-03-31",
        "revenue": 3233000000.0,
        "netIncome": 306000000.0,
        "opIncome": 117000000.0,
        "eps": 0.29,
        "ocf": 1090000000.0,
        "capex": -143000000.0,
        "fcf": 947000000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 212000000.0,
        "taxProvision": -94000000.0,
        "normalizedIncome": 325336200.0,
        "unusualItems": -26000000.0,
        "unusualItemsExGoodwill": -26000000.0,
        "unusualTaxEffect": -6663800.0,
        "specialIncomeCharges": -6000000.0,
        "otherNonOperating": 11000000.0,
        "impairment": 0.0,
        "restructuring": 6000000.0,
        "stockComp": 1037000000.0
      },
      {
        "period": "2025",
        "endDate": "2025-03-31",
        "revenue": 4007000000.0,
        "netIncome": 792000000.0,
        "opIncome": 831000000.0,
        "eps": 0.75,
        "ocf": 397000000.0,
        "capex": -239000000.0,
        "fcf": 158000000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 720000000.0,
        "taxProvision": -72000000.0,
        "normalizedIncome": 968399100.0,
        "unusualItems": -237000000.0,
        "unusualItemsExGoodwill": -237000000.0,
        "unusualTaxEffect": -60600900.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 10000000.0,
        "impairment": null,
        "restructuring": 0.0,
        "stockComp": 820000000.0
      },
      {
        "period": "2026",
        "endDate": "2026-03-31",
        "revenue": 4920000000.0,
        "netIncome": 904000000.0,
        "opIncome": 908000000.0,
        "eps": 0.85,
        "ocf": 1524000000.0,
        "capex": -575000000.0,
        "fcf": 949000000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 1157000000.0,
        "taxProvision": 253000000.0,
        "normalizedIncome": 899314000.0,
        "unusualItems": 6000000.0,
        "unusualItemsExGoodwill": 6000000.0,
        "unusualTaxEffect": 1314000.0,
        "specialIncomeCharges": -8000000.0,
        "otherNonOperating": 132000000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 1052000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q3'25",
        "endDate": "2025-09-30",
        "revenue": 1135000000.0,
        "netIncome": 238000000.0,
        "opIncome": 163000000.0,
        "eps": 0.22,
        "ocf": 567000000.0,
        "capex": -140000000.0,
        "fcf": 427000000.0,
        "pretaxIncome": 302000000.0,
        "taxProvision": 64000000.0,
        "normalizedIncome": 250609271.523179,
        "unusualItems": -16000000.0,
        "unusualItemsExGoodwill": -16000000.0,
        "unusualTaxEffect": -3390728.476821,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 128000000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 265000000.0
      },
      {
        "period": "Q4'25",
        "endDate": "2025-12-31",
        "revenue": 1242000000.0,
        "netIncome": 223000000.0,
        "opIncome": 191000000.0,
        "eps": 0.21,
        "ocf": 365000000.0,
        "capex": -184000000.0,
        "fcf": 181000000.0,
        "pretaxIncome": 228000000.0,
        "taxProvision": 5000000.0,
        "normalizedIncome": 223000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": -6000000.0,
        "otherNonOperating": 8000000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 285000000.0
      },
      {
        "period": "Q1'26",
        "endDate": "2026-03-31",
        "revenue": 1490000000.0,
        "netIncome": 313000000.0,
        "opIncome": 440000000.0,
        "eps": 0.29,
        "ocf": 260000000.0,
        "capex": -90000000.0,
        "fcf": 170000000.0,
        "pretaxIncome": 481000000.0,
        "taxProvision": 168000000.0,
        "normalizedIncome": 301286902.286902,
        "unusualItems": 18000000.0,
        "unusualItemsExGoodwill": 18000000.0,
        "unusualTaxEffect": 6286902.286902,
        "specialIncomeCharges": -2000000.0,
        "otherNonOperating": -5000000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 261000000.0
      },
      {
        "period": "Q2'26",
        "endDate": "2026-06-30",
        "revenue": 1289000000.0,
        "netIncome": 270000000.0,
        "opIncome": 98000000.0,
        "eps": 0.25,
        "ocf": 902000000.0,
        "capex": -208000000.0,
        "fcf": 694000000.0,
        "pretaxIncome": 253000000.0,
        "taxProvision": -17000000.0,
        "normalizedIncome": 197400000.0,
        "unusualItems": 121000000.0,
        "unusualItemsExGoodwill": 121000000.0,
        "unusualTaxEffect": 48400000.0,
        "specialIncomeCharges": -7000000.0,
        "otherNonOperating": 3000000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 343000000.0
      },
      {
        "period": "Q3'26",
        "endDate": "2026-09-30",
        "revenue": 1443000000.0,
        "netIncome": 130000000.0,
        "opIncome": 201000000.0,
        "eps": 0.12,
        "ocf": 207000000.0,
        "capex": -77000000.0,
        "fcf": 130000000.0,
        "pretaxIncome": 208000000.0,
        "taxProvision": 78000000.0,
        "normalizedIncome": 142500000.0,
        "unusualItems": -20000000.0,
        "unusualItemsExGoodwill": -20000000.0,
        "unusualTaxEffect": -7500000.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -2000000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": 376000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "sharesOutstanding": [
      {
        "date": "2024-03-31",
        "shares": 1040330497.0
      },
      {
        "date": "2025-03-31",
        "shares": 1056513738.0
      },
      {
        "date": "2026-03-31",
        "shares": 1064055252.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797345863.6242518,
    "_updated_label": "2026-12-15 23:45",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.22
      },
      {
        "endDate": "2025-12-31",
        "eps": 0.21
      },
      {
        "endDate": "2026-03-31",
        "eps": 0.29
      },
      {
        "endDate": "2026-06-30",
        "eps": 0.25
      },
      {
        "endDate": "2026-09-30",
        "eps": 0.12
      }
    ],
    "_collection_warning": [
      "재조회에서 빠진 행 → 기존 행 유지 10개(A 2022-03-31, A 2023-03-31, A 2024-03-31, A 2025-03-31, A 2026-03-31, Q 2025-09-30 등)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 5,
        "a_rows": 5,
        "q_eps": 5,
        "q_rev": 5,
        "a_eps": 4,
        "a_rev": 4,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 0,
        "a_rows": 0,
        "q_eps": 0,
        "q_rev": 0,
        "a_eps": 0,
        "a_rev": 0,
        "q_last": null,
        "currency": "USD"
      },
      "kept": {
        "q_rows": 5,
        "a_rows": 5,
        "q_eps": 5,
        "q_rev": 5,
        "a_eps": 4,
        "a_rev": 4,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797345900.1502094
  },
  "MRVL": {
    "annual": [
      {
        "period": "2013",
        "revenue": 3168630000,
        "netIncome": 306585000,
        "opIncome": 294657000,
        "eps": null,
        "ocf": null,
        "capex": null,
        "fcf": null,
        "endDate": "2013-02-02"
      },
      {
        "period": "2020",
        "revenue": 2699161000,
        "netIncome": 1584391000,
        "opIncome": -243358000,
        "eps": 2.34,
        "ocf": 360297000,
        "capex": -81921000,
        "fcf": 278376000,
        "_fcfIsProxy": true,
        "endDate": "2020-02-01"
      },
      {
        "period": "2021",
        "revenue": 2968900000,
        "netIncome": -277300000,
        "opIncome": -258400000,
        "eps": -0.41,
        "ocf": 817300000,
        "capex": -106800000,
        "fcf": 710500000,
        "_fcfIsProxy": true,
        "endDate": "2021-01-30"
      },
      {
        "period": "2022",
        "revenue": 4462400000,
        "netIncome": -421000000,
        "opIncome": -347700000,
        "eps": -0.53,
        "ocf": 819300000,
        "capex": -169200000,
        "fcf": 650100000,
        "endDate": "2022-01-29",
        "_fcfIsProxy": true,
        "otherNonOperating": 2700000.0
      },
      {
        "period": "2023",
        "revenue": 5919600000.0,
        "netIncome": -163500000.0,
        "opIncome": 238000000,
        "eps": -0.19,
        "ocf": 1288800000,
        "capex": -206200000,
        "fcf": 1071500000.0,
        "endDate": "2023-01-28",
        "_fcfIsProxy": false,
        "pretaxIncome": 85100000.0,
        "taxProvision": 248600000.0,
        "normalizedIncome": -73236320.0,
        "unusualItems": -121600000.0,
        "unusualItemsExGoodwill": -121600000.0,
        "unusualTaxEffect": -31336320.0,
        "specialIncomeCharges": -121600000.0,
        "otherNonOperating": 12400000.0,
        "restructuring": 21600000.0,
        "stockComp": 552400000.0
      },
      {
        "period": "2024",
        "revenue": 5507700000.0,
        "netIncome": -933400000.0,
        "opIncome": -567700000,
        "eps": -1.08,
        "ocf": 1370500000,
        "capex": -336300000,
        "fcf": 1020300000.0,
        "endDate": "2024-02-03",
        "_fcfIsProxy": false,
        "pretaxIncome": -758700000.0,
        "taxProvision": 174700000.0,
        "normalizedIncome": -835900930.0,
        "unusualItems": -131100000.0,
        "unusualItemsExGoodwill": -131100000.0,
        "unusualTaxEffect": -33600930.0,
        "specialIncomeCharges": -131100000.0,
        "otherNonOperating": 11900000.0,
        "restructuring": 131100000.0,
        "stockComp": 609800000.0
      },
      {
        "period": "2025",
        "revenue": 5767300000.0,
        "netIncome": -885000000.0,
        "opIncome": -720300000,
        "eps": -1.02,
        "ocf": 1681200000,
        "capex": -284600000,
        "fcf": 1389600000.0,
        "endDate": "2025-02-01",
        "_fcfIsProxy": false,
        "pretaxIncome": -894700000.0,
        "taxProvision": -9700000.0,
        "normalizedIncome": -534936850.340896,
        "unusualItems": -353900000.0,
        "unusualItemsExGoodwill": -353900000.0,
        "unusualTaxEffect": -3836850.340896,
        "specialIncomeCharges": -353900000.0,
        "restructuring": 353900000.0,
        "stockComp": 597400000.0
      },
      {
        "period": "2026",
        "revenue": 8194600000.0,
        "netIncome": 2670100000.0,
        "opIncome": 1322900000,
        "eps": 3.07,
        "ocf": 1750500000,
        "capex": -354100000,
        "fcf": 1391900000.0,
        "endDate": "2026-01-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 3046600000.0,
        "taxProvision": 376500000.0,
        "normalizedIncome": 2683678000.0,
        "unusualItems": -15500000.0,
        "unusualItemsExGoodwill": -15500000.0,
        "unusualTaxEffect": -1922000.0,
        "specialIncomeCharges": -15500000.0,
        "restructuring": 15500000.0,
        "stockComp": 590800000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q1'24",
        "revenue": 1426500000.0,
        "netIncome": -392700000.0,
        "opIncome": -33300000,
        "endDate": "2024-02-03",
        "ocf": 546600000,
        "capex": -71000000,
        "fcf": 475600000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 1160900000.0,
        "netIncome": -215600000.0,
        "opIncome": -152300000,
        "endDate": "2024-05-04",
        "eps": -0.25,
        "ocf": 324500000,
        "capex": -91500000,
        "fcf": 233000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 1272900000.0,
        "netIncome": -193300000.0,
        "opIncome": -100400000,
        "endDate": "2024-08-03",
        "eps": -0.22,
        "ocf": 306400000,
        "capex": -48200000,
        "fcf": 258200000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 1516100000.0,
        "netIncome": -676300000.0,
        "opIncome": -702800000,
        "endDate": "2024-11-02",
        "eps": -0.78,
        "ocf": 536300000,
        "capex": -75000000,
        "fcf": 461300000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 1817400000.0,
        "netIncome": 200200000.0,
        "opIncome": 235200000,
        "endDate": "2025-02-01",
        "ocf": 514000000,
        "capex": -69900000,
        "fcf": 444100000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 1895300000.0,
        "netIncome": 177900000.0,
        "opIncome": 270600000,
        "endDate": "2025-05-03",
        "eps": 0.2,
        "ocf": 332900000,
        "capex": -118800000,
        "fcf": 214100000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 2006100000.0,
        "netIncome": 194800000.0,
        "opIncome": 290100000,
        "endDate": "2025-08-02",
        "eps": 0.22,
        "ocf": 461600000,
        "capex": -47500000,
        "fcf": 414100000,
        "_fcfIsProxy": true,
        "pretaxIncome": 233700000.0,
        "taxProvision": 38900000.0,
        "normalizedIncome": 202051861.360719,
        "unusualItems": -8700000.0,
        "unusualItemsExGoodwill": -8700000.0,
        "unusualTaxEffect": -1448138.639281,
        "specialIncomeCharges": -8700000.0,
        "restructuring": 8700000.0,
        "stockComp": 153600000.0
      },
      {
        "period": "Q4'25",
        "revenue": 2074500000.0,
        "netIncome": 1901300000.0,
        "opIncome": 357800000,
        "endDate": "2025-11-01",
        "eps": 2.2,
        "ocf": 582300000,
        "capex": -73500000,
        "fcf": 508800000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2215400000.0,
        "taxProvision": 314100000.0,
        "normalizedIncome": 1909538909.452018,
        "unusualItems": -9600000.0,
        "unusualItemsExGoodwill": -9600000.0,
        "unusualTaxEffect": -1361090.547982,
        "specialIncomeCharges": -9600000.0,
        "restructuring": 9600000.0,
        "stockComp": 152100000.0
      },
      {
        "period": "Q1'26",
        "revenue": 2218700000.0,
        "netIncome": 396100000.0,
        "opIncome": 404400000,
        "endDate": "2026-01-31",
        "ocf": 373700000,
        "capex": -114300000,
        "fcf": 259400000,
        "_fcfIsProxy": true,
        "eps": 0.46,
        "pretaxIncome": 381600000.0,
        "taxProvision": -14500000.0,
        "normalizedIncome": 401800000.0,
        "unusualItems": -9500000.0,
        "unusualItemsExGoodwill": -9500000.0,
        "unusualTaxEffect": -3800000.0,
        "specialIncomeCharges": -9500000.0,
        "restructuring": 9500000.0,
        "stockComp": 143000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 2417800000.0,
        "netIncome": 34500000.0,
        "opIncome": 339400000,
        "endDate": "2026-05-02",
        "eps": 0.04,
        "ocf": 638800000,
        "capex": -155700000,
        "fcf": 483100000,
        "_fcfIsProxy": true,
        "pretaxIncome": 83300000.0,
        "taxProvision": 48800000.0,
        "normalizedIncome": 40920000.0,
        "unusualItems": -10700000.0,
        "unusualItemsExGoodwill": -10700000.0,
        "unusualTaxEffect": -4280000.0,
        "specialIncomeCharges": -10700000.0,
        "restructuring": 10700000.0,
        "stockComp": 207600000.0
      },
      {
        "period": "Q3'26",
        "revenue": 2739300000.0,
        "netIncome": 308000000.0,
        "opIncome": 459700000,
        "endDate": "2026-08-01",
        "eps": 0.33,
        "ocf": 605500000,
        "capex": -126700000,
        "fcf": 478800000,
        "_fcfIsProxy": true,
        "pretaxIncome": 378300000.0,
        "taxProvision": 70300000.0,
        "normalizedIncome": 305720327.782183,
        "unusualItems": 2800000.0,
        "unusualItemsExGoodwill": 2800000.0,
        "unusualTaxEffect": 520327.782183,
        "specialIncomeCharges": 2800000.0,
        "restructuring": -2800000.0,
        "stockComp": 326200000.0
      },
      {
        "period": "Q4'26",
        "revenue": 3155200000.0,
        "netIncome": 693100000.0,
        "opIncome": 643900000,
        "endDate": "2026-10-31",
        "eps": 0.75,
        "ocf": 775500000,
        "capex": -181500000,
        "fcf": 594000000,
        "_fcfIsProxy": true
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-06-02",
        "shares": 819500000.0
      },
      {
        "date": "2021-08-20",
        "shares": 823600000.0
      },
      {
        "date": "2021-11-26",
        "shares": 843800000.0
      },
      {
        "date": "2022-03-03",
        "shares": 847800000.0
      },
      {
        "date": "2022-05-20",
        "shares": 849900000.0
      },
      {
        "date": "2022-08-19",
        "shares": 852600000.0
      },
      {
        "date": "2022-11-25",
        "shares": 853200000.0
      },
      {
        "date": "2023-03-02",
        "shares": 856900000.0
      },
      {
        "date": "2023-05-19",
        "shares": 860000000.0
      },
      {
        "date": "2023-08-18",
        "shares": 862800000.0
      },
      {
        "date": "2023-11-24",
        "shares": 864500000.0
      },
      {
        "date": "2024-03-06",
        "shares": 866000000.0
      },
      {
        "date": "2024-05-24",
        "shares": 865600000.0
      },
      {
        "date": "2024-08-23",
        "shares": 866200000.0
      },
      {
        "date": "2024-11-27",
        "shares": 865300000.0
      },
      {
        "date": "2025-03-05",
        "shares": 866100000.0
      },
      {
        "date": "2025-05-23",
        "shares": 862200000.0
      },
      {
        "date": "2025-08-22",
        "shares": 862100000.0
      },
      {
        "date": "2025-11-26",
        "shares": 848100000.0
      },
      {
        "date": "2026-03-04",
        "shares": 874300000.0
      },
      {
        "date": "2026-05-21",
        "shares": 874800000.0
      },
      {
        "date": "2026-08-21",
        "shares": 876900000.0
      },
      {
        "date": "2026-11-24",
        "shares": 878200000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796822428.5013847,
    "_updated_label": "2026-12-09 22:20",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-07-31",
        "eps": 0.22
      },
      {
        "endDate": "2025-10-31",
        "eps": 2.2
      },
      {
        "endDate": "2026-01-31",
        "eps": 0.46
      },
      {
        "endDate": "2026-04-30",
        "eps": 0.04
      },
      {
        "endDate": "2026-07-31",
        "eps": 0.33
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-01-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 7,
        "a_rev": 8,
        "q_last": "2026-10-31",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 7,
        "a_rev": 8,
        "q_last": "2026-10-31",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 7,
        "a_rev": 8,
        "q_last": "2026-10-31",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "ASML": {
    "annual": [
      {
        "period": "2021",
        "endDate": "2021-12-31",
        "revenue": null,
        "netIncome": null,
        "opIncome": null,
        "eps": null,
        "ocf": null,
        "capex": null,
        "fcf": null,
        "_fcfIsProxy": false,
        "pretaxIncome": null,
        "taxProvision": null,
        "normalizedIncome": null,
        "unusualItems": 213700000.0,
        "unusualItemsExGoodwill": 213700000.0,
        "unusualTaxEffect": null,
        "specialIncomeCharges": 213700000.0,
        "otherNonOperating": 213700000.0,
        "impairment": null,
        "restructuring": null,
        "stockComp": null
      },
      {
        "period": "2022",
        "endDate": "2022-12-31",
        "revenue": 21173400000.0,
        "netIncome": 5624200000.0,
        "opIncome": 6500700000.0,
        "eps": 16.07,
        "ocf": 8486800000.0,
        "capex": -1319300000.0,
        "fcf": 7167500000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 6456100000.0,
        "taxProvision": 969900000.0,
        "normalizedIncome": 5624200000.0,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": 68900000.0
      },
      {
        "period": "2023",
        "endDate": "2023-12-31",
        "revenue": 27558500000.0,
        "netIncome": 7839000000.0,
        "opIncome": 9042300000.0,
        "eps": 20.59,
        "ocf": 5443400000.0,
        "capex": -2196200000.0,
        "fcf": 3247200000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 9083500000.0,
        "taxProvision": 1435800000.0,
        "normalizedIncome": 7839000000.0,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": 134800000.0
      },
      {
        "period": "2024",
        "endDate": "2024-12-31",
        "revenue": 28262900000.0,
        "netIncome": 7571600000.0,
        "opIncome": 9022600000.0,
        "eps": 19.24,
        "ocf": 11166200000.0,
        "capex": -2083100000.0,
        "fcf": 9083100000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 9042400000.0,
        "taxProvision": 1680600000.0,
        "normalizedIncome": 7571600000.0,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": 172600000.0
      },
      {
        "period": "2025",
        "endDate": "2025-12-31",
        "revenue": 32667300000.0,
        "netIncome": 9609400000.0,
        "opIncome": 11301400000.0,
        "eps": 24.71,
        "ocf": 12658500000.0,
        "capex": -1631200000.0,
        "fcf": 11027300000.0,
        "_fcfIsProxy": false,
        "pretaxIncome": 11406100000.0,
        "taxProvision": 2013400000.0,
        "normalizedIncome": 9609400000.0,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": 202300000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q3'25",
        "endDate": "2025-09-30",
        "revenue": 7516000000.0,
        "netIncome": 2124500000.0,
        "opIncome": 2468400000.0,
        "eps": 5.48,
        "ocf": 559100000.0,
        "capex": -315400000.0,
        "fcf": 243700000.0,
        "pretaxIncome": 2487800000.0,
        "taxProvision": 442200000.0,
        "normalizedIncome": 2124500000.0,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": 57700000.0
      },
      {
        "period": "Q4'25",
        "endDate": "2025-12-31",
        "revenue": 9718100000.0,
        "netIncome": 2839600000.0,
        "opIncome": 3431100000.0,
        "eps": 7.34,
        "ocf": 11410300000.0,
        "capex": -470400000.0,
        "fcf": 10939900000.0,
        "pretaxIncome": 3442300000.0,
        "taxProvision": 618700000.0,
        "normalizedIncome": 2839600000.0,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": 55600000.0
      },
      {
        "period": "Q1'26",
        "endDate": "2026-03-31",
        "revenue": 8766900000.0,
        "netIncome": 2756700000.0,
        "opIncome": 3157800000.0,
        "eps": 7.15,
        "ocf": -2185600000.0,
        "capex": -422300000.0,
        "fcf": -2607900000.0,
        "pretaxIncome": 3198700000.0,
        "taxProvision": 546600000.0,
        "normalizedIncome": 2756700000.0,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": 31100000.0
      },
      {
        "period": "Q2'26",
        "endDate": "2026-06-30",
        "revenue": 9326500000.0,
        "netIncome": 2917600000.0,
        "opIncome": 3456100000.0,
        "eps": 7.58,
        "ocf": 1703100000.0,
        "capex": -386100000.0,
        "fcf": 1317000000.0,
        "pretaxIncome": 3486100000.0,
        "taxProvision": 609600000.0,
        "normalizedIncome": 2917600000.0,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": 58500000.0
      },
      {
        "period": "Q3'26",
        "endDate": "2026-09-30",
        "revenue": 11662000000.0,
        "netIncome": 4960400000.0,
        "opIncome": 5172800000.0,
        "eps": 12.93,
        "ocf": 11797600000.0,
        "capex": -447200000.0,
        "fcf": 11350400000.0,
        "pretaxIncome": 5750700000.0,
        "taxProvision": 925000000.0,
        "normalizedIncome": 4960400000.0,
        "unusualItems": null,
        "unusualItemsExGoodwill": null,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": null,
        "otherNonOperating": null,
        "impairment": null,
        "restructuring": null,
        "stockComp": 73200000.0
      }
    ],
    "_currency": "EUR",
    "_source": "Yahoo Finance fundamentals-timeseries",
    "_fetched_at": 1796739826.0535626,
    "_updated_label": "2026-12-08 23:24",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 5.48
      },
      {
        "endDate": "2025-12-31",
        "eps": 7.34
      },
      {
        "endDate": "2026-03-31",
        "eps": 7.15
      },
      {
        "endDate": "2026-06-30",
        "eps": 7.58
      },
      {
        "endDate": "2026-09-30",
        "eps": 12.93
      }
    ],
    "_restored_note": "2026-12-09 복구: 12/08 23:24 재조회가 null·과거 분기로 덮은 값을 12/08 22:52 정상본(공개 fec0985)에서 되살림",
    "_collection_warning": [
      "통화 변경 EUR→USD - 새 기록 채택 안 함, 기존 기록 보존(확인 필요)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 5,
        "a_rows": 5,
        "q_eps": 5,
        "q_rev": 5,
        "a_eps": 4,
        "a_rev": 4,
        "q_last": "2026-09-30",
        "currency": "EUR"
      },
      "refetched": {
        "q_rows": 0,
        "a_rows": 0,
        "q_eps": 0,
        "q_rev": 0,
        "a_eps": 0,
        "a_rev": 0,
        "q_last": null,
        "currency": "USD"
      },
      "kept": {
        "q_rows": 5,
        "a_rows": 5,
        "q_eps": 5,
        "q_rev": 5,
        "a_eps": 4,
        "a_rev": 4,
        "q_last": "2026-09-30",
        "currency": "EUR"
      }
    }
  },
  "LRCX": {
    "annual": [
      {
        "period": "2019",
        "revenue": 9653559000.0,
        "netIncome": 2191430000.0,
        "opIncome": 2464732000,
        "eps": 1.3699999999999999,
        "ocf": 3176013000,
        "capex": -303491000,
        "fcf": 2872522000,
        "endDate": "2019-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 10044736000.0,
        "netIncome": 2251753000.0,
        "opIncome": 2673802000,
        "eps": 1.51,
        "ocf": 2126451000,
        "capex": -203239000,
        "fcf": 1923212000,
        "endDate": "2020-06-28",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 14626150000.0,
        "netIncome": 3908458000.0,
        "opIncome": 4482023000.0,
        "eps": 2.69,
        "ocf": 3588163000.0,
        "capex": -349096000.0,
        "fcf": 3239067000.0,
        "endDate": "2021-06-27",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 17227039000.0,
        "netIncome": 4605286000.0,
        "opIncome": 5381822000.0,
        "eps": 3.275,
        "ocf": 3099674000.0,
        "capex": -546034000.0,
        "fcf": 2553640000.0,
        "endDate": "2022-06-26",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 17428516000.0,
        "netIncome": 4510931000.0,
        "opIncome": 5174860000,
        "eps": 3.32,
        "ocf": 5178938000,
        "capex": -501568000,
        "fcf": 4677370000.0,
        "endDate": "2023-06-25",
        "_fcfIsProxy": false,
        "pretaxIncome": 5109210000.0,
        "taxProvision": 598279000.0,
        "normalizedIncome": 4554399324.0,
        "unusualItems": -49228000.0,
        "unusualItemsExGoodwill": -49228000.0,
        "unusualTaxEffect": -5759676.0,
        "specialIncomeCharges": -42150000.0,
        "otherNonOperating": -11094000.0,
        "restructuring": 42150000.0,
        "stockComp": 286600000.0
      },
      {
        "period": "2024",
        "revenue": 14905386000.0,
        "netIncome": 3827772000.0,
        "opIncome": 4263913000,
        "eps": 2.9,
        "ocf": 4652269000,
        "capex": -396670000,
        "fcf": 4255599000.0,
        "endDate": "2024-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 4360222000.0,
        "taxProvision": 532450000.0,
        "normalizedIncome": 3847984416.369625,
        "unusualItems": -23024000.0,
        "unusualItemsExGoodwill": -23024000.0,
        "unusualTaxEffect": -2811583.630375,
        "specialIncomeCharges": -18187000.0,
        "otherNonOperating": 34444000.0,
        "restructuring": 18187000.0,
        "stockComp": 293058000.0
      },
      {
        "period": "2025",
        "revenue": 18435591000.0,
        "netIncome": 5358217000.0,
        "opIncome": 5900968000,
        "eps": 4.15,
        "ocf": 6173264000,
        "capex": -759186000,
        "fcf": 5414078000.0,
        "endDate": "2025-06-29",
        "_fcfIsProxy": false,
        "pretaxIncome": 5958129000.0,
        "taxProvision": 599912000.0,
        "normalizedIncome": 5381961388.0,
        "unusualItems": -26412000.0,
        "unusualItemsExGoodwill": -26412000.0,
        "unusualTaxEffect": -2667612.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 30445000.0,
        "restructuring": 0.0,
        "stockComp": 343371000.0
      },
      {
        "period": "2026",
        "revenue": 23232690000.0,
        "netIncome": 7265396000.0,
        "opIncome": 8199795000,
        "eps": 5.76,
        "ocf": 5857657000,
        "capex": -966405000,
        "fcf": 4891252000.0,
        "endDate": "2026-06-28",
        "_fcfIsProxy": false,
        "pretaxIncome": 8262473000.0,
        "taxProvision": 997077000.0,
        "normalizedIncome": 7291838078.0,
        "unusualItems": -30082000.0,
        "unusualItemsExGoodwill": -30082000.0,
        "unusualTaxEffect": -3639922.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 53455000.0,
        "restructuring": 0.0,
        "stockComp": 386381000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 3758259000.0,
        "netIncome": 954266000.0,
        "opIncome": 1057212000,
        "endDate": "2023-12-24",
        "eps": 0.72,
        "ocf": 1453840000,
        "capex": -115276000,
        "fcf": 1338564000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 3793558000.0,
        "netIncome": 965826000.0,
        "opIncome": 1057112000,
        "endDate": "2024-03-31",
        "eps": 0.73,
        "ocf": 1384836000,
        "capex": -103654000,
        "fcf": 1281182000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 3871507000.0,
        "netIncome": 1020282000.0,
        "opIncome": 1126560000,
        "endDate": "2024-06-30",
        "ocf": 862430000,
        "capex": -100748000,
        "fcf": 761682000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 4167976000.0,
        "netIncome": 1116444000.0,
        "opIncome": 1264197000,
        "endDate": "2024-09-29",
        "eps": 0.86,
        "ocf": 1568471000,
        "capex": -110588000,
        "fcf": 1457883000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 4376047000.0,
        "netIncome": 1191018000.0,
        "opIncome": 1333884000,
        "endDate": "2024-12-29",
        "eps": 0.92,
        "ocf": 741942000,
        "capex": -188349000,
        "fcf": 553593000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 4720175000.0,
        "netIncome": 1330667000.0,
        "opIncome": 1561759000,
        "endDate": "2025-03-30",
        "eps": 1.03,
        "ocf": 1308663000,
        "capex": -288058000,
        "fcf": 1020605000,
        "_fcfIsProxy": true,
        "specialIncomeCharges": 0.0,
        "restructuring": 0.0
      },
      {
        "period": "Q2'25",
        "revenue": 5171393000.0,
        "netIncome": 1720088000.0,
        "opIncome": 1741128000,
        "endDate": "2025-06-29",
        "ocf": 2554188000,
        "capex": -172191000,
        "fcf": 2381997000,
        "_fcfIsProxy": true,
        "specialIncomeCharges": 0.0,
        "restructuring": 0.0
      },
      {
        "period": "Q3'25",
        "revenue": 5324173000.0,
        "netIncome": 1568660000.0,
        "opIncome": 1829088000,
        "endDate": "2025-09-28",
        "eps": 1.24,
        "ocf": 1778964000,
        "capex": -185121000,
        "fcf": 1593843000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1859162000.0,
        "taxProvision": 290502000.0,
        "normalizedIncome": 1573330696.0,
        "unusualItems": -5534000.0,
        "unusualItemsExGoodwill": -5534000.0,
        "unusualTaxEffect": -863304.0,
        "otherNonOperating": 14150000.0,
        "stockComp": 97241000.0
      },
      {
        "period": "Q4'25",
        "revenue": 5344791000.0,
        "netIncome": 1593994000.0,
        "opIncome": 1810203000,
        "endDate": "2025-12-28",
        "eps": 1.26,
        "ocf": 1480045000,
        "capex": -260879000,
        "fcf": 1219166000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1836613000.0,
        "taxProvision": 242619000.0,
        "normalizedIncome": 1600967512.0,
        "unusualItems": -8034000.0,
        "unusualItemsExGoodwill": -8034000.0,
        "unusualTaxEffect": -1060488.0,
        "otherNonOperating": 22165000.0,
        "stockComp": 88539000.0
      },
      {
        "period": "Q1'26",
        "revenue": 5841488000.0,
        "netIncome": 1825460000.0,
        "opIncome": 2047016000,
        "endDate": "2026-03-29",
        "eps": 1.45,
        "ocf": 1141420000,
        "capex": -331604000,
        "fcf": 809816000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2011556000.0,
        "taxProvision": 186096000.0,
        "normalizedIncome": 1826412350.0,
        "unusualItems": -1050000.0,
        "unusualItemsExGoodwill": -1050000.0,
        "unusualTaxEffect": -97650.0,
        "otherNonOperating": -37716000.0,
        "stockComp": 96616000.0
      },
      {
        "period": "Q2'26",
        "revenue": 6722238000.0,
        "netIncome": 2277282000.0,
        "opIncome": 2513488000,
        "endDate": "2026-06-28",
        "ocf": 1457228000,
        "capex": -188801000,
        "fcf": 1268427000,
        "_fcfIsProxy": true,
        "eps": 1.81,
        "pretaxIncome": 2555142000.0,
        "taxProvision": 277860000.0,
        "normalizedIncome": 2291064360.764294,
        "unusualItems": -15464000.0,
        "unusualItemsExGoodwill": -15464000.0,
        "unusualTaxEffect": -1681639.235706,
        "otherNonOperating": 54856000.0,
        "stockComp": 103985000.0
      },
      {
        "period": "Q3'26",
        "revenue": 8219418000.0,
        "netIncome": 2753138000.0,
        "opIncome": 3283727000,
        "endDate": "2026-09-27",
        "eps": 2.19,
        "ocf": 3497652000,
        "capex": -257697000,
        "fcf": 3239955000,
        "_fcfIsProxy": true,
        "pretaxIncome": 3312220000.0,
        "taxProvision": 559082000.0,
        "normalizedIncome": 2749906241.0,
        "unusualItems": 3889000.0,
        "unusualItemsExGoodwill": 3889000.0,
        "unusualTaxEffect": 657241.0,
        "otherNonOperating": 11517000.0,
        "stockComp": 114696000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-29",
        "shares": 1429083150.0
      },
      {
        "date": "2021-04-26",
        "shares": 1426193460.0
      },
      {
        "date": "2021-08-12",
        "shares": 1419536810.0
      },
      {
        "date": "2021-10-22",
        "shares": 1407986970.0
      },
      {
        "date": "2022-01-28",
        "shares": 1395001430.0
      },
      {
        "date": "2022-04-22",
        "shares": 1387150270.0
      },
      {
        "date": "2022-08-22",
        "shares": 1369877920.0
      },
      {
        "date": "2022-10-20",
        "shares": 1363793360.0
      },
      {
        "date": "2023-01-26",
        "shares": 1349362090.0
      },
      {
        "date": "2023-04-20",
        "shares": 1343404740.0
      },
      {
        "date": "2023-08-10",
        "shares": 1325117010.0
      },
      {
        "date": "2023-10-19",
        "shares": 1317920000.0
      },
      {
        "date": "2024-01-25",
        "shares": 1311030000.0
      },
      {
        "date": "2024-04-25",
        "shares": 1307410000.0
      },
      {
        "date": "2024-08-22",
        "shares": 1298760000.0
      },
      {
        "date": "2024-10-24",
        "shares": 1286685000.0
      },
      {
        "date": "2025-01-29",
        "shares": 1283662000.0
      },
      {
        "date": "2025-04-23",
        "shares": 1279118000.0
      },
      {
        "date": "2025-08-07",
        "shares": 1265621000.0
      },
      {
        "date": "2025-10-22",
        "shares": 1256030000.0
      },
      {
        "date": "2026-01-27",
        "shares": 1248771000.0
      },
      {
        "date": "2026-04-21",
        "shares": 1250571000.0
      },
      {
        "date": "2026-08-04",
        "shares": 1251321000.0
      },
      {
        "date": "2026-10-20",
        "shares": 1249171000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796948474.4866242,
    "_updated_label": "2026-12-11 09:21",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 1.24
      },
      {
        "endDate": "2025-12-31",
        "eps": 1.26
      },
      {
        "endDate": "2026-03-31",
        "eps": 1.45
      },
      {
        "endDate": "2026-06-30",
        "eps": 1.81
      },
      {
        "endDate": "2026-09-30",
        "eps": 2.19
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-06-28 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-27",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-27",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-27",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "KLAC": {
    "annual": [
      {
        "period": "2019",
        "revenue": 4568904000,
        "netIncome": 1175617000,
        "opIncome": null,
        "eps": 0.749,
        "ocf": 1152632000,
        "capex": -130498000,
        "fcf": 1022134000,
        "endDate": "2019-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 5806424000.0,
        "netIncome": 1216785000.0,
        "opIncome": null,
        "eps": 0.77,
        "ocf": 1778850000,
        "capex": -152675000,
        "fcf": 1626175000,
        "endDate": "2020-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 6918734000.0,
        "netIncome": 2078292000.0,
        "opIncome": null,
        "eps": 1.337,
        "ocf": 2185026000.0,
        "capex": -231628000.0,
        "fcf": 1953398000.0,
        "endDate": "2021-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 9211883000.0,
        "netIncome": 3321807000.0,
        "opIncome": null,
        "eps": 2.192,
        "ocf": 3312702000.0,
        "capex": -307320000.0,
        "fcf": 3005382000.0,
        "endDate": "2022-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 10496056000.0,
        "netIncome": 3387277000.0,
        "opIncome": 3994696000.0,
        "eps": 2.415,
        "ocf": 3669805000,
        "capex": -341591000,
        "fcf": 3328214000.0,
        "endDate": "2023-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 3789190000.0,
        "taxProvision": 401839000.0,
        "normalizedIncome": 3400243762.356863,
        "unusualItems": -14505000.0,
        "unusualItemsExGoodwill": -14505000.0,
        "unusualTaxEffect": -1538237.643137,
        "specialIncomeCharges": -13286000.0,
        "otherNonOperating": 31844000.0,
        "impairment": 0.0,
        "stockComp": 171424000.0
      },
      {
        "period": "2024",
        "revenue": 9812247000.0,
        "netIncome": 2761896000.0,
        "opIncome": 3635684000.0,
        "eps": 2.03,
        "ocf": 3308575000,
        "capex": -277384000,
        "fcf": 3031191000.0,
        "endDate": "2024-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 3190032000.0,
        "taxProvision": 428136000.0,
        "normalizedIncome": 3006375594.0,
        "unusualItems": -282309000.0,
        "unusualItemsExGoodwill": -282309000.0,
        "unusualTaxEffect": -37829406.0,
        "specialIncomeCharges": -289474000.0,
        "otherNonOperating": -12778000.0,
        "impairment": 289474000.0,
        "stockComp": 212695000.0
      },
      {
        "period": "2025",
        "revenue": 12156162000.0,
        "netIncome": 4061643000.0,
        "opIncome": 5014227000.0,
        "eps": 3.04,
        "ocf": 4081903000,
        "capex": -335259000,
        "fcf": 3746644000.0,
        "endDate": "2025-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 4644448000.0,
        "taxProvision": 582805000.0,
        "normalizedIncome": 4273397375.0,
        "unusualItems": -242005000.0,
        "unusualItemsExGoodwill": -242005000.0,
        "unusualTaxEffect": -30250625.0,
        "specialIncomeCharges": -239100000.0,
        "otherNonOperating": -5884000.0,
        "impairment": 239100000.0,
        "stockComp": 265011000.0
      },
      {
        "period": "2026",
        "revenue": 13579476000.0,
        "netIncome": 4830771000.0,
        "opIncome": 5660780000.0,
        "eps": 3.66,
        "ocf": 4143079000,
        "capex": -375945000,
        "fcf": 3767134000.0,
        "endDate": "2026-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 5605925000.0,
        "taxProvision": 775154000.0,
        "normalizedIncome": 4816259230.0,
        "unusualItems": 16835000.0,
        "unusualItemsExGoodwill": 16835000.0,
        "unusualTaxEffect": 2323230.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 35695000.0,
        "impairment": 0.0,
        "stockComp": 310171000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 2486726000.0,
        "netIncome": 582534000.0,
        "opIncome": null,
        "endDate": "2023-12-31",
        "eps": 0.42800000000000005,
        "ocf": 622242000,
        "capex": -76801000,
        "fcf": 545441000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 2359830000.0,
        "netIncome": 601541000.0,
        "opIncome": null,
        "endDate": "2024-03-31",
        "eps": 0.44299999999999995,
        "ocf": 909978000,
        "capex": -71793000,
        "fcf": 838185000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 2568735000.0,
        "netIncome": 836446000.0,
        "opIncome": null,
        "endDate": "2024-06-30",
        "ocf": 892615000,
        "capex": -60745000,
        "fcf": 831870000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 2841541000.0,
        "netIncome": 945851000.0,
        "opIncome": null,
        "endDate": "2024-09-30",
        "eps": 0.701,
        "ocf": 995238000,
        "capex": -60393000,
        "fcf": 934845000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 3076851000.0,
        "netIncome": 824527000.0,
        "opIncome": null,
        "endDate": "2024-12-31",
        "eps": 0.616,
        "ocf": 849515000,
        "capex": -92323000,
        "fcf": 757192000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 3063029000.0,
        "netIncome": 1088416000.0,
        "opIncome": null,
        "endDate": "2025-03-31",
        "eps": 0.8160000000000001,
        "ocf": 1072159000,
        "capex": -82135000,
        "fcf": 990024000,
        "_fcfIsProxy": true,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "specialIncomeCharges": 0.0,
        "impairment": 0.0
      },
      {
        "period": "Q2'25",
        "revenue": 3174741000.0,
        "netIncome": 1202849000.0,
        "opIncome": null,
        "endDate": "2025-06-30",
        "ocf": 1164991000,
        "capex": -100408000,
        "fcf": 1064583000,
        "_fcfIsProxy": true,
        "unusualItems": -2905000.0,
        "unusualItemsExGoodwill": -2905000.0,
        "specialIncomeCharges": 0.0,
        "impairment": 0.0
      },
      {
        "period": "Q3'25",
        "revenue": 3209696000.0,
        "netIncome": 1121040000.0,
        "opIncome": 1337177000.0,
        "endDate": "2025-09-30",
        "eps": 0.85,
        "ocf": 1161591000,
        "capex": -95894000,
        "fcf": 1065697000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1309476000.0,
        "taxProvision": 188436000.0,
        "normalizedIncome": 1121040000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 43374000.0,
        "stockComp": 70182000.0
      },
      {
        "period": "Q4'25",
        "revenue": 3297146000.0,
        "netIncome": 1145682000.0,
        "opIncome": 1362146000.0,
        "endDate": "2025-12-31",
        "eps": 0.868,
        "ocf": 1367607000,
        "capex": -105576000,
        "fcf": 1262031000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1330303000.0,
        "taxProvision": 184621000.0,
        "normalizedIncome": 1145682000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 37825000.0,
        "stockComp": 73947000.0
      },
      {
        "period": "Q1'26",
        "revenue": 3415078000.0,
        "netIncome": 1200990000.0,
        "opIncome": 1407509000.0,
        "endDate": "2026-03-31",
        "eps": 0.9119999999999999,
        "ocf": 707451000,
        "capex": -85187000,
        "fcf": 622264000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1416761000.0,
        "taxProvision": 215771000.0,
        "normalizedIncome": 1200990000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 79675000.0,
        "stockComp": 83938000.0
      },
      {
        "period": "Q2'26",
        "revenue": 3657556000.0,
        "netIncome": 1363059000.0,
        "opIncome": 1553948000.0,
        "endDate": "2026-06-30",
        "ocf": 906430000,
        "capex": -89288000,
        "fcf": 817142000,
        "_fcfIsProxy": true,
        "eps": 1.04,
        "pretaxIncome": 1549385000.0,
        "taxProvision": 186326000.0,
        "normalizedIncome": 1348248544.067485,
        "unusualItems": 16835000.0,
        "unusualItemsExGoodwill": 16835000.0,
        "unusualTaxEffect": 2024544.067485,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -125179000.0,
        "stockComp": 82104000.0
      },
      {
        "period": "Q3'26",
        "revenue": 4136015000.0,
        "netIncome": 1548588000.0,
        "opIncome": 1861670000.0,
        "endDate": "2026-09-30",
        "eps": 1.18,
        "ocf": 1530939000,
        "capex": -194756000,
        "fcf": 1336183000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1824082000.0,
        "taxProvision": 275494000.0,
        "normalizedIncome": 1548588000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 30339000.0,
        "stockComp": 84073000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-15",
        "shares": 1540746510.0
      },
      {
        "date": "2021-04-19",
        "shares": 1532817830.0
      },
      {
        "date": "2021-07-19",
        "shares": 1527371570.0
      },
      {
        "date": "2021-10-18",
        "shares": 1516221650.0
      },
      {
        "date": "2022-01-14",
        "shares": 1507153430.0
      },
      {
        "date": "2022-04-18",
        "shares": 1492350490.0
      },
      {
        "date": "2022-07-18",
        "shares": 1418037760.0
      },
      {
        "date": "2022-10-17",
        "shares": 1417183270.0
      },
      {
        "date": "2023-01-17",
        "shares": 1384797640.0
      },
      {
        "date": "2023-04-17",
        "shares": 1371989020.0
      },
      {
        "date": "2023-07-17",
        "shares": 1367200740.0
      },
      {
        "date": "2023-10-16",
        "shares": 1359323160.0
      },
      {
        "date": "2024-01-16",
        "shares": 1352336510.0
      },
      {
        "date": "2024-04-15",
        "shares": 1346399510.0
      },
      {
        "date": "2024-07-22",
        "shares": 1344250220.0
      },
      {
        "date": "2024-10-21",
        "shares": 1337597780.0
      },
      {
        "date": "2025-01-21",
        "shares": 1328867460.0
      },
      {
        "date": "2025-04-21",
        "shares": 1322414300.0
      },
      {
        "date": "2025-07-21",
        "shares": 1319613700.0
      },
      {
        "date": "2025-10-27",
        "shares": 1313923380.0
      },
      {
        "date": "2026-01-26",
        "shares": 1310766110.0
      },
      {
        "date": "2026-04-27",
        "shares": 1306275210.0
      },
      {
        "date": "2026-08-03",
        "shares": 1306546783.0
      },
      {
        "date": "2026-10-26",
        "shares": 1302962435.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797013119.6977763,
    "_updated_label": "2026-12-12 03:18",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.847
      },
      {
        "endDate": "2025-12-31",
        "eps": 0.868
      },
      {
        "endDate": "2026-03-31",
        "eps": 0.912
      },
      {
        "endDate": "2026-06-30",
        "eps": 1.04
      },
      {
        "endDate": "2026-09-30",
        "eps": 1.18
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-06-30 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "SNDK": {
    "annual": [
      {
        "period": "2012",
        "revenue": 5052509000,
        "netIncome": 417404000,
        "opIncome": 696095000,
        "eps": null,
        "ocf": 112450000,
        "capex": null,
        "fcf": null,
        "endDate": "2012-12-30"
      },
      {
        "period": "2023",
        "revenue": 6086000000,
        "netIncome": -2143000000,
        "opIncome": -2035000000,
        "eps": -14.78,
        "ocf": -713000000,
        "capex": -219000000,
        "fcf": -932000000.0,
        "_fcfIsProxy": false,
        "endDate": "2023-06-30",
        "pretaxIncome": -2002000000.0,
        "taxProvision": 141000000.0,
        "normalizedIncome": -1593698000.0,
        "unusualItems": -740000000.0,
        "unusualItemsExGoodwill": -740000000.0,
        "unusualTaxEffect": -190698000.0,
        "specialIncomeCharges": -740000000.0,
        "otherNonOperating": 43000000.0,
        "impairment": 671000000.0,
        "restructuring": 69000000.0,
        "stockComp": 165000000.0
      },
      {
        "period": "2024",
        "revenue": 6663000000,
        "netIncome": -672000000,
        "opIncome": -468000000,
        "eps": -4.63,
        "ocf": -309000000,
        "capex": -166000000,
        "fcf": -475000000.0,
        "_fcfIsProxy": false,
        "endDate": "2024-06-28",
        "pretaxIncome": -503000000.0,
        "taxProvision": 169000000.0,
        "normalizedIncome": -654894900.0,
        "unusualItems": -23000000.0,
        "unusualItemsExGoodwill": -23000000.0,
        "unusualTaxEffect": -5894900.0,
        "specialIncomeCharges": -24000000.0,
        "otherNonOperating": -8000000.0,
        "impairment": 0.0,
        "restructuring": -40000000.0,
        "stockComp": 149000000.0
      },
      {
        "period": "2025",
        "revenue": 7355000000.0,
        "netIncome": -1641000000.0,
        "opIncome": -1377000000,
        "eps": -11.32,
        "ocf": 84000000,
        "capex": -204000000,
        "fcf": -120000000.0,
        "endDate": "2025-06-27",
        "_fcfIsProxy": false,
        "pretaxIncome": -1479000000.0,
        "taxProvision": 162000000.0,
        "normalizedIncome": -237250200.0,
        "unusualItems": -1886000000.0,
        "unusualItemsExGoodwill": -1886000000.0,
        "unusualTaxEffect": -482250200.0,
        "specialIncomeCharges": -1884000000.0,
        "otherNonOperating": -59000000.0,
        "impairment": 1830000000.0,
        "restructuring": 21000000.0,
        "stockComp": 182000000.0
      },
      {
        "period": "2026",
        "revenue": 20248000000.0,
        "netIncome": 11433000000.0,
        "opIncome": 12389000000,
        "eps": 73.76,
        "ocf": 11671000000,
        "capex": -177000000,
        "fcf": 11494000000.0,
        "endDate": "2026-07-03",
        "_fcfIsProxy": false,
        "pretaxIncome": 13017000000.0,
        "taxProvision": 1584000000.0,
        "normalizedIncome": 10791480000.0,
        "unusualItems": 729000000.0,
        "unusualItemsExGoodwill": 729000000.0,
        "unusualTaxEffect": 87480000.0,
        "specialIncomeCharges": -79000000.0,
        "otherNonOperating": -177000000.0,
        "impairment": 0.0,
        "restructuring": -2000000.0,
        "stockComp": 232000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 1665000000,
        "netIncome": -301000000,
        "opIncome": -245000000,
        "endDate": "2023-12-29"
      },
      {
        "period": "Q1'24",
        "revenue": 1705000000,
        "netIncome": 27000000,
        "opIncome": 65000000,
        "eps": 0.19,
        "endDate": "2024-03-29",
        "ocf": -12000000,
        "capex": -29000000,
        "fcf": -41000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 1760000000,
        "netIncome": 120000000,
        "opIncome": 199000000,
        "endDate": "2024-06-28",
        "ocf": -130000000,
        "capex": -38000000,
        "fcf": -168000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 1883000000,
        "netIncome": 211000000,
        "opIncome": 291000000,
        "eps": 1.46,
        "endDate": "2024-09-27",
        "ocf": -131000000,
        "capex": -67000000,
        "fcf": -198000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 1876000000,
        "netIncome": 104000000,
        "opIncome": 195000000,
        "eps": 0.72,
        "endDate": "2024-12-27",
        "ocf": 95000000,
        "capex": -48000000,
        "fcf": 47000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 1695000000.0,
        "netIncome": -1933000000.0,
        "opIncome": -1881000000,
        "endDate": "2025-03-28",
        "eps": -13.33,
        "ocf": 26000000,
        "capex": -44000000,
        "fcf": -18000000,
        "_fcfIsProxy": true,
        "impairment": 1830000000.0
      },
      {
        "period": "Q2'25",
        "revenue": 1901000000.0,
        "netIncome": -23000000.0,
        "opIncome": 18000000,
        "endDate": "2025-06-27",
        "ocf": 94000000,
        "capex": -45000000,
        "fcf": 49000000,
        "_fcfIsProxy": true,
        "impairment": 0.0
      },
      {
        "period": "Q4'25",
        "revenue": 2308000000.0,
        "netIncome": 112000000.0,
        "opIncome": 176000000,
        "endDate": "2025-10-03",
        "eps": 0.75,
        "ocf": 488000000,
        "capex": -50000000,
        "fcf": 438000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 124000000.0,
        "taxProvision": 12000000.0,
        "normalizedIncome": 126451612.903226,
        "unusualItems": -16000000.0,
        "unusualItemsExGoodwill": -16000000.0,
        "unusualTaxEffect": -1548387.096774,
        "specialIncomeCharges": -16000000.0,
        "otherNonOperating": -28000000.0,
        "restructuring": -3000000.0,
        "stockComp": 53000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 3025000000.0,
        "netIncome": 803000000.0,
        "opIncome": 1065000000,
        "endDate": "2026-01-02",
        "eps": 5.15,
        "ocf": 1019000000,
        "capex": -39000000,
        "fcf": 980000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 937000000.0,
        "taxProvision": 134000000.0,
        "normalizedIncome": 811600000.0,
        "unusualItems": -10000000.0,
        "unusualItemsExGoodwill": -10000000.0,
        "unusualTaxEffect": -1400000.0,
        "specialIncomeCharges": -10000000.0,
        "otherNonOperating": -115000000.0,
        "restructuring": 1000000.0,
        "stockComp": 58000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 5950000000.0,
        "netIncome": 3615000000.0,
        "opIncome": 4111000000,
        "endDate": "2026-04-03",
        "eps": 23.03,
        "ocf": 3038000000,
        "capex": -45000000,
        "fcf": 2993000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 4107000000.0,
        "taxProvision": 492000000.0,
        "normalizedIncome": 3661640000.0,
        "unusualItems": -53000000.0,
        "unusualItemsExGoodwill": -53000000.0,
        "unusualTaxEffect": -6360000.0,
        "specialIncomeCharges": -53000000.0,
        "otherNonOperating": -10000000.0,
        "impairment": 0.0,
        "restructuring": 0.0,
        "stockComp": 54000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 8965000000.0,
        "netIncome": 6903000000.0,
        "opIncome": 7037000000,
        "endDate": "2026-07-03",
        "ocf": 7126000000,
        "capex": -43000000,
        "fcf": 7083000000,
        "_fcfIsProxy": true,
        "eps": 43.97,
        "pretaxIncome": 7849000000.0,
        "taxProvision": 946000000.0,
        "normalizedIncome": 6192384125.366289,
        "unusualItems": 808000000.0,
        "unusualItemsExGoodwill": 808000000.0,
        "unusualTaxEffect": 97384125.366289,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -24000000.0,
        "impairment": 0.0,
        "restructuring": 0.0,
        "stockComp": 67000000.0
      },
      {
        "period": "Q4'26",
        "revenue": 11031000000.0,
        "netIncome": 8101000000.0,
        "opIncome": 8780000000,
        "endDate": "2026-10-02",
        "eps": 52.6,
        "ocf": 6363000000,
        "capex": -54000000,
        "fcf": 6309000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 9319000000.0,
        "taxProvision": 1218000000.0,
        "normalizedIncome": 7654690000.0,
        "unusualItems": 513000000.0,
        "unusualItemsExGoodwill": 513000000.0,
        "unusualTaxEffect": 66690000.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -23000000.0,
        "restructuring": 0.0,
        "stockComp": 91000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2025-02-27",
        "shares": 144863251.0
      },
      {
        "date": "2025-05-05",
        "shares": 145299218.0
      },
      {
        "date": "2025-08-13",
        "shares": 145805548.0
      },
      {
        "date": "2025-10-31",
        "shares": 146553179.0
      },
      {
        "date": "2026-01-23",
        "shares": 147567249.0
      },
      {
        "date": "2026-04-24",
        "shares": 148089758.0
      },
      {
        "date": "2026-08-07",
        "shares": 146419001.0
      },
      {
        "date": "2026-10-26",
        "shares": 142289365.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797030547.9475265,
    "_updated_label": "2026-12-12 08:09",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.75
      },
      {
        "endDate": "2025-12-31",
        "eps": 5.15
      },
      {
        "endDate": "2026-03-31",
        "eps": 23.03
      },
      {
        "endDate": "2026-06-30",
        "eps": 43.97
      },
      {
        "endDate": "2026-09-30",
        "eps": 52.6
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-07-03 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 5,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 4,
        "a_rev": 5,
        "q_last": "2026-10-02",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 5,
        "q_eps": 8,
        "q_rev": 12,
        "a_eps": 4,
        "a_rev": 5,
        "q_last": "2026-10-02",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 5,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 4,
        "a_rev": 5,
        "q_last": "2026-10-02",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "WDC": {
    "annual": [
      {
        "period": "2019",
        "revenue": 16569000000.0,
        "netIncome": -754000000.0,
        "opIncome": 87000000.0,
        "eps": -2.58,
        "ocf": 1547000000.0,
        "capex": -876000000.0,
        "fcf": 671000000.0,
        "endDate": "2019-06-28",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 16736000000.0,
        "netIncome": -250000000.0,
        "opIncome": 335000000,
        "eps": -0.84,
        "ocf": 824000000,
        "capex": -647000000,
        "fcf": 177000000,
        "endDate": "2020-07-03",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 16922000000.0,
        "netIncome": 821000000.0,
        "opIncome": 1220000000.0,
        "eps": 2.66,
        "ocf": 1898000000.0,
        "capex": -1146000000.0,
        "fcf": 752000000.0,
        "endDate": "2021-07-02",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 18793000000.0,
        "netIncome": 1546000000,
        "opIncome": 2391000000.0,
        "eps": 4.89,
        "ocf": 1880000000.0,
        "capex": -1122000000.0,
        "fcf": 758000000.0,
        "endDate": "2022-07-01",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 6255000000,
        "netIncome": -1708000000,
        "opIncome": -548000000,
        "eps": -5.37,
        "ocf": -408000000,
        "capex": -821000000,
        "fcf": -1229000000.0,
        "endDate": "2023-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": -849000000.0,
        "taxProvision": 53000000.0,
        "normalizedIncome": -793624200.0,
        "unusualItems": -146000000.0,
        "unusualItemsExGoodwill": -146000000.0,
        "unusualTaxEffect": -37624200.0,
        "specialIncomeCharges": -146000000.0,
        "otherNonOperating": -10000000.0,
        "restructuring": 130000000.0,
        "stockComp": 318000000.0
      },
      {
        "period": "2024",
        "revenue": 6317000000,
        "netIncome": -852000000,
        "opIncome": -403000000,
        "eps": -2.61,
        "ocf": -294000000,
        "capex": -487000000,
        "fcf": -781000000.0,
        "endDate": "2024-06-28",
        "_fcfIsProxy": false,
        "pretaxIncome": -739000000.0,
        "taxProvision": 26000000.0,
        "normalizedIncome": -393150000.0,
        "unusualItems": -500000000.0,
        "unusualItemsExGoodwill": -500000000.0,
        "unusualTaxEffect": -128150000.0,
        "specialIncomeCharges": -500000000.0,
        "otherNonOperating": 45000000.0,
        "restructuring": 209000000.0,
        "stockComp": 295000000.0
      },
      {
        "period": "2025",
        "revenue": 9520000000.0,
        "netIncome": 1840000000,
        "opIncome": 2334000000,
        "eps": 5.12,
        "ocf": 1691000000,
        "capex": -412000000,
        "fcf": 1279000000.0,
        "endDate": "2025-06-27",
        "_fcfIsProxy": false,
        "pretaxIncome": 1130000000.0,
        "taxProvision": -513000000.0,
        "normalizedIncome": 2112192400.0,
        "unusualItems": -668000000.0,
        "unusualItemsExGoodwill": -668000000.0,
        "unusualTaxEffect": -170807600.0,
        "specialIncomeCharges": -668000000.0,
        "otherNonOperating": -20000000.0,
        "restructuring": -6000000.0,
        "stockComp": 265000000.0
      },
      {
        "period": "2026",
        "revenue": 12919000000.0,
        "netIncome": 9286000000,
        "opIncome": 4453000000,
        "eps": 24.28,
        "ocf": 3929000000,
        "capex": -418000000,
        "fcf": 3511000000.0,
        "endDate": "2026-07-03",
        "_fcfIsProxy": false,
        "pretaxIncome": 9905000000.0,
        "taxProvision": 481000000.0,
        "normalizedIncome": 3781350000.0,
        "unusualItems": 5807000000.0,
        "unusualItemsExGoodwill": 5807000000.0,
        "unusualTaxEffect": 290350000.0,
        "specialIncomeCharges": 5807000000.0,
        "otherNonOperating": -387000000.0,
        "restructuring": 146000000.0,
        "stockComp": 204000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 3032000000.0,
        "netIncome": -301000000,
        "opIncome": -210000000,
        "endDate": "2023-12-29",
        "eps": -0.93,
        "ocf": -92000000,
        "capex": -150000000,
        "fcf": -242000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 1752000000,
        "netIncome": 113000000,
        "opIncome": 94000000,
        "endDate": "2024-03-29",
        "eps": 0.34,
        "ocf": 58000000,
        "capex": -97000000,
        "fcf": -39000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 2004000000,
        "netIncome": 29000000,
        "opIncome": -91000000,
        "endDate": "2024-06-28",
        "ocf": 366000000,
        "capex": -116000000,
        "fcf": 250000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 2212000000,
        "netIncome": 481000000,
        "opIncome": 334000000,
        "endDate": "2024-09-27",
        "eps": 1.35,
        "ocf": 34000000,
        "capex": -96000000,
        "fcf": -62000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 2409000000,
        "netIncome": 581000000,
        "opIncome": 560000000,
        "eps": 1.63,
        "endDate": "2024-12-27",
        "ocf": 403000000,
        "capex": -116000000,
        "fcf": 287000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 2294000000,
        "netIncome": 507000000,
        "opIncome": 760000000,
        "eps": 1.42,
        "endDate": "2025-03-28",
        "ocf": 508000000,
        "capex": -129000000,
        "fcf": 379000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 2605000000.0,
        "netIncome": 273000000,
        "opIncome": 680000000,
        "endDate": "2025-06-27",
        "ocf": 746000000,
        "capex": -71000000,
        "fcf": 675000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'25",
        "revenue": 2818000000.0,
        "netIncome": 1152000000,
        "opIncome": 792000000,
        "endDate": "2025-10-03",
        "eps": 3.07,
        "ocf": 672000000,
        "capex": -73000000,
        "fcf": 599000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1337000000.0,
        "taxProvision": 155000000.0,
        "normalizedIncome": 1184640000.0,
        "unusualItems": -3000000.0,
        "unusualItemsExGoodwill": -3000000.0,
        "unusualTaxEffect": -360000.0,
        "specialIncomeCharges": -3000000.0,
        "otherNonOperating": 587000000.0,
        "restructuring": 3000000.0,
        "stockComp": 53000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 3017000000.0,
        "netIncome": 1798000000,
        "opIncome": 908000000,
        "endDate": "2026-01-02",
        "eps": 4.73,
        "ocf": 745000000,
        "capex": -92000000,
        "fcf": 653000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1962000000.0,
        "taxProvision": 120000000.0,
        "normalizedIncome": 1893700000.0,
        "unusualItems": -55000000.0,
        "unusualItemsExGoodwill": -55000000.0,
        "unusualTaxEffect": -3300000.0,
        "specialIncomeCharges": -55000000.0,
        "otherNonOperating": 1096000000.0,
        "restructuring": 55000000.0,
        "stockComp": 53000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 3337000000.0,
        "netIncome": 3168000000,
        "opIncome": 1190000000,
        "endDate": "2026-04-03",
        "eps": 8.2,
        "ocf": 1123000000,
        "capex": -145000000,
        "fcf": 978000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 3359000000.0,
        "taxProvision": 154000000.0,
        "normalizedIncome": 3765500000.0,
        "unusualItems": -590000000.0,
        "unusualItemsExGoodwill": -590000000.0,
        "unusualTaxEffect": -29500000.0,
        "specialIncomeCharges": -590000000.0,
        "otherNonOperating": 2740000000.0,
        "restructuring": 45000000.0,
        "stockComp": 53000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 3747000000.0,
        "netIncome": 3180000000,
        "opIncome": 1563000000,
        "endDate": "2026-07-03",
        "ocf": 1389000000,
        "capex": -108000000,
        "fcf": 1281000000,
        "_fcfIsProxy": true,
        "eps": 8.213368,
        "pretaxIncome": 3247000000.0,
        "taxProvision": 52000000.0,
        "normalizedIncome": -3282624576.532184,
        "unusualItems": 6455000000.0,
        "unusualItemsExGoodwill": 6455000000.0,
        "unusualTaxEffect": 103375423.467816,
        "specialIncomeCharges": 6455000000.0,
        "otherNonOperating": -4810000000.0,
        "restructuring": 43000000.0,
        "stockComp": 45000000.0
      },
      {
        "period": "Q4'26",
        "revenue": 4381000000.0,
        "netIncome": 1779000000.0,
        "opIncome": 2046000000,
        "endDate": "2026-10-02",
        "eps": 4.63,
        "ocf": 1604000000,
        "capex": -227000000,
        "fcf": 1377000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2038000000.0,
        "taxProvision": 259000000.0,
        "normalizedIncome": 1816410000.0,
        "unusualItems": -43000000.0,
        "unusualItemsExGoodwill": -43000000.0,
        "unusualTaxEffect": -5590000.0,
        "specialIncomeCharges": -43000000.0,
        "otherNonOperating": -4000000.0,
        "restructuring": 43000000.0,
        "stockComp": 79000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-29",
        "shares": 306097179.0
      },
      {
        "date": "2021-04-29",
        "shares": 306452886.0
      },
      {
        "date": "2021-08-18",
        "shares": 308748049.0
      },
      {
        "date": "2021-10-28",
        "shares": 311622921.0
      },
      {
        "date": "2022-01-27",
        "shares": 312917687.0
      },
      {
        "date": "2022-04-27",
        "shares": 313167818.0
      },
      {
        "date": "2022-08-11",
        "shares": 314492541.0
      },
      {
        "date": "2022-10-26",
        "shares": 317650295.0
      },
      {
        "date": "2023-01-25",
        "shares": 319322335.0
      },
      {
        "date": "2023-04-26",
        "shares": 319937433.0
      },
      {
        "date": "2023-08-04",
        "shares": 321895961.0
      },
      {
        "date": "2023-10-25",
        "shares": 324243164.0
      },
      {
        "date": "2024-01-24",
        "shares": 325859745.0
      },
      {
        "date": "2024-04-22",
        "shares": 326524668.0
      },
      {
        "date": "2024-08-07",
        "shares": 343451583.0
      },
      {
        "date": "2024-10-22",
        "shares": 345708453.0
      },
      {
        "date": "2025-01-22",
        "shares": 347823902.0
      },
      {
        "date": "2025-04-25",
        "shares": 348878365.0
      },
      {
        "date": "2025-07-23",
        "shares": 346922126.0
      },
      {
        "date": "2025-10-23",
        "shares": 341899281.0
      },
      {
        "date": "2026-01-22",
        "shares": 339037922.0
      },
      {
        "date": "2026-04-23",
        "shares": 344682131.0
      },
      {
        "date": "2026-08-07",
        "shares": 360540944.0
      },
      {
        "date": "2026-10-15",
        "shares": 374323269.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796994703.835582,
    "_updated_label": "2026-12-11 22:11",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 3.07
      },
      {
        "endDate": "2025-12-31",
        "eps": 4.73
      },
      {
        "endDate": "2026-03-31",
        "eps": 8.2
      },
      {
        "endDate": "2026-06-30",
        "eps": 8.213368
      },
      {
        "endDate": "2026-09-30",
        "eps": 4.63
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-07-03 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-02",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-02",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-02",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "ANET": {
    "annual": [
      {
        "period": "2018",
        "revenue": 2151369000,
        "netIncome": 327926000,
        "opIncome": 273347000,
        "eps": 0.25375,
        "ocf": 503119000,
        "capex": -23830000,
        "fcf": 479289000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 2410706000.0,
        "netIncome": 859444000,
        "opIncome": 805774000,
        "eps": 0.665,
        "ocf": 963034000,
        "capex": -15751000,
        "fcf": 947283000,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 2317512000.0,
        "netIncome": 634557000.0,
        "opIncome": 699684000.0,
        "eps": 0.5,
        "ocf": 735114000.0,
        "capex": -15384000.0,
        "fcf": 719730000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 2948037000.0,
        "netIncome": 840854000.0,
        "opIncome": 924739000.0,
        "eps": 0.6575,
        "ocf": 1015856000.0,
        "capex": -64736000.0,
        "fcf": 951120000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 4381310000.0,
        "netIncome": 1352446000.0,
        "opIncome": 1527106000,
        "eps": 1.07,
        "ocf": 492813000,
        "capex": -44644000,
        "fcf": 448169000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1581796000.0,
        "taxProvision": 229350000.0,
        "normalizedIncome": 1352446000.0,
        "unusualItems": 27479000.0,
        "unusualItemsExGoodwill": 27479000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 27134000.0,
        "stockComp": 230934000.0
      },
      {
        "period": "2023",
        "revenue": 5860200000,
        "netIncome": 2087300000,
        "opIncome": 2257300000,
        "eps": 1.65,
        "ocf": 2034000000,
        "capex": -34400000,
        "fcf": 1999600000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 2422000000.0,
        "taxProvision": 334700000.0,
        "normalizedIncome": 2087300000.0,
        "unusualItems": 18699000.0,
        "unusualItemsExGoodwill": 18699000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 12300000.0,
        "stockComp": 296800000.0
      },
      {
        "period": "2024",
        "revenue": 7003100000,
        "netIncome": 2852100000,
        "opIncome": 2944600000,
        "eps": 2.23,
        "ocf": 3708200000,
        "capex": -32000000,
        "fcf": 3676200000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 3265100000.0,
        "taxProvision": 413000000.0,
        "normalizedIncome": 2852100000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 9500000.0,
        "stockComp": 355400000.0
      },
      {
        "period": "2025",
        "revenue": 9005700000.0,
        "netIncome": 3511400000.0,
        "opIncome": 3856100000,
        "eps": 2.75,
        "ocf": 4371900000,
        "capex": -119500000,
        "fcf": 4252400000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 4249700000.0,
        "taxProvision": 738300000.0,
        "normalizedIncome": 3511400000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 10200000.0,
        "stockComp": 439200000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 1540469000,
        "netIncome": 613615000,
        "opIncome": 639965000,
        "endDate": "2023-12-31",
        "ocf": 526450000,
        "capex": -5976000,
        "fcf": 520474000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 1571400000,
        "netIncome": 637700000,
        "opIncome": 660200000,
        "endDate": "2024-03-31",
        "eps": 0.5,
        "ocf": 513800000,
        "capex": -9400000,
        "fcf": 504400000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 1690400000.0,
        "netIncome": 665400000,
        "opIncome": 699600000,
        "endDate": "2024-06-30",
        "eps": 0.52,
        "ocf": 989000000,
        "capex": -3200000,
        "fcf": 985800000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 1810900000,
        "netIncome": 748000000,
        "opIncome": 785300000,
        "endDate": "2024-09-30",
        "eps": 0.58,
        "ocf": 1174500000,
        "capex": -7000000,
        "fcf": 1167500000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 1930400000,
        "netIncome": 801000000,
        "opIncome": 799600000,
        "endDate": "2024-12-31",
        "ocf": 1030900000,
        "capex": -12400000,
        "fcf": 1018500000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 2004800000.0,
        "netIncome": 813800000.0,
        "opIncome": 858800000,
        "endDate": "2025-03-31",
        "eps": 0.64,
        "ocf": 641700000,
        "capex": -28400000,
        "fcf": 613300000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 2204800000.0,
        "netIncome": 888800000.0,
        "opIncome": 986200000,
        "endDate": "2025-06-30",
        "eps": 0.7,
        "ocf": 1200100000,
        "capex": -24000000,
        "fcf": 1176100000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 2308300000.0,
        "netIncome": 853000000.0,
        "opIncome": 978200000,
        "endDate": "2025-09-30",
        "eps": 0.67,
        "ocf": 1268200000,
        "capex": -30100000,
        "fcf": 1238100000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1077100000.0,
        "taxProvision": 224100000.0,
        "normalizedIncome": 853000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 98900000.0,
        "stockComp": 127900000.0
      },
      {
        "period": "Q4'25",
        "revenue": 2487800000.0,
        "netIncome": 955800000.0,
        "opIncome": 1032900000,
        "endDate": "2025-12-31",
        "ocf": 1261900000,
        "capex": -37000000,
        "fcf": 1224900000,
        "_fcfIsProxy": true,
        "eps": 0.75,
        "pretaxIncome": 1137400000.0,
        "taxProvision": 181600000.0,
        "normalizedIncome": 955800000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 1500000.0,
        "stockComp": 133100000.0
      },
      {
        "period": "Q1'26",
        "revenue": 2709000000.0,
        "netIncome": 1022900000.0,
        "opIncome": 1157800000,
        "endDate": "2026-03-31",
        "eps": 0.8,
        "ocf": 1693500000,
        "capex": -54500000,
        "fcf": 1639000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1271400000.0,
        "taxProvision": 248500000.0,
        "normalizedIncome": 1022900000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 4400000.0,
        "stockComp": 120900000.0
      },
      {
        "period": "Q2'26",
        "revenue": 3035700000.0,
        "netIncome": 1212900000.0,
        "opIncome": 1378000000,
        "endDate": "2026-06-30",
        "eps": 0.95,
        "ocf": 1083000000,
        "capex": -29700000,
        "fcf": 1053300000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1504300000.0,
        "taxProvision": 291400000.0,
        "normalizedIncome": 1212900000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 3900000.0,
        "stockComp": 120400000.0
      },
      {
        "period": "Q3'26",
        "revenue": 3657600000.0,
        "netIncome": 1560400000.0,
        "opIncome": 1642400000,
        "endDate": "2026-09-30",
        "eps": 1.22,
        "ocf": 1200900000,
        "capex": -100700000,
        "fcf": 1100200000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1915500000.0,
        "taxProvision": 355100000.0,
        "normalizedIncome": 1560400000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 273100000.0,
        "stockComp": 138100000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-12",
        "shares": 1221305168.0
      },
      {
        "date": "2021-05-03",
        "shares": 1221149040.0
      },
      {
        "date": "2021-07-28",
        "shares": 1227466128.0
      },
      {
        "date": "2021-10-27",
        "shares": 1229134320.0
      },
      {
        "date": "2022-02-08",
        "shares": 1231066312.0
      },
      {
        "date": "2022-04-27",
        "shares": 1233054152.0
      },
      {
        "date": "2022-07-27",
        "shares": 1217121832.0
      },
      {
        "date": "2022-10-26",
        "shares": 1222290464.0
      },
      {
        "date": "2023-02-08",
        "shares": 1225581536.0
      },
      {
        "date": "2023-04-26",
        "shares": 1233131196.0
      },
      {
        "date": "2023-07-26",
        "shares": 1238322520.0
      },
      {
        "date": "2023-10-25",
        "shares": 1244400568.0
      },
      {
        "date": "2024-02-07",
        "shares": 1250534448.0
      },
      {
        "date": "2024-05-02",
        "shares": 1253452388.0
      },
      {
        "date": "2024-07-26",
        "shares": 1256611500.0
      },
      {
        "date": "2024-11-04",
        "shares": 1259759532.0
      },
      {
        "date": "2025-02-12",
        "shares": 1261122596.0
      },
      {
        "date": "2025-05-01",
        "shares": 1255921431.0
      },
      {
        "date": "2025-07-31",
        "shares": 1256865381.0
      },
      {
        "date": "2025-10-30",
        "shares": 1259285070.0
      },
      {
        "date": "2026-02-10",
        "shares": 1256537906.0
      },
      {
        "date": "2026-04-30",
        "shares": 1259202593.0
      },
      {
        "date": "2026-07-30",
        "shares": 1261224648.0
      },
      {
        "date": "2026-10-29",
        "shares": 1263402335.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796826686.8372061,
    "_updated_label": "2026-12-09 23:31",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.67
      },
      {
        "endDate": "2025-12-31",
        "eps": 0.75
      },
      {
        "endDate": "2026-03-31",
        "eps": 0.8
      },
      {
        "endDate": "2026-06-30",
        "eps": 0.95
      },
      {
        "endDate": "2026-09-30",
        "eps": 1.22
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "COHR": {
    "annual": [
      {
        "period": "2019",
        "revenue": 1362496000,
        "netIncome": 107517000,
        "opIncome": 148668000,
        "eps": 1.63,
        "ocf": 178475000,
        "capex": -137122000,
        "fcf": 41353000,
        "endDate": "2019-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 2380071000.0,
        "netIncome": -67029000.0,
        "opIncome": 39479000,
        "eps": -0.79,
        "ocf": 297292000,
        "capex": -136877000,
        "fcf": 160415000,
        "endDate": "2020-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 3105891000.0,
        "netIncome": 260321000,
        "opIncome": 402119000,
        "eps": 2.37,
        "ocf": 574353000.0,
        "capex": -146337000.0,
        "fcf": 428016000.0,
        "endDate": "2021-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 3316616000.0,
        "netIncome": 166534000,
        "opIncome": 414294000,
        "eps": 1.45,
        "ocf": 413332000.0,
        "capex": -314332000.0,
        "fcf": 99000000.0,
        "endDate": "2022-06-30",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 5160100000.0,
        "netIncome": -403670000,
        "opIncome": -37120000,
        "eps": -2.93,
        "ocf": 634025000,
        "capex": -436060000,
        "fcf": 197965000.0,
        "endDate": "2023-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": -355558000.0,
        "taxProvision": -96100000.0,
        "normalizedIncome": -172514270.0,
        "unusualItems": -119101000.0,
        "unusualItemsExGoodwill": -119101000.0,
        "unusualTaxEffect": -32157270.0,
        "specialIncomeCharges": -119101000.0,
        "otherNonOperating": -31566000.0,
        "restructuring": 119101000.0,
        "stockComp": 148872000.0
      },
      {
        "period": "2024",
        "revenue": 4707688000.0,
        "netIncome": -279511000,
        "opIncome": 96121000,
        "eps": -1.84,
        "ocf": 545731000,
        "capex": -346816000,
        "fcf": 198915000.0,
        "endDate": "2024-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": -147647000.0,
        "taxProvision": 11117000.0,
        "normalizedIncome": -136033940.2,
        "unusualItems": -27054000.0,
        "unusualItemsExGoodwill": -27054000.0,
        "unusualTaxEffect": -6933940.2,
        "specialIncomeCharges": -27054000.0,
        "otherNonOperating": 44707000.0,
        "restructuring": 27054000.0,
        "stockComp": 126049000.0
      },
      {
        "period": "2025",
        "revenue": 5810115000.0,
        "netIncome": -80562000,
        "opIncome": 534947000.0,
        "eps": -0.52,
        "ocf": 633600000,
        "capex": -440836000,
        "fcf": 192764000.0,
        "endDate": "2025-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 94181000.0,
        "taxProvision": 64124000.0,
        "normalizedIncome": 231768856.7,
        "unusualItems": -245069000.0,
        "unusualItemsExGoodwill": -245069000.0,
        "unusualTaxEffect": -62664143.3,
        "specialIncomeCharges": -245069000.0,
        "otherNonOperating": 47554000.0,
        "restructuring": 160081000.0,
        "stockComp": 160239000.0
      },
      {
        "period": "2026",
        "revenue": 7118181000.0,
        "netIncome": 769896000,
        "opIncome": 901522000.0,
        "eps": 4.12,
        "ocf": 79514000,
        "capex": -1102909000,
        "fcf": -1030569000.0,
        "endDate": "2026-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": 847733000.0,
        "taxProvision": 60849000.0,
        "normalizedIncome": 808402730.0,
        "unusualItems": -3661000.0,
        "unusualItemsExGoodwill": -3661000.0,
        "unusualTaxEffect": -256270.0,
        "specialIncomeCharges": -3661000.0,
        "otherNonOperating": 140139000.0,
        "restructuring": 63390000.0,
        "stockComp": 186468000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 1131434000.0,
        "netIncome": -57571000,
        "opIncome": 31885000,
        "endDate": "2023-12-31",
        "eps": -0.38,
        "ocf": 67168000,
        "capex": -91470000,
        "fcf": -24302000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 1208809000.0,
        "netIncome": -44380000,
        "opIncome": 22305000,
        "endDate": "2024-03-31",
        "eps": -0.29,
        "ocf": 117433000,
        "capex": -93242000,
        "fcf": 24191000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 1314362000.0,
        "netIncome": -79853000,
        "opIncome": 63239000,
        "endDate": "2024-06-30",
        "ocf": 162327000,
        "capex": -99907000,
        "fcf": 62420000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 1348135000.0,
        "netIncome": -5946000,
        "opIncome": null,
        "endDate": "2024-09-30",
        "eps": -0.04,
        "ocf": 152980000,
        "capex": -91984000,
        "fcf": 60996000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 1434665000.0,
        "netIncome": 71123000,
        "opIncome": null,
        "endDate": "2024-12-31",
        "eps": 0.44,
        "ocf": 187379000,
        "capex": -105683000,
        "fcf": 81696000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 1497879000.0,
        "netIncome": -16982000,
        "opIncome": null,
        "endDate": "2025-03-31",
        "eps": -0.11,
        "ocf": 162957000,
        "capex": -111819000,
        "fcf": 51138000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 1529436000.0,
        "netIncome": -128757000,
        "opIncome": null,
        "endDate": "2025-06-30",
        "ocf": 130284000,
        "capex": -131350000,
        "fcf": -1066000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 1581378000.0,
        "netIncome": 192870000,
        "opIncome": 172239000.0,
        "endDate": "2025-09-30",
        "eps": 1.19,
        "ocf": 45955000,
        "capex": -103946000,
        "fcf": -57991000,
        "_fcfIsProxy": true,
        "pretaxIncome": 216886000.0,
        "taxProvision": -8310000.0,
        "normalizedIncome": 161717709.5,
        "unusualItems": 86835000.0,
        "unusualItemsExGoodwill": 86835000.0,
        "unusualTaxEffect": 22203709.5,
        "specialIncomeCharges": 86835000.0,
        "otherNonOperating": 16533000.0,
        "restructuring": 19276000.0,
        "stockComp": 44134000.0
      },
      {
        "period": "Q4'25",
        "revenue": 1685629000.0,
        "netIncome": 145094000,
        "opIncome": 198624000.0,
        "endDate": "2025-12-31",
        "eps": 0.76,
        "ocf": 57900000,
        "capex": -153598000,
        "fcf": -95698000,
        "_fcfIsProxy": true,
        "pretaxIncome": 167988000.0,
        "taxProvision": 24174000.0,
        "normalizedIncome": 159233992.249446,
        "unusualItems": -14621000.0,
        "unusualItemsExGoodwill": -14621000.0,
        "unusualTaxEffect": -2104007.750554,
        "specialIncomeCharges": -14621000.0,
        "otherNonOperating": 29922000.0,
        "restructuring": 3609000.0,
        "stockComp": 42768000.0
      },
      {
        "period": "Q1'26",
        "revenue": 1805641000.0,
        "netIncome": 191402000.0,
        "opIncome": 226321000.0,
        "endDate": "2026-03-31",
        "eps": 0.97,
        "ocf": -93797000,
        "capex": -289684000,
        "fcf": -383481000,
        "_fcfIsProxy": true,
        "pretaxIncome": 184347000.0,
        "taxProvision": 2674000.0,
        "normalizedIncome": 216516348.115239,
        "unusualItems": -25484000.0,
        "unusualItemsExGoodwill": -25484000.0,
        "unusualTaxEffect": -369651.884761,
        "specialIncomeCharges": -25484000.0,
        "otherNonOperating": 28068000.0,
        "restructuring": 34406000.0,
        "stockComp": 49147000.0
      },
      {
        "period": "Q2'26",
        "revenue": 2045533000.0,
        "netIncome": 240530000.0,
        "opIncome": 304338000.0,
        "endDate": "2026-06-30",
        "ocf": 69456000,
        "capex": -555681000,
        "fcf": -486225000,
        "_fcfIsProxy": true,
        "eps": 1.19,
        "pretaxIncome": 278512000.0,
        "taxProvision": 42311000.0,
        "normalizedIncome": 283265697.531884,
        "unusualItems": -50391000.0,
        "unusualItemsExGoodwill": -50391000.0,
        "unusualTaxEffect": -7655302.468116,
        "specialIncomeCharges": -50391000.0,
        "otherNonOperating": 65616000.0,
        "restructuring": 6099000.0,
        "stockComp": 50419000.0
      },
      {
        "period": "Q3'26",
        "revenue": 2370324000,
        "netIncome": 384673000,
        "eps": 1.9,
        "endDate": "2026-09-30",
        "ocf": -92681000,
        "capex": -775547000,
        "fcf": -868228000,
        "_fcfIsProxy": true,
        "opIncome": 386446000.0,
        "pretaxIncome": 358754000.0,
        "taxProvision": -22847000.0,
        "normalizedIncome": 389821000.0,
        "unusualItems": -8580000.0,
        "unusualItemsExGoodwill": -8580000.0,
        "unusualTaxEffect": -3432000.0,
        "specialIncomeCharges": -8580000.0,
        "otherNonOperating": 27218000.0,
        "restructuring": 8580000.0,
        "stockComp": 74377000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-04",
        "shares": 104762037.0
      },
      {
        "date": "2021-05-07",
        "shares": 104884278.0
      },
      {
        "date": "2021-08-16",
        "shares": 105718326.0
      },
      {
        "date": "2021-11-05",
        "shares": 106139773.0
      },
      {
        "date": "2022-02-07",
        "shares": 106334121.0
      },
      {
        "date": "2022-05-06",
        "shares": 106456567.0
      },
      {
        "date": "2022-08-24",
        "shares": 130874428.0
      },
      {
        "date": "2022-11-07",
        "shares": 138690024.0
      },
      {
        "date": "2023-02-06",
        "shares": 138962661.0
      },
      {
        "date": "2023-05-08",
        "shares": 139377779.0
      },
      {
        "date": "2023-08-15",
        "shares": 150397328.0
      },
      {
        "date": "2023-11-03",
        "shares": 151482324.0
      },
      {
        "date": "2024-02-02",
        "shares": 151813356.0
      },
      {
        "date": "2024-05-03",
        "shares": 152461013.0
      },
      {
        "date": "2024-08-13",
        "shares": 153300385.0
      },
      {
        "date": "2024-11-04",
        "shares": 154663982.0
      },
      {
        "date": "2025-02-03",
        "shares": 154967323.0
      },
      {
        "date": "2025-05-05",
        "shares": 155440611.0
      },
      {
        "date": "2025-08-11",
        "shares": 155805474.0
      },
      {
        "date": "2025-11-03",
        "shares": 157153611.0
      },
      {
        "date": "2026-02-02",
        "shares": 187481852.0
      },
      {
        "date": "2026-05-04",
        "shares": 195639321.0
      },
      {
        "date": "2026-08-10",
        "shares": 195832246.0
      },
      {
        "date": "2026-11-02",
        "shares": 196958669.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797026788.703893,
    "_updated_label": "2026-12-12 07:06",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 1.19
      },
      {
        "endDate": "2025-12-31",
        "eps": 0.76
      },
      {
        "endDate": "2026-03-31",
        "eps": 0.97
      },
      {
        "endDate": "2026-06-30",
        "eps": 1.19
      },
      {
        "endDate": "2026-09-30",
        "eps": 1.9
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-06-30 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "LITE": {
    "annual": [
      {
        "period": "2019",
        "revenue": 1565300000,
        "netIncome": -37900000,
        "opIncome": -21600000,
        "eps": -0.54,
        "ocf": 330100000,
        "capex": -166000000,
        "fcf": 164100000,
        "endDate": "2019-06-29",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 1678600000.0,
        "netIncome": 135500000.0,
        "opIncome": 204100000,
        "eps": 1.75,
        "ocf": 524300000,
        "capex": -86000000,
        "fcf": 438300000,
        "endDate": "2020-06-27",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 1742800000.0,
        "netIncome": 397300000.0,
        "opIncome": 527000000.0,
        "eps": 5.07,
        "ocf": 738700000.0,
        "capex": -84800000.0,
        "fcf": 653900000.0,
        "endDate": "2021-07-03",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 1712600000.0,
        "netIncome": 198900000.0,
        "opIncome": 303300000.0,
        "eps": 2.68,
        "ocf": 459300000.0,
        "capex": -91200000.0,
        "fcf": 368100000.0,
        "endDate": "2022-07-02",
        "_fcfIsProxy": true,
        "otherNonOperating": -200000.0,
        "impairment": 0.0
      },
      {
        "period": "2023",
        "revenue": 1767000000.0,
        "netIncome": -131600000.0,
        "opIncome": -115700000,
        "eps": -1.93,
        "ocf": 179800000,
        "capex": -128500000,
        "fcf": 51300000.0,
        "endDate": "2023-07-01",
        "_fcfIsProxy": false,
        "pretaxIncome": -102400000.0,
        "taxProvision": 29200000.0,
        "normalizedIncome": -115937470.0,
        "unusualItems": -21100000.0,
        "unusualItemsExGoodwill": -21100000.0,
        "unusualTaxEffect": -5437470.0,
        "specialIncomeCharges": -28100000.0,
        "otherNonOperating": 1000000.0,
        "restructuring": 28100000.0,
        "stockComp": 148400000.0
      },
      {
        "period": "2024",
        "revenue": 1359200000,
        "netIncome": -546500000.0,
        "opIncome": -434000000,
        "eps": -8.12,
        "ocf": 24700000,
        "capex": -133000000,
        "fcf": -112300000.0,
        "endDate": "2024-06-29",
        "_fcfIsProxy": false,
        "pretaxIncome": -405700000.0,
        "taxProvision": 140800000.0,
        "normalizedIncome": -493102340.0,
        "unusualItems": -71800000.0,
        "unusualItemsExGoodwill": -71800000.0,
        "unusualTaxEffect": -18402340.0,
        "specialIncomeCharges": -72600000.0,
        "restructuring": 72600000.0,
        "stockComp": 128800000.0
      },
      {
        "period": "2025",
        "revenue": 1645000000,
        "netIncome": 25900000.0,
        "opIncome": -180100000,
        "eps": 0.37,
        "ocf": 126300000,
        "capex": -231000000,
        "fcf": -104700000.0,
        "endDate": "2025-06-28",
        "_fcfIsProxy": false,
        "pretaxIncome": -172100000.0,
        "taxProvision": -198000000.0,
        "normalizedIncome": 20020030.0,
        "unusualItems": 7900000.0,
        "unusualItemsExGoodwill": 7900000.0,
        "unusualTaxEffect": 2020030.0,
        "specialIncomeCharges": 12100000.0,
        "restructuring": 22800000.0,
        "stockComp": 177200000.0
      },
      {
        "period": "2026",
        "revenue": 3014000000.0,
        "netIncome": -6935100000.0,
        "opIncome": 524800000,
        "eps": -92.96,
        "ocf": 751400000,
        "capex": -451300000,
        "fcf": 300100000.0,
        "endDate": "2026-06-27",
        "_fcfIsProxy": false,
        "pretaxIncome": -7172800000.0,
        "taxProvision": -237700000.0,
        "normalizedIncome": 558188000.0,
        "unusualItems": -7741000000.0,
        "unusualItemsExGoodwill": -7741000000.0,
        "unusualTaxEffect": -247712000.0,
        "specialIncomeCharges": -7740500000.0,
        "otherNonOperating": -6400000.0,
        "restructuring": -16100000.0,
        "stockComp": 170200000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 366800000.0,
        "netIncome": -99100000.0,
        "opIncome": -105200000,
        "endDate": "2023-12-30",
        "eps": -1.47,
        "ocf": -1500000,
        "capex": -31000000,
        "fcf": -32500000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 366500000.0,
        "netIncome": -127000000.0,
        "opIncome": -114600000,
        "endDate": "2024-03-30",
        "eps": -1.88,
        "ocf": -7000000,
        "capex": -19600000,
        "fcf": -26600000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 308300000.0,
        "netIncome": -252500000.0,
        "opIncome": -133400000,
        "endDate": "2024-06-29",
        "ocf": 35500000,
        "capex": -24600000,
        "fcf": 10900000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 336900000.0,
        "netIncome": -82400000.0,
        "opIncome": -82400000,
        "endDate": "2024-09-28",
        "eps": -1.21,
        "ocf": 39600000,
        "capex": -74100000,
        "fcf": -34500000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 402200000.0,
        "netIncome": -60900000.0,
        "opIncome": -51600000,
        "endDate": "2024-12-28",
        "eps": -0.88,
        "ocf": 24300000,
        "capex": -40200000,
        "fcf": -15900000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 425200000.0,
        "netIncome": -44100000.0,
        "opIncome": -37700000,
        "endDate": "2025-03-29",
        "eps": -0.64,
        "ocf": -1600000,
        "capex": -62800000,
        "fcf": -64400000,
        "_fcfIsProxy": true,
        "otherNonOperating": 4200000.0
      },
      {
        "period": "Q2'25",
        "revenue": 480700000.0,
        "netIncome": 213300000.0,
        "opIncome": -8400000,
        "endDate": "2025-06-28",
        "ocf": 64000000,
        "capex": -53900000,
        "fcf": 10100000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 533800000.0,
        "netIncome": 4200000.0,
        "opIncome": 6700000,
        "endDate": "2025-09-27",
        "eps": 0.05,
        "ocf": 57900000,
        "capex": -76200000,
        "fcf": -18300000,
        "_fcfIsProxy": true,
        "pretaxIncome": 5200000.0,
        "taxProvision": 1000000.0,
        "normalizedIncome": 9692307.692308,
        "unusualItems": -6800000.0,
        "unusualItemsExGoodwill": -6800000.0,
        "unusualTaxEffect": -1307692.307692,
        "specialIncomeCharges": -8300000.0,
        "otherNonOperating": -5900000.0,
        "restructuring": 8300000.0,
        "stockComp": 42400000.0
      },
      {
        "period": "Q4'25",
        "revenue": 665500000.0,
        "netIncome": 78200000.0,
        "opIncome": 64300000,
        "endDate": "2025-12-27",
        "eps": 0.89,
        "ocf": 126700000,
        "capex": -83600000,
        "fcf": 43100000,
        "_fcfIsProxy": true,
        "pretaxIncome": 96500000.0,
        "taxProvision": 18300000.0,
        "normalizedIncome": 56077098.445596,
        "unusualItems": 27300000.0,
        "unusualItemsExGoodwill": 27300000.0,
        "unusualTaxEffect": 5177098.445596,
        "specialIncomeCharges": 27900000.0,
        "restructuring": -27900000.0,
        "stockComp": 45400000.0
      },
      {
        "period": "Q1'26",
        "revenue": 808400000.0,
        "netIncome": 142500000,
        "opIncome": 174500000,
        "endDate": "2026-03-28",
        "eps": 1.5,
        "ocf": 203800000,
        "capex": -124700000,
        "fcf": 79100000,
        "_fcfIsProxy": true,
        "pretaxIncome": 183800000.0,
        "taxProvision": 39600000.0,
        "normalizedIncome": 145063003.264418,
        "unusualItems": -1100000.0,
        "unusualItemsExGoodwill": -1100000.0,
        "unusualTaxEffect": -236996.735582,
        "specialIncomeCharges": -1100000.0,
        "otherNonOperating": 15500000.0,
        "restructuring": 1100000.0,
        "stockComp": 41600000.0
      },
      {
        "period": "Q2'26",
        "revenue": 1006300000.0,
        "netIncome": -7160800000,
        "opIncome": 279300000,
        "endDate": "2026-06-27",
        "ocf": 363000000,
        "capex": -166800000,
        "fcf": 196200000,
        "_fcfIsProxy": true,
        "eps": -84.65,
        "pretaxIncome": -7458300000.0,
        "taxProvision": -296600000.0,
        "normalizedIncome": 289221946.01987,
        "unusualItems": -7759500000.0,
        "unusualItemsExGoodwill": -7759500000.0,
        "unusualTaxEffect": -308578053.98013,
        "specialIncomeCharges": -7759000000.0,
        "otherNonOperating": -37100000.0,
        "restructuring": 2400000.0,
        "stockComp": 40800000.0
      },
      {
        "period": "Q3'26",
        "revenue": 1262600000.0,
        "netIncome": 360300000.0,
        "opIncome": 359800000,
        "endDate": "2026-09-26",
        "eps": 3.54,
        "ocf": 267700000,
        "capex": -229800000,
        "fcf": 37900000,
        "_fcfIsProxy": true,
        "pretaxIncome": 370300000.0,
        "taxProvision": 10000000.0,
        "normalizedIncome": 360105401.026195,
        "unusualItems": 200000.0,
        "unusualItemsExGoodwill": 200000.0,
        "unusualTaxEffect": 5401.026195,
        "specialIncomeCharges": 6900000.0,
        "otherNonOperating": -800000.0,
        "restructuring": 0.0,
        "stockComp": 132500000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-26",
        "shares": 75700000.0
      },
      {
        "date": "2021-04-30",
        "shares": 75900000.0
      },
      {
        "date": "2021-08-23",
        "shares": 72700000.0
      },
      {
        "date": "2021-10-29",
        "shares": 72300000.0
      },
      {
        "date": "2022-01-28",
        "shares": 72200000.0
      },
      {
        "date": "2022-04-29",
        "shares": 69000000.0
      },
      {
        "date": "2022-08-17",
        "shares": 68100000.0
      },
      {
        "date": "2022-11-01",
        "shares": 68200000.0
      },
      {
        "date": "2023-02-02",
        "shares": 68500000.0
      },
      {
        "date": "2023-05-02",
        "shares": 68700000.0
      },
      {
        "date": "2023-08-16",
        "shares": 66700000.0
      },
      {
        "date": "2023-11-01",
        "shares": 67000000.0
      },
      {
        "date": "2024-02-01",
        "shares": 67400000.0
      },
      {
        "date": "2024-04-30",
        "shares": 67600000.0
      },
      {
        "date": "2024-08-14",
        "shares": 68000000.0
      },
      {
        "date": "2024-10-31",
        "shares": 68700000.0
      },
      {
        "date": "2025-01-30",
        "shares": 69200000.0
      },
      {
        "date": "2025-04-29",
        "shares": 69400000.0
      },
      {
        "date": "2025-08-12",
        "shares": 69900000.0
      },
      {
        "date": "2025-10-28",
        "shares": 70900000.0
      },
      {
        "date": "2026-01-27",
        "shares": 71400000.0
      },
      {
        "date": "2026-04-30",
        "shares": 77800000.0
      },
      {
        "date": "2026-08-14",
        "shares": 89700000.0
      },
      {
        "date": "2026-10-28",
        "shares": 90700000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796818642.8449235,
    "_updated_label": "2026-12-09 21:17",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.05
      },
      {
        "endDate": "2025-12-31",
        "eps": 0.89
      },
      {
        "endDate": "2026-03-31",
        "eps": 1.5
      },
      {
        "endDate": "2026-06-30",
        "eps": -84.65
      },
      {
        "endDate": "2026-09-30",
        "eps": 3.54
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-06-27 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-26",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "GEV": {
    "annual": [
      {
        "period": "2022",
        "revenue": 29654000000,
        "netIncome": -2736000000,
        "opIncome": -2881000000,
        "eps": -10,
        "ocf": -114000000,
        "capex": -513000000,
        "fcf": -627000000.0,
        "_fcfIsProxy": false,
        "endDate": "2022-12-31",
        "pretaxIncome": -2474000000.0,
        "taxProvision": 248000000.0,
        "normalizedIncome": -2787191100.0,
        "unusualItems": 69000000.0,
        "unusualItemsExGoodwill": 69000000.0,
        "unusualTaxEffect": 17808900.0,
        "specialIncomeCharges": 22000000.0,
        "otherNonOperating": 387000000.0,
        "restructuring": -22000000.0
      },
      {
        "period": "2023",
        "revenue": 33239000000,
        "netIncome": -438000000,
        "opIncome": -923000000,
        "eps": -1.6,
        "ocf": 1186000000,
        "capex": -744000000,
        "fcf": 442000000.0,
        "_fcfIsProxy": false,
        "endDate": "2023-12-31",
        "pretaxIncome": -130000000.0,
        "taxProvision": 344000000.0,
        "normalizedIncome": -574583200.0,
        "unusualItems": 184000000.0,
        "unusualItemsExGoodwill": 184000000.0,
        "unusualTaxEffect": 47416800.0,
        "specialIncomeCharges": 209000000.0,
        "otherNonOperating": 708000000.0,
        "restructuring": -209000000.0
      },
      {
        "period": "2024",
        "revenue": 34935000000.0,
        "netIncome": 1552000000.0,
        "opIncome": 471000000,
        "eps": 5.58,
        "ocf": 2583000000,
        "capex": -883000000,
        "fcf": 1700000000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 2498000000.0,
        "taxProvision": 939000000.0,
        "normalizedIncome": 839392000.0,
        "unusualItems": 1142000000.0,
        "unusualItemsExGoodwill": 1142000000.0,
        "unusualTaxEffect": 429392000.0,
        "specialIncomeCharges": 1147000000.0,
        "otherNonOperating": 646000000.0,
        "restructuring": -1147000000.0
      },
      {
        "period": "2025",
        "revenue": 38068000000.0,
        "netIncome": 4884000000.0,
        "opIncome": 1388000000,
        "eps": 17.69,
        "ocf": 4987000000,
        "capex": -1277000000,
        "fcf": 3710000000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 2828000000.0,
        "taxProvision": -2051000000.0,
        "normalizedIncome": 4756724700.0,
        "unusualItems": 171000000.0,
        "unusualItemsExGoodwill": 171000000.0,
        "unusualTaxEffect": 43724700.0,
        "specialIncomeCharges": 185000000.0,
        "otherNonOperating": 544000000.0,
        "restructuring": -185000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 10045000000,
        "netIncome": 197000000,
        "opIncome": 195000000,
        "endDate": "2023-12-31",
        "ocf": 1931000000,
        "capex": -280000000,
        "fcf": 1651000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 7260000000,
        "netIncome": -130000000,
        "opIncome": -289000000,
        "eps": -0.47,
        "endDate": "2024-03-31",
        "ocf": -444000000,
        "capex": -217000000,
        "fcf": -661000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 8204000000,
        "netIncome": 1294000000,
        "opIncome": 527000000,
        "eps": 4.65,
        "endDate": "2024-06-30",
        "ocf": 979000000,
        "capex": -157000000,
        "fcf": 822000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 8913000000.0,
        "netIncome": -96000000.0,
        "opIncome": -359000000,
        "endDate": "2024-09-30",
        "eps": -0.35,
        "ocf": 1127000000,
        "capex": -159000000,
        "fcf": 968000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 10559000000.0,
        "netIncome": 484000000.0,
        "opIncome": 593000000,
        "endDate": "2024-12-31",
        "ocf": 921000000,
        "capex": -350000000,
        "fcf": 571000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 8032000000.0,
        "netIncome": 254000000.0,
        "opIncome": 43000000,
        "endDate": "2025-03-31",
        "eps": 0.91,
        "ocf": 1161000000,
        "capex": -186000000,
        "fcf": 975000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 9111000000.0,
        "netIncome": 514000000.0,
        "opIncome": 378000000,
        "endDate": "2025-06-30",
        "eps": 1.86,
        "ocf": 367000000,
        "capex": -173000000,
        "fcf": 194000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 9969000000.0,
        "netIncome": 452000000.0,
        "opIncome": 366000000,
        "endDate": "2025-09-30",
        "eps": 1.64,
        "ocf": 980000000,
        "capex": -247000000,
        "fcf": 733000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 746000000.0,
        "taxProvision": 293000000.0,
        "normalizedIncome": 435604557.640751,
        "unusualItems": 27000000.0,
        "unusualItemsExGoodwill": 27000000.0,
        "unusualTaxEffect": 10604557.640751,
        "specialIncomeCharges": 44000000.0,
        "otherNonOperating": 140000000.0,
        "restructuring": -44000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 10956000000.0,
        "netIncome": 3664000000.0,
        "opIncome": 601000000,
        "endDate": "2025-12-31",
        "ocf": 2479000000,
        "capex": -671000000,
        "fcf": 1808000000,
        "_fcfIsProxy": true,
        "eps": 13.39,
        "pretaxIncome": 1105000000.0,
        "taxProvision": -2565000000.0,
        "normalizedIncome": 3579894100.0,
        "unusualItems": 113000000.0,
        "unusualItemsExGoodwill": 113000000.0,
        "unusualTaxEffect": 28894100.0,
        "specialIncomeCharges": 119000000.0,
        "otherNonOperating": 136000000.0,
        "restructuring": -119000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 9339000000.0,
        "netIncome": 4745000000.0,
        "opIncome": 179000000,
        "endDate": "2026-03-31",
        "eps": 17.44,
        "ocf": 5188000000,
        "capex": -397000000,
        "fcf": 4791000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 5103000000.0,
        "taxProvision": 354000000.0,
        "normalizedIncome": 640925925.925926,
        "unusualItems": 4410000000.0,
        "unusualItemsExGoodwill": 4410000000.0,
        "unusualTaxEffect": 305925925.925926,
        "specialIncomeCharges": 4405000000.0,
        "otherNonOperating": 157000000.0,
        "restructuring": -4405000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 11104000000,
        "netIncome": 668000000.0,
        "opIncome": 653000000,
        "endDate": "2026-06-30",
        "eps": 2.47,
        "ocf": 5492000000,
        "capex": -386000000,
        "fcf": 5106000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 925000000.0,
        "taxProvision": 276000000.0,
        "normalizedIncome": 653960000.0,
        "unusualItems": 20000000.0,
        "unusualItemsExGoodwill": 20000000.0,
        "unusualTaxEffect": 5960000.0,
        "specialIncomeCharges": 22000000.0,
        "otherNonOperating": 142000000.0,
        "restructuring": -22000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 12642000000.0,
        "netIncome": 1291000000.0,
        "opIncome": 1394000000,
        "endDate": "2026-09-30",
        "eps": 4.81,
        "ocf": 6057000000,
        "capex": -647000000,
        "fcf": 5410000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1782000000.0,
        "taxProvision": 493000000.0,
        "normalizedIncome": 1250512000.0,
        "unusualItems": 56000000.0,
        "unusualItemsExGoodwill": 56000000.0,
        "unusualTaxEffect": 15512000.0,
        "specialIncomeCharges": 35000000.0,
        "otherNonOperating": 222000000.0,
        "restructuring": -35000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2024-04-26",
        "shares": 274085523.0
      },
      {
        "date": "2024-07-17",
        "shares": 274802034.0
      },
      {
        "date": "2024-10-16",
        "shares": 275652970.0
      },
      {
        "date": "2025-01-15",
        "shares": 275900754.0
      },
      {
        "date": "2025-03-31",
        "shares": 272934744.0
      },
      {
        "date": "2025-06-30",
        "shares": 272223940.0
      },
      {
        "date": "2025-09-30",
        "shares": 271320459.0
      },
      {
        "date": "2025-12-31",
        "shares": 269529464.0
      },
      {
        "date": "2026-03-31",
        "shares": 268719995.0
      },
      {
        "date": "2026-06-30",
        "shares": 266333581.0
      },
      {
        "date": "2026-09-30",
        "shares": 264677066.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796832736.9648602,
    "_updated_label": "2026-12-10 01:12",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 1.64
      },
      {
        "endDate": "2025-12-31",
        "eps": 13.39
      },
      {
        "endDate": "2026-03-31",
        "eps": 17.44
      },
      {
        "endDate": "2026-06-30",
        "eps": 2.47
      },
      {
        "endDate": "2026-09-30",
        "eps": 4.81
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 4,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 4,
        "a_rev": 4,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 4,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 4,
        "a_rev": 4,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 4,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 4,
        "a_rev": 4,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "CEG": {
    "annual": [
      {
        "period": "2011",
        "revenue": 13758200000,
        "netIncome": -340300000,
        "opIncome": -197000000,
        "eps": null,
        "ocf": null,
        "capex": null,
        "fcf": null,
        "endDate": "2011-12-31"
      },
      {
        "period": "2020",
        "revenue": 17603000000,
        "netIncome": 589000000,
        "opIncome": 256000000,
        "eps": 0,
        "ocf": 584000000,
        "capex": -1747000000,
        "fcf": -1163000000,
        "_fcfIsProxy": true,
        "endDate": "2020-12-31"
      },
      {
        "period": "2021",
        "revenue": 19649000000,
        "netIncome": -205000000,
        "opIncome": -346000000,
        "eps": 0,
        "ocf": -1338000000,
        "capex": -1329000000,
        "fcf": -2667000000,
        "_fcfIsProxy": true,
        "endDate": "2021-12-31"
      },
      {
        "period": "2022",
        "revenue": 24440000000,
        "netIncome": -160000000,
        "opIncome": 495000000,
        "eps": -0.49,
        "ocf": -2353000000,
        "capex": -1689000000,
        "fcf": -4042000000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": -542000000.0,
        "taxProvision": -388000000.0,
        "normalizedIncome": -151097200.0,
        "unusualItems": -12000000.0,
        "unusualItemsExGoodwill": -12000000.0,
        "unusualTaxEffect": -3097200.0,
        "specialIncomeCharges": 1000000.0,
        "otherNonOperating": 129000000.0
      },
      {
        "period": "2023",
        "revenue": 24918000000.0,
        "netIncome": 1623000000,
        "opIncome": 1610000000,
        "eps": 5.01,
        "ocf": -5301000000,
        "capex": -2422000000,
        "fcf": -7723000000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 2447000000.0,
        "taxProvision": 859000000.0,
        "normalizedIncome": 1406234000.0,
        "unusualItems": 334000000.0,
        "unusualItemsExGoodwill": 334000000.0,
        "unusualTaxEffect": 117234000.0,
        "specialIncomeCharges": 27000000.0,
        "otherNonOperating": 158000000.0
      },
      {
        "period": "2024",
        "revenue": 23568000000.0,
        "netIncome": 3749000000,
        "opIncome": 4352000000,
        "eps": 11.89,
        "ocf": -2464000000,
        "capex": -2565000000,
        "fcf": -5029000000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 4516000000.0,
        "taxProvision": 774000000.0,
        "normalizedIncome": 3681022000.0,
        "unusualItems": 82000000.0,
        "unusualItemsExGoodwill": 82000000.0,
        "unusualTaxEffect": 14022000.0,
        "specialIncomeCharges": 71000000.0,
        "otherNonOperating": 92000000.0
      },
      {
        "period": "2025",
        "revenue": 25533000000,
        "netIncome": 2319000000,
        "opIncome": 3086000000,
        "eps": 7.4,
        "ocf": 4237000000,
        "capex": -2949000000,
        "fcf": 1288000000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 3511000000.0,
        "taxProvision": 1187000000.0,
        "normalizedIncome": 2520248000.0,
        "unusualItems": -304000000.0,
        "unusualItemsExGoodwill": -304000000.0,
        "unusualTaxEffect": -102752000.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 128000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 5796000000.0,
        "netIncome": -37000000,
        "opIncome": -67000000,
        "endDate": "2023-12-31",
        "ocf": -3182000000,
        "capex": -687000000,
        "fcf": -3869000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 6161000000.0,
        "netIncome": 883000000,
        "opIncome": 813000000,
        "endDate": "2024-03-31",
        "eps": 2.78,
        "ocf": -723000000,
        "capex": -738000000,
        "fcf": -1461000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 5475000000,
        "netIncome": 814000000,
        "opIncome": 1100000000,
        "endDate": "2024-06-30",
        "eps": 2.58,
        "ocf": -613000000,
        "capex": -546000000,
        "fcf": -1159000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 6550000000,
        "netIncome": 1200000000,
        "opIncome": 1467000000,
        "endDate": "2024-09-30",
        "eps": 3.82,
        "ocf": -112000000,
        "capex": -552000000,
        "fcf": -664000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 5382000000.0,
        "netIncome": 852000000,
        "opIncome": 972000000,
        "endDate": "2024-12-31",
        "ocf": -1016000000,
        "capex": -729000000,
        "fcf": -1745000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 6788000000.0,
        "netIncome": 118000000,
        "opIncome": 451000000,
        "endDate": "2025-03-31",
        "eps": 0.38,
        "ocf": 107000000,
        "capex": -806000000,
        "fcf": -699000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 6101000000.0,
        "netIncome": 839000000,
        "opIncome": 951000000,
        "endDate": "2025-06-30",
        "eps": 2.67,
        "ocf": 1477000000,
        "capex": -767000000,
        "fcf": 710000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 6570000000.0,
        "netIncome": 930000000,
        "opIncome": 1086000000,
        "endDate": "2025-09-30",
        "eps": 2.97,
        "ocf": 1848000000,
        "capex": -390000000,
        "fcf": 1458000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1395000000.0,
        "taxProvision": 466000000.0,
        "normalizedIncome": 917346953.405018,
        "unusualItems": 19000000.0,
        "unusualItemsExGoodwill": 19000000.0,
        "unusualTaxEffect": 6346953.405018,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 51000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 6074000000.0,
        "netIncome": 432000000,
        "opIncome": 598000000,
        "endDate": "2025-12-31",
        "ocf": 805000000,
        "capex": -986000000,
        "fcf": -181000000,
        "_fcfIsProxy": true,
        "eps": 1.38,
        "pretaxIncome": 692000000.0,
        "taxProvision": 259000000.0,
        "normalizedIncome": 462034682.080925,
        "unusualItems": -48000000.0,
        "unusualItemsExGoodwill": -48000000.0,
        "unusualTaxEffect": -17965317.919075,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 47000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 11122000000.0,
        "netIncome": 1590000000,
        "opIncome": 2332000000,
        "endDate": "2026-03-31",
        "eps": 4.49,
        "ocf": 425000000,
        "capex": -1275000000,
        "fcf": -850000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2125000000.0,
        "taxProvision": 530000000.0,
        "normalizedIncome": 1516442352.941176,
        "unusualItems": 98000000.0,
        "unusualItemsExGoodwill": 98000000.0,
        "unusualTaxEffect": 24442352.941176,
        "specialIncomeCharges": 14000000.0,
        "otherNonOperating": 14000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 7504000000.0,
        "netIncome": 513000000,
        "opIncome": 580000000,
        "endDate": "2026-06-30",
        "eps": 1.42,
        "ocf": 1128000000,
        "capex": -1246000000,
        "fcf": -118000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 900000000.0,
        "taxProvision": 398000000.0,
        "normalizedIncome": -223800000.0,
        "unusualItems": 1228000000.0,
        "unusualItemsExGoodwill": 1228000000.0,
        "unusualTaxEffect": 491200000.0,
        "specialIncomeCharges": 2000000.0,
        "otherNonOperating": 2000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 9550000000.0,
        "netIncome": 1835000000,
        "opIncome": 2492000000,
        "endDate": "2026-09-30",
        "eps": 5.19,
        "ocf": 3426000000.0,
        "capex": -940000000.0,
        "fcf": 2486000000.0,
        "pretaxIncome": 2231000000.0,
        "taxProvision": 405000000.0,
        "normalizedIncome": 1831728000.0,
        "unusualItems": 4000000.0,
        "unusualItemsExGoodwill": 4000000.0,
        "unusualTaxEffect": 728000.0,
        "specialIncomeCharges": 12000000.0,
        "otherNonOperating": -20000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2022-02-01",
        "shares": 326663937.0
      },
      {
        "date": "2022-03-31",
        "shares": 326698937.0
      },
      {
        "date": "2022-06-30",
        "shares": 326845258.0
      },
      {
        "date": "2022-09-30",
        "shares": 327017895.0
      },
      {
        "date": "2023-01-31",
        "shares": 327131082.0
      },
      {
        "date": "2023-04-28",
        "shares": 324411457.0
      },
      {
        "date": "2023-07-31",
        "shares": 321591672.0
      },
      {
        "date": "2023-10-31",
        "shares": 319381684.0
      },
      {
        "date": "2024-01-31",
        "shares": 316666538.0
      },
      {
        "date": "2024-04-30",
        "shares": 315234850.0
      },
      {
        "date": "2024-07-31",
        "shares": 312689080.0
      },
      {
        "date": "2024-10-31",
        "shares": 312766599.0
      },
      {
        "date": "2025-01-31",
        "shares": 312847257.0
      },
      {
        "date": "2025-04-30",
        "shares": 313417370.0
      },
      {
        "date": "2025-07-31",
        "shares": 312405579.0
      },
      {
        "date": "2025-10-31",
        "shares": 312290080.0
      },
      {
        "date": "2026-02-01",
        "shares": 361990335.0
      },
      {
        "date": "2026-04-30",
        "shares": 361190063.0
      },
      {
        "date": "2026-07-31",
        "shares": 354307379.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796818642.8449235,
    "_updated_label": "2026-12-09 21:17",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 2.97
      },
      {
        "endDate": "2025-12-31",
        "eps": 1.38
      },
      {
        "endDate": "2026-03-31",
        "eps": 4.49
      },
      {
        "endDate": "2026-06-30",
        "eps": 1.42
      },
      {
        "endDate": "2026-09-30",
        "eps": 5.19
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 2칸(Q 2025-12-31 eps, Q 2026-09-30 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 7,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 6,
        "a_rev": 7,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 7,
        "q_eps": 8,
        "q_rev": 12,
        "a_eps": 6,
        "a_rev": 7,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 7,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 6,
        "a_rev": 7,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "VST": {
    "annual": [
      {
        "period": "2018",
        "revenue": 9144000000,
        "netIncome": -54000000,
        "opIncome": 491000000,
        "eps": -0.11,
        "ocf": 1471000000,
        "capex": -530000000,
        "fcf": 941000000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 11809000000.0,
        "netIncome": 928000000.0,
        "opIncome": 1993000000.0,
        "eps": 1.86,
        "ocf": 2736000000.0,
        "capex": -713000000,
        "fcf": 2023000000,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 11443000000.0,
        "netIncome": 636000000.0,
        "opIncome": 1519000000.0,
        "eps": 1.3,
        "ocf": 3337000000.0,
        "capex": -1259000000.0,
        "fcf": 2078000000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 12077000000.0,
        "netIncome": -1295000000,
        "opIncome": -1515000000.0,
        "eps": -2.69,
        "ocf": -206000000.0,
        "capex": -1033000000.0,
        "fcf": -1239000000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 13728000000.0,
        "netIncome": -1377000000,
        "opIncome": -1177000000.0,
        "eps": -3.26,
        "ocf": 485000000,
        "capex": -1301000000,
        "fcf": -816000000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": -1560000000.0,
        "taxProvision": -350000000.0,
        "normalizedIncome": -1424880000.0,
        "unusualItems": 255000000.0,
        "unusualItemsExGoodwill": 255000000.0,
        "unusualTaxEffect": 57120000.0,
        "specialIncomeCharges": 5000000.0,
        "otherNonOperating": -112000000.0,
        "impairment": 74000000.0,
        "stockComp": 63000000.0
      },
      {
        "period": "2023",
        "revenue": 14779000000.0,
        "netIncome": 1343000000,
        "opIncome": 2661000000.0,
        "eps": 3.58,
        "ocf": 5453000000,
        "capex": -1676000000,
        "fcf": 3777000000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 2000000000.0,
        "taxProvision": 508000000.0,
        "normalizedIncome": 1465398000.0,
        "unusualItems": 37000000.0,
        "unusualItemsExGoodwill": 37000000.0,
        "unusualTaxEffect": 9398000.0,
        "specialIncomeCharges": 73000000.0,
        "otherNonOperating": -126000000.0,
        "impairment": 49000000.0,
        "stockComp": 77000000.0
      },
      {
        "period": "2024",
        "revenue": 17224000000.0,
        "netIncome": 2467000000,
        "opIncome": 4081000000,
        "eps": 7.0,
        "ocf": 4563000000,
        "capex": -2078000000,
        "fcf": 2485000000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 3467000000.0,
        "taxProvision": 655000000.0,
        "normalizedIncome": 2587632000.0,
        "unusualItems": 88000000.0,
        "unusualItemsExGoodwill": 88000000.0,
        "unusualTaxEffect": 16632000.0,
        "specialIncomeCharges": 35000000.0,
        "otherNonOperating": 192000000.0,
        "impairment": 0.0,
        "stockComp": 100000000.0
      },
      {
        "period": "2025",
        "revenue": 17738000000.0,
        "netIncome": 752000000,
        "opIncome": 1906000000,
        "eps": 2.18,
        "ocf": 4070000000,
        "capex": -2752000000,
        "fcf": 1318000000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1123000000.0,
        "taxProvision": 179000000.0,
        "normalizedIncome": 1091175000.0,
        "unusualItems": -175000000.0,
        "unusualItemsExGoodwill": -175000000.0,
        "unusualTaxEffect": -27825000.0,
        "specialIncomeCharges": -108000000.0,
        "otherNonOperating": 258000000.0,
        "impairment": 228000000.0,
        "stockComp": 113000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 3078000000.0,
        "netIncome": -222000000,
        "opIncome": 102000000.0,
        "endDate": "2023-12-31",
        "ocf": 881000000,
        "capex": -414000000,
        "fcf": 467000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 3054000000.0,
        "netIncome": -84000000,
        "opIncome": 86000000.0,
        "endDate": "2024-03-31",
        "eps": -0.24,
        "ocf": 312000000,
        "capex": -465000000,
        "fcf": -153000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 3845000000,
        "netIncome": 318000000,
        "opIncome": 808000000,
        "eps": 0.9,
        "endDate": "2024-06-30",
        "ocf": 1196000000,
        "capex": -498000000,
        "fcf": 698000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 6288000000,
        "netIncome": 1840000000,
        "opIncome": 2588000000,
        "eps": 5.25,
        "endDate": "2024-09-30",
        "ocf": 1702000000,
        "capex": -685000000,
        "fcf": 1017000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 4037000000.0,
        "netIncome": 393000000,
        "opIncome": 599000000.0,
        "endDate": "2024-12-31",
        "ocf": 1353000000,
        "capex": -430000000,
        "fcf": 923000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 3933000000.0,
        "netIncome": -317000000,
        "opIncome": -120000000,
        "endDate": "2025-03-31",
        "eps": -0.93,
        "ocf": 599000000,
        "capex": -768000000,
        "fcf": -169000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 4250000000.0,
        "netIncome": 280000000,
        "opIncome": 515000000,
        "endDate": "2025-06-30",
        "eps": 0.81,
        "ocf": 572000000,
        "capex": -690000000,
        "fcf": -118000000,
        "_fcfIsProxy": true,
        "specialIncomeCharges": 12000000.0,
        "impairment": 68000000.0
      },
      {
        "period": "Q3'25",
        "revenue": 4971000000.0,
        "netIncome": 604000000,
        "opIncome": 1037000000,
        "endDate": "2025-09-30",
        "eps": 1.75,
        "ocf": 1467000000,
        "capex": -458000000,
        "fcf": 1009000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 856000000.0,
        "taxProvision": 204000000.0,
        "normalizedIncome": 663425233.64486,
        "unusualItems": -15000000.0,
        "unusualItemsExGoodwill": -15000000.0,
        "unusualTaxEffect": -3574766.35514,
        "specialIncomeCharges": -5000000.0,
        "otherNonOperating": 101000000.0,
        "impairment": 5000000.0,
        "stockComp": 36000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 4584000000.0,
        "netIncome": 185000000,
        "opIncome": 474000000,
        "endDate": "2025-12-31",
        "ocf": 1432000000,
        "capex": -836000000,
        "fcf": 596000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 308000000.0,
        "taxProvision": 75000000.0,
        "normalizedIncome": 307136363.636364,
        "unusualItems": -98000000.0,
        "unusualItemsExGoodwill": -98000000.0,
        "unusualTaxEffect": -23863636.363636,
        "specialIncomeCharges": -115000000.0,
        "otherNonOperating": 61000000.0,
        "impairment": 155000000.0,
        "stockComp": 31000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 5640000000.0,
        "netIncome": 980000000,
        "opIncome": 1499000000,
        "endDate": "2026-03-31",
        "eps": 2.87,
        "ocf": 1199000000,
        "capex": -883000000,
        "fcf": 316000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1212000000.0,
        "taxProvision": 183000000.0,
        "normalizedIncome": 1015416000.0,
        "unusualItems": 16000000.0,
        "unusualItemsExGoodwill": 16000000.0,
        "unusualTaxEffect": 2416000.0,
        "otherNonOperating": -31000000.0,
        "stockComp": 32000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 4017000000.0,
        "netIncome": 258000000,
        "opIncome": 553000000,
        "endDate": "2026-06-30",
        "eps": 0.76,
        "ocf": 1023000000,
        "capex": -689000000,
        "fcf": 334000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 427000000.0,
        "taxProvision": 122000000.0,
        "normalizedIncome": 300002000.0,
        "unusualItems": 7000000.0,
        "unusualItemsExGoodwill": 7000000.0,
        "unusualTaxEffect": 2002000.0,
        "specialIncomeCharges": 16000000.0,
        "otherNonOperating": 131000000.0,
        "impairment": 0.0,
        "stockComp": 35000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 6347000000.0,
        "netIncome": 1092000000,
        "opIncome": 1706000000,
        "endDate": "2026-09-30",
        "eps": 3.23,
        "ocf": 2108000000,
        "capex": -747000000,
        "fcf": 1361000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1496000000.0,
        "taxProvision": 356000000.0,
        "normalizedIncome": 1285542000.0,
        "unusualItems": -191000000.0,
        "unusualItemsExGoodwill": -191000000.0,
        "unusualTaxEffect": -45458000.0,
        "specialIncomeCharges": -215000000.0,
        "otherNonOperating": -16000000.0,
        "impairment": 269000000.0,
        "stockComp": 29000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-23",
        "shares": 483716012.0
      },
      {
        "date": "2021-05-04",
        "shares": 482055018.0
      },
      {
        "date": "2021-08-03",
        "shares": 482518768.0
      },
      {
        "date": "2021-11-02",
        "shares": 482627520.0
      },
      {
        "date": "2022-02-22",
        "shares": 448803986.0
      },
      {
        "date": "2022-05-03",
        "shares": 431822253.0
      },
      {
        "date": "2022-08-02",
        "shares": 416348199.0
      },
      {
        "date": "2022-11-01",
        "shares": 397953513.0
      },
      {
        "date": "2023-02-23",
        "shares": 381453001.0
      },
      {
        "date": "2023-05-04",
        "shares": 373027363.0
      },
      {
        "date": "2023-08-04",
        "shares": 367570248.0
      },
      {
        "date": "2023-11-02",
        "shares": 357552337.0
      },
      {
        "date": "2024-02-23",
        "shares": 347885110.0
      },
      {
        "date": "2024-05-03",
        "shares": 347460001.0
      },
      {
        "date": "2024-08-05",
        "shares": 343561403.0
      },
      {
        "date": "2024-11-04",
        "shares": 340226219.0
      },
      {
        "date": "2025-02-24",
        "shares": 338963642.0
      },
      {
        "date": "2025-05-02",
        "shares": 339331954.0
      },
      {
        "date": "2025-08-01",
        "shares": 338820324.0
      },
      {
        "date": "2025-10-31",
        "shares": 338825490.0
      },
      {
        "date": "2026-02-18",
        "shares": 336954256.0
      },
      {
        "date": "2026-05-01",
        "shares": 337182468.0
      },
      {
        "date": "2026-08-03",
        "shares": 335635195.0
      },
      {
        "date": "2026-11-02",
        "shares": 339394683.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1797296288.5375755,
    "_updated_label": "2026-12-15 09:58",
    "_data_quality_version": 16,
    "_collection_status": "ok",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-06-30",
        "eps": 0.81
      },
      {
        "endDate": "2025-09-30",
        "eps": 1.75
      },
      {
        "endDate": "2026-03-31",
        "eps": 2.87
      },
      {
        "endDate": "2026-06-30",
        "eps": 0.76
      },
      {
        "endDate": "2026-09-30",
        "eps": 3.23
      }
    ],
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "ETN": {
    "annual": [
      {
        "period": "2018",
        "revenue": 21609000000,
        "netIncome": 2145000000,
        "opIncome": 3630000000,
        "eps": 4.91,
        "ocf": 2658000000,
        "capex": -565000000,
        "fcf": 2093000000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 21390000000.0,
        "netIncome": 2211000000,
        "opIncome": 3675000000,
        "eps": 5.25,
        "ocf": 3451000000.0,
        "capex": -587000000.0,
        "fcf": 2864000000.0,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 17858000000.0,
        "netIncome": 1410000000.0,
        "opIncome": null,
        "eps": 3.49,
        "ocf": 2944000000.0,
        "capex": -389000000.0,
        "fcf": 2555000000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 19628000000.0,
        "netIncome": 2144000000.0,
        "opIncome": null,
        "eps": 5.34,
        "ocf": 2163000000.0,
        "capex": -575000000.0,
        "fcf": 1588000000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true,
        "unusualItems": 617000000.0,
        "unusualItemsExGoodwill": 617000000.0,
        "specialIncomeCharges": 617000000.0
      },
      {
        "period": "2022",
        "revenue": 20752000000.0,
        "netIncome": 2462000000.0,
        "opIncome": 2995000000.0,
        "eps": 6.14,
        "ocf": 2533000000,
        "capex": -598000000.0,
        "fcf": 1935000000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 2911000000.0,
        "taxProvision": 445000000.0,
        "normalizedIncome": 2441672000.0,
        "unusualItems": 24000000.0,
        "unusualItemsExGoodwill": 24000000.0,
        "unusualTaxEffect": 3672000.0,
        "specialIncomeCharges": 24000000.0,
        "otherNonOperating": 36000000.0
      },
      {
        "period": "2023",
        "revenue": 23196000000.0,
        "netIncome": 3218000000.0,
        "opIncome": 3885000000.0,
        "eps": 8.02,
        "ocf": 3624000000,
        "capex": -757000000,
        "fcf": 2867000000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 3827000000.0,
        "taxProvision": 604000000.0,
        "normalizedIncome": 3218000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 93000000.0
      },
      {
        "period": "2024",
        "revenue": 24878000000.0,
        "netIncome": 3794000000.0,
        "opIncome": 4632000000.0,
        "eps": 9.5,
        "ocf": 4327000000,
        "capex": -808000000,
        "fcf": 3519000000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 4566000000.0,
        "taxProvision": 768000000.0,
        "normalizedIncome": 3794000000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 64000000.0
      },
      {
        "period": "2025",
        "revenue": 27448000000.0,
        "netIncome": 4087000000.0,
        "opIncome": 5209000000.0,
        "eps": 10.45,
        "ocf": 4472000000,
        "capex": -919000000,
        "fcf": 3553000000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 4932000000.0,
        "taxProvision": 841000000.0,
        "normalizedIncome": 4087000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -37000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 5967000000.0,
        "netIncome": 945000000.0,
        "opIncome": null,
        "endDate": "2023-12-31",
        "ocf": 1298000000,
        "capex": -243000000,
        "fcf": 1055000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 5943000000.0,
        "netIncome": 821000000.0,
        "opIncome": null,
        "endDate": "2024-03-31",
        "eps": 2.04,
        "ocf": 475000000,
        "capex": -183000000,
        "fcf": 292000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 6350000000.0,
        "netIncome": 993000000.0,
        "opIncome": null,
        "endDate": "2024-06-30",
        "eps": 2.48,
        "ocf": 946000000,
        "capex": -187000000,
        "fcf": 759000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 6345000000.0,
        "netIncome": 1009000000.0,
        "opIncome": null,
        "endDate": "2024-09-30",
        "eps": 2.53,
        "ocf": 1309000000,
        "capex": -183000000,
        "fcf": 1126000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 6240000000.0,
        "netIncome": 971000000.0,
        "opIncome": null,
        "endDate": "2024-12-31",
        "ocf": 1597000000,
        "capex": -255000000,
        "fcf": 1342000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 6377000000.0,
        "netIncome": 964000000.0,
        "opIncome": null,
        "endDate": "2025-03-31",
        "eps": 2.45,
        "ocf": 238000000,
        "capex": -147000000,
        "fcf": 91000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 7028000000,
        "netIncome": 982000000,
        "opIncome": 1256000000.0,
        "endDate": "2025-06-30",
        "eps": 2.51,
        "ocf": 918000000,
        "capex": -202000000,
        "fcf": 716000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1186000000.0,
        "taxProvision": 203000000.0,
        "normalizedIncome": 982000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 1000000.0
      },
      {
        "period": "Q3'25",
        "revenue": 6988000000,
        "netIncome": 1010000000.0,
        "opIncome": 1367000000.0,
        "endDate": "2025-09-30",
        "eps": 2.59,
        "ocf": 1351000000,
        "capex": -178000000,
        "fcf": 1173000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1275000000.0,
        "taxProvision": 264000000.0,
        "normalizedIncome": 1010000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -25000000.0
      },
      {
        "period": "Q4'25",
        "revenue": 7055000000.0,
        "netIncome": 1132000000.0,
        "opIncome": 1386000000.0,
        "endDate": "2025-12-31",
        "ocf": 1965000000,
        "capex": -392000000,
        "fcf": 1573000000,
        "_fcfIsProxy": true,
        "eps": 2.91,
        "pretaxIncome": 1295000000.0,
        "taxProvision": 161000000.0,
        "normalizedIncome": 1132000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -22000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 7451000000.0,
        "netIncome": 866000000.0,
        "opIncome": 1172000000.0,
        "endDate": "2026-03-31",
        "eps": 2.22,
        "ocf": 507000000,
        "capex": -193000000,
        "fcf": 314000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1107000000.0,
        "taxProvision": 240000000.0,
        "normalizedIncome": 866000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 41000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 8531000000.0,
        "netIncome": 821000000.0,
        "opIncome": null,
        "endDate": "2026-06-30",
        "eps": 2.11,
        "ocf": 1127000000,
        "capex": -253000000,
        "fcf": 874000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'26",
        "revenue": 8947000000.0,
        "netIncome": 1078000000.0,
        "opIncome": 1589000000.0,
        "endDate": "2026-09-30",
        "eps": 2.77,
        "ocf": 1309000000,
        "capex": -275000000,
        "fcf": 1034000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1370000000.0,
        "taxProvision": 291000000.0,
        "normalizedIncome": 1078000000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -20000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-31",
        "shares": 398100000.0
      },
      {
        "date": "2021-03-31",
        "shares": 398500000.0
      },
      {
        "date": "2021-06-30",
        "shares": 398600000.0
      },
      {
        "date": "2021-09-30",
        "shares": 398600000.0
      },
      {
        "date": "2022-01-31",
        "shares": 398800000.0
      },
      {
        "date": "2022-03-31",
        "shares": 399000000.0
      },
      {
        "date": "2022-06-30",
        "shares": 398300000.0
      },
      {
        "date": "2022-09-30",
        "shares": 397700000.0
      },
      {
        "date": "2023-01-31",
        "shares": 398000000.0
      },
      {
        "date": "2023-03-31",
        "shares": 398600000.0
      },
      {
        "date": "2023-06-30",
        "shares": 399000000.0
      },
      {
        "date": "2023-09-30",
        "shares": 399300000.0
      },
      {
        "date": "2024-01-31",
        "shares": 399500000.0
      },
      {
        "date": "2024-03-31",
        "shares": 399800000.0
      },
      {
        "date": "2024-06-30",
        "shares": 398100000.0
      },
      {
        "date": "2024-09-30",
        "shares": 395200000.0
      },
      {
        "date": "2025-01-31",
        "shares": 392000000.0
      },
      {
        "date": "2025-03-31",
        "shares": 391300000.0
      },
      {
        "date": "2025-06-30",
        "shares": 389300000.0
      },
      {
        "date": "2025-09-30",
        "shares": 388400000.0
      },
      {
        "date": "2026-01-31",
        "shares": 387900000.0
      },
      {
        "date": "2026-03-31",
        "shares": 388300000.0
      },
      {
        "date": "2026-06-30",
        "shares": 388400000.0
      },
      {
        "date": "2026-09-30",
        "shares": 388500000.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796934529.0540009,
    "_updated_label": "2026-12-11 05:28",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 2.59
      },
      {
        "endDate": "2025-12-31",
        "eps": 2.91
      },
      {
        "endDate": "2026-03-31",
        "eps": 2.22
      },
      {
        "endDate": "2026-06-30",
        "eps": 2.11
      },
      {
        "endDate": "2026-09-30",
        "eps": 2.77
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "PWR": {
    "annual": [
      {
        "period": "2018",
        "revenue": 11171423000.0,
        "netIncome": 293346000,
        "opIncome": 540269000.0,
        "eps": 1.9,
        "ocf": 358789000,
        "capex": -293595000,
        "fcf": 65194000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 12112153000.0,
        "netIncome": 402044000,
        "opIncome": 554874000.0,
        "eps": 2.73,
        "ocf": 526551000,
        "capex": -261762000,
        "fcf": 264789000,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 11202672000.0,
        "netIncome": 445596000.0,
        "opIncome": 611371000.0,
        "eps": 3.07,
        "ocf": 1115977000.0,
        "capex": -260052000.0,
        "fcf": 855925000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 12980213000.0,
        "netIncome": 485956000.0,
        "opIncome": 663521000.0,
        "eps": 3.34,
        "ocf": 582390000.0,
        "capex": -385852000.0,
        "fcf": 196538000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true,
        "impairment": 5743000.0
      },
      {
        "period": "2022",
        "revenue": 17073903000.0,
        "netIncome": 491189000,
        "opIncome": 872058000.0,
        "eps": 3.32,
        "ocf": 1130312000,
        "capex": -427630000,
        "fcf": 702682000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 703886000.0,
        "taxProvision": 192243000.0,
        "normalizedIncome": 504911830.397252,
        "unusualItems": -18879000.0,
        "unusualItemsExGoodwill": -18879000.0,
        "unusualTaxEffect": -5156169.602748,
        "specialIncomeCharges": -18879000.0,
        "otherNonOperating": -46415000.0,
        "impairment": 14457000.0,
        "restructuring": 4422000.0,
        "stockComp": 105600000.0
      },
      {
        "period": "2023",
        "revenue": 20882206000.0,
        "netIncome": 744689000,
        "opIncome": 1127976000.0,
        "eps": 5,
        "ocf": 1575952000,
        "capex": -434803000,
        "fcf": 1141149000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 969956000.0,
        "taxProvision": 219267000.0,
        "normalizedIncome": 749772246.407054,
        "unusualItems": -6568000.0,
        "unusualItemsExGoodwill": -6568000.0,
        "unusualTaxEffect": -1484753.592946,
        "specialIncomeCharges": -6568000.0,
        "otherNonOperating": 18063000.0,
        "impairment": 0.0,
        "restructuring": 6568000.0,
        "stockComp": 126762000.0
      },
      {
        "period": "2024",
        "revenue": 23672795000.0,
        "netIncome": 904824000,
        "opIncome": 1346468000.0,
        "eps": 6.03,
        "ocf": 2081196000,
        "capex": -604078000,
        "fcf": 1477118000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1212030000.0,
        "taxProvision": 284747000.0,
        "normalizedIncome": 910227960.0,
        "unusualItems": -7064000.0,
        "unusualItemsExGoodwill": -7064000.0,
        "unusualTaxEffect": -1660040.0,
        "specialIncomeCharges": -7064000.0,
        "otherNonOperating": 35845000.0,
        "impairment": 0.0,
        "restructuring": 7064000.0,
        "stockComp": 150526000.0
      },
      {
        "period": "2025",
        "revenue": 28479697000.0,
        "netIncome": 1028378000,
        "opIncome": 1611509000.0,
        "eps": 6.8,
        "ocf": 2229970000,
        "capex": -609154000,
        "fcf": 1620816000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1389505000.0,
        "taxProvision": 347588000.0,
        "normalizedIncome": 1051780250.0,
        "unusualItems": -31203000.0,
        "unusualItemsExGoodwill": -31203000.0,
        "unusualTaxEffect": -7800750.0,
        "specialIncomeCharges": -31203000.0,
        "otherNonOperating": 23739000.0,
        "restructuring": 31203000.0,
        "stockComp": 181947000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 5783948000.0,
        "netIncome": 210908000,
        "opIncome": 322514000.0,
        "endDate": "2023-12-31",
        "ocf": 1003538000,
        "capex": -109406000,
        "fcf": 894132000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 5031819000.0,
        "netIncome": 118360000,
        "opIncome": 155354000.0,
        "endDate": "2024-03-31",
        "eps": 0.79,
        "ocf": 237955000,
        "capex": -83139000,
        "fcf": 154816000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 5594387000.0,
        "netIncome": 188159000,
        "opIncome": 307230000.0,
        "endDate": "2024-06-30",
        "eps": 1.26,
        "ocf": 391312000,
        "capex": -161456000,
        "fcf": 229856000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 6493167000.0,
        "netIncome": 293185000,
        "opIncome": 431161000.0,
        "endDate": "2024-09-30",
        "eps": 1.95,
        "ocf": 739914000,
        "capex": -212498000,
        "fcf": 527416000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 6553422000.0,
        "netIncome": 305120000,
        "opIncome": 452723000.0,
        "endDate": "2024-12-31",
        "ocf": 712015000,
        "capex": -146985000,
        "fcf": 565030000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 6233334000.0,
        "netIncome": 144258000,
        "opIncome": 239081000.0,
        "endDate": "2025-03-31",
        "eps": 0.96,
        "ocf": 243198000,
        "capex": -132762000,
        "fcf": 110436000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 6773007000.0,
        "netIncome": 229250000,
        "opIncome": 370282000.0,
        "endDate": "2025-06-30",
        "eps": 1.52,
        "ocf": 295711000,
        "capex": -140349000,
        "fcf": 155362000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 7631408000.0,
        "netIncome": 339420000,
        "opIncome": 517217000.0,
        "endDate": "2025-09-30",
        "eps": 2.24,
        "ocf": 563496000,
        "capex": -142449000,
        "fcf": 421047000,
        "_fcfIsProxy": true,
        "pretaxIncome": 462444000.0,
        "taxProvision": 119605000.0,
        "normalizedIncome": 344463494.384185,
        "unusualItems": -6803000.0,
        "unusualItemsExGoodwill": -6803000.0,
        "unusualTaxEffect": -1759505.615815,
        "specialIncomeCharges": -6803000.0,
        "otherNonOperating": 13311000.0,
        "restructuring": 6803000.0,
        "stockComp": 46899000.0
      },
      {
        "period": "Q4'25",
        "revenue": 7841948000.0,
        "netIncome": 315450000,
        "opIncome": 484929000.0,
        "endDate": "2025-12-31",
        "ocf": 1127565000,
        "capex": -193594000,
        "fcf": 933971000,
        "_fcfIsProxy": true,
        "eps": 2.08,
        "pretaxIncome": 419589000.0,
        "taxProvision": 103003000.0,
        "normalizedIncome": 322874423.042549,
        "unusualItems": -9840000.0,
        "unusualItemsExGoodwill": -9840000.0,
        "unusualTaxEffect": -2415576.957451,
        "specialIncomeCharges": -9840000.0,
        "otherNonOperating": 6051000.0,
        "restructuring": 9840000.0,
        "stockComp": 52826000.0
      },
      {
        "period": "Q1'26",
        "revenue": 7874787000.0,
        "netIncome": 220625000,
        "opIncome": 338779000.0,
        "endDate": "2026-03-31",
        "eps": 1.45,
        "ocf": 391744000,
        "capex": -220093000,
        "fcf": 171651000,
        "_fcfIsProxy": true,
        "pretaxIncome": 256356000.0,
        "taxProvision": 24925000.0,
        "normalizedIncome": 229575536.0,
        "unusualItems": -9912000.0,
        "unusualItemsExGoodwill": -9912000.0,
        "unusualTaxEffect": -961464.0,
        "specialIncomeCharges": -9912000.0,
        "otherNonOperating": -12064000.0,
        "restructuring": 9912000.0,
        "stockComp": 62634000.0
      },
      {
        "period": "Q2'26",
        "revenue": 9556997000.0,
        "netIncome": 451381000,
        "opIncome": 694834000.0,
        "endDate": "2026-06-30",
        "eps": 2.96,
        "ocf": 1095444000,
        "capex": -230955000,
        "fcf": 864489000,
        "_fcfIsProxy": true,
        "pretaxIncome": 617163000.0,
        "taxProvision": 157584000.0,
        "normalizedIncome": 456213815.0,
        "unusualItems": -6487000.0,
        "unusualItemsExGoodwill": -6487000.0,
        "unusualTaxEffect": -1654185.0,
        "specialIncomeCharges": -6487000.0,
        "otherNonOperating": -7430000.0,
        "restructuring": 6487000.0,
        "stockComp": 63379000.0
      },
      {
        "period": "Q3'26",
        "revenue": 12014877000.0,
        "netIncome": 694859000,
        "opIncome": 1026547000.0,
        "endDate": "2026-09-30",
        "eps": 4.55,
        "ocf": 1453741000,
        "capex": -267957000,
        "fcf": 1185784000,
        "_fcfIsProxy": true,
        "pretaxIncome": 944566000.0,
        "taxProvision": 237655000.0,
        "normalizedIncome": 709671644.0,
        "unusualItems": -19803000.0,
        "unusualItemsExGoodwill": -19803000.0,
        "unusualTaxEffect": -4990356.0,
        "specialIncomeCharges": -19803000.0,
        "otherNonOperating": -7717000.0,
        "restructuring": 19803000.0,
        "stockComp": 67926000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-23",
        "shares": 138365007.0
      },
      {
        "date": "2021-05-04",
        "shares": 139346092.0
      },
      {
        "date": "2021-08-03",
        "shares": 139152345.0
      },
      {
        "date": "2021-11-02",
        "shares": 142499280.0
      },
      {
        "date": "2022-02-22",
        "shares": 142690314.0
      },
      {
        "date": "2022-05-02",
        "shares": 143709009.0
      },
      {
        "date": "2022-08-02",
        "shares": 143022957.0
      },
      {
        "date": "2022-11-01",
        "shares": 142901156.0
      },
      {
        "date": "2023-02-21",
        "shares": 144000522.0
      },
      {
        "date": "2023-05-02",
        "shares": 145175564.0
      },
      {
        "date": "2023-07-28",
        "shares": 145198975.0
      },
      {
        "date": "2023-10-27",
        "shares": 145284890.0
      },
      {
        "date": "2024-02-19",
        "shares": 145748976.0
      },
      {
        "date": "2024-04-29",
        "shares": 146388455.0
      },
      {
        "date": "2024-07-29",
        "shares": 147329779.0
      },
      {
        "date": "2024-10-28",
        "shares": 147611595.0
      },
      {
        "date": "2025-02-17",
        "shares": 148198321.0
      },
      {
        "date": "2025-04-28",
        "shares": 148198715.0
      },
      {
        "date": "2025-07-28",
        "shares": 149005943.0
      },
      {
        "date": "2025-10-27",
        "shares": 149115887.0
      },
      {
        "date": "2026-02-16",
        "shares": 149619428.0
      },
      {
        "date": "2026-04-27",
        "shares": 150060149.0
      },
      {
        "date": "2026-07-27",
        "shares": 150343393.0
      },
      {
        "date": "2026-10-26",
        "shares": 150677145.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796918699.7492595,
    "_updated_label": "2026-12-11 01:05",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 2.24
      },
      {
        "endDate": "2025-12-31",
        "eps": 2.08
      },
      {
        "endDate": "2026-03-31",
        "eps": 1.45
      },
      {
        "endDate": "2026-06-30",
        "eps": 2.96
      },
      {
        "endDate": "2026-09-30",
        "eps": 4.55
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "HUBB": {
    "annual": [
      {
        "period": "2018",
        "revenue": 4481700000,
        "netIncome": 358900000,
        "opIncome": 556900000,
        "eps": 6.54,
        "ocf": 517100000,
        "capex": -96200000,
        "fcf": 420900000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 3946600000,
        "netIncome": 399500000,
        "opIncome": 526700000,
        "eps": 7.31,
        "ocf": 591600000,
        "capex": -86700000,
        "fcf": 504900000,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 3682500000,
        "netIncome": 350000000,
        "opIncome": 494500000,
        "eps": 6.43,
        "ocf": 648000000.0,
        "capex": -82800000,
        "fcf": 565200000,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 4194100000.0,
        "netIncome": 398300000,
        "opIncome": 532300000.0,
        "eps": 7.28,
        "ocf": 513700000.0,
        "capex": -90200000.0,
        "fcf": 423500000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 4947900000.0,
        "netIncome": 544500000,
        "opIncome": 709100000.0,
        "eps": 10.07,
        "ocf": 636200000,
        "capex": -129300000.0,
        "fcf": 453900000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 657000000.0,
        "taxProvision": 140200000.0,
        "normalizedIncome": 511300000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -2500000.0,
        "stockComp": 24500000.0
      },
      {
        "period": "2023",
        "revenue": 5372900000.0,
        "netIncome": 749600000,
        "opIncome": 1027400000,
        "eps": 13.89,
        "ocf": 880800000,
        "capex": -165700000.0,
        "fcf": 715100000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 972200000.0,
        "taxProvision": 214600000.0,
        "normalizedIncome": 751400000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -18500000.0,
        "stockComp": 26500000.0
      },
      {
        "period": "2024",
        "revenue": 5628500000.0,
        "netIncome": 777500000,
        "opIncome": 1093100000,
        "eps": 14.39,
        "ocf": 991200000,
        "capex": -180400000.0,
        "fcf": 810800000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1006800000.0,
        "taxProvision": 222100000.0,
        "normalizedIncome": 783128700.0,
        "unusualItems": -5300000.0,
        "unusualItemsExGoodwill": -5300000.0,
        "unusualTaxEffect": -1171300.0,
        "specialIncomeCharges": -5300000.0,
        "otherNonOperating": -7200000.0,
        "stockComp": 30600000.0
      },
      {
        "period": "2025",
        "revenue": 5844600000.0,
        "netIncome": 885600000,
        "opIncome": 1208800000.0,
        "eps": 16.54,
        "ocf": 1029800000,
        "capex": -155100000.0,
        "fcf": 874700000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1119100000.0,
        "taxProvision": 227200000.0,
        "normalizedIncome": 887418800.0,
        "unusualItems": -400000.0,
        "unusualItemsExGoodwill": -400000.0,
        "unusualTaxEffect": -81200.0,
        "specialIncomeCharges": -400000.0,
        "otherNonOperating": -25200000.0,
        "stockComp": 33000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 1345800000.0,
        "netIncome": 162200000,
        "opIncome": 214500000,
        "endDate": "2023-12-31",
        "ocf": 345500000,
        "capex": -61900000,
        "fcf": 283600000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 1399100000.0,
        "netIncome": 147500000,
        "opIncome": 228500000.0,
        "endDate": "2024-03-31",
        "eps": 2.73,
        "ocf": 92200000,
        "capex": -40300000,
        "fcf": 51900000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 1452500000.0,
        "netIncome": 217100000,
        "opIncome": 306300000,
        "endDate": "2024-06-30",
        "eps": 4.01,
        "ocf": 239600000,
        "capex": -33900000,
        "fcf": 205700000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 1442600000.0,
        "netIncome": 225800000,
        "opIncome": 312700000,
        "endDate": "2024-09-30",
        "eps": 4.18,
        "ocf": 227000000,
        "capex": -38200000,
        "fcf": 188800000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 1334300000.0,
        "netIncome": 197800000,
        "opIncome": 259700000,
        "endDate": "2024-12-31",
        "ocf": 432400000,
        "capex": -68000000,
        "fcf": 364400000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 1365200000.0,
        "netIncome": 162900000,
        "opIncome": 230400000,
        "endDate": "2025-03-31",
        "eps": 3.03,
        "ocf": 37400000,
        "capex": -26000000,
        "fcf": 11400000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 1484300000.0,
        "netIncome": 243800000,
        "opIncome": 336300000,
        "endDate": "2025-06-30",
        "eps": 4.56,
        "ocf": 260600000,
        "capex": -39900000,
        "fcf": 220700000,
        "_fcfIsProxy": true,
        "unusualItems": -400000.0,
        "unusualItemsExGoodwill": -400000.0,
        "specialIncomeCharges": -400000.0
      },
      {
        "period": "Q3'25",
        "revenue": 1502400000.0,
        "netIncome": 255100000,
        "opIncome": 330600000.0,
        "endDate": "2025-09-30",
        "eps": 4.77,
        "ocf": 284300000,
        "capex": -30500000,
        "fcf": 253800000,
        "_fcfIsProxy": true,
        "pretaxIncome": 311100000.0,
        "taxProvision": 54400000.0,
        "normalizedIncome": 255500000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -5900000.0,
        "stockComp": 6300000.0
      },
      {
        "period": "Q4'25",
        "revenue": 1492700000.0,
        "netIncome": 223800000,
        "opIncome": 311500000.0,
        "endDate": "2025-12-31",
        "ocf": 447500000,
        "capex": -58700000,
        "fcf": 388800000,
        "_fcfIsProxy": true,
        "eps": 4.19,
        "pretaxIncome": 281500000.0,
        "taxProvision": 56300000.0,
        "normalizedIncome": 224200000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -7800000.0,
        "stockComp": 6000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 1516700000.0,
        "netIncome": 181600000,
        "opIncome": 263800000.0,
        "endDate": "2026-03-31",
        "eps": 3.41,
        "ocf": 86600000,
        "capex": -40600000,
        "fcf": 46000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 236400000.0,
        "taxProvision": 53400000.0,
        "normalizedIncome": 181800000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": -5400000.0,
        "stockComp": 14400000.0
      },
      {
        "period": "Q2'26",
        "revenue": 1711800000.0,
        "netIncome": 240100000,
        "opIncome": 348600000.0,
        "endDate": "2026-06-30",
        "eps": 4.52,
        "ocf": 249800000,
        "capex": -37000000,
        "fcf": 212800000,
        "_fcfIsProxy": true,
        "pretaxIncome": 303700000.0,
        "taxProvision": 61500000.0,
        "normalizedIncome": 240400000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -5800000.0,
        "stockComp": 7500000.0
      },
      {
        "period": "Q3'26",
        "revenue": 1872500000.0,
        "netIncome": 262100000,
        "opIncome": 408700000.0,
        "endDate": "2026-09-30",
        "eps": 4.94,
        "ocf": 322600000,
        "capex": -42200000,
        "fcf": 280400000,
        "_fcfIsProxy": true,
        "pretaxIncome": 345300000.0,
        "taxProvision": 80700000.0,
        "normalizedIncome": 262500000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -5400000.0,
        "stockComp": 8100000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-09",
        "shares": 54296993.0
      },
      {
        "date": "2021-04-26",
        "shares": 54316306.0
      },
      {
        "date": "2021-07-26",
        "shares": 54380483.0
      },
      {
        "date": "2021-10-22",
        "shares": 54410883.0
      },
      {
        "date": "2022-02-08",
        "shares": 54409067.0
      },
      {
        "date": "2022-04-22",
        "shares": 53661255.0
      },
      {
        "date": "2022-07-22",
        "shares": 53677757.0
      },
      {
        "date": "2022-10-21",
        "shares": 53705829.0
      },
      {
        "date": "2023-02-03",
        "shares": 53600592.0
      },
      {
        "date": "2023-04-27",
        "shares": 53588548.0
      },
      {
        "date": "2023-07-19",
        "shares": 53631016.0
      },
      {
        "date": "2023-10-25",
        "shares": 53622050.0
      },
      {
        "date": "2024-02-01",
        "shares": 53626956.0
      },
      {
        "date": "2024-04-25",
        "shares": 53685997.0
      },
      {
        "date": "2024-07-25",
        "shares": 53680930.0
      },
      {
        "date": "2024-10-24",
        "shares": 53670549.0
      },
      {
        "date": "2025-02-06",
        "shares": 53667674.0
      },
      {
        "date": "2025-04-28",
        "shares": 53372595.0
      },
      {
        "date": "2025-07-24",
        "shares": 53140009.0
      },
      {
        "date": "2025-10-23",
        "shares": 53144752.0
      },
      {
        "date": "2026-02-05",
        "shares": 53161602.0
      },
      {
        "date": "2026-04-27",
        "shares": 52841777.0
      },
      {
        "date": "2026-07-23",
        "shares": 52832571.0
      },
      {
        "date": "2026-10-22",
        "shares": 52835035.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796832736.9648602,
    "_updated_label": "2026-12-10 01:12",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 4.77
      },
      {
        "endDate": "2025-12-31",
        "eps": 4.19
      },
      {
        "endDate": "2026-03-31",
        "eps": 3.41
      },
      {
        "endDate": "2026-06-30",
        "eps": 4.52
      },
      {
        "endDate": "2026-09-30",
        "eps": 4.94
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "VRT": {
    "annual": [
      {
        "period": "2018",
        "revenue": 4285600000,
        "netIncome": -314000000,
        "opIncome": null,
        "eps": -2.65,
        "ocf": -221900000,
        "capex": -64600000,
        "fcf": -286500000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 4431200000,
        "netIncome": -140800000,
        "opIncome": 206100000,
        "eps": -1.19,
        "ocf": 57500000,
        "capex": -47600000,
        "fcf": 9900000,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 4370600000.0,
        "netIncome": -327300000,
        "opIncome": 213500000,
        "eps": -1.07,
        "ocf": 208900000.0,
        "capex": -44400000.0,
        "fcf": 164500000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 4998100000.0,
        "netIncome": 119600000.0,
        "opIncome": 259900000.0,
        "eps": 0.33,
        "ocf": 210900000.0,
        "capex": -73400000.0,
        "fcf": 137500000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true,
        "otherNonOperating": 59200000.0,
        "impairment": 8700000.0
      },
      {
        "period": "2022",
        "revenue": 5691500000.0,
        "netIncome": 76600000.0,
        "opIncome": 223400000.0,
        "eps": -0.04,
        "ocf": -152800000,
        "capex": -100000000.0,
        "fcf": -263800000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 167000000.0,
        "taxProvision": 90400000.0,
        "normalizedIncome": 12425650.0,
        "unusualItems": 86500000.0,
        "unusualItemsExGoodwill": 86500000.0,
        "unusualTaxEffect": 22325650.0,
        "specialIncomeCharges": -700000.0,
        "impairment": 0.0,
        "restructuring": 700000.0,
        "stockComp": 24700000.0
      },
      {
        "period": "2023",
        "revenue": 6863200000.0,
        "netIncome": 460200000.0,
        "opIncome": 872200000.0,
        "eps": 1.19,
        "ocf": 900500000,
        "capex": -127900000.0,
        "fcf": 765900000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 533700000.0,
        "taxProvision": 73500000.0,
        "normalizedIncome": 635186000.0,
        "unusualItems": -203000000.0,
        "unusualItemsExGoodwill": -203000000.0,
        "unusualTaxEffect": -28014000.0,
        "specialIncomeCharges": -29100000.0,
        "impairment": 0.0,
        "restructuring": 28600000.0,
        "stockComp": 25000000.0
      },
      {
        "period": "2024",
        "revenue": 8011800000.0,
        "netIncome": 495800000.0,
        "opIncome": 1367400000.0,
        "eps": 1.28,
        "ocf": 1319300000,
        "capex": -167000000.0,
        "fcf": 1135200000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 765400000.0,
        "taxProvision": 269600000.0,
        "normalizedIncome": 797897600.0,
        "unusualItems": -466200000.0,
        "unusualItemsExGoodwill": -466200000.0,
        "unusualTaxEffect": -164102400.0,
        "specialIncomeCharges": -7700000.0,
        "restructuring": 5300000.0,
        "stockComp": 34600000.0
      },
      {
        "period": "2025",
        "revenue": 10229900000.0,
        "netIncome": 1332800000.0,
        "opIncome": 1829700000.0,
        "eps": 3.41,
        "ocf": 2113800000,
        "capex": -220000000.0,
        "fcf": 1887400000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1741900000.0,
        "taxProvision": 409100000.0,
        "normalizedIncome": 1384973000.0,
        "unusualItems": -68200000.0,
        "unusualItemsExGoodwill": -68200000.0,
        "unusualTaxEffect": -16027000.0,
        "specialIncomeCharges": -56200000.0,
        "restructuring": 54500000.0,
        "stockComp": 45900000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 1865400000.0,
        "netIncome": 232600000.0,
        "opIncome": 285200000.0,
        "endDate": "2023-12-31",
        "ocf": 356200000,
        "capex": -47800000,
        "fcf": 308400000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 1639100000.0,
        "netIncome": -5900000.0,
        "opIncome": 202600000.0,
        "endDate": "2024-03-31",
        "eps": -0.02,
        "ocf": 137500000,
        "capex": -35800000,
        "fcf": 101700000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 1952800000.0,
        "netIncome": 178100000.0,
        "opIncome": 336000000.0,
        "endDate": "2024-06-30",
        "eps": 0.46,
        "ocf": 381500000,
        "capex": -34100000,
        "fcf": 347400000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 2073500000.0,
        "netIncome": 176600000.0,
        "opIncome": 371600000.0,
        "endDate": "2024-09-30",
        "eps": 0.46,
        "ocf": 375100000,
        "capex": -36400000,
        "fcf": 338700000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 2346400000.0,
        "netIncome": 147000000.0,
        "opIncome": 457200000.0,
        "endDate": "2024-12-31",
        "ocf": 425200000,
        "capex": -60700000,
        "fcf": 364500000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 2036000000.0,
        "netIncome": 164500000.0,
        "opIncome": 290700000.0,
        "endDate": "2025-03-31",
        "eps": 0.42,
        "ocf": 303300000,
        "capex": -36500000,
        "fcf": 266800000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 2638100000.0,
        "netIncome": 324200000.0,
        "opIncome": 442400000.0,
        "endDate": "2025-06-30",
        "eps": 0.83,
        "ocf": 322900000,
        "capex": -45000000,
        "fcf": 277900000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 2675800000.0,
        "netIncome": 398500000.0,
        "opIncome": 516700000.0,
        "endDate": "2025-09-30",
        "eps": 1.02,
        "ocf": 482700000,
        "capex": -45200000,
        "fcf": 437500000,
        "_fcfIsProxy": true,
        "pretaxIncome": 492200000.0,
        "taxProvision": 93700000.0,
        "normalizedIncome": 425460686.712718,
        "unusualItems": -33300000.0,
        "unusualItemsExGoodwill": -33300000.0,
        "unusualTaxEffect": -6339313.287282,
        "specialIncomeCharges": -32400000.0,
        "restructuring": 30700000.0,
        "stockComp": 14200000.0
      },
      {
        "period": "Q4'25",
        "revenue": 2880000000.0,
        "netIncome": 445600000.0,
        "opIncome": 579900000.0,
        "endDate": "2025-12-31",
        "ocf": 1004900000,
        "capex": -93300000,
        "fcf": 911600000,
        "_fcfIsProxy": true,
        "eps": 1.14,
        "pretaxIncome": 563200000.0,
        "taxProvision": 117600000.0,
        "normalizedIncome": 466962215.909091,
        "unusualItems": -27000000.0,
        "unusualItemsExGoodwill": -27000000.0,
        "unusualTaxEffect": -5637784.090909,
        "specialIncomeCharges": -20800000.0,
        "restructuring": 20800000.0,
        "stockComp": 7200000.0
      },
      {
        "period": "Q1'26",
        "revenue": 2649500000.0,
        "netIncome": 390100000.0,
        "opIncome": 440100000.0,
        "endDate": "2026-03-31",
        "eps": 0.99,
        "ocf": 766800000,
        "capex": -112600000,
        "fcf": 654200000,
        "_fcfIsProxy": true,
        "pretaxIncome": 438300000.0,
        "taxProvision": 48200000.0,
        "normalizedIncome": 389833000.0,
        "unusualItems": 300000.0,
        "unusualItemsExGoodwill": 300000.0,
        "unusualTaxEffect": 33000.0,
        "specialIncomeCharges": -1300000.0,
        "restructuring": -4900000.0,
        "stockComp": 17000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 3274300000.0,
        "netIncome": 497800000.0,
        "opIncome": 637900000.0,
        "endDate": "2026-06-30",
        "eps": 1.27,
        "ocf": 1099800000,
        "capex": -173300000,
        "fcf": 926500000,
        "_fcfIsProxy": true,
        "pretaxIncome": 620000000.0,
        "taxProvision": 122200000.0,
        "normalizedIncome": 497800000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 3900000.0,
        "otherNonOperating": -500000.0,
        "restructuring": -3900000.0,
        "stockComp": 13800000.0
      },
      {
        "period": "Q3'26",
        "revenue": 4312800000.0,
        "netIncome": 764500000.0,
        "opIncome": 983800000.0,
        "endDate": "2026-09-30",
        "eps": 1.95,
        "ocf": 794000000,
        "capex": -139100000,
        "fcf": 654900000,
        "_fcfIsProxy": true,
        "pretaxIncome": 994800000.0,
        "taxProvision": 230300000.0,
        "normalizedIncome": 770106400.0,
        "unusualItems": -7300000.0,
        "unusualItemsExGoodwill": -7300000.0,
        "unusualTaxEffect": -1693600.0,
        "specialIncomeCharges": -200000.0,
        "otherNonOperating": 17400000.0,
        "restructuring": 200000.0,
        "stockComp": 19700000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-04-23",
        "shares": 352205415.0
      },
      {
        "date": "2021-04-30",
        "shares": 352206525.0
      },
      {
        "date": "2021-07-30",
        "shares": 352427840.0
      },
      {
        "date": "2021-10-29",
        "shares": 352591505.0
      },
      {
        "date": "2022-02-22",
        "shares": 375991964.0
      },
      {
        "date": "2022-04-29",
        "shares": 376686144.0
      },
      {
        "date": "2022-07-29",
        "shares": 377038078.0
      },
      {
        "date": "2022-10-28",
        "shares": 377295546.0
      },
      {
        "date": "2023-02-17",
        "shares": 377640813.0
      },
      {
        "date": "2023-04-24",
        "shares": 379736270.0
      },
      {
        "date": "2023-07-31",
        "shares": 380527755.0
      },
      {
        "date": "2023-10-23",
        "shares": 381441500.0
      },
      {
        "date": "2024-02-16",
        "shares": 381970469.0
      },
      {
        "date": "2024-04-22",
        "shares": 374344987.0
      },
      {
        "date": "2024-07-22",
        "shares": 375147755.0
      },
      {
        "date": "2024-10-21",
        "shares": 375335992.0
      },
      {
        "date": "2025-02-10",
        "shares": 380775581.0
      },
      {
        "date": "2025-04-21",
        "shares": 381105178.0
      },
      {
        "date": "2025-07-28",
        "shares": 381866664.0
      },
      {
        "date": "2025-10-20",
        "shares": 382338313.0
      },
      {
        "date": "2026-02-09",
        "shares": 382598464.0
      },
      {
        "date": "2026-04-20",
        "shares": 384108816.0
      },
      {
        "date": "2026-07-27",
        "shares": 384988173.0
      },
      {
        "date": "2026-10-26",
        "shares": 385060421.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796904580.0586398,
    "_updated_label": "2026-12-10 21:10",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 1.02
      },
      {
        "endDate": "2025-12-31",
        "eps": 1.14
      },
      {
        "endDate": "2026-03-31",
        "eps": 0.99
      },
      {
        "endDate": "2026-06-30",
        "eps": 1.27
      },
      {
        "endDate": "2026-09-30",
        "eps": 1.95
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "STX": {
    "annual": [
      {
        "period": "2019",
        "revenue": 10390000000,
        "netIncome": 2012000000,
        "opIncome": 1487000000,
        "eps": 7.06,
        "ocf": 1761000000,
        "capex": -602000000,
        "fcf": 1159000000,
        "endDate": "2019-06-28",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 10509000000.0,
        "netIncome": 1004000000.0,
        "opIncome": 1300000000,
        "eps": 3.79,
        "ocf": 1714000000,
        "capex": -585000000,
        "fcf": 1129000000,
        "endDate": "2020-07-03",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 10681000000.0,
        "netIncome": 1314000000.0,
        "opIncome": 1492000000.0,
        "eps": 5.36,
        "ocf": 1626000000.0,
        "capex": -498000000.0,
        "fcf": 1128000000.0,
        "endDate": "2021-07-02",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 11661000000.0,
        "netIncome": 1649000000.0,
        "opIncome": 1955000000.0,
        "eps": 7.36,
        "ocf": 1657000000.0,
        "capex": -381000000.0,
        "fcf": 1276000000.0,
        "endDate": "2022-07-01",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 7384000000.0,
        "netIncome": -529000000.0,
        "opIncome": -342000000,
        "eps": -2.56,
        "ocf": 942000000,
        "capex": -316000000,
        "fcf": 626000000.0,
        "endDate": "2023-06-30",
        "_fcfIsProxy": false,
        "pretaxIncome": -496000000.0,
        "taxProvision": 33000000.0,
        "normalizedIncome": -371632400.0,
        "unusualItems": -212000000.0,
        "unusualItemsExGoodwill": -212000000.0,
        "unusualTaxEffect": -54632400.0,
        "specialIncomeCharges": -212000000.0,
        "otherNonOperating": -41000000.0,
        "restructuring": 102000000.0,
        "stockComp": 115000000.0
      },
      {
        "period": "2024",
        "revenue": 6551000000.0,
        "netIncome": 335000000.0,
        "opIncome": 452000000,
        "eps": 1.58,
        "ocf": 918000000,
        "capex": -254000000,
        "fcf": 664000000.0,
        "endDate": "2024-06-28",
        "_fcfIsProxy": false,
        "pretaxIncome": 445000000.0,
        "taxProvision": 110000000.0,
        "normalizedIncome": 20325842.696629,
        "unusualItems": 418000000.0,
        "unusualItemsExGoodwill": 418000000.0,
        "unusualTaxEffect": 103325842.696629,
        "specialIncomeCharges": 314000000.0,
        "otherNonOperating": -78000000.0,
        "restructuring": -30000000.0,
        "stockComp": 127000000.0
      },
      {
        "period": "2025",
        "revenue": 9097000000.0,
        "netIncome": 1469000000.0,
        "opIncome": 1890000000,
        "eps": 6.77,
        "ocf": 1083000000,
        "capex": -265000000,
        "fcf": 818000000.0,
        "endDate": "2025-06-27",
        "_fcfIsProxy": false,
        "pretaxIncome": 1513000000.0,
        "taxProvision": 44000000.0,
        "normalizedIncome": 1492302048.909451,
        "unusualItems": -24000000.0,
        "unusualItemsExGoodwill": -24000000.0,
        "unusualTaxEffect": -697951.090549,
        "specialIncomeCharges": -24000000.0,
        "otherNonOperating": -82000000.0,
        "restructuring": 25000000.0,
        "stockComp": 200000000.0
      },
      {
        "period": "2026",
        "revenue": 12195000000.0,
        "netIncome": 3184000000.0,
        "opIncome": 4094000000,
        "eps": 13.9,
        "ocf": 3674000000,
        "capex": -569000000,
        "fcf": 3105000000.0,
        "endDate": "2026-07-03",
        "_fcfIsProxy": false,
        "pretaxIncome": 3690000000.0,
        "taxProvision": 506000000.0,
        "normalizedIncome": 3428144100.0,
        "unusualItems": -283000000.0,
        "unusualItemsExGoodwill": -283000000.0,
        "unusualTaxEffect": -38855900.0,
        "specialIncomeCharges": -283000000.0,
        "otherNonOperating": 1000000.0,
        "restructuring": 27000000.0,
        "stockComp": 213000000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 1555000000.0,
        "netIncome": -19000000.0,
        "opIncome": 124000000,
        "endDate": "2023-12-29",
        "eps": -0.09,
        "ocf": 169000000,
        "capex": -70000000,
        "fcf": 99000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 1655000000.0,
        "netIncome": 25000000.0,
        "opIncome": 143000000,
        "endDate": "2024-03-29",
        "eps": 0.12,
        "ocf": 188000000,
        "capex": -60000000,
        "fcf": 128000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 1887000000.0,
        "netIncome": 513000000.0,
        "opIncome": 314000000,
        "endDate": "2024-06-28",
        "ocf": 434000000,
        "capex": -54000000,
        "fcf": 380000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 2168000000.0,
        "netIncome": 305000000.0,
        "opIncome": 403000000,
        "endDate": "2024-09-27",
        "eps": 1.41,
        "ocf": 95000000,
        "capex": -68000000,
        "fcf": 27000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 2325000000.0,
        "netIncome": 336000000.0,
        "opIncome": 488000000,
        "endDate": "2024-12-27",
        "eps": 1.55,
        "ocf": 221000000,
        "capex": -71000000,
        "fcf": 150000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 2160000000.0,
        "netIncome": 340000000.0,
        "opIncome": 431000000,
        "endDate": "2025-03-28",
        "eps": 1.57,
        "ocf": 259000000,
        "capex": -43000000,
        "fcf": 216000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 2444000000,
        "netIncome": 488000000,
        "opIncome": 568000000,
        "endDate": "2025-06-27",
        "ocf": 508000000,
        "capex": -83000000,
        "fcf": 425000000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'25",
        "revenue": 2629000000.0,
        "netIncome": 549000000.0,
        "opIncome": 694000000,
        "endDate": "2025-10-03",
        "eps": 2.43,
        "ocf": 532000000,
        "capex": -105000000,
        "fcf": 427000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 614000000.0,
        "taxProvision": 65000000.0,
        "normalizedIncome": 565988599.348534,
        "unusualItems": -19000000.0,
        "unusualItemsExGoodwill": -19000000.0,
        "unusualTaxEffect": -2011400.651466,
        "specialIncomeCharges": -19000000.0,
        "otherNonOperating": -1000000.0,
        "restructuring": 13000000.0,
        "stockComp": 52000000.0
      },
      {
        "period": "Q1'26",
        "revenue": 2825000000.0,
        "netIncome": 593000000.0,
        "opIncome": 843000000,
        "endDate": "2026-01-02",
        "eps": 2.6,
        "ocf": 723000000,
        "capex": -116000000,
        "fcf": 607000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 707000000.0,
        "taxProvision": 114000000.0,
        "normalizedIncome": 650874115.983027,
        "unusualItems": -69000000.0,
        "unusualItemsExGoodwill": -69000000.0,
        "unusualTaxEffect": -11125884.016973,
        "specialIncomeCharges": -69000000.0,
        "otherNonOperating": -5000000.0,
        "restructuring": 3000000.0,
        "stockComp": 53000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 3112000000.0,
        "netIncome": 748000000.0,
        "opIncome": 998000000,
        "endDate": "2026-04-03",
        "eps": 3.27,
        "ocf": 1114000000,
        "capex": -161000000,
        "fcf": 953000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 864000000.0,
        "taxProvision": 116000000.0,
        "normalizedIncome": 904699074.074074,
        "unusualItems": -181000000.0,
        "unusualItemsExGoodwill": -181000000.0,
        "unusualTaxEffect": -24300925.925926,
        "specialIncomeCharges": -181000000.0,
        "otherNonOperating": -3000000.0,
        "restructuring": 7000000.0,
        "stockComp": 54000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 3629000000.0,
        "netIncome": 1294000000.0,
        "opIncome": 1559000000,
        "endDate": "2026-07-03",
        "ocf": 1305000000,
        "capex": -187000000,
        "fcf": 1118000000,
        "_fcfIsProxy": true,
        "eps": 5.580251,
        "pretaxIncome": 1505000000.0,
        "taxProvision": 211000000.0,
        "normalizedIncome": 1306037209.302326,
        "unusualItems": -14000000.0,
        "unusualItemsExGoodwill": -14000000.0,
        "unusualTaxEffect": -1962790.697674,
        "specialIncomeCharges": -14000000.0,
        "otherNonOperating": 10000000.0,
        "restructuring": 4000000.0,
        "stockComp": 54000000.0
      },
      {
        "period": "Q4'26",
        "revenue": 4233000000,
        "netIncome": 1761000000,
        "opIncome": 2064000000,
        "eps": 7.59,
        "endDate": "2026-10-02",
        "ocf": 1690000000,
        "capex": -211000000,
        "fcf": 1479000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 1982000000.0,
        "taxProvision": 221000000.0,
        "normalizedIncome": 1803647830.474268,
        "unusualItems": -48000000.0,
        "unusualItemsExGoodwill": -48000000.0,
        "unusualTaxEffect": -5352169.525732,
        "specialIncomeCharges": -48000000.0,
        "otherNonOperating": -4000000.0,
        "restructuring": 4000000.0,
        "stockComp": 63000000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-25",
        "shares": 236682057.0
      },
      {
        "date": "2021-04-26",
        "shares": 228873365.0
      },
      {
        "date": "2021-08-02",
        "shares": 227603061.0
      },
      {
        "date": "2021-10-25",
        "shares": 222635945.0
      },
      {
        "date": "2022-01-24",
        "shares": 218898339.0
      },
      {
        "date": "2022-04-25",
        "shares": 214843969.0
      },
      {
        "date": "2022-08-01",
        "shares": 208755418.0
      },
      {
        "date": "2022-10-24",
        "shares": 206454363.0
      },
      {
        "date": "2023-01-23",
        "shares": 206483864.0
      },
      {
        "date": "2023-04-24",
        "shares": 207082374.0
      },
      {
        "date": "2023-07-31",
        "shares": 207393242.0
      },
      {
        "date": "2023-10-23",
        "shares": 209183986.0
      },
      {
        "date": "2024-01-22",
        "shares": 209510729.0
      },
      {
        "date": "2024-04-22",
        "shares": 209988542.0
      },
      {
        "date": "2024-07-30",
        "shares": 210195239.0
      },
      {
        "date": "2024-10-23",
        "shares": 211529509.0
      },
      {
        "date": "2025-01-22",
        "shares": 211707393.0
      },
      {
        "date": "2025-04-29",
        "shares": 212217463.0
      },
      {
        "date": "2025-07-29",
        "shares": 212677178.0
      },
      {
        "date": "2025-10-28",
        "shares": 213558113.0
      },
      {
        "date": "2026-01-27",
        "shares": 218073067.0
      },
      {
        "date": "2026-04-27",
        "shares": 224228992.0
      },
      {
        "date": "2026-07-31",
        "shares": 226644518.0
      },
      {
        "date": "2026-10-26",
        "shares": 229561109.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796940899.3972995,
    "_updated_label": "2026-12-11 07:15",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 2.430109
      },
      {
        "endDate": "2025-12-31",
        "eps": 2.600117
      },
      {
        "endDate": "2026-03-31",
        "eps": 3.270147
      },
      {
        "endDate": "2026-06-30",
        "eps": 5.580251
      },
      {
        "endDate": "2026-09-30",
        "eps": 7.59
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-07-03 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-02",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-02",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-10-02",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "EME": {
    "annual": [
      {
        "period": "2018",
        "revenue": 8130631000,
        "netIncome": 283531000,
        "opIncome": 403083000,
        "eps": 4.85,
        "ocf": 271011000,
        "capex": -43479000,
        "fcf": 227532000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 9174611000.0,
        "netIncome": 325140000.0,
        "opIncome": 460892000.0,
        "eps": 5.75,
        "ocf": 355700000,
        "capex": -48432000.0,
        "fcf": 307268000.0,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 8797061000.0,
        "netIncome": 132943000.0,
        "opIncome": 256834000.0,
        "eps": 2.4,
        "ocf": 806366000.0,
        "capex": -47969000.0,
        "fcf": 758397000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 9903580000.0,
        "netIncome": 383532000.0,
        "opIncome": 530800000.0,
        "eps": 7.06,
        "ocf": 318817000.0,
        "capex": -36192000.0,
        "fcf": 282625000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true,
        "restructuring": 0.0
      },
      {
        "period": "2022",
        "revenue": 11076120000.0,
        "netIncome": 406122000.0,
        "opIncome": 564877000.0,
        "eps": 8.1,
        "ocf": 497933000,
        "capex": -49289000.0,
        "fcf": 448644000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 558750000.0,
        "taxProvision": 152628000.0,
        "normalizedIncome": 406122000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 4311000.0,
        "impairment": 0.0,
        "restructuring": 0.0,
        "stockComp": 12125000.0
      },
      {
        "period": "2023",
        "revenue": 12582873000.0,
        "netIncome": 632994000.0,
        "opIncome": 875756000.0,
        "eps": 13.31,
        "ocf": 899655000,
        "capex": -78404000.0,
        "fcf": 821251000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 872853000.0,
        "taxProvision": 239524000.0,
        "normalizedIncome": 634697750.0,
        "unusualItems": -2350000.0,
        "unusualItemsExGoodwill": -2350000.0,
        "unusualTaxEffect": -646250.0,
        "specialIncomeCharges": -2350000.0,
        "otherNonOperating": -1119000.0,
        "impairment": 2350000.0,
        "stockComp": 13739000.0
      },
      {
        "period": "2024",
        "revenue": 14566116000.0,
        "netIncome": 1007145000.0,
        "opIncome": 1344863000.0,
        "eps": 21.52,
        "ocf": 1407894000,
        "capex": -74950000.0,
        "fcf": 1332944000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1377382000.0,
        "taxProvision": 370237000.0,
        "normalizedIncome": 1007145000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 894000.0,
        "impairment": 0.0,
        "stockComp": 19978000.0
      },
      {
        "period": "2025",
        "revenue": 16986422000.0,
        "netIncome": 1272817000.0,
        "opIncome": 1713418000.0,
        "eps": 28.19,
        "ocf": 1302063000,
        "capex": -112750000.0,
        "fcf": 1189313000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1721624000.0,
        "taxProvision": 448807000.0,
        "normalizedIncome": 1165708458.476415,
        "unusualItems": 144876000.0,
        "unusualItemsExGoodwill": 144876000.0,
        "unusualTaxEffect": 37767458.476415,
        "specialIncomeCharges": 144876000.0,
        "otherNonOperating": 211000.0,
        "impairment": 0.0,
        "stockComp": 20595000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 3439221000.0,
        "netIncome": 211517000.0,
        "opIncome": 289196000.0,
        "endDate": "2023-12-31",
        "ocf": 423758000,
        "capex": -22098000,
        "fcf": 401660000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 3432276000.0,
        "netIncome": 197149000.0,
        "opIncome": 259953000.0,
        "endDate": "2024-03-31",
        "eps": 4.17,
        "ocf": 132264000,
        "capex": -20278000,
        "fcf": 111986000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 3666897000.0,
        "netIncome": 247572000.0,
        "opIncome": 332808000.0,
        "endDate": "2024-06-30",
        "eps": 5.25,
        "ocf": 279694000,
        "capex": -19251000,
        "fcf": 260443000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 3696924000.0,
        "netIncome": 270263000.0,
        "opIncome": 363538000.0,
        "endDate": "2024-09-30",
        "eps": 5.8,
        "ocf": 526444000,
        "capex": -17715000,
        "fcf": 508729000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 3770019000.0,
        "netIncome": 292161000.0,
        "opIncome": 388564000.0,
        "endDate": "2024-12-31",
        "ocf": 469492000,
        "capex": -17706000,
        "fcf": 451786000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 3867372000.0,
        "netIncome": 240677000.0,
        "opIncome": 318756000.0,
        "endDate": "2025-03-31",
        "eps": 5.26,
        "ocf": 108471000,
        "capex": -26131000,
        "fcf": 82340000,
        "_fcfIsProxy": true,
        "otherNonOperating": 54000.0
      },
      {
        "period": "Q2'25",
        "revenue": 4304400000.0,
        "netIncome": 302160000.0,
        "opIncome": 415212000.0,
        "endDate": "2025-06-30",
        "eps": 6.72,
        "ocf": 193687000,
        "capex": -28043000,
        "fcf": 165644000,
        "_fcfIsProxy": true,
        "otherNonOperating": 55000.0
      },
      {
        "period": "Q3'25",
        "revenue": 4301529000.0,
        "netIncome": 295373000.0,
        "opIncome": 405696000.0,
        "endDate": "2025-09-30",
        "eps": 6.57,
        "ocf": 475501000,
        "capex": -26657000,
        "fcf": 448844000,
        "_fcfIsProxy": true,
        "pretaxIncome": 407590000.0,
        "taxProvision": 112217000.0,
        "normalizedIncome": 295373000.0,
        "unusualItems": 0.0,
        "unusualItemsExGoodwill": 0.0,
        "unusualTaxEffect": 0.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 56000.0,
        "impairment": 0.0,
        "stockComp": 3650000.0
      },
      {
        "period": "Q4'25",
        "revenue": 4513121000.0,
        "netIncome": 434607000.0,
        "opIncome": 573754000.0,
        "endDate": "2025-12-31",
        "ocf": 524404000,
        "capex": -31919000,
        "fcf": 492485000,
        "_fcfIsProxy": true,
        "eps": 9.68,
        "pretaxIncome": 577810000.0,
        "taxProvision": 143203000.0,
        "normalizedIncome": 434607000.0,
        "unusualTaxEffect": 0.0,
        "otherNonOperating": 46000.0,
        "stockComp": 3853000.0
      },
      {
        "period": "Q1'26",
        "revenue": 4628233000.0,
        "netIncome": 305484000.0,
        "opIncome": 403845000.0,
        "endDate": "2026-03-31",
        "eps": 6.84,
        "ocf": 558000,
        "capex": -28712000,
        "fcf": -28154000,
        "_fcfIsProxy": true,
        "pretaxIncome": 410072000.0,
        "taxProvision": 104588000.0,
        "normalizedIncome": 305484000.0,
        "unusualTaxEffect": 0.0,
        "stockComp": 10590000.0
      },
      {
        "period": "Q2'26",
        "revenue": 5154892000.0,
        "netIncome": 403694000.0,
        "opIncome": 547340000.0,
        "endDate": "2026-06-30",
        "eps": 9.06,
        "ocf": 289355000,
        "capex": -31148000,
        "fcf": 258207000,
        "_fcfIsProxy": true,
        "pretaxIncome": 551662000.0,
        "taxProvision": 147968000.0,
        "normalizedIncome": 403694000.0,
        "unusualTaxEffect": 0.0,
        "stockComp": 4417000.0
      },
      {
        "period": "Q3'26",
        "revenue": 5541520000.0,
        "netIncome": 399930000.0,
        "opIncome": 545792000.0,
        "endDate": "2026-09-30",
        "eps": 9.04,
        "ocf": 796718000,
        "capex": -37154000,
        "fcf": 759564000,
        "_fcfIsProxy": true,
        "pretaxIncome": 549558000.0,
        "taxProvision": 149628000.0,
        "normalizedIncome": 424672829.692225,
        "unusualItems": -34000000.0,
        "unusualItemsExGoodwill": -34000000.0,
        "unusualTaxEffect": -9257170.307775,
        "specialIncomeCharges": -34000000.0,
        "impairment": 34000000.0,
        "stockComp": 4688000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-19",
        "shares": 54796654.0
      },
      {
        "date": "2021-04-27",
        "shares": 54556403.0
      },
      {
        "date": "2021-07-23",
        "shares": 53753699.0
      },
      {
        "date": "2021-10-22",
        "shares": 53374384.0
      },
      {
        "date": "2022-02-18",
        "shares": 52666149.0
      },
      {
        "date": "2022-04-22",
        "shares": 51141944.0
      },
      {
        "date": "2022-07-22",
        "shares": 49348272.0
      },
      {
        "date": "2022-10-21",
        "shares": 47655251.0
      },
      {
        "date": "2023-02-17",
        "shares": 47687820.0
      },
      {
        "date": "2023-04-21",
        "shares": 47545740.0
      },
      {
        "date": "2023-07-21",
        "shares": 47135026.0
      },
      {
        "date": "2023-10-23",
        "shares": 47044440.0
      },
      {
        "date": "2024-02-22",
        "shares": 47064926.0
      },
      {
        "date": "2024-04-19",
        "shares": 46996241.0
      },
      {
        "date": "2024-07-19",
        "shares": 46657365.0
      },
      {
        "date": "2024-10-25",
        "shares": 46002059.0
      },
      {
        "date": "2025-02-24",
        "shares": 45472621.0
      },
      {
        "date": "2025-04-24",
        "shares": 44758004.0
      },
      {
        "date": "2025-07-25",
        "shares": 44764250.0
      },
      {
        "date": "2025-10-24",
        "shares": 44765864.0
      },
      {
        "date": "2026-02-20",
        "shares": 44532566.0
      },
      {
        "date": "2026-04-23",
        "shares": 44440278.0
      },
      {
        "date": "2026-07-24",
        "shares": 44109901.0
      },
      {
        "date": "2026-10-23",
        "shares": 43782004.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796918699.7492595,
    "_updated_label": "2026-12-11 01:05",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 6.57
      },
      {
        "endDate": "2025-12-31",
        "eps": 9.68
      },
      {
        "endDate": "2026-03-31",
        "eps": 6.84
      },
      {
        "endDate": "2026-06-30",
        "eps": 9.06
      },
      {
        "endDate": "2026-09-30",
        "eps": 9.04
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "FIX": {
    "annual": [
      {
        "period": "2018",
        "revenue": 2182879000,
        "netIncome": 112903000,
        "opIncome": 150238000,
        "eps": 3,
        "ocf": 147190000,
        "capex": -27268000,
        "fcf": 119922000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 2615277000.0,
        "netIncome": 114324000,
        "opIncome": 163639000,
        "eps": 3.08,
        "ocf": 142028000,
        "capex": -31750000.0,
        "fcf": 110278000.0,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 2856659000.0,
        "netIncome": 150139000.0,
        "opIncome": 190651000.0,
        "eps": 4.09,
        "ocf": 286510000.0,
        "capex": -24131000.0,
        "fcf": 262379000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 3073636000.0,
        "netIncome": 143348000.0,
        "opIncome": 188438000.0,
        "eps": 3.93,
        "ocf": 180151000.0,
        "capex": -22330000.0,
        "fcf": 157821000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 4140364000.0,
        "netIncome": 245947000,
        "opIncome": 253849000,
        "eps": 6.82,
        "ocf": 301531000,
        "capex": -48359000.0,
        "fcf": 253172000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 235858000.0,
        "taxProvision": -10089000.0,
        "normalizedIncome": 248346304.6,
        "unusualItems": -3234000.0,
        "unusualItemsExGoodwill": -3234000.0,
        "unusualTaxEffect": -834695.4,
        "specialIncomeCharges": -3234000.0,
        "otherNonOperating": 134000.0,
        "restructuring": 4819000.0,
        "stockComp": 10532000.0
      },
      {
        "period": "2023",
        "revenue": 5206760000.0,
        "netIncome": 323398000,
        "opIncome": 418388000,
        "eps": 9.01,
        "ocf": 639568000,
        "capex": -94838000,
        "fcf": 544730000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 388194000.0,
        "taxProvision": 64796000.0,
        "normalizedIncome": 341145065.0,
        "unusualItems": -21305000.0,
        "unusualItemsExGoodwill": -21305000.0,
        "unusualTaxEffect": -3557935.0,
        "specialIncomeCharges": -21305000.0,
        "otherNonOperating": 202000.0,
        "restructuring": 23607000.0,
        "stockComp": 12939000.0
      },
      {
        "period": "2024",
        "revenue": 7027476000.0,
        "netIncome": 522433000,
        "opIncome": 749369000.0,
        "eps": 14.6,
        "ocf": 849057000,
        "capex": -111071000,
        "fcf": 737986000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 666561000.0,
        "taxProvision": 144128000.0,
        "normalizedIncome": 589163944.0,
        "unusualItems": -85116000.0,
        "unusualItemsExGoodwill": -85116000.0,
        "unusualTaxEffect": -18385056.0,
        "specialIncomeCharges": -85116000.0,
        "otherNonOperating": 432000.0,
        "restructuring": 88146000.0,
        "stockComp": 16646000.0
      },
      {
        "period": "2025",
        "revenue": 9101641000.0,
        "netIncome": 1022558000,
        "opIncome": 1314589000.0,
        "eps": 28.88,
        "ocf": 1186356000,
        "capex": -154903000,
        "fcf": 1031453000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 1293453000.0,
        "taxProvision": 270895000.0,
        "normalizedIncome": 1047473709.0,
        "unusualItems": -31499000.0,
        "unusualItemsExGoodwill": -31499000.0,
        "unusualTaxEffect": -6583291.0,
        "specialIncomeCharges": -31499000.0,
        "otherNonOperating": -258000.0,
        "restructuring": 33473000.0,
        "stockComp": 21809000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 1357566000.0,
        "netIncome": 91581000,
        "opIncome": 120278000,
        "endDate": "2023-12-31",
        "ocf": 173008000,
        "capex": -25264000,
        "fcf": 147744000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 1537016000.0,
        "netIncome": 96319000,
        "opIncome": 135460000,
        "endDate": "2024-03-31",
        "eps": 2.69,
        "ocf": 146557000,
        "capex": -24952000,
        "fcf": 121605000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 1810290000.0,
        "netIncome": 134009000,
        "opIncome": 184670000,
        "endDate": "2024-06-30",
        "eps": 3.74,
        "ocf": 189858000,
        "capex": -23384000,
        "fcf": 166474000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 1812366000.0,
        "netIncome": 146235000,
        "opIncome": 202884000,
        "endDate": "2024-09-30",
        "eps": 4.09,
        "ocf": 302179000,
        "capex": -22059000,
        "fcf": 280120000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 1867804000.0,
        "netIncome": 145870000,
        "opIncome": 226355000.0,
        "endDate": "2024-12-31",
        "ocf": 210463000,
        "capex": -40676000,
        "fcf": 169787000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 1831286000.0,
        "netIncome": 169289000,
        "opIncome": 209098000.0,
        "endDate": "2025-03-31",
        "eps": 4.75,
        "ocf": -87950000,
        "capex": -22208000,
        "fcf": -110158000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 2173319000.0,
        "netIncome": 230848000,
        "opIncome": 299873000.0,
        "endDate": "2025-06-30",
        "eps": 6.53,
        "ocf": 252495000,
        "capex": -31273000,
        "fcf": 221222000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'25",
        "revenue": 2450969000.0,
        "netIncome": 291615000,
        "opIncome": 378874000.0,
        "endDate": "2025-09-30",
        "eps": 8.25,
        "ocf": 553271000,
        "capex": -35332000,
        "fcf": 517939000,
        "_fcfIsProxy": true,
        "pretaxIncome": 370458000.0,
        "taxProvision": 78843000.0,
        "normalizedIncome": 300684034.586917,
        "unusualItems": -11521000.0,
        "unusualItemsExGoodwill": -11521000.0,
        "unusualTaxEffect": -2451965.413083,
        "specialIncomeCharges": -11521000.0,
        "otherNonOperating": 280000.0,
        "restructuring": 12103000.0,
        "stockComp": 3553000.0
      },
      {
        "period": "Q4'25",
        "revenue": 2646067000.0,
        "netIncome": 330806000,
        "opIncome": 426744000.0,
        "endDate": "2025-12-31",
        "ocf": 468540000,
        "capex": -66090000,
        "fcf": 402450000,
        "_fcfIsProxy": true,
        "eps": 9.37,
        "pretaxIncome": 418499000.0,
        "taxProvision": 87693000.0,
        "normalizedIncome": 341196574.099341,
        "unusualItems": -13145000.0,
        "unusualItemsExGoodwill": -13145000.0,
        "unusualTaxEffect": -2754425.900659,
        "specialIncomeCharges": -13145000.0,
        "otherNonOperating": -32000.0,
        "restructuring": 13539000.0,
        "stockComp": 6063000.0
      },
      {
        "period": "Q1'26",
        "revenue": 2865332000.0,
        "netIncome": 370378000,
        "opIncome": 485718000.0,
        "endDate": "2026-03-31",
        "eps": 10.51,
        "ocf": 388828000,
        "capex": -147473000,
        "fcf": 241355000,
        "_fcfIsProxy": true,
        "pretaxIncome": 482146000.0,
        "taxProvision": 111768000.0,
        "normalizedIncome": 378110224.0,
        "unusualItems": -10068000.0,
        "unusualItemsExGoodwill": -10068000.0,
        "unusualTaxEffect": -2335776.0,
        "specialIncomeCharges": -10068000.0,
        "otherNonOperating": 464000.0,
        "restructuring": 10370000.0,
        "stockComp": 19406000.0
      },
      {
        "period": "Q2'26",
        "revenue": 3265656000.0,
        "netIncome": 441602000,
        "opIncome": 557966000.0,
        "endDate": "2026-06-30",
        "eps": 12.53,
        "ocf": 1139426000,
        "capex": -141364000,
        "fcf": 998062000,
        "_fcfIsProxy": true,
        "pretaxIncome": 566243000.0,
        "taxProvision": 124641000.0,
        "normalizedIncome": 442584649.71046,
        "unusualItems": -1260000.0,
        "unusualItemsExGoodwill": -1260000.0,
        "unusualTaxEffect": -277350.28954,
        "specialIncomeCharges": -1260000.0,
        "otherNonOperating": 708000.0,
        "restructuring": 2045000.0,
        "stockComp": 9206000.0
      },
      {
        "period": "Q3'26",
        "revenue": 3766302000.0,
        "netIncome": 489044000,
        "opIncome": 624570000.0,
        "endDate": "2026-09-30",
        "eps": 13.91,
        "ocf": 1010126000,
        "capex": -210600000,
        "fcf": 799526000,
        "_fcfIsProxy": true,
        "pretaxIncome": 635056000.0,
        "taxProvision": 146012000.0,
        "normalizedIncome": 489076343.364995,
        "unusualItems": -42000.0,
        "unusualItemsExGoodwill": -42000.0,
        "unusualTaxEffect": -9656.635005,
        "specialIncomeCharges": -42000.0,
        "otherNonOperating": 284000.0,
        "restructuring": 4295000.0,
        "stockComp": 2636000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-02-19",
        "shares": 36185179.0
      },
      {
        "date": "2021-04-23",
        "shares": 36285379.0
      },
      {
        "date": "2021-07-23",
        "shares": 36305194.0
      },
      {
        "date": "2021-10-22",
        "shares": 36041288.0
      },
      {
        "date": "2022-02-18",
        "shares": 35956839.0
      },
      {
        "date": "2022-04-22",
        "shares": 35983287.0
      },
      {
        "date": "2022-07-22",
        "shares": 35776204.0
      },
      {
        "date": "2022-10-21",
        "shares": 35760816.0
      },
      {
        "date": "2023-02-16",
        "shares": 35738041.0
      },
      {
        "date": "2023-04-21",
        "shares": 35767519.0
      },
      {
        "date": "2023-07-21",
        "shares": 35769739.0
      },
      {
        "date": "2023-10-20",
        "shares": 35714815.0
      },
      {
        "date": "2024-02-16",
        "shares": 35684609.0
      },
      {
        "date": "2024-04-19",
        "shares": 35721909.0
      },
      {
        "date": "2024-07-19",
        "shares": 35676594.0
      },
      {
        "date": "2024-10-18",
        "shares": 35592558.0
      },
      {
        "date": "2025-02-14",
        "shares": 35553062.0
      },
      {
        "date": "2025-04-18",
        "shares": 35274843.0
      },
      {
        "date": "2025-07-18",
        "shares": 35281452.0
      },
      {
        "date": "2025-10-17",
        "shares": 35271950.0
      },
      {
        "date": "2026-02-13",
        "shares": 35174967.0
      },
      {
        "date": "2026-04-17",
        "shares": 35202424.0
      },
      {
        "date": "2026-07-17",
        "shares": 35194329.0
      },
      {
        "date": "2026-10-16",
        "shares": 34985904.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796948474.4866242,
    "_updated_label": "2026-12-11 09:21",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 8.25
      },
      {
        "endDate": "2025-12-31",
        "eps": 9.37
      },
      {
        "endDate": "2026-03-31",
        "eps": 10.51
      },
      {
        "endDate": "2026-06-30",
        "eps": 12.53
      },
      {
        "endDate": "2026-09-30",
        "eps": 13.91
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2025-12-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "MOD": {
    "annual": [
      {
        "period": "2019",
        "revenue": 2212700000,
        "netIncome": 84400000,
        "opIncome": 109700000,
        "eps": 1.65,
        "ocf": 103300000,
        "capex": -73900000,
        "fcf": 29400000,
        "endDate": "2019-03-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 1975500000.0,
        "netIncome": -2200000.0,
        "opIncome": 37900000.0,
        "eps": -0.04,
        "ocf": 57900000,
        "capex": -71300000.0,
        "fcf": -13400000.0,
        "endDate": "2020-03-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 1808400000.0,
        "netIncome": -210700000,
        "opIncome": -97700000,
        "eps": -4.11,
        "ocf": 149800000.0,
        "capex": -32700000,
        "fcf": 117100000,
        "endDate": "2021-03-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 2050100000.0,
        "netIncome": 85200000.0,
        "opIncome": 119200000.0,
        "eps": 1.62,
        "ocf": 11500000.0,
        "capex": -40300000.0,
        "fcf": -28800000.0,
        "endDate": "2022-03-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2023",
        "revenue": 2297900000.0,
        "netIncome": 153100000.0,
        "opIncome": 150400000.0,
        "eps": 2.9,
        "ocf": 107500000,
        "capex": -50700000.0,
        "fcf": 56800000.0,
        "endDate": "2023-03-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 125300000.0,
        "taxProvision": -28300000.0,
        "normalizedIncome": 159558010.0,
        "unusualItems": -8700000.0,
        "unusualItemsExGoodwill": -8700000.0,
        "unusualTaxEffect": -2241990.0,
        "specialIncomeCharges": -5000000.0,
        "otherNonOperating": -2000000.0,
        "restructuring": 5000000.0,
        "stockComp": 6600000.0
      },
      {
        "period": "2024",
        "revenue": 2407800000.0,
        "netIncome": 161500000.0,
        "opIncome": 240700000.0,
        "eps": 3.03,
        "ocf": 214600000,
        "capex": -87700000,
        "fcf": 126900000.0,
        "endDate": "2024-03-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 214600000.0,
        "taxProvision": 51200000.0,
        "normalizedIncome": 172159832.246039,
        "unusualItems": -14000000.0,
        "unusualItemsExGoodwill": -14000000.0,
        "unusualTaxEffect": -3340167.753961,
        "specialIncomeCharges": -11000000.0,
        "otherNonOperating": -3300000.0,
        "restructuring": 15000000.0,
        "stockComp": 10800000.0
      },
      {
        "period": "2025",
        "revenue": 2583500000.0,
        "netIncome": 184000000.0,
        "opIncome": 283500000.0,
        "eps": 3.42,
        "ocf": 213300000,
        "capex": -84000000,
        "fcf": 129300000.0,
        "endDate": "2025-03-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 254000000.0,
        "taxProvision": 68500000.0,
        "normalizedIncome": 205471259.84252,
        "unusualItems": -29400000.0,
        "unusualItemsExGoodwill": -29400000.0,
        "unusualTaxEffect": -7928740.15748,
        "specialIncomeCharges": -28200000.0,
        "otherNonOperating": -4600000.0,
        "impairment": 0.0,
        "restructuring": 28200000.0,
        "stockComp": 26400000.0
      },
      {
        "period": "2026",
        "revenue": 3181100000.0,
        "netIncome": 121500000.0,
        "opIncome": 342400000.0,
        "eps": 2.26,
        "ocf": 248700000,
        "capex": -143300000,
        "fcf": 105400000.0,
        "endDate": "2026-03-31",
        "_fcfIsProxy": false,
        "pretaxIncome": 186500000.0,
        "taxProvision": 63200000.0,
        "normalizedIncome": 144833300.0,
        "unusualItems": -35300000.0,
        "unusualItemsExGoodwill": -35300000.0,
        "unusualTaxEffect": -11966700.0,
        "specialIncomeCharges": -28600000.0,
        "otherNonOperating": -119600000.0,
        "impairment": 4100000.0,
        "restructuring": 20600000.0,
        "stockComp": 22100000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 561400000.0,
        "netIncome": 44400000.0,
        "opIncome": 61700000.0,
        "endDate": "2023-12-31",
        "eps": 0.83,
        "ocf": 64200000,
        "capex": -17600000,
        "fcf": 46600000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 603500000.0,
        "netIncome": 25800000.0,
        "opIncome": 46800000.0,
        "endDate": "2024-03-31",
        "ocf": 39600000,
        "capex": -43900000,
        "fcf": -4300000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 661500000.0,
        "netIncome": 47300000.0,
        "opIncome": 74400000.0,
        "endDate": "2024-06-30",
        "eps": 0.88,
        "ocf": 40500000,
        "capex": -26800000,
        "fcf": 13700000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 658000000.0,
        "netIncome": 46100000.0,
        "opIncome": 75300000.0,
        "endDate": "2024-09-30",
        "eps": 0.86,
        "ocf": 57300000,
        "capex": -13500000,
        "fcf": 43800000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q4'24",
        "revenue": 616800000.0,
        "netIncome": 41000000.0,
        "opIncome": 59300000.0,
        "endDate": "2024-12-31",
        "eps": 0.76,
        "ocf": 60700000,
        "capex": -16000000,
        "fcf": 44700000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 647200000.0,
        "netIncome": 49600000.0,
        "opIncome": 74500000.0,
        "endDate": "2025-03-31",
        "ocf": 54800000,
        "capex": -27700000,
        "fcf": 27100000,
        "_fcfIsProxy": true,
        "otherNonOperating": -1100000.0
      },
      {
        "period": "Q2'25",
        "revenue": 682800000.0,
        "netIncome": 51200000.0,
        "opIncome": 75700000.0,
        "endDate": "2025-06-30",
        "eps": 0.95,
        "ocf": 27700000,
        "capex": -27500000,
        "fcf": 200000,
        "_fcfIsProxy": true,
        "otherNonOperating": -1300000.0
      },
      {
        "period": "Q3'25",
        "revenue": 738900000.0,
        "netIncome": 44400000.0,
        "opIncome": 73500000.0,
        "endDate": "2025-09-30",
        "eps": 0.83,
        "ocf": 1400000,
        "capex": -31900000,
        "fcf": -30500000,
        "_fcfIsProxy": true,
        "pretaxIncome": 63700000.0,
        "taxProvision": 18900000.0,
        "normalizedIncome": 50026373.626374,
        "unusualItems": -8000000.0,
        "unusualItemsExGoodwill": -8000000.0,
        "unusualTaxEffect": -2373626.373626,
        "specialIncomeCharges": -7200000.0,
        "otherNonOperating": -1200000.0,
        "impairment": 4100000.0,
        "restructuring": 3100000.0,
        "stockComp": 2100000.0
      },
      {
        "period": "Q4'25",
        "revenue": 805000000.0,
        "netIncome": -47400000.0,
        "opIncome": 89300000.0,
        "endDate": "2025-12-31",
        "eps": -0.9,
        "ocf": 24700000,
        "capex": -41800000,
        "fcf": -17100000,
        "_fcfIsProxy": true,
        "pretaxIncome": -38500000.0,
        "taxProvision": 8300000.0,
        "normalizedIncome": -40031430.0,
        "unusualItems": -9900000.0,
        "unusualItemsExGoodwill": -9900000.0,
        "unusualTaxEffect": -2531430.0,
        "specialIncomeCharges": -7500000.0,
        "otherNonOperating": -117000000.0,
        "impairment": 0.0,
        "restructuring": 7500000.0,
        "stockComp": 6700000.0
      },
      {
        "period": "Q1'26",
        "revenue": 954400000.0,
        "netIncome": 73300000.0,
        "opIncome": 103900000.0,
        "endDate": "2026-03-31",
        "ocf": 194900000,
        "capex": -42100000,
        "fcf": 152800000,
        "_fcfIsProxy": true,
        "eps": 1.36,
        "pretaxIncome": 95600000.0,
        "taxProvision": 22000000.0,
        "normalizedIncome": 80382845.188285,
        "unusualItems": -9200000.0,
        "unusualItemsExGoodwill": -9200000.0,
        "unusualTaxEffect": -2117154.811715,
        "specialIncomeCharges": -9100000.0,
        "otherNonOperating": -100000.0,
        "impairment": 0.0,
        "restructuring": 5200000.0,
        "stockComp": 8000000.0
      },
      {
        "period": "Q2'26",
        "revenue": 874100000.0,
        "netIncome": 73900000.0,
        "opIncome": 74800000.0,
        "endDate": "2026-06-30",
        "eps": 1.37,
        "ocf": 41400000,
        "capex": -46400000,
        "fcf": -5000000,
        "_fcfIsProxy": true,
        "pretaxIncome": 68600000.0,
        "taxProvision": -5700000.0,
        "normalizedIncome": 76360000.0,
        "unusualItems": -4100000.0,
        "unusualItemsExGoodwill": -4100000.0,
        "unusualTaxEffect": -1640000.0,
        "specialIncomeCharges": -3900000.0,
        "restructuring": 3900000.0,
        "stockComp": 8000000.0
      },
      {
        "period": "Q3'26",
        "revenue": 994400000.0,
        "netIncome": 30000000.0,
        "opIncome": 97800000.0,
        "endDate": "2026-09-30",
        "eps": 0.56,
        "ocf": -98500000,
        "capex": -42100000,
        "fcf": -140600000,
        "_fcfIsProxy": true,
        "pretaxIncome": 88000000.0,
        "taxProvision": 57700000.0,
        "normalizedIncome": 32820000.0,
        "unusualItems": -4700000.0,
        "unusualItemsExGoodwill": -4700000.0,
        "unusualTaxEffect": -1880000.0,
        "specialIncomeCharges": -3000000.0,
        "impairment": 0.0,
        "restructuring": 3000000.0,
        "stockComp": 4700000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2021-01-29",
        "shares": 51421276.0
      },
      {
        "date": "2021-05-21",
        "shares": 51626626.0
      },
      {
        "date": "2021-07-30",
        "shares": 51753022.0
      },
      {
        "date": "2021-10-29",
        "shares": 51853603.0
      },
      {
        "date": "2022-01-28",
        "shares": 51913896.0
      },
      {
        "date": "2022-05-20",
        "shares": 51970887.0
      },
      {
        "date": "2022-07-29",
        "shares": 52011473.0
      },
      {
        "date": "2022-10-28",
        "shares": 52099388.0
      },
      {
        "date": "2023-01-27",
        "shares": 52120189.0
      },
      {
        "date": "2023-05-19",
        "shares": 52065078.0
      },
      {
        "date": "2023-07-28",
        "shares": 52283256.0
      },
      {
        "date": "2023-10-27",
        "shares": 52242268.0
      },
      {
        "date": "2024-01-26",
        "shares": 52207750.0
      },
      {
        "date": "2024-05-17",
        "shares": 52322085.0
      },
      {
        "date": "2024-07-26",
        "shares": 52413580.0
      },
      {
        "date": "2024-10-25",
        "shares": 52503083.0
      },
      {
        "date": "2025-01-31",
        "shares": 52574000.0
      },
      {
        "date": "2025-05-16",
        "shares": 52391883.0
      },
      {
        "date": "2025-07-25",
        "shares": 52490229.0
      },
      {
        "date": "2025-10-24",
        "shares": 52648568.0
      },
      {
        "date": "2026-01-30",
        "shares": 52731197.0
      },
      {
        "date": "2026-05-22",
        "shares": 52815785.0
      },
      {
        "date": "2026-07-24",
        "shares": 53112708.0
      },
      {
        "date": "2026-10-30",
        "shares": 53196918.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796846520.7724001,
    "_updated_label": "2026-12-10 05:02",
    "_data_quality_version": 16,
    "_collection_status": "partial",
    "_quarterly_eps_history": [
      {
        "endDate": "2025-09-30",
        "eps": 0.83
      },
      {
        "endDate": "2025-12-31",
        "eps": -0.9
      },
      {
        "endDate": "2026-03-31",
        "eps": 1.36
      },
      {
        "endDate": "2026-06-30",
        "eps": 1.37
      },
      {
        "endDate": "2026-09-30",
        "eps": 0.56
      }
    ],
    "_collection_warning": [
      "재조회 값 null → 기존 값 유지 1칸(Q 2026-03-31 eps)"
    ],
    "_collection_warning_stats": {
      "before": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "refetched": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 9,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      },
      "kept": {
        "q_rows": 12,
        "a_rows": 8,
        "q_eps": 10,
        "q_rev": 12,
        "a_eps": 8,
        "a_rev": 8,
        "q_last": "2026-09-30",
        "currency": "USD"
      }
    },
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  },
  "BE": {
    "annual": [
      {
        "period": "2018",
        "revenue": 632648000,
        "netIncome": -273540000,
        "opIncome": -165009000,
        "eps": -5.14,
        "ocf": -91948000,
        "capex": -45205000,
        "fcf": -137153000,
        "endDate": "2018-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2019",
        "revenue": 785177000,
        "netIncome": -306868000,
        "opIncome": -232804000,
        "eps": -2.67,
        "ocf": 163770000,
        "capex": -51053000,
        "fcf": 112717000,
        "endDate": "2019-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2020",
        "revenue": 794247000.0,
        "netIncome": -157574000,
        "opIncome": -80785000.0,
        "eps": -1.14,
        "ocf": -98796000.0,
        "capex": -37913000.0,
        "fcf": -136709000.0,
        "endDate": "2020-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2021",
        "revenue": 972176000.0,
        "netIncome": -164473000,
        "opIncome": -114502000.0,
        "eps": -0.95,
        "ocf": -60681000.0,
        "capex": -49810000.0,
        "fcf": -110491000.0,
        "endDate": "2021-12-31",
        "_fcfIsProxy": true
      },
      {
        "period": "2022",
        "revenue": 1199125000.0,
        "netIncome": -301708000,
        "opIncome": -260992000,
        "eps": -1.62,
        "ocf": -191723000,
        "capex": -116823000,
        "fcf": -308546000.0,
        "endDate": "2022-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": -313989000.0,
        "taxProvision": 1097000.0,
        "normalizedIncome": -295184200.9,
        "unusualItems": -8389000.0,
        "unusualItemsExGoodwill": -8389000.0,
        "unusualTaxEffect": -2165200.9,
        "specialIncomeCharges": -8955000.0,
        "otherNonOperating": 4998000.0,
        "stockComp": 112259000.0
      },
      {
        "period": "2023",
        "revenue": 1333470000.0,
        "netIncome": -302116000,
        "opIncome": -208907000,
        "eps": -1.42,
        "ocf": -372531000,
        "capex": -83739000,
        "fcf": -456270000.0,
        "endDate": "2023-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": -306043000.0,
        "taxProvision": 1894000.0,
        "normalizedIncome": -297714903.3,
        "unusualItems": -5929000.0,
        "unusualItemsExGoodwill": -5929000.0,
        "unusualTaxEffect": -1527903.3,
        "specialIncomeCharges": -4288000.0,
        "otherNonOperating": -2793000.0,
        "stockComp": 84480000.0
      },
      {
        "period": "2024",
        "revenue": 1473856000.0,
        "netIncome": -27203000.0,
        "opIncome": 22909000,
        "eps": -0.13,
        "ocf": 91998000,
        "capex": -58852000,
        "fcf": 33146000.0,
        "endDate": "2024-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": -26357000.0,
        "taxProvision": 846000.0,
        "normalizedIncome": -8495618.8,
        "unusualItems": -27876000.0,
        "unusualItemsExGoodwill": -27876000.0,
        "unusualTaxEffect": -7144618.8,
        "specialIncomeCharges": -27182000.0,
        "otherNonOperating": 15904000.0,
        "stockComp": 82424000.0
      },
      {
        "period": "2025",
        "revenue": 2023994000.0,
        "netIncome": -87140000.0,
        "opIncome": 72802000,
        "eps": -0.37,
        "ocf": 113949000,
        "capex": -56759000,
        "fcf": 57190000.0,
        "endDate": "2025-12-31",
        "_fcfIsProxy": false,
        "pretaxIncome": -84404000.0,
        "taxProvision": 2736000.0,
        "normalizedIncome": -14660472.6,
        "unusualItems": -99118000.0,
        "unusualItemsExGoodwill": -99118000.0,
        "unusualTaxEffect": -25344472.6,
        "specialIncomeCharges": -98581000.0,
        "otherNonOperating": 2151000.0,
        "stockComp": 139406000.0
      }
    ],
    "quarterly": [
      {
        "period": "Q4'23",
        "revenue": 356916000.0,
        "netIncome": 9938000,
        "opIncome": 12938000,
        "endDate": "2023-12-31",
        "ocf": 121833000,
        "capex": -16254000,
        "fcf": 105579000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'24",
        "revenue": 235298000.0,
        "netIncome": -56543000.0,
        "opIncome": -49017000,
        "endDate": "2024-03-31",
        "eps": -0.25,
        "ocf": -147266000,
        "capex": -21435000,
        "fcf": -168701000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'24",
        "revenue": 335767000.0,
        "netIncome": -61185000.0,
        "opIncome": -23128000,
        "endDate": "2024-06-30",
        "eps": -0.27,
        "ocf": -175495000,
        "capex": -12019000,
        "fcf": -187514000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q3'24",
        "revenue": 330399000,
        "netIncome": -14632000.0,
        "opIncome": -9651000,
        "endDate": "2024-09-30",
        "eps": null,
        "ocf": -69469000,
        "capex": -14292000,
        "fcf": -83761000,
        "_fcfIsProxy": true,
        "_epsRemovedReason": "같은 배열 내 주식수 역산값이 중앙값보다 971배 작음 - 단위/스케일 오류 의심(원본 eps=-60)"
      },
      {
        "period": "Q4'24",
        "revenue": 572393000.0,
        "netIncome": 105157000.0,
        "opIncome": 104706000,
        "endDate": "2024-12-31",
        "ocf": 484228000,
        "capex": -11106000,
        "fcf": 473122000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q1'25",
        "revenue": 326021000.0,
        "netIncome": -23814000,
        "opIncome": -19070000,
        "endDate": "2025-03-31",
        "eps": -0.1,
        "ocf": -110682000,
        "capex": -14259000,
        "fcf": -124941000,
        "_fcfIsProxy": true
      },
      {
        "period": "Q2'25",
        "revenue": 401242000.0,
        "netIncome": -42619000,
        "opIncome": -3503000,
        "endDate": "2025-06-30",
        "eps": -0.18,
        "ocf": -213111000,
        "capex": -7245000,
        "fcf": -220356000,
        "_fcfIsProxy": true,
        "specialIncomeCharges": -32340000.0
      },
      {
        "period": "Q3'25",
        "revenue": 519048000.0,
        "netIncome": -23093000,
        "opIncome": 7846000,
        "endDate": "2025-09-30",
        "eps": -0.1,
        "ocf": 19669000,
        "capex": -12301000,
        "fcf": 7368000,
        "_fcfIsProxy": true,
        "pretaxIncome": -22624000.0,
        "taxProvision": 336000.0,
        "normalizedIncome": -22787092.7,
        "unusualItems": -411000.0,
        "unusualItemsExGoodwill": -411000.0,
        "unusualTaxEffect": -105092.7,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": -1362000.0,
        "stockComp": 37255000.0
      },
      {
        "period": "Q4'25",
        "revenue": 777683000.0,
        "netIncome": 2386000,
        "opIncome": 87529000,
        "endDate": "2025-12-31",
        "ocf": 418073000,
        "capex": -22954000,
        "fcf": 395119000,
        "_fcfIsProxy": true,
        "pretaxIncome": 2378000.0,
        "taxProvision": 952000.0,
        "normalizedIncome": 40917600.0,
        "unusualItems": -66376000.0,
        "unusualItemsExGoodwill": -66376000.0,
        "unusualTaxEffect": -26550400.0,
        "specialIncomeCharges": -66241000.0,
        "otherNonOperating": -908000.0,
        "stockComp": 42813000.0
      },
      {
        "period": "Q1'26",
        "revenue": 751054000.0,
        "netIncome": 70653000,
        "opIncome": 72190000,
        "endDate": "2026-03-31",
        "eps": 0.23,
        "ocf": 73610000,
        "capex": -26182000,
        "fcf": 47428000,
        "_fcfIsProxy": true,
        "pretaxIncome": 74136000.0,
        "taxProvision": 445000.0,
        "normalizedIncome": 69903524.0,
        "unusualItems": 754000.0,
        "unusualItemsExGoodwill": 754000.0,
        "unusualTaxEffect": 4524.0,
        "otherNonOperating": 6197000.0,
        "stockComp": 45125000.0
      },
      {
        "period": "Q2'26",
        "revenue": 1065365000.0,
        "netIncome": 196290000,
        "opIncome": 182237000,
        "endDate": "2026-06-30",
        "eps": 0.62,
        "ocf": 226432000,
        "capex": -51641000,
        "fcf": 174791000,
        "_fcfIsProxy": true,
        "pretaxIncome": 200326000.0,
        "taxProvision": 1470000.0,
        "normalizedIncome": 196825044.796981,
        "unusualItems": -539000.0,
        "unusualItemsExGoodwill": -539000.0,
        "unusualTaxEffect": -3955.203019,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 2307000.0,
        "stockComp": 57229000.0
      },
      {
        "period": "Q3'26",
        "revenue": 1235837000.0,
        "netIncome": 250271000,
        "opIncome": 225449000,
        "endDate": "2026-09-30",
        "eps": 0.78,
        "ocf": -27147000,
        "capex": -153487000,
        "fcf": -180634000,
        "_fcfIsProxy": true,
        "pretaxIncome": 249793000.0,
        "taxProvision": 817000.0,
        "normalizedIncome": 250261030.0,
        "unusualItems": 10000.0,
        "unusualItemsExGoodwill": 10000.0,
        "unusualTaxEffect": 30.0,
        "specialIncomeCharges": 0.0,
        "otherNonOperating": 12627000.0,
        "stockComp": 56689000.0
      }
    ],
    "_currency": "USD",
    "_source": "Finnhub SEC financials-reported",
    "_annual_verified_source": "SEC Company Facts",
    "_quarterly_verified_source": "SEC Company Facts",
    "sharesOutstanding": [
      {
        "date": "2023-11-01",
        "shares": 224048769.0
      },
      {
        "date": "2024-02-12",
        "shares": 224973118.0
      },
      {
        "date": "2024-05-07",
        "shares": 227020024.0
      },
      {
        "date": "2024-08-05",
        "shares": 227643371.0
      },
      {
        "date": "2024-11-04",
        "shares": 228575978.0
      },
      {
        "date": "2025-02-24",
        "shares": 230398527.0
      },
      {
        "date": "2025-04-25",
        "shares": 232228606.0
      },
      {
        "date": "2025-07-28",
        "shares": 233997970.0
      },
      {
        "date": "2025-10-22",
        "shares": 236510755.0
      },
      {
        "date": "2026-02-02",
        "shares": 280548215.0
      },
      {
        "date": "2026-04-24",
        "shares": 284443868.0
      },
      {
        "date": "2026-07-22",
        "shares": 294527346.0
      },
      {
        "date": "2026-10-19",
        "shares": 295656689.0
      }
    ],
    "_shares_outstanding_source": "SEC dei:EntityCommonStockSharesOutstanding",
    "_fetched_at": 1796948474.4866242,
    "_updated_label": "2026-12-11 09:21",
    "_data_quality_version": 16,
    "_collection_status": "ok",
    "_special_items_version": 1,
    "_yahoo_enrich_version": 4,
    "_yahoo_verified_at": 1797388086.0345142,
    "_cashflow_source": "Yahoo Finance fundamentals-timeseries 보완"
  }
};
