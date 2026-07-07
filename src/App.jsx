import { useEffect, useMemo, useRef, useState } from "react";
import { doc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";
import { db, isConfigured, PLANNER_ID } from "./firebase.js";
import { defaultPlanner, PALETTE, QUOTES } from "./data/defaults.js";
import { DAYS, getWeekDates } from "./utils/dates.js";
import Header from "./components/Header.jsx";
import Tabs from "./components/Tabs.jsx";
import CheckTab from "./components/CheckTab.jsx";
import Dashboard from "./components/Dashboard.jsx";
import BottomBar from "./components/BottomBar.jsx";
import SetupNotice from "./components/SetupNotice.jsx";

export default function App() {
  const [data, setData] = useState(null); // Firestore 문서 전체 (플래너 상태)
  const [tab, setTab] = useState("check");
  const [editMode, setEditMode] = useState(false);
  const [synced, setSynced] = useState(false);

  const wrapRef = useRef(null);
  const docRef = useRef(null);
  const pendingRef = useRef({});
  const timerRef = useRef(null);
  const dates = useMemo(() => getWeekDates(), []);

  // ── Firestore 실시간 구독 ──────────────────────────────
  useEffect(() => {
    if (!isConfigured) return;
    docRef.current = doc(db, "planners", PLANNER_ID);
    const unsub = onSnapshot(
      docRef.current,
      (snap) => {
        if (!snap.exists()) {
          // 처음 접속한 플래너 ID면 기본 데이터로 자동 생성
          const init = defaultPlanner();
          setDoc(docRef.current, { ...init, updatedAt: serverTimestamp() });
          setData(init);
          setSynced(true);
          return;
        }
        // 내 기기에서 방금 쓴 변경(로컬 에코)은 건너뛰어 타이핑 끊김 방지
        if (snap.metadata.hasPendingWrites) return;
        setData({ ...defaultPlanner(), ...snap.data() });
        setSynced(true);
      },
      (err) => {
        console.error("Firestore 연결 오류:", err);
        alert("데이터베이스 연결에 문제가 있어요 😢\nFirestore 보안 규칙과 인터넷 연결을 확인해 주세요.");
      }
    );
    return () => unsub();
  }, []);

  // ── 저장 (0.5초 디바운스 후 Firestore에 병합 저장) ──────
  const flush = () => {
    const p = pendingRef.current;
    pendingRef.current = {};
    if (!docRef.current || !Object.keys(p).length) return;
    setDoc(docRef.current, { ...p, updatedAt: serverTimestamp() }, { merge: true }).catch((e) =>
      console.error("저장 실패:", e)
    );
  };

  const patch = (updater) => {
    setData((prev) => {
      if (!prev) return prev;
      const partial = typeof updater === "function" ? updater(prev) : updater;
      Object.assign(pendingRef.current, partial);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(flush, 500);
      return { ...prev, ...partial };
    });
  };

  // 앱을 벗어나거나 화면이 가려질 때 저장 안 된 변경 즉시 반영
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") {
        clearTimeout(timerRef.current);
        flush();
      }
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onHide);
    };
  }, []);

  // ── 액션들 ─────────────────────────────────────────────
  const actions = {
    // 미션 체크/편집
    toggleDay: (id, di) =>
      patch((d) => ({
        missions: d.missions.map((m) =>
          m.id === id ? { ...m, days: m.days.map((v, i) => (i === di ? !v : v)) } : m
        ),
      })),
    setMissionName: (id, v) =>
      patch((d) => ({ missions: d.missions.map((m) => (m.id === id ? { ...m, name: v } : m)) })),
    setMissionTarget: (id, v) =>
      patch((d) => ({
        missions: d.missions.map((m) => (m.id === id ? { ...m, target: Number(v) || 1 } : m)),
      })),
    addMission: (areaId) =>
      patch((d) => ({
        missions: [
          ...d.missions,
          { id: "m" + Date.now(), area: areaId, name: "새 미션 ✏️", target: 1, days: Array(7).fill(false) },
        ],
      })),
    delMission: (id) => patch((d) => ({ missions: d.missions.filter((m) => m.id !== id) })),

    // 과목(영역) 편집
    setAreaLabel: (id, v) =>
      patch((d) => ({ areas: d.areas.map((a) => (a.id === id ? { ...a, label: v } : a)) })),
    setAreaEmoji: (id, v) =>
      patch((d) => ({ areas: d.areas.map((a) => (a.id === id ? { ...a, emoji: v } : a)) })),
    addArea: () =>
      patch((d) => {
        const color = PALETTE[d.areas.length % PALETTE.length];
        return {
          areas: [...d.areas, { id: "a" + Date.now(), label: "새 과목", emoji: "⭐", color }],
        };
      }),
    delArea: (id) => {
      if (!window.confirm("이 과목과 과목에 속한 미션이 모두 삭제돼요. 계속할까요?")) return;
      patch((d) => ({
        areas: d.areas.filter((a) => a.id !== id),
        missions: d.missions.filter((m) => m.area !== id),
      }));
    },

    // 공부 시간
    setMin: (di, v) =>
      patch((d) => ({ studyMin: d.studyMin.map((x, i) => (i === di ? Number(v) || 0 : x)) })),

    // 독서
    toggleBook: (i) =>
      patch((d) => ({ books: d.books.map((b, j) => (j === i ? { ...b, read: !b.read } : b)) })),
    setBookTitle: (i, v) =>
      patch((d) => ({ books: d.books.map((b, j) => (j === i ? { ...b, title: v } : b)) })),
    addBook: () => patch((d) => ({ books: [...d.books, { read: false, title: "" }] })),
    delBook: (i) => patch((d) => ({ books: d.books.filter((_, j) => j !== i) })),

    // 명언 / 엄마 메시지 / 이름
    randomQuote: () =>
      patch((d) => {
        let n = d.quote;
        while (n === d.quote && QUOTES.length > 1) n = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        return { quote: n };
      }),
    setQuote: (v) => patch({ quote: v }),
    setMom: (v) => patch({ momMsg: v }),
    setChildName: (v) => patch({ childName: v || "민하" }),

    // 주간 초기화
    resetWeek: () => {
      if (
        !window.confirm(
          "이번 주 기록을 모두 지우고 새 한 주를 시작할까요?\n(체크·공부시간·독서가 초기화돼요. 미션 목록·명언·응원 메시지는 그대로 남아요!)"
        )
      )
        return;
      patch((d) => ({
        missions: d.missions.map((m) => ({ ...m, days: Array(7).fill(false) })),
        studyMin: [0, 0, 0, 0, 0, 0, 0],
        books: d.books.map(() => ({ read: false, title: "" })),
      }));
    },
  };

  // ── 파생 통계 ──────────────────────────────────────────
  const stats = useMemo(() => {
    if (!data) return [];
    return data.areas.map((a) => {
      const ms = data.missions.filter((m) => m.area === a.id);
      const done = ms.reduce((acc, m) => acc + m.days.filter(Boolean).length, 0);
      const target = ms.reduce((acc, m) => acc + (Number(m.target) || 0), 0);
      return {
        key: a.id,
        label: a.label,
        emoji: a.emoji,
        color: a.color,
        done,
        target,
        pct: target ? Math.round((done / target) * 100) : 0,
      };
    });
  }, [data]);

  if (!isConfigured) return <SetupNotice />;
  if (!data)
    return (
      <div className="wrap">
        <div className="loading">💕 플래너를 불러오는 중이에요...</div>
      </div>
    );

  const totMin = data.studyMin.reduce((a, b) => a + (Number(b) || 0), 0);
  const booksRead = data.books.filter((b) => b.read).length;

  return (
    <>
      <div className="wrap" ref={wrapRef}>
        <Header
          childName={data.childName}
          quote={data.quote}
          dates={dates}
          synced={synced}
          plannerId={PLANNER_ID}
          onRandomQuote={actions.randomQuote}
          onSaveQuote={actions.setQuote}
        />
        <Tabs tab={tab} onChange={setTab} />
        {tab === "check" ? (
          <CheckTab
            data={data}
            stats={stats}
            days={DAYS}
            totMin={totMin}
            booksRead={booksRead}
            editMode={editMode}
            onToggleEdit={() => setEditMode((v) => !v)}
            actions={actions}
          />
        ) : (
          <Dashboard data={data} stats={stats} totMin={totMin} booksRead={booksRead} />
        )}
      </div>
      <BottomBar
        wrapRef={wrapRef}
        exportData={{ ...data, dates }}
      />
    </>
  );
}
