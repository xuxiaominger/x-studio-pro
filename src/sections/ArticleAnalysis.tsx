import React, { useState, useEffect, useCallback } from "react";
import SectionCollapsible from "@/components/SectionCollapsible";
import { getShadowEditor } from "@/editor/shadow-editor";

interface AnalysisResult {
  wordCount: number;
  charCount: number;
  readTimeMin: number;
  sentenceCount: number;
  paragraphCount: number;
  readingLevel: string;
  keyTakeaways: string[];
  aiDetectionScore: number | null;
  sentiment: string;
}

export default function ArticleAnalysis() {
  const [analysis, setAnalysis] = useState<AnalysisResult>({
    wordCount: 0,
    charCount: 0,
    readTimeMin: 0,
    sentenceCount: 0,
    paragraphCount: 0,
    readingLevel: "—",
    keyTakeaways: [],
    aiDetectionScore: null,
    sentiment: "—",
  });
  const [aiAnalyzing, setAiAnalyzing] = useState(false);

  const refreshAnalysis = useCallback(() => {
    const contentBox = document.querySelector('[data-testid="tweetTextarea_0"]') ||
      document.querySelector('[role="textbox"]');
    const text = contentBox?.textContent || "";

    if (!text.trim()) {
      setAnalysis({
        wordCount: 0, charCount: 0, readTimeMin: 0,
        sentenceCount: 0, paragraphCount: 0,
        readingLevel: "—", keyTakeaways: [],
        aiDetectionScore: null, sentiment: "—",
      });
      return;
    }

    // Word count (Chinese: count characters, English: count words)
    const chineseChars = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    const englishWords = text
      .replace(/[\u4e00-\u9fff]/g, " ")
      .split(/\s+/)
      .filter(Boolean).length;
    const wordCount = chineseChars + englishWords;

    // Character count (excluding whitespace)
    const charCount = text.replace(/\s/g, "").length;

    // Reading time: ~300 Chinese chars/min or ~200 English words/min
    const readTimeMin = Math.max(1, Math.round((chineseChars / 300 + englishWords / 200) * 10) / 10);

    // Sentences
    const sentences = text.split(/[。！？.!?\n]+/).filter(Boolean);
    const sentenceCount = sentences.length;

    // Paragraphs
    const paragraphs = text.split(/\n\s*\n/).filter(Boolean);
    const paragraphCount = paragraphs.length;

    // Reading level heuristic
    const avgSentenceLen = sentenceCount > 0
      ? Math.round(charCount / sentenceCount)
      : 0;
    let readingLevel = "简单";
    if (avgSentenceLen > 30) readingLevel = "中等";
    if (avgSentenceLen > 50) readingLevel = "偏难";
    if (avgSentenceLen > 80) readingLevel = "专业";

    // Simple sentiment (keyword-based)
    const positiveWords = ["好", "棒", "优秀", "成功", "进步", "创新", "伟大", "喜欢", "爱", "感谢"];
    const negativeWords = ["坏", "差", "失败", "问题", "错误", "危机", "危险", "讨厌", "恨", "糟糕"];
    let positive = 0, negative = 0;
    positiveWords.forEach(w => { if (text.includes(w)) positive++; });
    negativeWords.forEach(w => { if (text.includes(w)) negative++; });
    const sentiment = positive > negative ? "😊 积极" :
      negative > positive ? "😟 偏负面" : "😐 中性";

    setAnalysis({
      wordCount, charCount, readTimeMin, sentenceCount, paragraphCount,
      readingLevel, keyTakeaways: analysis.keyTakeaways,
      aiDetectionScore: analysis.aiDetectionScore, sentiment,
    });
  }, [analysis.keyTakeaways, analysis.aiDetectionScore]);

  // Auto-refresh every 3 seconds
  useEffect(() => {
    refreshAnalysis();
    const interval = setInterval(refreshAnalysis, 3000);
    return () => clearInterval(interval);
  }, [refreshAnalysis]);

  const handleAIAnalysis = async () => {
    const contentBox = document.querySelector('[data-testid="tweetTextarea_0"]') ||
      document.querySelector('[role="textbox"]');
    const text = contentBox?.textContent || "";

    if (!text.trim()) {
      alert("请先输入文章内容");
      return;
    }

    setAiAnalyzing(true);

    try {
      const prompt = `作为专业的文章分析助手，请分析以下文章。只返回 JSON 格式（不要 markdown 包裹）：

{
  "keyTakeaways": ["要点1", "要点2", "要点3"],
  "aiDetectionScore": 0-100之间的整数（0=完全人工，100=完全AI生成）,
  "suggestedHashtags": ["#标签1", "#标签2", "#标签3"]
}

文章内容：
${text.slice(0, 2000)}`;

      const response = await chrome.runtime.sendMessage({
        type: "XSTUDIO_AI_REQUEST",
        payload: { provider: "grok", prompt },
      });

      if (response?.text) {
        let clean = response.text
          .replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
        const data = JSON.parse(clean);
        setAnalysis(prev => ({
          ...prev,
          keyTakeaways: data.keyTakeaways || [],
          aiDetectionScore: data.aiDetectionScore ?? null,
        }));
      }
    } catch {
      // Silently fail — basic analysis is always available
    }

    setAiAnalyzing(false);
  };

  return (
    <SectionCollapsible title="📊 文章分析" defaultOpen>
      <div style={{ padding: "4px 0" }}>
        {/* Stats grid */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, marginBottom: 8,
        }}>
          {[
            { label: "字数", value: analysis.wordCount, icon: "📝" },
            { label: "字符", value: analysis.charCount, icon: "🔤" },
            { label: "阅读时间", value: `${analysis.readTimeMin}min`, icon: "⏱️" },
            { label: "句子/段落", value: `${analysis.sentenceCount}/${analysis.paragraphCount}`, icon: "📐" },
            { label: "阅读难度", value: analysis.readingLevel, icon: "📖" },
            { label: "情感倾向", value: analysis.sentiment, icon: "🎭" },
          ].map((item) => (
            <div key={item.label} style={{
              padding: "4px 6px", borderRadius: 6,
              background: "rgba(255,255,255,0.04)", fontSize: 10,
              display: "flex", alignItems: "center", gap: 4,
            }}>
              <span>{item.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ color: "#6b7280", fontSize: 8 }}>{item.label}</div>
                <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 11 }}>
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Detection Gauge */}
        {analysis.aiDetectionScore !== null && (
          <div style={{
            padding: "6px 8px", borderRadius: 6,
            background: "rgba(255,255,255,0.04)",
            marginBottom: 8, fontSize: 10,
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <span>🤖</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                <span style={{ color: "#6b7280" }}>AI 生成概率</span>
                <span style={{
                  fontWeight: 700, fontSize: 11,
                  color: analysis.aiDetectionScore > 70 ? "#ef4444"
                    : analysis.aiDetectionScore > 40 ? "#f59e0b" : "#34d399",
                }}>
                  {analysis.aiDetectionScore}%
                </span>
              </div>
              <div style={{
                height: 3, borderRadius: 2,
                background: "rgba(255,255,255,0.08)",
                overflow: "hidden",
              }}>
                <div style={{
                  width: `${analysis.aiDetectionScore}%`, height: "100%",
                  background: analysis.aiDetectionScore > 70
                    ? "linear-gradient(90deg, #f59e0b, #ef4444)"
                    : analysis.aiDetectionScore > 40
                    ? "linear-gradient(90deg, #34d399, #f59e0b)"
                    : "linear-gradient(90deg, #34d399, #818cf8)",
                  borderRadius: 2, transition: "width 0.5s ease",
                }} />
              </div>
            </div>
          </div>
        )}

        {/* Key Takeaways */}
        {analysis.keyTakeaways.length > 0 && (
          <div style={{
            padding: "6px 8px", borderRadius: 6,
            background: "rgba(99,102,241,0.08)",
            border: "1px solid rgba(99,102,241,0.15)",
            marginBottom: 8,
          }}>
            <div style={{ fontSize: 9, fontWeight: 600, color: "#818cf8", marginBottom: 4 }}>
              💡 AI 要点提取
            </div>
            {analysis.keyTakeaways.map((t, i) => (
              <div key={i} style={{
                fontSize: 9, color: "#c7d2fe", padding: "2px 0",
              }}>
                • {t}
              </div>
            ))}
          </div>
        )}

        {/* AI Analysis Button */}
        <button
          onClick={handleAIAnalysis}
          disabled={aiAnalyzing}
          style={{
            width: "100%", padding: "6px", borderRadius: 6, border: "none",
            background: aiAnalyzing
              ? "rgba(99,102,241,0.3)"
              : "linear-gradient(135deg, #6366f1, #818cf8)",
            color: "white", fontSize: 10, fontWeight: 600, cursor: "pointer",
            opacity: aiAnalyzing ? 0.7 : 1,
            transition: "all 0.15s",
          }}
        >
          {aiAnalyzing ? "🤔 AI 分析中..." : "✨ AI 深度分析"}
        </button>
      </div>
    </SectionCollapsible>
  );
}
