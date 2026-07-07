export const DAYS = ["월", "화", "수", "목", "금", "토", "일"];

// 이번 주 월요일 ~ 일요일 날짜 배열 (예: "7/6")
export function getWeekDates() {
  const now = new Date();
  const day = now.getDay();
  const off = day === 0 ? -6 : 1 - day;
  const mon = new Date(now);
  mon.setDate(now.getDate() + off);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mon);
    d.setDate(mon.getDate() + i);
    return d.getMonth() + 1 + "/" + d.getDate();
  });
}
