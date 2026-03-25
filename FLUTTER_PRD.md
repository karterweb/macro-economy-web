# 거시경제 систем 리스크 모니터링 모바일 앱 (Flutter) Product 요건 정의서 (PRD)

## 1. 프로젝트 개요 (Overview)
- **앱 명칭:** Macro Risk Radar (가칭)
- **목적:** 글로벌 테크 산업(사모신용 담보물)의 붕괴가 국내 비은행권(그림자금융)의 유동성 및 건전성 위기로 전이되는 메커니즘을 조기 경보하기 위한 B2B/매크로 투자자용 모바일 대시보드.
- **배경 이론 (김용범 전 정책실장 뷰):** AI 혁명 ➔ 전통 SaaS 기업 현금흐름(담보) 훼손 ➔ 월가 사모신용(Private Credit) 펀드 NAV 급락 및 펀드런 폭발 ➔ 국내 제2금융권(증권/저축은행 등)의 부동산 PF 및 해외 대체투자 부실화 ➔ 단기 자금시장 유동성 경색 (시스템 리스크 촉발).

## 2. 주요 기술 스택 (Tech Stack)
- **Framework:** Flutter (Dart)
- **상태 관리 (State Management):** Provider 또는 Riverpod (API 비동기 데이터 처리에 특화)
- **차트 라이브러리:** `fl_chart` 또는 `syncfusion_flutter_charts` (반응형 Line/Area/Bar 차트 지원 필수)
- **UI/UX 테마:** Dark Theme 기반, Glassmorphism 텍스처(blur), Material 3 적용
- **데이터 패칭 (Network):** `http` 또는 `dio` 패키지 (REST API 통신)

## 3. 화면 및 메뉴 구성 (Navigation & Screens)
모바일 접근성을 고려하여 **Bottom Navigation Bar (하단 탭)** 형태의 3개 메인 화면으로 구성합니다.

### 📌 Tab 1: 펀드런 조기 경보 (Overview)
가장 핵심적인 거시 지표를 실시간으로 모니터링하는 화면. 글로벌 쇼크와 국내 유동성 고갈을 상/하단으로 배치합니다.
- **Section A: 글로벌 리스크 발원지 (해외 자산)**
  - 북미 SaaS ETF (`IGV`): 실물 담보 가치 훼손 추적 (Line Chart)
  - 미국 하이일드채권 (`HYG`): 글로벌 사모신용 펀드런 대변 (Area Chart - 빨간색 계열 테마)
- **Section B: 시스템 위기 전이 (국내 자금/비은행권)**
  - CD 91일물 금리: 단기 유동성 가늠자 (Big Text)
  - 회사채 신용 스프레드 (회사채 AA- минус 국고채 3년물): 신용 공포 지수 (Big Text)
  - 저축은행 NPL (고정이하여신비율): 분기별 국내 금융사 부실률 (Bar Chart)
- **[모바일 UX 특화]:** 각 지표 카드를 탭(Tap)하면, 기존 웹의 마우스오버 툴팁을 대신하여 화면 하단에서 **Bottom Sheet**가 올라오며 데이터의 출처와 경제학적 의미를 상세히 설명하도록 구현합니다.

### 📌 Tab 2: 내부 뇌관 점검 (Distress)
단기 금융시장 지표에 선행하는 **실물 경제의 기초체력(Fundamental)**을 분기별로 점검하는 화면.
- **Section A: 이자보상배율 1미만 기업 비중 (한계/좀비기업)**
  - 국내 DART/한국은행 재무 통계 기반 연도/분기별 한계기업 점유율 추이 (Line Chart - 우상향 경보형)
- **Section B: 전국 미분양 주택 추이**
  - 국토교통부/통계청(KOSIS) 미분양 만호 단위 통계 (Bar Chart - 부동산 PF 브릿지론 폭발 전조 현상)
* 데이터 특징: 이 탭의 데이터는 실시간 API가 아닌 분기별 고정 데이터(Mock Array 형태)를 State에 주입하여 사용합니다.

