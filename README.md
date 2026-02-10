# Kiosk_Front

F1(Formula One) 정보를 **키오스크 화면(1080×1920)** 기준으로 보여주는 정적(Static) 프론트엔드 프로젝트입니다.  
랜딩(index) → 메인(main) → 상세(Ranking / Team / Technology / Rule) 페이지로 이동하며, **일정 시간(기본 50초) 무입력 시 자동으로 랜딩으로 복귀**합니다.

## 데모 / 실행 방법

### 1) 가장 간단한 방법
- `index.html`을 브라우저로 직접 열어도 동작합니다(정적 파일).

### 2) 로컬 서버로 실행(권장)
정적 리소스 경로/캐싱/라우팅을 안정적으로 테스트하려면 로컬 서버 사용을 권장합니다.

- VS Code: **Live Server** 확장 → `index.html` 우클릭 → “Open with Live Server”
- 또는 Python:
  ```bash
  # 프로젝트 루트(Kiosk_Front)에서
  python -m http.server 5500
  ```
  이후 브라우저에서 `http://localhost:5500/index.html` 접속

## 주요 기능

- **랜딩 페이지**: “Let’s Race!” 버튼으로 메인 페이지 진입 (`index.html`)
- **메인 페이지**: Ranking / Team / Technology / Rule 페이지로 내비게이션 (`main.html`)
- **Ranking 페이지**: 현재 **구현 중**(placeholder) (`ranking.html`)
- **탭 UI + 헤더**: 상단 날짜/시간 표시 및 탭 인디케이터 이동 (`scripts/sketch_tab.js`)
- **Team 페이지**: 팀 카드 슬라이드(좌/우 화살표), 팀 정보/드라이버 표시 (`team.html`, `scripts/sketch_team.js`)
- **Technology 페이지**: 항목 클릭 시 오버레이(설명) 표시 (`tec.html`, `scripts/sketch_tec.js`)
- **Rule 페이지**: 카드 자동 슬라이드 및 사용자 조작 후 자동 재개 (`rule.html`, `scripts/sketch_rule.js`)
- **무입력 자동 복귀**: 클릭 입력이 없으면 일정 시간 후 `index.html`로 이동 (`scripts/timeout.js`)

## 기술 스택

- HTML / CSS / Vanilla JavaScript
- p5.js (CDN 로드) — 일부 페이지에서 사용
  - `https://cdn.jsdelivr.net/npm/p5@1.11.8/lib/p5.min.js`

## 폴더 구조

```text
Kiosk_Front/
├─ index.html              # 랜딩
├─ main.html               # 메인
├─ ranking.html            # Ranking (구현 중)
├─ team.html               # 팀
├─ tec.html                # 기술(Technology)
├─ rule.html               # 규정(Rule)
├─ style.css               # 공통 스타일
├─ scripts/
│  ├─ config.js            # 전역 설정(APP_CONFIG)
│  ├─ timeout.js           # 무입력 타이머 → 랜딩 복귀
│  ├─ sketch_tab.js        # 탭 인디케이터 + 날짜/시간 + D-Day
│  ├─ sketch_team.js       # 팀 카드 렌더/전환
│  ├─ sketch_tec.js        # 기술 오버레이/설명
│  └─ sketch_rule.js       # 규정 카드 슬라이드
└─ images/                 # 로고/팀/드라이버/배경 이미지
```

## 페이지 흐름

- `index.html` → `main.html`
- `main.html` → `ranking.html` / `team.html` / `tec.html` / `rule.html`
- 각 상세 페이지 상단 탭으로 서로 이동 가능
- 어디서든 무입력(기본 50초) 시 `index.html`로 복귀

## 설정 포인트

- 무입력 복귀 시간: `scripts/timeout.js`의 `setTimeout(..., 50000)` 값을 조정
- “다음 경기까지” D-Day 기준일: `scripts/config.js`의 `APP_CONFIG.ddayTargetDate` 값을 수정
  - ISO 8601 형식 권장: `YYYY-MM-DD`

## 라이선스 / 크레딧

- p5.js는 오픈소스 라이브러리입니다. 자세한 내용은 p5.js 공식 문서를 참고하세요.
- 이미지/아이콘/영상 출처가 있다면 `CREDITS` 섹션에 명시하는 것을 권장합니다.
