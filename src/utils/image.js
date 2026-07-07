// html2canvas는 용량이 커서 버튼 클릭 시에만 동적 로드합니다.

// 플래너 화면 전체를 PNG 이미지로 저장
export async function saveImage(node, childName) {
  const { default: html2canvas } = await import("html2canvas");
  const canvas = await html2canvas(node, {
    backgroundColor: "#ffeef5",
    scale: 2,
    useCORS: true,
  });
  const d = new Date();
  const fn = `${childName}_주간학습_${d.getMonth() + 1}월${d.getDate()}일.png`;

  await new Promise((resolve, reject) => {
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error("blob 생성 실패"));
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fn;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        resolve();
      });
    } else {
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = fn;
      a.click();
      resolve();
    }
  });
}
