import React, { useState } from "react";
import type { GrokMessage } from "@/types";
import PomodoroTimer from "@/components/PomodoroTimer";

export default function GrokPanel() {
  const [messages, setMessages] = useState<GrokMessage[]>([
    { role: "assistant", content: "👋 Hi，我是 Grok。我可以帮你生成封面图、审阅文稿。", timestamp: Date.now() },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg: GrokMessage = { role: "user", content: input, timestamp: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Try background AI call
    try {
      const response = await chrome.runtime.sendMessage({
        type: "XSTUDIO_AI_REQUEST",
        payload: { provider: "grok", prompt: input },
      });
      const reply: GrokMessage = {
        role: "assistant",
        content: response?.text || "Grok API 未配置，请在设置中添加 API Key",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, reply]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Grok 响应: (请配置 API Key 以获取 AI 回复)", timestamp: Date.now() },
      ]);
    }
    setLoading(false);
  };

  return (
    <>
      <div className="x-studio-chat-header">
        <span style={{ fontSize: 14 }}>⚡</span>
        <span>Grok</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          <button className="x-studio-icon-btn" title="生成封面图" onClick={() => setInput("为当前文章生成封面图描述")}>🖼</button>
          <button className="x-studio-icon-btn" title="审阅文稿" onClick={() => setInput("审阅当前文稿")}>📋</button>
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
          placeholder="向 Grok 提问..."
        />
        <button onClick={sendMessage}>发送</button>
      </div>
    </>
  );
}
