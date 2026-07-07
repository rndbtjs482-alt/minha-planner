import { useState } from "react";

export default function MomMessage({ momMsg, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const startEdit = () => {
    setDraft(momMsg);
    setEditing(true);
  };
  const save = () => {
    onSave(draft.trim() || momMsg);
    setEditing(false);
  };

  return (
    <div className="mom">
      <p className="lbl">💌 엄마의 응원 한마디</p>
      {editing ? (
        <>
          <textarea rows={2} value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button className="save-q save-m" onClick={save}>✅ 저장</button>
        </>
      ) : (
        <>
          <p className="msg">{momMsg}</p>
          <button
            className="mini-btn pink"
            style={{ marginTop: 8, background: "rgba(255,255,255,.7)" }}
            onClick={startEdit}
          >
            ✏️ 메시지 바꾸기
          </button>
        </>
      )}
    </div>
  );
}
