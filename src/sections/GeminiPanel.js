import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import PomodoroTimer from "@/components/PomodoroTimer";
export default function GeminiPanel() {
    const [messages, setMessages] = useState([
        { role: "assistant", content: "🔮 我是 Gemini，可以提供 SEO 建议、内容重写、标题优化和读者分析。", timestamp: Date.now() },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const sendMessage = async () => {
        if (!input.trim())
            return;
        const userMsg = { role: "user", content: input, timestamp: Date.now() };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setLoading(true);
        try {
            const response = await chrome.runtime.sendMessage({
                type: "XSTUDIO_AI_REQUEST",
                payload: { provider: "gemini", prompt: input },
            });
            const reply = {
                role: "assistant",
                content: response?.text || "Gemini API 未配置，请在设置中添加 API Key",
                timestamp: Date.now(),
            };
            setMessages((prev) => [...prev, reply]);
        }
        catch {
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "Gemini 响应: (请配置 API Key 以获取 AI 回复)", timestamp: Date.now() },
            ]);
        }
        setLoading(false);
    };
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "x-studio-chat-header", children: [_jsx("span", { style: { fontSize: 14 }, children: "\uD83D\uDD2E" }), _jsx("span", { children: "Gemini" }), _jsxs("div", { style: { marginLeft: "auto", display: "flex", gap: 4 }, children: [_jsx("button", { className: "x-studio-icon-btn", title: "SEO\u5EFA\u8BAE", onClick: () => setInput("给出当前文章的SEO优化建议"), children: "\uD83D\uDD0D" }), _jsx("button", { className: "x-studio-icon-btn", title: "\u91CD\u5199", onClick: () => setInput("重写当前段落，使其更简洁有力"), children: "\u270F\uFE0F" })] })] }), _jsx(PomodoroTimer, {}), _jsxs("div", { className: "x-studio-chat-messages", children: [messages.map((m, i) => (_jsx("div", { className: `x-studio-message ${m.role}`, children: m.content }, i))), loading && _jsx("div", { className: "x-studio-message assistant", style: { opacity: 0.5 }, children: "\u601D\u8003\u4E2D..." })] }), _jsxs("div", { className: "x-studio-chat-input", children: [_jsx("input", { value: input, onChange: (e) => setInput(e.target.value), onKeyDown: (e) => e.key === "Enter" && sendMessage(), placeholder: "\u5411 Gemini \u63D0\u95EE..." }), _jsx("button", { onClick: sendMessage, children: "\u53D1\u9001" })] })] }));
}
