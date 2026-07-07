export default function Dashboard({ data, stats, totMin, booksRead }) {
  const donutData = stats.filter((a) => a.done > 0);
  const totalDone = stats.reduce((a, s) => a + s.done, 0);
  const totalTarget = stats.reduce((a, s) => a + s.target, 0);
  const overallPct = totalTarget ? Math.round((totalDone / totalTarget) * 100) : 0;

  // 도넛 차트 조각 계산
  const r = 53;
  const C = 2 * Math.PI * r;
  let acc = 0;
  const circles = donutData.map((s) => {
    const len = (s.done / totalDone) * C;
    const el = (
      <circle
        key={s.key}
        r={r}
        cx="60"
        cy="60"
        fill="none"
        stroke={s.color}
        strokeWidth="14"
        strokeDasharray={`${len} ${C - len}`}
        strokeDashoffset={-acc}
        strokeLinecap="round"
      />
    );
    acc += len;
    return el;
  });

  const readList = data.books.filter((b) => b.read && b.title);

  return (
    <>
      <div className="card big">
        <p className="l">⏰ 이번 주 총 공부시간</p>
        <p className="v">{Math.floor(totMin / 60)}시간 {totMin % 60}분</p>
      </div>

      <div className="card">
        <h2 className="sec" style={{ color: "#ec6fa3", textAlign: "center" }}>🎯 영역별 미션 달성 비율</h2>
        {donutData.length === 0 ? (
          <p className="empty">미션을 체크하면 차트가 나타나요! ✨</p>
        ) : (
          <>
            <div className="donut-wrap">
              <svg width="180" height="180" viewBox="0 0 120 120">
                <g transform="rotate(-90 60 60)">{circles}</g>
              </svg>
              <div className="donut-center">
                <div className="p">{overallPct}%</div>
                <div className="s">전체 달성 ⭐</div>
              </div>
            </div>
            <div className="legend">
              {donutData.map((s) => (
                <span key={s.key}>
                  <i className="dot" style={{ background: s.color }} />
                  {s.label} {s.done}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="card">
        <h2 className="sec" style={{ color: "#3fa3d6" }}>📈 영역별 목표 달성률</h2>
        {stats.map((a) => (
          <div className="bar-item" key={a.key}>
            <div className="bar-top">
              <span className="nm">{a.emoji} {a.label}</span>
              <span className="vl">{a.done}/{a.target} · {a.pct}%</span>
            </div>
            <div className="track">
              <div className="fill" style={{ width: `${Math.min(a.pct, 100)}%`, background: a.color }} />
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <h2 className="sec" style={{ margin: 0, color: "#ec6fa3" }}>📚 독서 7권 도전!</h2>
          <b style={{ color: "#ec6fa3", fontSize: 14 }}>{booksRead} / 7권</b>
        </div>
        <div className="gauge">
          <div className="gf" style={{ width: `${Math.min((booksRead / 7) * 100, 100)}%` }}>
            {booksRead > 0 ? "💖" : ""}
          </div>
        </div>
        {readList.length > 0 && (
          <div className="readlist">
            <p style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", margin: "0 0 4px" }}>읽은 책 목록 ✨</p>
            {readList.map((b, i) => (
              <p className="rl" key={i}>💕 {b.title}</p>
            ))}
          </div>
        )}
        {booksRead >= 7 && (
          <p style={{ textAlign: "center", fontSize: 14, fontWeight: 700, color: "#ec6fa3", marginTop: 12 }}>
            🎉 목표 달성! {data.childName} 최고! 🎉
          </p>
        )}
      </div>
    </>
  );
}
