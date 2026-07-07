// xlsx는 용량이 커서 버튼 클릭 시에만 동적 로드합니다.

export async function loadXLSX() {
  const mod = await import("xlsx");
  return mod;
}

// 주간플래너 + 대시보드 2개 시트, 엑셀 자체 수식(COUNTIF/SUMIF) 포함
export async function exportExcel({ childName, areas, missions, studyMin, books, quote, momMsg, dates }) {
  const XLSX = await loadXLSX();
  const O = (b) => (b ? "O" : "");
  const areaLabel = (id) => {
    const a = areas.find((x) => x.id === id);
    return a ? a.label : id;
  };

  const N = missions.length;
  const mEnd = 5 + N; // 미션 마지막 행 (1-indexed)
  const aoa = [];
  aoa.push([`🌟 ${childName}'s Weekly Study Tracker 🌟`]);
  aoa.push([quote]);
  aoa.push(["📅 날짜", "", ...dates]);
  aoa.push(["⏰ 공부시간(분)", "", ...studyMin.map((x) => Number(x) || 0)]);
  aoa.push(["영역", "미션", "월", "화", "수", "목", "금", "토", "일", "달성", "목표", "달성률"]);
  missions.forEach((m) =>
    aoa.push([areaLabel(m.area), m.name, ...m.days.map(O), "", Number(m.target) || 0, ""])
  );
  aoa.push([]);
  aoa.push([`📚 ${childName}의 한글책 도서관`]);
  aoa.push(["번호", "책 제목", "읽음"]);
  const bStart = aoa.length + 1;
  books.forEach((b, i) => aoa.push([i + 1, b.title || "", b.read ? "O" : ""]));
  const bEnd = aoa.length;
  const cntRow = aoa.length + 1;
  aoa.push(["", "읽은 권수", ""]);
  aoa.push([]);
  aoa.push(["💌 엄마의 응원 한마디", momMsg]);

  const ws1 = XLSX.utils.aoa_to_sheet(aoa);
  ws1["J4"] = { t: "n", f: "SUM(C4:I4)" };
  missions.forEach((m, i) => {
    const R = 6 + i;
    ws1["J" + R] = { t: "n", f: `COUNTIF(C${R}:I${R},"O")` };
    ws1["L" + R] = { t: "n", f: `IF(K${R}=0,"",J${R}/K${R})`, z: "0%" };
  });
  if (bEnd >= bStart) {
    ws1["C" + cntRow] = { t: "n", f: `COUNTIF(C${bStart}:C${bEnd},"O")` };
  } else {
    ws1["C" + cntRow] = { t: "n", v: 0 };
  }
  ws1["!cols"] = [{ wch: 10 }, { wch: 26 }, ...Array(7).fill({ wch: 5 }), { wch: 6 }, { wch: 6 }, { wch: 8 }];
  ws1["!merges"] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 11 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 11 } },
  ];

  // ── 대시보드 시트 (주간플래너 시트를 참조하는 수식) ──
  const d = [];
  d.push([`📊 ${childName}의 이번 주 리포트`]);
  d.push([]);
  d.push(["⏰ 주간 총 공부시간(분)"]);
  d.push([""]);
  d.push([]);
  d.push(["영역", "달성", "목표", "달성률"]);
  areas.forEach((a) => d.push([a.label, "", "", ""]));
  d.push([]);
  d.push(["📚 이번 주 독서(권)"]);
  d.push(["읽은 권수", "", "/ 7권"]);

  const ws2 = XLSX.utils.aoa_to_sheet(d);
  ws2["A4"] = { t: "n", f: "주간플래너!J4" };
  areas.forEach((a, i) => {
    const R = 7 + i;
    const label = String(a.label).replace(/"/g, '""');
    ws2["B" + R] = { t: "n", f: `SUMIF(주간플래너!$A$6:$A$${mEnd},"${label}",주간플래너!$J$6:$J$${mEnd})` };
    ws2["C" + R] = { t: "n", f: `SUMIF(주간플래너!$A$6:$A$${mEnd},"${label}",주간플래너!$K$6:$K$${mEnd})` };
    ws2["D" + R] = { t: "n", f: `IF(C${R}=0,"",B${R}/C${R})`, z: "0%" };
  });
  const readRow = 7 + areas.length + 2; // "읽은 권수" 행 (기본 5과목이면 B14)
  ws2["B" + readRow] = { t: "n", f: `주간플래너!C${cntRow}` };
  ws2["!cols"] = [{ wch: 14 }, { wch: 8 }, { wch: 8 }, { wch: 10 }];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws1, "주간플래너");
  XLSX.utils.book_append_sheet(wb, ws2, "대시보드");
  XLSX.writeFile(wb, `${childName}_주간플래너.xlsx`);
}
