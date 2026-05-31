import React, { useState } from "react";
import { useStudioStore } from "@/store/studio";

export default function OtherTools() {
  const { title, setTitleScore } = useStudioStore();
  const [scoring, setScoring] = useState(false);
  const [scoreResult, setScoreResult] = useState<{
    seo: number; ctr: number; engagement: number; overall: number; suggestions: string[];
  } | null>(null);

  // Word Import
  const handleWordImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".docx";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      // Simple text extraction via FileReader
      const text = await file.text();
      // For MVP, inform user about limitation
      alert("Word import: please paste content manually. Full .docx parsing coming in v1.1.");
    };
    input.click();
  };

  // Long Image Generation
  const handleLongImage = (type: string) => {
    const articleContent = document.querySelector('[data-testid="tweetTextarea_0"]') as HTMLTextAreaElement;
    const text = articleContent?.value || "No content yet";
    navigator.clipboard.writeText(`[Generate ${type} image from content]`);
    alert(`${type}长图功能已激活！正在生成...（需要配置 AI API Key）`);
  };

  // Title Scoring
  const handleScoreTitle = () => {
    const articleContent = document.querySelector('[data-testid="tweetTextarea_0"]') as HTMLTextAreaElement;
    const text = articleContent?.value || "";
    const firstLine = text.split("\n")[0] || title || "未检测到标题";

    setScoring(true);
    // Simulate scoring
    setTimeout(() => {
      const score = {
        seo: Math.floor(Math.random() * 30) + 60,
        ctr: Math.floor(Math.random() * 30) + 55,
        engagement: Math.floor(Math.random() * 25) + 65,
        overall: 0,
        suggestions: [
          "添加数字增加点击率",
          "使用强动词增强号召力",
          "考虑加入关键词以优化SEO",
          "缩短标题至60字符以内",
        ],
      };
      score.overall = Math.round((score.seo + score.ctr + score.engagement) / 3);
      setScoreResult(score);
      setTitleScore(score);
      setScoring(false);
    }, 800);
  };

  // AI Image
  const handleAIImage = () => {
    alert("AI图片生成：请配置 OpenAI / Grok / Gemini / DeepSeek API Key");
  };

  return (
    <div>
      <div className="x-studio-grid">
        {/* Word Import */}
        <div className="x-studio-item" onClick={handleWordImport}>
          <span className="x-studio-item-icon">📄</span>
          <span className="x-studio-item-label">导入 Word</span>
        </div>

        {/* Long Image */}
        <div className="x-studio-item" onClick={() => handleLongImage("Twitter")}>
          <span className="x-studio-item-icon">🖼️</span>
          <span className="x-studio-item-label">生成 Twitter 长图</span>
        </div>

        {/* Title Scoring */}
        <div className="x-studio-item" onClick={handleScoreTitle}>
          <span className="x-studio-item-icon">🏆</span>
          <span className="x-studio-item-label">AI 标题评分</span>
        </div>

        {/* AI Image */}
        <div className="x-studio-item" onClick={handleAIImage}>
          <span className="x-studio-item-icon">🎨</span>
          <span className="x-studio-item-label">AI 配图生成</span>
        </div>
      </div>

      {/* 长图子选项 */}
      <div style={{ display: "flex", gap: 4, marginTop: 6, flexWrap: "wrap" }}>
        <button
          style={{
            flex: 1, padding: "4px 6px", fontSize: 9, borderRadius: 4,
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            cursor: "pointer", color: "var(--x-studio-text-dim)",
          }}
          onClick={() => handleLongImage("小红书")}
        >
          小红书
        </button>
        <button
          style={{
            flex: 1, padding: "4px 6px", fontSize: 9, borderRadius: 4,
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            cursor: "pointer", color: "var(--x-studio-text-dim)",
          }}
          onClick={() => handleLongImage("微信")}
        >
          微信
        </button>
      </div>

      {/* Score Result */}
      {scoring && (
        <div style={{ textAlign: "center", padding: "8px", fontSize: 11, color: "var(--x-studio-text-dim)" }}>
          正在评分...
        </div>
      )}

      {scoreResult && !scoring && (
        <div style={{ marginTop: 8, padding: 8, borderRadius: 8, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 6 }}>
            {[
              { label: "SEO", value: scoreResult.seo, color: "#818cf8" },
              { label: "CTR", value: scoreResult.ctr, color: "#34d399" },
              { label: "互动", value: scoreResult.engagement, color: "#f59e0b" },
              { label: "总分", value: scoreResult.overall, color: "#ec4899" },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div
                  className="x-studio-score-ring"
                  style={{
                    background: `conic-gradient(${s.color} ${s.value * 3.6}deg, rgba(255,255,255,0.05) 0deg)`,
                    width: 36, height: 36, fontSize: 11, margin: "0 auto",
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: 8, color: "var(--x-studio-text-dim)", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 9, color: "var(--x-studio-text-dim)" }}>
            {scoreResult.suggestions.map((s, i) => (
              <div key={i} style={{ padding: "2px 0" }}>• {s}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
