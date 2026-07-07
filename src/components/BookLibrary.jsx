export default function BookLibrary({ childName, books, booksRead, actions }) {
  return (
    <section className="area" style={{ background: "#FFD1DC66" }}>
      <h2 style={{ margin: "0 0 2px", fontSize: 15, fontWeight: 800, color: "#475569" }}>
        📚 {childName}의 한글책 도서관
      </h2>
      <p style={{ fontSize: 12, color: "#64748b", margin: "0 0 12px" }}>
        이번 주 총 <b style={{ color: "#ec6fa3" }}>{booksRead}</b>권 읽었어요! (목표 7권) · 읽은 책은 📕을 눌러 표시하고 제목을 적어요 ✨
      </p>
      {books.map((b, i) => (
        <div className="book" key={i}>
          <button className={`bk ${b.read ? "on" : ""}`} onClick={() => actions.toggleBook(i)}>📕</button>
          <input
            value={b.title}
            onChange={(e) => actions.setBookTitle(i, e.target.value)}
            placeholder={`${i + 1}번째 책 제목`}
          />
          <button className="bookdel" onClick={() => actions.delBook(i)} title="삭제">✕</button>
        </div>
      ))}
      <button className="add" onClick={actions.addBook}>➕ 책 칸 추가</button>
    </section>
  );
}
