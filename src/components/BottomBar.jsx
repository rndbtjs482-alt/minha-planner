import { useState } from "react";
import { saveImage } from "../utils/image.js";
import { exportExcel } from "../utils/excel.js";

export default function BottomBar({ wrapRef, exportData }) {
  const [imgLabel, setImgLabel] = useState("📸 이미지로 저장");
  const [xlsLabel, setXlsLabel] = useState("📥 엑셀 저장");

  const onImage = async () => {
    if (!wrapRef.current) return;
    setImgLabel("📸 만드는 중...");
    try {
      await saveImage(wrapRef.current, exportData.childName);
      setImgLabel("✅ 이미지 저장 완료!");
    } catch (e) {
      console.error(e);
      alert("이미지를 만드는 중 문제가 생겼어요 😢 잠시 후 다시 시도해 주세요.");
      setImgLabel("📸 이미지로 저장");
      return;
    }
    setTimeout(() => setImgLabel("📸 이미지로 저장"), 2000);
  };

  const onExcel = async () => {
    try {
      await exportExcel(exportData);
      setXlsLabel("✅ 저장 완료!");
      setTimeout(() => setXlsLabel("📥 엑셀 저장"), 2000);
    } catch (e) {
      console.error(e);
      alert("엑셀 파일을 만드는 중 문제가 생겼어요 😢 잠시 후 다시 시도해 주세요.");
    }
  };

  return (
    <div className="dl">
      <div className="inner">
        <button className="b-img" onClick={onImage}>{imgLabel}</button>
        <button className="b-xls" onClick={onExcel}>{xlsLabel}</button>
      </div>
    </div>
  );
}
