// ============================================================
// 🔥 Firebase 설정 파일
// ------------------------------------------------------------
// 1) https://console.firebase.google.com 접속 → 프로젝트 추가
// 2) 프로젝트 설정(⚙️) → 일반 → "내 앱" → 웹 앱(</>) 추가
// 3) 화면에 나오는 firebaseConfig 값을 아래에 그대로 붙여넣기
// 4) 콘솔 왼쪽 메뉴 → Firestore Database → "데이터베이스 만들기"
//    → 테스트 모드로 시작 (규칙은 README.md 참고)
// ============================================================
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCdUuoQ1ukXIukWs8vmhry53BEkGewAQxQ",
  authDomain: "minha-planner.firebaseapp.com",
  projectId: "minha-planner",
  storageBucket: "minha-planner.firebasestorage.app",
  messagingSenderId: "1009943999467",
  appId: "1:1009943999467:web:7fed985852e6948b3fdfae",
  measurementId: "G-D87H8QV92C"
};

// 설정을 아직 안 붙여넣었으면 안내 화면을 보여주기 위한 플래그
export const isConfigured = !firebaseConfig.apiKey.includes("여기에");

export const app = isConfigured ? initializeApp(firebaseConfig) : null;
export const db = isConfigured ? getFirestore(app) : null;

// ============================================================
// 📂 플래너 ID (멀티 플래너 관리 핵심!)
// ------------------------------------------------------------
// 하나의 Firebase 프로젝트 안에서 planners 컬렉션의
// "문서 하나 = 플래너 하나"로 완전히 독립 관리됩니다.
//
//   planners/
//     ├─ minha   ← https://내주소.vercel.app/            (기본값)
//     ├─ juwon   ← https://내주소.vercel.app/?planner=juwon
//     └─ test    ← https://내주소.vercel.app/?planner=test
//
// URL 뒤에 ?planner=이름 만 붙이면 새 플래너가 자동 생성되어
// 같은 코드로 여러 아이의 플래너를 링크만 다르게 운영할 수 있어요.
// ============================================================
const params = new URLSearchParams(window.location.search);
export const PLANNER_ID = (params.get("planner") || "minha").trim();