### 📌 Tab 3: 전이 메커니즘 상관관계 (Correlation)
위기가 어떻게 파급되는지를 사용자에게 교육하고 시각화하는 다이어그램/설명 페이지.
- **Step 1:** AI 기술 혁신 ➔ SaaS 담보 부실 및 사모펀드 NAV 하락
- **Step 2:** 준유동성(Maturity Mismatch) 구조의 한계 ➔ 대우채 사태와 같은 펀드런 폭발
- **Step 3:** 국내 그림자금융 시장 타격 ➔ 단기 자금 시장 동결 및 PF 부실
- **[모바일 UX 특화]:** 스크롤 기반의 타임라인(Timeline) UI 위젯이나 `Stepper` 컴포넌트를 활용하여 인과관계를 세로로 길게 읽을 수 있도록 구현합니다.

---

## 4. API 엔드포인트 및 데이터 연동 명세 (Data Dictionary)

App 내 Network Repository 레이어에 다음의 API 호출 로직을 구현해야 합니다.

### (1) Yahoo Finance API (해외 지표)
- **엔드포인트:** `https://query2.finance.yahoo.com/v8/finance/chart/{symbol}?interval=1d&range=3mo`
- **Symbols:** `IGV` (SaaS ETF), `HYG` (High Yield ETF)
- **파싱 (JSON):** `chart.result[0].timestamp` (X축 날짜), `chart.result[0].indicators.quote[0].close` (Y축 차트 종가) 값 매핑.
- **주의 (HTTP Headers):** `User-Agent` 명시 필수 (ex: `Mozilla/5.0...`)

### (2) 한국은행 ECOS Open API (국내 실시간 금리)
- **엔드포인트:** `https://ecos.bok.or.kr/api/StatisticSearch/sample/json/kr/1/10/817Y002/D/{start_date}/{end_date}/{itemCode}`
  *(인증키 없이 제공되는 `sample` 키를 활용해 최대 10건 내 최신 데이터 조회)*
- **Item Codes:**
  - `010502000` (CD 91일물)
  - `010300000` (무보증 3년 AA- 회사채)
  - `010200000` (국고채 3년물 ➔ 신용 스프레드 계산 시 "회사채 - 국고채" 수학 연산 필수)
- **파싱 (JSON):** `StatisticSearch.row.last` 의 `DATA_VALUE` 추출.

### (3) 통계청/금감원 기초 펀더멘털 데이터 (Local JSON 탑재)
실제 퍼블릭 API(DART 등)는 개인 API Key가 필요하므로, Flutter 앱 내 모델 단(`assets` 또는 App State)에 하드코딩된 리스트 객체로 연결합니다.
- **저축은행 NPL/증권사 PF (fssData):** `[{ quarter: "23.Q1", "PF연체율": 15.8, "NPL비율": 5.1 }, ... ]`
- **한계기업 및 미분양 (dartData):** `[{ quarter: "23.Q1", "한계기업": 16.2, "미분양": 7.2 }, ... ]`

---

## 5. UI/UX 디자인 요구사항 (Design System)
*   **Color Palette:**
    *   `Background`: Deep Navy/Black (`#0F172A` 또는 `#0A0E17`)
    *   `Card/Panel`: 투명도 있는 Slate (`Colors.slate[800].withOpacity(0.5)`) + BackdropFilter (블러 효과)
    *   `Accent Colors`: `Indigo/Purple` (IGV 하락 지표), `Red` (HYG 위기 경보, CD금리 폭등), `Yellow` (스프레드, 미분양 경고)
*   **Typography:** 가독성이 뛰어난 네오그로테스크 계열 (ex: `Pretendard` 또는 `Inter` 사용 강력 권장)
*   **Loading State:** API 다중 호출 시 전체 화면 블로킹 대신 Shimmer Effect(뼈대 로딩 UI)나 `CupertinoActivityIndicator` 적용.

## 6. 개발 분할 (Milestones for Dev Agent)
다음 절차로 다른 AI Agent에게 생성을 지시하세요:
1.  **Phase 1:** Flutter 프로젝트 스캐폴딩 수립 및 테마/라우팅(GoRouter 활용 등), Bottom Navigation 구조 확보.
2.  **Phase 2:** API Repository 구현 및 비동기 상태 관리 연동 (Yahoo, ECOS API 모델 파싱 로직).
3.  **Phase 3:** `fl_chart` 기반 커스텀 리유저블 위젯 생성을 통한 차트 UI 작업. 
4.  **Phase 4:** 디테일 뷰 (터치 시 Bottom Sheet 설명 표출) 및 Correlation 타임라인 뷰 퍼블리싱.
