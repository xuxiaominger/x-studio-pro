import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function Logo({ onClose }) {
    return (_jsxs("div", { className: "x-studio-header", children: [_jsxs("div", { className: "x-studio-logo", children: [_jsx("span", { children: "\u2726" }), _jsx("span", { children: "X Studio Pro" })] }), _jsxs("div", { className: "x-studio-header-actions", children: [_jsx("button", { className: "x-studio-icon-btn", title: "Settings", onClick: () => chrome.tabs.create({ url: chrome.runtime.getURL("src/options/index.html") }), children: "\u2699" }), _jsx("button", { className: "x-studio-icon-btn", title: "Close", onClick: onClose, children: "\u2715" })] })] }));
}
