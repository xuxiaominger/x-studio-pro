import React, { useState } from "react";
import type { GeminiMessage } from "@/types";
import PomodoroTimer from "@/components/PomodoroTimer";

export default function GeminiPanel() {
  const [messages, setMessages] = useState<GeminiMessage[]>([
    { role: "assistant", content: "🔮 我是 Gemini，可以提供 SEO 建议、内容重写、标题优化和读者分析。", timestamp: Date.now() },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg: GeminiMessage = { role: "user", content: input, timestamp: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await chrome.runtime.sendMessage({
        type: "XSTUDIO_AI_REQUEST",
        payload: { provider: "gemini", prompt: input },
      });
      const reply: GeminiMessage = {
        role: "assistant",
        content: response?.text || "Gemini API 未配置，请在设置中添加 API Key",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, reply]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Gemini 响应: (请配置 API Key 以获取 AI 回复)", timestamp: Date.now() },
      ]);
    }
    setLoading(false);
  };

  return (
    <>
      <div className="x-studio-chat-header">
        <span style={{ fontSize: 14 }}>🔮</span>
        <span>Gemini</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          <button className="x-studio-icon-btn" title="SEO建议" onClick={() => setInput("给出当前文章的SEO优化建议")}>🔍</button>
          <button className="x-studio-icon-btn" title="重写" onClick={() => setInput("重写当前段落，使其更简洁有力")}>✏️</button>
        </div>
      </div>
      <PomodoroTimer />
      <div className="x-studio-chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`x-studio-message ${m.role}`}>
            {m.content}
          </div>
        ))}
        {loading && <div className="x-studio-message assistant" style={{ opacity: 0.5 }}>思考中...</div>}
      </div>
      <div className="x-studio-chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="向 Gemini 提问..."
        />
        <button onClick={sendMessage}>发送</button>
      </div>
    </>
  );
}
