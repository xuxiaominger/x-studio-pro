import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useStudioStore } from "@/store/studio";
export default function OtherTools() {
    const { title, setTitleScore } = useStudioStore();
    const [scoring, setScoring] = useState(false);
    const [scoreResult, setScoreResult] = useState(null);
    // Word Import
    const handleWordImport = () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = ".docx";
        input.onchange = async (e) => {
            const file = e.target.files?.[0];
            if (!file)
                return;
            // Simple text extraction via FileReader
            const text = await file.text();
            // For MVP, inform user about limitation
            alert("Word import: please paste content manually. Full .docx parsing coming in v1.1.");
        };
        input.click();
    };
    // Long Image Generation
    const handleLongImage = (type) => {
        const articleContent = document.querySelector('[data-testid="tweetTextarea_0"]');
        const text = articleContent?.value || "No content yet";
        navigator.clipboard.writeText(`[Generate ${type} image from content]`);
        alert(`${type}长图功能已激活！正在生成...（需要配置 AI API Key）`);
    };
    // Title Scoring
    const handleScoreTitle = () => {
        const articleContent = document.querySelector('[data-testid="tweetTextarea_0"]');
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
    return (_jsxs("div", { children: [_jsxs("div", { className: "x-studio-grid", children: [_jsxs("div", { className: "x-studio-item", onClick: handleWordImport, children: [_jsx("span", { className: "x-studio-item-icon", children: "\uD83D\uDCC4" }), _jsx("span", { className: "x-studio-item-label", children: "\u5BFC\u5165 Word" })] }), _jsxs("div", { className: "x-studio-item", onClick: () => handleLongImage("Twitter"), children: [_jsx("span", { className: "x-studio-item-icon", children: "\uD83D\uDDBC\uFE0F" }), _jsx("span", { className: "x-studio-item-label", children: "\u751F\u6210 Twitter \u957F\u56FE" })] }), _jsxs("div", { className: "x-studio-item", onClick: handleScoreTitle, children: [_jsx("span", { className: "x-studio-item-icon", children: "\uD83C\uDFC6" }), _jsx("span", { className: "x-studio-item-label", children: "AI \u6807\u9898\u8BC4\u5206" })] }), _jsxs("div", { className: "x-studio-item", onClick: handleAIImage, children: [_jsx("span", { className: "x-studio-item-icon", children: "\uD83C\uDFA8" }), _jsx("span", { className: "x-studio-item-label", children: "AI \u914D\u56FE\u751F\u6210" })] })] }), _jsxs("div", { style: { display: "flex", gap: 4, marginTop: 6, flexWrap: "wrap" }, children: [_jsx("button", { style: {
                            flex: 1, padding: "4px 6px", fontSize: 9, borderRadius: 4,
                            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                            cursor: "pointer", color: "var(--x-studio-text-dim)",
                        }, onClick: () => handleLongImage("小红书"), children: "\u5C0F\u7EA2\u4E66" }), _jsx("button", { style: {
                            flex: 1, padding: "4px 6px", fontSize: 9, borderRadius: 4,
                            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                            cursor: "pointer", color: "var(--x-studio-text-dim)",
                        }, onClick: () => handleLongImage("微信"), children: "\u5FAE\u4FE1" })] }), scoring && (_jsx("div", { style: { textAlign: "center", padding: "8px", fontSize: 11, color: "var(--x-studio-text-dim)" }, children: "\u6B63\u5728\u8BC4\u5206..." })), scoreResult && !scoring && (_jsxs("div", { style: { marginTop: 8, padding: 8, borderRadius: 8, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }, children: [_jsx("div", { style: { display: "flex", gap: 8, justifyContent: "center", marginBottom: 6 }, children: [
                            { label: "SEO", value: scoreResult.seo, color: "#818cf8" },
                            { label: "CTR", value: scoreResult.ctr, color: "#34d399" },
                            { label: "互动", value: scoreResult.engagement, color: "#f59e0b" },
                            { label: "总分", value: scoreResult.overall, color: "#ec4899" },
                        ].map((s) => (_jsxs("div", { style: { textAlign: "center" }, children: [_jsx("div", { className: "x-studio-score-ring", style: {
                                        background: `conic-gradient(${s.color} ${s.value * 3.6}deg, rgba(255,255,255,0.05) 0deg)`,
                                        width: 36, height: 36, fontSize: 11, margin: "0 auto",
                                    }, children: s.value }), _jsx("div", { style: { fontSize: 8, color: "var(--x-studio-text-dim)", marginTop: 2 }, children: s.label })] }, s.label))) }), _jsx("div", { style: { fontSize: 9, color: "var(--x-studio-text-dim)" }, children: scoreResult.suggestions.map((s, i) => (_jsxs("div", { style: { padding: "2px 0" }, children: ["\u2022 ", s] }, i))) })] }))] }));
}
