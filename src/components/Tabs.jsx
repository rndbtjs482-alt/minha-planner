export default function Tabs({ tab, onChange }) {
  return (
    <div className="tabs">
      <button className={`tab ${tab === "check" ? "active" : ""}`} onClick={() => onChange("check")}>
        📝 오늘의 미션
      </button>
      <button className={`tab ${tab === "dash" ? "active" : ""}`} onClick={() => onChange("dash")}>
        📊 나의 리포트
      </button>
    </div>
  );
}
