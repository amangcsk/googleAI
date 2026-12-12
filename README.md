# Gemini Hub

> 10대 청소년부터 70대 어르신까지, 구글 제미나이(Gemini)를 쉽게 익히는 학습 사이트

## 사이트 주소
- **메인**: https://amangcsk.github.io/googleAI/
- **처음 배우기 교실**: https://amangcsk.github.io/googleAI/gemini.html

## 둘러보기
두 페이지는 같은 상단 메뉴를 씁니다. 어느 페이지에서든 메뉴를 누르면 해당 위치로 바로 이동하고, 지금 보고 있는 곳에는 밑줄이 표시됩니다.

| 메뉴 | 내용 |
| --- | --- |
| 처음 배우기 (`gemini.html`) | 큰 글씨와 쉬운 비유로 로그인부터 첫 질문까지 따라 하는 실습 교실. 사진으로 물어보기, 손주 안부 편지, 건강 레시피 질문 복사와 모의 대화 연습 |
| 모델 비교 | Gemini 4, 3.8 Flash & Live, Deep Think & Omni를 용도별로 비교하고 버전 변화 순서 정리 |
| 신기능 8선 | 기능별 카드와 상세 가이드, 유튜브 강좌 링크. 익힌 기능은 체크해 진도 확인 |
| 연습하기 | 예시 질문을 골라 실행해 보는 질문 만들기 연습(시뮬레이션)과 오늘의 퀴즈 |
| 쉼터 | 우주 파편 피하기 게임, 2분 호흡, 용어 빨리 치기, 25분 집중 타이머, 빗소리·잔잔한 음악 |
| 앱 보관함 | 자주 쓰는 AI 도구와 사이트를 등록해 바로 열기. 추천 앱 추가, 백업·복원 |
| 내 목표·메모 | 학습 목표 체크리스트와 자동 저장 메모 |

### 신기능 8선
1. Gemini 4 시리즈 (Carbon · Argon · Hydrogen 4)
2. Gemini 3.8 Flash & 조절형 사고 깊이 (Thinking Level)
3. Deep Think 고급 추론 모드
4. Gemini Live & Extended Thinking (실시간 대화)
5. Gemini Omni & Nano Banana (영상 생성 · 이미지 편집)
6. Deep Research & Canvas
7. Tasks in Gemini · Daily Brief · Gemini Spark
8. Workspace 직접 편집 & 강화된 프라이버시 제어

## 편의 기능
- **글자 크게**: 상단 오른쪽 버튼. 설정은 두 페이지 모두에 유지됩니다.
- **효과음 켜기/끄기**: 메인 페이지 상단 오른쪽 버튼
- **맨 위로**: 아래로 내려가면 오른쪽 아래에 나타납니다.
- 팝업 창은 Esc 키나 창 바깥을 눌러 닫을 수 있습니다.
- 학습 진도, 앱 목록, 목표, 메모는 브라우저(localStorage)에 저장됩니다. 다른 기기와는 공유되지 않으니, 앱 목록은 [백업]으로 파일을 저장해 두세요.

## 파일 구성
```
index.html        메인 페이지
gemini.html       처음 배우기 교실
css/styles.css    두 페이지 공용 스타일
js/nav.js         공용 메뉴 (현재 위치 표시, 글자 크기, 맨 위로, 팝업 닫기)
js/data.js        신기능 카드, 예시 질문, 퀴즈, 기본 앱·목표 데이터
js/app.js         메인 페이지 동작
js/mini-apps.js   쉼터의 게임과 타이머
js/sound.js       효과음과 배경 소리
```
Tailwind CSS, Lucide 아이콘, Pretendard 글꼴은 CDN에서 불러오므로 인터넷 연결이 필요합니다.

## 내 컴퓨터에서 실행하기
`index.html`을 브라우저로 바로 열어도 되고, 로컬 서버로 열 수도 있습니다.

```
cd D:\agy\agy-page
python -m http.server 8765
```
그다음 브라우저에서 http://localhost:8765/ 을 엽니다. 서버 창을 닫으면 사이트도 꺼집니다.

## 배포 (GitHub Pages)
`main` 브랜치에 올리면 1~2분 뒤 사이트에 자동 반영됩니다. 처음 설정할 때는 저장소의 **Settings → Pages**에서 **Build and deployment**의 Branch를 `main`으로 고르고 **Save**를 누르세요.
