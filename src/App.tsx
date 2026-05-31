import React from "react";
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

  if (!visible) return null;

  return (
    <div className="x-studio-panel">
      {/* Header */}
      <Logo onClose={() => setVisible(false)} />

      {/* Top 75% - Sections */}
      <div className="x-studio-top">
        <SectionCollapsible title="📝 文章模板" defaultOpen>
          <TemplatesGrid />
        </SectionCollapsible>

        <SectionCollapsible title="🧱 结构块" defaultOpen>
          <StructureBlocks />
        </SectionCollapsible>

        <SectionCollapsible title="📊 文章分析" defaultOpen>
          <ArticleAnalysis />
        </SectionCollapsible>

        <SectionCollapsible title="✨ SVG 效果">
          <SVGEffects />
        </SectionCollapsible>

        <SectionCollapsible title="🎨 文章背景">
          <ArticleBackgrounds />
        </SectionCollapsible>

        <SectionCollapsible title="🔧 其他工具" defaultOpen>
          <OtherTools />
        </SectionCollapsible>
      </div>

      {/* Bottom 25% - AI Panels */}
      <div className="x-studio-bottom">
        <div className="x-studio-ai-panel">
          <GrokPanel />
        </div>
        <div className="x-studio-ai-panel">
          <GeminiPanel />
        </div>
      </div>
    </div>
  );
}
