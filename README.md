# Counsel Lab · 우정열의 계산상담학 포트폴리오

상담 과정에서 한 사람의 감정과 행동이 어떻게 연결되는지 탐구하는 연구와 도구를 소개합니다. 기존 Counsel Lab의 청회색 배너와 네트워크 그림을 사용했습니다.

[GitHub Pages 배포 주소](https://passionwoo.github.io/Counsel-Lab/) · [Counsel Lab 카페](https://cafe.naver.com/counsellab)

## 프로젝트 상태를 한곳에서 관리하는 이유

[프로젝트 코드](js/main.js)의 `state`는 요청 결과(`status`), 표시 대상 저장소 원본 목록(`repos`), 선택한 언어(`filter`)를 함께 관리합니다. 화면에서 선택된 버튼과 카드를 따로 읽어 판단하면 버튼은 ‘전체’인데 카드에는 한 언어만 남을 수 있습니다. 그래서 `renderProjects()`가 같은 상태를 읽어 버튼의 `aria-pressed`와 카드 목록을 함께 갱신합니다.

예를 들어 언어 버튼을 누르면 `state.filter`만 바뀝니다. `filter()`로 새 배열을 만들기 때문에 `state.repos`는 그대로 남습니다. ‘전체’를 다시 누르면 API를 재호출하지 않고 원래 목록을 보여 줍니다. 목록이 잘못 보일 때도 저장된 값과 화면을 그리는 함수를 나누어 점검할 수 있습니다.

### 이벤트 → 상태 변경 → 화면 업데이트

| 무엇이 일어나는가 | 바뀌는 값 | 화면에 반영하는 방법 |
|---|---|---|
| 처음 접속하거나 ‘다시 시도’를 누름 | `fetchProjects()`가 `status`를 `loading`으로 바꾼 뒤 결과에 따라 `success`, `empty`, `error`로 변경 | 요청 전후에 `renderProjects()`를 호출해 로딩 문구 다음에 카드, 빈 목록 안내 또는 오류와 재시도 버튼을 표시 |
| 언어 버튼 클릭 | `state.filter`에 선택한 언어 저장 | `renderProjects()`가 선택 표시와 `#repos`의 카드를 다시 구성 |
| 테마 버튼 클릭 | 별도 변수 `theme`을 바꾸고 `localStorage`에 저장 | `renderTheme()`이 문서의 `data-theme`과 버튼 아이콘을 변경 |
| 문의 내용 입력 | `checkField()`가 각 입력값의 오류 문구를 계산 | `aria-invalid`와 입력칸 아래 문구를 갱신하고 올바른 값이면 오류를 지움 |

일반 JavaScript에서는 값을 바꿔도 화면이 저절로 바뀌지 않습니다. 그래서 필터 클릭 처리 함수에서 상태를 바꾼 직후 화면을 그리는 함수를 직접 호출합니다.

## 구조와 구현 선택

- **시맨틱 HTML** — 주 메뉴는 `nav`, 본문은 `main`, 주제별 구역은 `section`, 따로 읽을 수 있는 프로젝트 카드는 `article`로 구분합니다. 화면 낭독기 사용자가 주요 영역을 찾아 이동하기 쉽습니다.
- **Flexbox와 Grid** — 메뉴는 한 방향으로 항목을 정렬하므로 Flexbox를 씁니다. 프로젝트 카드는 여러 행의 열을 맞춰야 하므로 Grid를 씁니다. [스타일시트](css/style.css)의 `#repos`는 `auto-fit`과 `minmax`로 공간에 맞춰 열 개수를 조절합니다.
- **이벤트 연결과 유지보수** — `querySelector`로 햄버거 버튼을 찾고 `addEventListener`로 클릭을 연결합니다. 인라인 `onclick`을 피하면 메뉴 동작을 바꿀 때 HTML을 고칠 필요가 없습니다. 이벤트 위임은 자식의 클릭이 부모까지 전달되는 버블링을 이용해 부모에서 `event.target`으로 대상을 구별하는 방식입니다. 동적으로 추가되는 버튼도 리스너 하나로 처리할 수 있습니다. 현재 필터 버튼에는 각각 리스너를 붙이고 문서 수준에서는 버블링으로 햄버거 바깥 클릭을 감지합니다.
- **데이터 가공** — 화살표 함수로 배열의 각 항목에 적용할 규칙을 짧게 표현합니다. `filter()`로 포크를 제외하고 선정한 저장소만 남긴 뒤 구조분해 할당으로 `name`과 `language`를 꺼냅니다. 언어가 없으면 ‘기타’로 표시하고 `shown.map(createCard)`로 각 항목을 카드 요소로 바꿉니다.
- **비동기 요청과 오류 처리** — `request()`는 `await fetch()`로 응답을 기다립니다. 연결 실패는 요청 자체가 실패하지만 HTTP 403은 응답이 도착하므로 `response.ok`를 별도로 검사합니다. 두 경우 모두 `fetchProjects()`의 `catch`에서 오류 상태로 바꾸며 같은 재시도 안내를 표시합니다.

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

입력 검사 후 이름, 이메일, 메시지를 POST로 전송합니다. 전송 중 중복 제출을 막고 실패 시 입력값을 유지합니다. 배포 사이트에서 테스트 요청을 보내 Formspree의 성공 응답을 확인했습니다. 수신함 도착 여부는 별도 확인이 필요합니다.

## 배포

1. GitHub의 PassionWoo 계정에서 Counsel-Lab 공개 저장소를 만듭니다.
2. 압축을 풀고 index.html, README.md, CHECKLIST.md, css, js, images를 저장소 최상위에 함께 올립니다.
3. Settings → Pages → Deploy from a branch → main → /(root)에서 저장합니다.
4. 위 주소에서 PC와 휴대폰으로 [검증표](CHECKLIST.md)를 확인합니다. 다른 저장소 이름을 선택하면 README의 주소도 수정합니다.

## 동작 기준

모바일부터 시작해 768px에서 데스크톱 메뉴와 다열 구조로, 1024px에서 넓은 여백과 큰 제목으로 전환합니다. 모바일 퍼스트는 모바일에 필요한 기본 스타일을 먼저 적용하고 min-width 미디어 쿼리로 큰 화면의 스타일을 확장합니다. 모바일에서 복잡한 데스크톱 레이아웃을 적용하고 다시 덮어쓰는 작업을 줄일 수 있어 초기 스타일 계산과 레이아웃(초기 렌더링)의 복잡성을 낮추는 데 유리합니다. 다만 미디어 쿼리만으로 CSS 다운로드 용량이나 렌더링 시간이 반드시 감소하는 것은 아니며 실제 성능은 이미지 용량과 리소스 로딩 등에도 영향을 받습니다. 스크롤이 60px을 넘으면 헤더 배경을 바꾸고, 300px을 넘으면 맨 위로 버튼을 표시합니다. 카드가 20% 보이면 한 번 나타납니다. 동작 줄이기 설정에서는 타이핑과 등장 애니메이션을 생략합니다.

GitHub에서 최근 갱신한 공개 저장소를 최대 100개 읽어 포크를 제외하고 Rorschach95와 PBT_Curve_Map만 표시합니다. 언어 필터는 API의 대표 언어를 사용하므로 두 저장소의 언어가 같으면 해당 언어 한 종류만 나타납니다. 연구 구상은 별도 카드에 표시합니다.
