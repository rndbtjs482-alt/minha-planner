# 🌟 민하의 주간 스터디 플래너 (React + Firebase 실시간 동기화)

아이폰·아이패드·갤럭시·PC 어디서 접속해도 **하나의 링크로 100% 실시간 동기화**되는 주간 학습 플래너입니다. 기존 HTML(LocalStorage) 버전의 디자인과 기능을 그대로 유지하면서 저장소만 Firebase Firestore로 바꿨어요.

---

## 1. 빠른 시작

```bash
# 1) 패키지 설치
npm install

# 2) src/firebase.js에 Firebase 설정 붙여넣기 (아래 2번 참고)

# 3) 로컬 실행
npm run dev
```

필요한 패키지를 개별로 설치한다면:

```bash
npm install react react-dom firebase xlsx html2canvas
npm install -D vite @vitejs/plugin-react
```

---

## 2. Firebase 설정 (딱 한 번, 약 3분)

1. **https://console.firebase.google.com** 접속 → **프로젝트 추가** (이름 예: `family-planner`)
   - Google 애널리틱스는 꺼도 됩니다.
2. 프로젝트 대시보드 → **⚙️ 프로젝트 설정 → 일반** → 아래 "내 앱" → **웹 앱(</>) 추가**
   - 앱 닉네임 아무거나 (예: `minha-planner`) → 등록
   - 화면에 나오는 `firebaseConfig` 객체를 복사
3. 복사한 값을 **`src/firebase.js`** 의 `firebaseConfig`에 그대로 붙여넣기
4. 왼쪽 메뉴 → **빌드 → Firestore Database → 데이터베이스 만들기**
   - 위치: `asia-northeast3 (서울)` 추천
   - **테스트 모드로 시작** 선택
5. (권장) Firestore → **규칙** 탭에 프로젝트에 포함된 `firestore.rules` 내용을 붙여넣고 게시
   - 테스트 모드는 30일 후 만료되므로, 이 규칙으로 바꿔두면 계속 사용 가능해요.

> 💡 웹용 firebaseConfig(apiKey 등)는 비밀번호가 아니라 "주소" 같은 공개 값이라 코드에 넣어도 괜찮아요. 데이터 보호는 Firestore 규칙이 담당합니다.

---

## 3. 멀티 플래너 관리 구조 (Firestore 설계)

Firebase 계정 하나로 여러 플래너를 **완전히 독립적으로** 운영합니다:

```
Firestore
└─ planners (컬렉션)
   ├─ minha (문서)  ← 기본:  https://내주소.vercel.app/
   ├─ juwon (문서)  ← https://내주소.vercel.app/?planner=juwon
   └─ test  (문서)  ← https://내주소.vercel.app/?planner=test
```

- **문서 하나 = 플래너 하나.** 데이터가 절대 섞이지 않아요.
- URL에 `?planner=이름`만 붙이면 새 플래너가 기본 미션 세트로 자동 생성됩니다.
- 배포는 한 번만 하고, 아이별로 링크만 다르게 주면 끝!
- 각 문서 안에는 `childName, areas, missions, studyMin, books, quote, momMsg, updatedAt`이 저장됩니다.

---

## 4. 프로젝트 구조

```
src/
├─ main.jsx                 # 엔트리
├─ App.jsx                  # ⭐ 상태 관리 + Firestore 실시간 구독/저장 (핵심)
├─ firebase.js              # Firebase 설정 + 플래너 ID 결정
├─ styles.css               # 원본 파스텔 핑크&블루 테마 그대로
├─ data/defaults.js         # 기본 과목/미션/명언 초기값
├─ utils/
│  ├─ dates.js              # 주간 날짜 계산
│  ├─ excel.js              # 엑셀 저장 (2시트 + COUNTIF/SUMIF 수식)
│  └─ image.js              # html2canvas 이미지 저장
└─ components/
   ├─ Header.jsx            # 타이틀 + 명언(랜덤/직접쓰기) + 동기화 표시
   ├─ Tabs.jsx              # 오늘의 미션 / 나의 리포트 탭
   ├─ CheckTab.jsx          # 미션 탭 전체 (편집바 포함)
   ├─ StudyTime.jsx         # 매일 공부 시간(분) + 합계
   ├─ AreaSection.jsx       # 과목 카드 (미션 체크 / 편집 모드)
   ├─ BookLibrary.jsx       # 한글책 도서관 (7권 목표)
   ├─ MomMessage.jsx        # 💌 엄마의 응원 한마디
   ├─ Dashboard.jsx         # 도넛 차트 + 달성률 바 + 독서 게이지
   ├─ BottomBar.jsx         # 📸 이미지 / 📥 엑셀 저장 버튼
   └─ SetupNotice.jsx       # Firebase 미설정 시 안내 화면
```

---

## 5. 동기화 동작 방식

- **읽기**: `onSnapshot`으로 문서를 실시간 구독 → 다른 기기의 변경이 즉시 화면에 반영
- **쓰기**: 입력 후 0.5초 디바운스 → `setDoc(…, { merge: true })`로 저장 (타이핑마다 서버 호출하지 않아 무료 한도 내에서 넉넉히 사용 가능)
- 화면을 닫거나 앱을 전환하면 저장 안 된 변경을 즉시 flush
- 내 기기에서 쓴 변경의 로컬 에코는 건너뛰어 입력 중 끊김 없음
- 같은 칸을 두 기기에서 동시에 수정하면 나중에 저장된 쪽이 남습니다(가족용으로는 충분한 방식)

## 6. 주요 기능

- ⏰ 매일 공부 시간(분) 입력 + 주간 합계 (리포트 탭 총 공부시간과 연동)
- 🛠️ **엄마 모드**: 과목(이모지·이름) & 미션(이름·목표) 추가/수정/삭제, 아이 이름 변경
- 📚 주 7권 독서 게이지 + 읽은 책 목록
- 🔄 랜덤 명언 + 직접 쓰기, 💌 엄마의 응원 한마디 (실시간 반영!)
- 📸 이미지 저장(html2canvas) / 📥 엑셀 저장(수식 포함 2시트)
- 🔄 이번 주 초기화 (미션 목록·명언·응원 메시지는 유지)

---

## 7. Vercel 배포

1. 프로젝트를 GitHub에 올리기 (또는 CodeSandbox에서 import)
2. https://vercel.com → **Add New Project** → 저장소 선택
3. Framework Preset: **Vite** (자동 감지) → Deploy
4. 나온 주소를 가족 모두에게 공유! 홈 화면에 추가하면 앱처럼 사용 가능
   - 아이폰: Safari 공유 버튼 → "홈 화면에 추가"
   - 갤럭시: Chrome 메뉴 → "홈 화면에 추가"

---

## 8. 자주 묻는 질문

**Q. 무료로 계속 쓸 수 있나요?**
Firestore 무료 한도(하루 읽기 5만·쓰기 2만)는 가족용 플래너로는 사실상 무제한이에요. 디바운스 저장 덕분에 실제 사용량은 훨씬 적습니다.

**Q. 기존 HTML 버전에 기록한 데이터는?**
LocalStorage는 기기 안에만 있어서 자동 이전은 안 돼요. 새 버전 첫 접속 시 기본 미션 세트로 시작하고, 이후 기록은 모두 클라우드에 저장됩니다.

**Q. 다른 사람이 링크를 알면 볼 수 있나요?**
네, 링크 기반 공유 구조예요. 걱정되면 `?planner=minha-x7k2`처럼 예측하기 어려운 ID를 쓰세요.
