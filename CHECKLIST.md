# 제출 전 확인표

코디세이 반응형 포트폴리오 안내서 2쪽과 21–22쪽 기준입니다. 로컬 화면은 Qt WebEngine으로 확인했습니다.

| 대상 | 구현과 확인 방법 | 상태 |
|---|---|---|
| 파일 구조와 HTML | header, nav, main, section, article, footer 사용. Hero, About, Skills, Projects, Contact, Footer와 앵커, 이미지 alt, label 연결 | 코드 확인 |
| CSS | 기본·다크 변수, 내비 Flexbox, 카드 Grid, hover와 transition, 그림자 | 코드 확인 |
| 반응형 | 320, 375, 390, 767, 768, 1024, 1440px에서 문서 가로 넘침 없음 | 로컬 확인 |
| JS | defer, const와 let, addEventListener 사용. var와 인라인 onclick 없음 | 코드 확인 |
| 탐색 | 모바일 메뉴 열기와 링크 선택 후 닫기, 부드러운 이동, 헤더 배경, 맨 위로 이동 | 로컬 확인 |
| 등장 효과 | IntersectionObserver의 threshold 0.2, 한 번 표시 후 관찰 해제 | 코드 확인 |
| 문의 검사 | 공백과 이메일 형식, 각 칸 아래 오류, 전송 실패 시 보존 및 성공 시 초기화 | 검사 및 모의 전송 확인 |
| GitHub | 로딩, 결과 카드, 빈 목록, 오류와 재시도, 무관한 저장소 제외 | 모의 응답 확인 |
| 보너스 1 | 언어 선택과 전체 버튼으로 목록 갱신 | 모의 응답 확인 |
| 보너스 2 | Hero 문구를 한 글자씩 출력 | 로컬 확인 |
| 보너스 3 | Formspree 공개 주소 연결 완료, 실제 문의 발송과 수신함 도착 확인 | 주소 설정 완료 · 배포 후 실수신 확인 필요 |
| 보너스 4 | 저장값이 없으면 시스템 테마를 따름. 버튼으로 바꾼 테마 저장 | 저장 확인. 배포 후 새로고침과 시스템 전환 재확인 |
| 배포와 문서 | README, 기술, 기준값, 예정 주소, 데스크톱·모바일 화면 포함 | 업로드 후 실제 URL 확인 필요 |

배포 후 GitHub 요청이 Network에서 성공하는지, 개발자 도구 Console에 오류가 없는지 확인합니다. 실제 휴대폰에서도 메뉴와 프로젝트 링크를 확인합니다. 외부 요청 실패 시에도 세 프로젝트 소개와 카페 링크는 유지됩니다.

## 안내서 마지막 여섯 질문에 대한 설명

1. **구조** — 탐색은 nav, 독립된 주제는 section, 개별 프로젝트는 article로 표시했습니다. div는 주로 정렬과 묶음에 사용했습니다.
2. **배치** — Flexbox로 메뉴 항목을 한 줄에 정렬하고 Grid로 카드의 열과 행을 나눕니다.
3. **이벤트** — querySelector로 햄버거 버튼을 찾고 addEventListener로 클릭을 감지합니다. openMenu가 메뉴 클래스와 aria-expanded를 함께 바꿉니다.
4. **문법** — 화살표 함수로 배열 처리 규칙을 정의하고 구조분해로 name과 language를 꺼냅니다. filter는 표시할 저장소를 고르고 map은 카드 요소로 변환합니다.
5. **비동기 처리** — fetchProjects가 요청 전 loading을 설정합니다. 결과 수와 예외에 따라 success, empty, error를 선택하고 renderProjects가 해당 화면을 그립니다. 다시 시도 버튼은 같은 요청을 새로 시작합니다.
6. **상태와 화면** — 테마 버튼을 누르면 theme 값이 바뀌고 localStorage에 저장됩니다. renderTheme이 html의 data-theme을 바꾸면 CSS 변수가 전환됩니다. 폼 오류와 저장소 목록도 이벤트에 따라 상태를 계산한 뒤 화면에 반영합니다.
