export default function AreaSection({ area, missions, stat, days, editMode, actions }) {
  return (
    <section className="area" style={{ background: area.color + "55" }}>
      <div className="area-head">
        {editMode ? (
          <div className="edit-row" style={{ flex: 1, marginRight: 8 }}>
            <input
              className="emo"
              value={area.emoji}
              onChange={(e) => actions.setAreaEmoji(area.id, e.target.value)}
              title="이모지"
            />
            <input
              className="name"
              value={area.label}
              onChange={(e) => actions.setAreaLabel(area.id, e.target.value)}
              placeholder="과목 이름"
            />
            <button className="trash" onClick={() => actions.delArea(area.id)} title="과목 삭제">🗑️</button>
          </div>
        ) : (
          <h2>{area.emoji} {area.label}</h2>
        )}
        <span className="badge">{stat ? stat.pct : 0}%</span>
      </div>

      {missions.map((m) => (
        <div className="mission" key={m.id}>
          {editMode ? (
            <div className="edit-row">
              <input
                className="name"
                value={m.name}
                onChange={(e) => actions.setMissionName(m.id, e.target.value)}
              />
              <span className="tl">목표</span>
              <input
                className="tgt"
                type="number"
                min="1"
                value={m.target}
                onChange={(e) => actions.setMissionTarget(m.id, e.target.value)}
              />
              <button className="trash" onClick={() => actions.delMission(m.id)}>🗑️</button>
            </div>
          ) : (
            <>
              <div className="mtitle">
                {m.name} <span className="frac">({m.days.filter(Boolean).length}/{m.target})</span>
              </div>
              <div className="days">
                {days.map((dn, di) => (
                  <button
                    key={di}
                    className={`day ${m.days[di] ? "on" : ""}`}
                    onClick={() => actions.toggleDay(m.id, di)}
                  >
                    {m.days[di] ? "♥" : dn}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      ))}

      {editMode && (
        <button className="add" onClick={() => actions.addMission(area.id)}>
          ➕ {area.label} 미션 추가
        </button>
      )}
    </section>
  );
}
