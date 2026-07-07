// 기본 과목(영역) — 편집 모드에서 자유롭게 추가/수정/삭제 가능
export const DEFAULT_AREAS = [
  { id: "English", label: "English", emoji: "💙", color: "#A7D8FF" },
  { id: "Math", label: "Math", emoji: "💖", color: "#FFB6CE" },
  { id: "Korean", label: "Korean", emoji: "💛", color: "#FCE38A" },
  { id: "학습지", label: "학습지", emoji: "💚", color: "#A8E6CF" },
  { id: "Bible", label: "Bible", emoji: "💜", color: "#D9AEE0" },
];

// 새 과목을 추가할 때 순서대로 배정되는 파스텔 색상
export const PALETTE = [
  "#FFD3B6", "#B5EAEA", "#F6D6FF", "#C7F0BD",
  "#FFE0AC", "#BFD8FF", "#FFC9DE", "#D0F4DE",
];

const RAW_MISSIONS = [
  ["English", "인투리딩학습", 5], ["English", "인투리딩노잇쇼잇", 5], ["English", "인투리딩퀴즈", 5], ["English", "인투리딩라이팅", 3],
  ["English", "Voca Exercise", 5], ["English", "Weekly Assessment", 1], ["English", "그래머", 5], ["English", "리라이팅 (학습)", 3],
  ["English", "Before Class (퍼플온클)", 5], ["English", "After Class (퍼플온클)", 5], ["English", "KD 영상 (퍼플온클)", 5],
  ["English", "써머리라이팅 (퍼플온클)", 5], ["English", "보카라이팅 (퍼플온클)", 5], ["English", "리라이팅 (퍼플온클)", 5],
  ["English", "IXL", 5], ["English", "주3회 리딩랩 도서 읽고 퀴즈", 3],
  ["Math", "왕수학 4-2 숙제", 5], ["Math", "디딤돌 최상위S 5-1 숙제", 5], ["Math", "디딤돌 기본+응용 6-1 숙제", 5],
  ["Korean", "초능력 어휘력 (매일 하나씩)", 7], ["Korean", "빠작 비문학 독해 4단계 (주말 미션)", 2],
  ["학습지", "눈높이 한자", 5], ["학습지", "눈높이 국어", 5], ["학습지", "눈높이 수학", 5],
  ["Bible", "말씀 묵상 (QT)", 7],
];

export const DEFAULT_MISSIONS = RAW_MISSIONS.map((m, i) => ({
  id: "m" + i,
  area: m[0],
  name: m[1],
  target: m[2],
  days: [false, false, false, false, false, false, false],
}));

export const QUOTES = [
  "민하가 스스로 채워나가는 소중한 하루하루! ✨",
  "오늘의 작은 노력이 모여 내일의 멋진 민하가 될 거야! 💪",
  "민하는 할 수 있어! 한 걸음씩 천천히 가도 괜찮아 🌈",
  "실수해도 괜찮아, 다시 도전하는 네가 진짜 멋져! ⭐",
  "꾸준함이 최고의 재능이야. 오늘도 화이팅! 🌟",
  "어제보다 한 뼘 더 자란 민하, 정말 대견해 💕",
  "공부는 미래의 나에게 주는 반짝이는 선물이야 🎁",
  "포기하지 않는 네가 제일 멋져! 💖",
  "작은 별들이 모여 반짝이는 밤하늘이 되는 거야 ✨",
];

export const DEFAULT_MOM = "우리 민하 정말 최고야! 사랑해! 💕";

// Firestore 문서 하나 = 플래너 하나의 전체 초기 상태
export function defaultPlanner() {
  return {
    childName: "민하",
    areas: JSON.parse(JSON.stringify(DEFAULT_AREAS)),
    missions: JSON.parse(JSON.stringify(DEFAULT_MISSIONS)),
    studyMin: [0, 0, 0, 0, 0, 0, 0],
    books: Array.from({ length: 7 }, () => ({ read: false, title: "" })),
    quote: QUOTES[0],
    momMsg: DEFAULT_MOM,
  };
}
