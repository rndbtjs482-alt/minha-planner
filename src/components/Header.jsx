import { useState } from "react";

export default function Header({ childName, quote, dates, synced, plannerId, onRandomQuote, onSaveQuote }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const startEdit = () => {
    setDraft(quote);
    setEditing(true);
  };
  const save = () => {
    onSaveQuote(draft.trim() || quote);
    setEditing(false);
  };

  return (
    <>
      <div className="deco">⭐ 💕 ✨ 💙 ⭐ 💖 ✨</div>
      <h1>🌟 {childName}'s Study Tracker 🌟</h1>
      <div className="quote-box">
        {editing ? (
          <>
            <textarea rows={2} value={draft} onChange={(e) => setDraft(e.target.value)} />
            <button className="save-q" onClick={save}>✅ 저장</button>
          </>
        ) : (
          <>
            <p>{quote}</p>
            <div className="row-btns">
              <button className="mini-btn blue" onClick={onRandomQuote}>🔄 다른 명언</button>
              <button className="mini-btn pink" onClick={startEdit}>✏️ 직접 쓰기</button>
            </div>
          </>
        )}
      </div>
      <p className="week">이번 주 {dates[0]} ~ {dates[6]}</p>
      <p className="sync">{synced ? `☁️ 실시간 동기화 중 · ${plannerId}` : "연결 중..."}</p>
    </>
  );
}
