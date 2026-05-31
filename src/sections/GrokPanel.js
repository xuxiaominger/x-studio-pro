import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import PomodoroTimer from "@/components/PomodoroTimer";
export default function GrokPanel() {
    const [messages, setMessages] = useState([
        { role: "assistant", content: "👋 Hi，我是 Grok。我可以帮你生成封面图、审阅文稿。", timestamp: Date.now() },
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
        // Try background AI call
        try {
            const response = await chrome.runtime.sendMessage({
                type: "XSTUDIO_AI_REQUEST",
                payload: { provider: "grok", prompt: input },
            });
            const reply = {
                role: "assistant",
                content: response?.text || "Grok API 未配置，请在设置中添加 API Key",
                timestamp: Date.now(),
            };
            setMessages((prev) => [...prev, reply]);
        }
        catch {
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "Grok 响应: (请配置 API Key 以获取 AI 回复)", timestamp: Date.now() },
            ]);
        }
        setLoading(false);
    };
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "x-studio-chat-header", children: [_jsx("span", { style: { fontSize: 14 }, children: "\u26A1" }), _jsx("span", { children: "Grok" }), _jsxs("div", { style: { marginLeft: "auto", display: "flex", gap: 4 }, children: [_jsx("button", { className: "x-studio-icon-btn", title: "\u751F\u6210\u5C01\u9762\u56FE", onClick: () => setInput("为当前文章生成封面图描述"), children: "\uD83D\uDDBC" }), _jsx("button", { className: "x-studio-icon-btn", title: "\u5BA1\u9605\u6587\u7A3F", onClick: () => setInput("审阅当前文稿"), children: "\uD83D\uDCCB" })] })] }), _jsx(PomodoroTimer, {}), _jsxs("div", { className: "x-studio-chat-messages", children: [messages.map((m, i) => (_jsx("div", { className: `x-studio-message ${m.role}`, children: m.content }, i))), loading && _jsx("div", { className: "x-studio-message assistant", style: { opacity: 0.5 }, children: "\u601D\u8003\u4E2D..." })] }), _jsxs("div", { className: "x-studio-chat-input", children: [_jsx("input", { value: input, onChange: (e) => setInput(e.target.value), onKeyDown: (e) => e.key === "Enter" && sendMessage(), placeholder: "\u5411 Grok \u63D0\u95EE..." }), _jsx("button", { onClick: sendMessage, children: "\u53D1\u9001" })] })] }));
}
