import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const effects = [
    {
        id: "divider",
        name: "分割线",
        icon: "➖",
        svg: '<svg width="100%" height="2" xmlns="http://www.w3.org/2000/svg"><line x1="0" y1="1" x2="100%" y2="1" stroke="url(#grad)" stroke-width="2"/><defs><linearGradient id="grad"><stop offset="0%" stop-color="#6366f1" stop-opacity="0"/><stop offset="50%" stop-color="#6366f1" stop-opacity="1"/><stop offset="100%" stop-color="#6366f1" stop-opacity="0"/></linearGradient></defs></svg>',
        preview: "linear-gradient",
    },
    {
        id: "timeline",
        name: "时间线",
        icon: "⏱",
        svg: '<svg width="100%" height="30" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="15" r="4" fill="#6366f1"/><line x1="10" y1="15" x2="90%" y2="15" stroke="#6366f1" stroke-width="1" stroke-dasharray="4"/></svg>',
        preview: "timeline",
    },
    {
        id: "glow",
        name: "发光分隔",
        icon: "✨",
        svg: '<svg width="100%" height="4" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="4" fill="#818cf8" opacity="0.3" filter="url(#glow)"/><defs><filter id="glow"><feGaussianBlur stdDeviation="3"/></filter></defs></svg>',
        preview: "glow",
    },
    {
        id: "quote-card",
        name: "引用卡片",
        icon: "💬",
        svg: '<svg width="100%" height="80" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="100%" height="80" rx="8" fill="rgba(99,102,241,0.1)" stroke="rgba(99,102,241,0.3)"/><text x="15" y="50" fill="#818cf8" font-size="14" font-family="serif" font-style="italic">"引用内容"</text></svg>',
        preview: "quote",
    },
    {
        id: "callout",
        name: "提示框",
        icon: "💡",
        svg: '<svg width="100%" height="60" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="100%" height="60" rx="8" fill="rgba(52,211,153,0.1)" stroke="rgba(52,211,153,0.3)"/><text x="15" y="38" fill="#34d399" font-size="13">💡 提示内容</text></svg>',
        preview: "callout",
    },
    {
        id: "stat",
        name: "数据统计",
        icon: "📊",
        svg: '<svg width="100%" height="60" xmlns="http://www.w3.org/2000/svg"><text x="15" y="40" fill="#f59e0b" font-size="24" font-weight="bold">99%</text><text x="80" y="40" fill="#9ca3af" font-size="12">用户满意度</text></svg>',
        preview: "stat",
    },
];
function insertSVG(effect) {
    navigator.clipboard.writeText(`<div style="margin: 16px 0; text-align: center;">${effect.svg}</div>`);
}
export default function SVGEffects() {
    return (_jsx("div", { className: "x-studio-grid", children: effects.map((e) => (_jsxs("div", { className: "x-studio-item", onClick: () => insertSVG(e), children: [_jsx("span", { className: "x-studio-item-icon", children: e.icon }), _jsx("span", { className: "x-studio-item-label", children: e.name })] }, e.id))) }));
}
