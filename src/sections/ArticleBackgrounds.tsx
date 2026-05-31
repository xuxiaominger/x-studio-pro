import React from "react";
import { useStudioStore } from "@/store/studio";
import type { ArticleBackground } from "@/types";

const backgrounds: ArticleBackground[] = [
  { id: "white", name: "白色经典", gradient: "linear-gradient(135deg, #ffffff, #f3f4f6)" },
  { id: "dark", name: "暗色极简", gradient: "linear-gradient(135deg, #0a0a12, #1a1a2e)" },
  { id: "blue", name: "渐变蓝", gradient: "linear-gradient(135deg, #1e3a5f, #2d6a9f, #1e3a5f)" },
  { id: "purple", name: "渐变紫", gradient: "linear-gradient(135deg, #2d1b69, #6366f1, #2d1b69)" },
  { id: "cyberpunk", name: "赛博朋克", gradient: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)" },
  { id: "ai", name: "AI 主题", gradient: "linear-gradient(135deg, #0a1628, #1a2744, #0a1628)" },
];

export default function ArticleBackgrounds() {
  const { bgId, setBgId } = useStudioStore();

  const applyBg = (bg: ArticleBackground) => {
    setBgId(bg.id === bgId ? null : bg.id);
    const article = document.querySelector('[data-testid="tweetTextarea_0"]');
    if (article && article instanceof HTMLElement) {
      article.style.background = bg.gradient;
      article.style.color = bg.id === "white" ? "#1a1a2e" : "#e2e8f0";
    }
  };

  return (
    <div className="x-studio-grid">
      {backgrounds.map((bg) => (
        <div key={bg.id} onClick={() => applyBg(bg)}>
          <div
            className={`x-studio-bg-preview ${bgId === bg.id ? "active" : ""}`}
            style={{ background: bg.gradient }}
          >
            {bg.name}
          </div>
        </div>
      ))}
    </div>
  );
}
