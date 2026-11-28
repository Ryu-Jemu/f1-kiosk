# F1 Kiosk · 포뮬러 원 입문 키오스크

세로형 **1080 × 1920** 화면에서 포뮬러 원 팀과 드라이버, 차량 기술, 기본 경기 규정을 탐색하는 수업 프로젝트입니다. 랜딩에서 시작해 콘텐츠별 화면으로 이동하고, 메인과 상세 화면에서는 50초 동안 클릭이 없으면 랜딩으로 돌아갑니다.

<img src="docs/images/technology-overlay.jpg" alt="실제 F1 Kiosk 기술 화면에서 공기역학 설명을 펼친 모습" width="540">

*기술 화면에서 공기역학 카드를 선택한 실제 실행 화면입니다.*

## 기술 스택

| 영역 | 기술 | 역할 |
|---|---|---|
| 화면 | HTML, CSS | 세로형 레이아웃과 페이지별 콘텐츠 |
| 상호작용 | Vanilla JavaScript | 카드 전환, 설명 오버레이, 날짜 표시와 자동 복귀 |
| 그래픽·글꼴 | p5.js, Google Fonts | 시각 요소와 타이포그래피 리소스 |

## 화면 흐름

```mermaid
flowchart LR
    Landing["랜딩"] --> Main["메인 메뉴"]
    Main --> Team["팀·드라이버"]
    Main --> Tech["기술 오버레이"]
    Main --> Rule["규정 슬라이드"]
    Main --> Ranking["Ranking 화면 틀"]
    Main -. "메인·상세 50초 무입력" .-> Landing
```

| 화면 | 구현 |
|---|---|
| [메인](main.html) | 팀·기술·규정·Ranking 이동 |
| [Team](team.html) | 좌우 화살표로 팀 카드, 드라이버 정보와 차량 예시 전환 |
| [Technology](tec.html) | 공기역학·섀시·타이어 등 주제별 설명 오버레이 |
| [Rule](rule.html) | 경기·시즌 규정과 자동 전환 카드 |
| [Ranking](ranking.html) | Ranking 레이아웃과 정보 안내가 있는 화면. 순위 데이터 연동은 구현 범위 밖입니다. |

## 실행 방법

```sh
git clone https://github.com/Ryu-Jemu/f1-kiosk.git
cd f1-kiosk
python3 -m http.server 5500 --bind 127.0.0.1
```

브라우저에서 `http://127.0.0.1:5500/`을 열고 **Let's Race!**를 누릅니다. 일부 그래픽과 글꼴은 외부 CDN을 사용합니다. 차량·팀 정보와 경기 카운트다운은 코드에 들어 있는 시연용 콘텐츠입니다.

## 프로젝트 구성

| 경로 | 내용 |
|---|---|
| [`index.html`](index.html) · [`main.html`](main.html) | 시작 화면과 메뉴 |
| [`style.css`](style.css) | 화면 배치, 카드와 공통 스타일 |
| [`scripts/`](scripts/) | 팀 전환, 기술 오버레이, 규정 슬라이드와 복귀 타이머 |
| [`images/`](images/) | 키오스크에서 사용한 기존 미디어 |
| [`docs/images/`](docs/images/) | 키오스크 실행 캡처 |

무입력 시간은 `scripts/웹애플리케이션개발_Resettimer.js`에, 공통 D-day 기준일은 `scripts/웹애플리케이션개발_Kiosk_Front.js`에 있습니다. 포뮬러 원과 팀 이름·이미지는 화면의 설명 자료로 사용하며, 해당 브랜드와 팀의 권리는 각 권리자에게 있습니다.
