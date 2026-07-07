export default function StudyTime({ days, studyMin, totMin, onSetMin }) {
  return (
    <div className="card">
      <h2 className="sec" style={{ color: "#3fa3d6" }}>⏰ 매일 공부 시간 (분)</h2>
      <div className="times">
        {days.map((dn, di) => (
          <div className="d" key={dn}>
            <div className="dl">{dn}</div>
            <input
              type="number"
              min="0"
              inputMode="numeric"
              value={studyMin[di] || ""}
              onChange={(e) => onSetMin(di, e.target.value)}
              placeholder="0"
            />
          </div>
        ))}
      </div>
      <p style={{ textAlign: "right", fontSize: 12, color: "#64748b", margin: "8px 0 0" }}>
        합계 <b style={{ color: "#3fa3d6" }}>{totMin}분</b>
      </p>
    </div>
  );
}
