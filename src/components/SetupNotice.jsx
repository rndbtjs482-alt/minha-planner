export default function SetupNotice() {
  return (
    <div className="wrap">
      <div className="deco">⭐ 💕 ✨ 💙 ⭐ 💖 ✨</div>
      <h1>🌟 Study Tracker 🌟</h1>
      <div className="setup">
        <h2>🔧 Firebase 설정이 필요해요!</h2>
        <p>아직 <code>src/firebase.js</code>에 Firebase 설정값이 없어요. 딱 3분이면 끝나요:</p>
        <ol>
          <li><b>console.firebase.google.com</b> 접속 → 프로젝트 추가</li>
          <li>프로젝트 설정(⚙️) → 일반 → 웹 앱(&lt;/&gt;) 추가</li>
          <li>화면의 <code>firebaseConfig</code> 값을 <code>src/firebase.js</code>에 붙여넣기</li>
          <li>왼쪽 메뉴 → <b>Firestore Database</b> → 데이터베이스 만들기 (테스트 모드)</li>
        </ol>
        <p>자세한 순서는 프로젝트의 <code>README.md</code>에 그림처럼 정리해 두었어요 💕</p>
      </div>
    </div>
  );
}
