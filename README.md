# Rising Star Talk 큐카드

진로 인터뷰 말하기 수행평가를 위한 학생용 큐카드 앱과 교사용 관리 화면이에요.

| 화면 | 주소 | 하는 일 |
|---|---|---|
| 학생 화면 | `https://ssophiee-915.github.io/rising-star-talk/` | 큐카드 5장 작성, 질문 주고받기, 연습실(단계별 말하기·인터뷰 리허설·깜짝 질문), 발표 카드, 인쇄·녹음 |
| 교사용 화면 | `https://ssophiee-915.github.io/rising-star-talk/teacher.html` | 실시간 제출 현황, 학생별 상세, CSV 내려받기, 제출물·발표 카드 일괄 인쇄, 기기 변경 허용 |

## 파일

- `index.html` 학생 화면
- `teacher.html` 교사용 화면
- `firebase-config.js` Firebase 설정값(여기만 고치면 돼요)
- `firestore.rules` Firestore 보안 규칙(Firebase 콘솔에 붙여 넣어요)

## 처음 한 번만 하는 설정

### 1. GitHub Pages 켜기
저장소 **Settings › Pages**에서 Source를 **Deploy from a branch**, Branch를 **main / (root)** 으로 고르고 Save를 눌러요. 1~2분 뒤 위 주소로 열려요.

### 2. Firebase 프로젝트 준비
1. [Firebase 콘솔](https://console.firebase.google.com)에서 프로젝트를 만들어요.
2. **Authentication › 로그인 방법**에서 **익명**과 **Google**을 사용 설정해요.
3. **Authentication › 설정 › 승인된 도메인**에 `ssophiee-915.github.io`를 추가해요.
4. **Firestore Database › 데이터베이스 만들기**: 위치 `asia-northeast3 (서울)`, 프로덕션 모드.
5. **Firestore › 규칙** 탭에 `firestore.rules` 내용을 모두 붙여 넣고, `TEACHER_EMAIL@example.com`을 선생님 Google 이메일로 바꾼 뒤 **게시**해요.
6. **프로젝트 설정 › 내 앱 › 웹 앱 추가(</>)** 로 나온 `firebaseConfig` 값을 `firebase-config.js`의 `firebase:` 자리에 붙여 넣어요. GitHub에서 파일을 열고 연필 아이콘으로 고친 뒤 Commit하면 돼요.

### 3. 확인
- 시크릿 창에서 학생 화면을 열고 학번·이름을 적어 **시작하기**를 눌러요. 오른쪽 위에 "선생님께 저장됨"이 보이면 연결된 거예요.
- 교사용 화면에서 Google로 로그인하면 방금 저장한 기록이 보여요.
- 교사용 화면과 학생 화면을 같은 브라우저에서 함께 열어도 로그인은 따로 관리돼요.

## 이렇게 작동해요

- 학생은 **학번 + 이름**으로 시작해요. 계정이나 비밀번호는 없어요.
- 쓰는 내용은 기기에 바로 저장되고, 잠시 뒤 서버에도 자동으로 저장돼요. 인터넷이 끊겨도 기기에는 남아요.
- 학번 하나는 처음 저장한 기기와 연결돼요. 다른 학생이 같은 학번으로 덮어쓰는 것을 막기 위해서예요.
- 학생이 기기를 바꿔야 하면 교사용 화면에서 그 학생을 열고 **기기 변경 허용**을 누르세요. 학생이 새 기기에서 같은 학번으로 시작하면 기록을 이어서 불러와요.
- 녹음은 서버에 올라가지 않아요. 학생 기기에서 다시 듣거나 파일로 저장해요.
- 인쇄는 학생 화면(저장·제출)과 교사용 화면(제출물 인쇄, 발표 카드 일괄 인쇄) 모두에서 할 수 있어요. 인쇄 창에서 "PDF로 저장"을 고르면 PDF로도 받을 수 있어요.

## 개인정보와 운영 팁

- 서버에는 학번, 이름, 큐카드 내용, 연습 기록만 저장돼요. 학교 개인정보 처리 지침에 맞는지 먼저 확인해 주세요. 이름 대신 학번만 쓰게 하는 것도 방법이에요.
- 평가가 끝나면 교사용 화면에서 **CSV 내려받기**로 보관한 뒤, Firebase 콘솔 › Firestore에서 `rst2026` 컬렉션을 지우면 돼요.
- 다음 학기에 다시 쓸 때는 `firebase-config.js`의 `collection`과 `firestore.rules`의 `match /rst2026/`을 같은 새 이름(예: `rst2027`)으로 바꾸면 새 명단으로 시작해요.

copyright 쏘피T
