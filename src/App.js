import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useStudioStore } from "@/store/studio";
import Logo from "@/components/Logo";
import SectionCollapsible from "@/components/SectionCollapsible";
import TemplatesGrid from "@/sections/TemplatesGrid";
import StructureBlocks from "@/sections/StructureBlocks";
import SVGEffects from "@/sections/SVGEffects";
import ArticleBackgrounds from "@/sections/ArticleBackgrounds";
import OtherTools from "@/sections/OtherTools";
import ArticleAnalysis from "@/sections/ArticleAnalysis";
import GrokPanel from "@/sections/GrokPanel";
import GeminiPanel from "@/sections/GeminiPanel";
export default function App() {
    const { visible, setVisible, togglePanel } = useStudioStore();
    if (!visible)
        return null;
    return (_jsxs("div", { className: "x-studio-panel", children: [_jsx(Logo, { onClose: () => setVisible(false) }), _jsxs("div", { className: "x-studio-top", children: [_jsx(SectionCollapsible, { title: "\uD83D\uDCDD \u6587\u7AE0\u6A21\u677F", defaultOpen: true, children: _jsx(TemplatesGrid, {}) }), _jsx(SectionCollapsible, { title: "\uD83E\uDDF1 \u7ED3\u6784\u5757", defaultOpen: true, children: _jsx(StructureBlocks, {}) }), _jsx(SectionCollapsible, { title: "\uD83D\uDCCA \u6587\u7AE0\u5206\u6790", defaultOpen: true, children: _jsx(ArticleAnalysis, {}) }), _jsx(SectionCollapsible, { title: "\u2728 SVG \u6548\u679C", children: _jsx(SVGEffects, {}) }), _jsx(SectionCollapsible, { title: "\uD83C\uDFA8 \u6587\u7AE0\u80CC\u666F", children: _jsx(ArticleBackgrounds, {}) }), _jsx(SectionCollapsible, { title: "\uD83D\uDD27 \u5176\u4ED6\u5DE5\u5177", defaultOpen: true, children: _jsx(OtherTools, {}) })] }), _jsxs("div", { className: "x-studio-bottom", children: [_jsx("div", { className: "x-studio-ai-panel", children: _jsx(GrokPanel, {}) }), _jsx("div", { className: "x-studio-ai-panel", children: _jsx(GeminiPanel, {}) })] })] }));
}
