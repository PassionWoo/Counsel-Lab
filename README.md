# Counsel Lab · 우정열의 계산상담학 포트폴리오

상담 과정에서 한 사람의 감정과 행동이 어떻게 연결되는지 탐구하는 연구와 도구를 소개합니다. 기존 Counsel Lab의 청회색 배너와 네트워크 그림을 사용했습니다.

[GitHub Pages 배포 주소](https://passionwoo.github.io/Counsel-Lab/) · [Counsel Lab 카페](https://cafe.naver.com/counsellab)

## 화면

![데스크톱 첫 화면](images/desktop.png)

<img src="images/mobile.png" alt="모바일 첫 화면" width="320">

## 구성과 실행

- `index.html`에 소개, 연구 방법, 프로젝트, 문의 양식과 메뉴를 구성했습니다.
- `css/style.css`에서 CSS 변수, Flexbox, Grid, 미디어 쿼리로 화면을 구성합니다.
- `js/main.js`에서 순수 JavaScript, fetch, async/await, localStorage, IntersectionObserver를 사용합니다.
- `images/`에는 원본 이미지 두 장과 실행 화면 두 장이 있습니다.
- 빌드나 패키지 설치 없이 VS Code Live Server로 index.html을 열 수 있습니다.

## 문의 수신 설정

인증된 Counsel Lab Contact 폼의 공개 주소 `https://formspree.io/f/maejlbgk`를 `js/main.js`의 `FORM_URL` 및 HTML 폼의 `action`에 설정했습니다. 비밀 키는 사용하지 않습니다.

입력 검사 후 이름, 이메일, 메시지를 POST로 전송합니다. 전송 중 중복 제출을 막고 실패 시 입력값을 유지합니다. 배포 후 테스트 문의를 보내 실제 이메일 수신을 확인해야 합니다.

## 배포

1. GitHub의 PassionWoo 계정에서 Counsel-Lab 공개 저장소를 만듭니다.
2. 압축을 풀고 index.html, README.md, CHECKLIST.md, css, js, images를 저장소 최상위에 함께 올립니다.
3. Settings → Pages → Deploy from a branch → main → /(root)에서 저장합니다.
4. 위 주소에서 PC와 휴대폰으로 [검증표](CHECKLIST.md)를 확인합니다. 다른 저장소 이름을 선택하면 README의 주소도 수정합니다.

## 동작 기준

모바일부터 시작해 768px에서 데스크톱 메뉴와 다열 구조로, 1024px에서 넓은 여백과 큰 제목으로 전환합니다. 모바일 퍼스트는 모바일에 필요한 기본 스타일을 먼저 적용하고 min-width 미디어 쿼리로 큰 화면의 스타일을 확장합니다. 모바일에서 복잡한 데스크톱 레이아웃을 적용하고 다시 덮어쓰는 작업을 줄일 수 있어 초기 스타일 계산과 레이아웃(초기 렌더링)의 복잡성을 낮추는 데 유리합니다. 다만 미디어 쿼리만으로 CSS 다운로드 용량이나 렌더링 시간이 반드시 감소하는 것은 아니며 실제 성능은 이미지 용량과 리소스 로딩 등에도 영향을 받습니다. 스크롤이 60px을 넘으면 헤더 배경을 바꾸고, 300px을 넘으면 맨 위로 버튼을 표시합니다. 카드가 20% 보이면 한 번 나타납니다. 동작 줄이기 설정에서는 타이핑과 등장 애니메이션을 생략합니다.

GitHub에서 최근 갱신한 공개 저장소를 최대 100개 읽어 포크를 제외하고 Rorschach95와 PBT_Curve_Map만 표시합니다. 언어 필터는 API의 대표 언어를 사용하므로 두 저장소의 언어가 같으면 해당 언어 한 종류만 나타납니다. 연구 구상은 별도 카드에 표시합니다.
