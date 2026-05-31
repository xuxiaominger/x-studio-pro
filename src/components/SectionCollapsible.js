import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
export default function SectionCollapsible({ title, defaultOpen = false, children }) {
    const [open, setOpen] = useState(defaultOpen);
    return (_jsxs("div", { className: "x-studio-section", children: [_jsxs("div", { className: "x-studio-section-header", onClick: () => setOpen(!open), children: [_jsx("span", { children: title }), _jsx("span", { style: { fontSize: 10, color: "var(--x-studio-text-dim)", transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "none" }, children: "\u25BC" })] }), open && _jsx("div", { className: "x-studio-section-body", children: children })] }));
}
