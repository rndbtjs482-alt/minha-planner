import StudyTime from "./StudyTime.jsx";
import AreaSection from "./AreaSection.jsx";
import BookLibrary from "./BookLibrary.jsx";
import MomMessage from "./MomMessage.jsx";

export default function CheckTab({ data, stats, days, totMin, booksRead, editMode, onToggleEdit, actions }) {
  return (
    <>
      <div className="editbar">
        {editMode && (
          <input
            className="namebox"
            value={data.childName}
            onChange={(e) => actions.setChildName(e.target.value)}
            placeholder="아이 이름"
            title="플래너 주인공 이름"
          />
        )}
        <button className="reset" onClick={actions.resetWeek}>🔄 이번 주 초기화</button>
        <button className={editMode ? "on" : ""} onClick={onToggleEdit}>
          {editMode ? "✅ 편집 끝내기" : "🛠️ 엄마 모드"}
        </button>
      </div>

      <StudyTime days={days} studyMin={data.studyMin} totMin={totMin} onSetMin={actions.setMin} />

      {data.areas.map((area) => (
        <AreaSection
          key={area.id}
          area={area}
          missions={data.missions.filter((m) => m.area === area.id)}
          stat={stats.find((s) => s.key === area.id)}
          days={days}
          editMode={editMode}
          actions={actions}
        />
      ))}

      {editMode && (
        <button className="add add-area" onClick={actions.addArea}>➕ 새 과목 추가</button>
      )}

      <BookLibrary
        childName={data.childName}
        books={data.books}
        booksRead={booksRead}
        actions={actions}
      />

      <MomMessage momMsg={data.momMsg} onSave={actions.setMom} />
    </>
  );
}
