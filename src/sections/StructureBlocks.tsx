import React, { useState } from "react";

interface Block {
  id: string;
  type: string;
  label: string;
  icon: string;
  markdown: string;
}

const blocks: Block[] = [
  { id: "h1", type: "h1", label: "H1 标题", icon: "H1", markdown: "# 标题\n\n" },
  { id: "h2", type: "h2", label: "H2 标题", icon: "H2", markdown: "## 标题\n\n" },
  { id: "h3", type: "h3", label: "H3 标题", icon: "H3", markdown: "### 标题\n\n" },
  { id: "intro", type: "intro", label: "导语", icon: "📝", markdown: "> 导语内容\n\n" },
  { id: "body", type: "body", label: "正文段落", icon: "📄", markdown: "正文内容\n\n" },
  { id: "summary", type: "summary", label: "总结", icon: "✅", markdown: "## 总结\n\n核心总结内容\n\n" },
  { id: "cta", type: "cta", label: "CTA 行动号召", icon: "🎯", markdown: "---\n\n**立即行动**: [链接描述](url)\n\n" },
  { id: "faq", type: "faq", label: "FAQ 问答", icon: "❓", markdown: "## FAQ\n\n**问**: 问题描述\n\n**答**: 回答内容\n\n" },
  { id: "quote", type: "quote", label: "引用块", icon: "💬", markdown: "> 引用内容\n> — 来源\n\n" },
  { id: "takeaway", type: "takeaway", label: "关键要点", icon: "⭐", markdown: "**关键要点**:\n\n- 要点一\n- 要点二\n- 要点三\n\n" },
];

function insertBlock(b: Block) {
  navigator.clipboard.writeText(b.markdown);
}

export default function StructureBlocks() {
  const [draggedId, setDraggedId] = useState<string | null>(null);

  return (
    <div className="x-studio-grid">
      {blocks.map((b) => (
        <div
          key={b.id}
          className="x-studio-item"
          onClick={() => insertBlock(b)}
          draggable
          onDragStart={() => setDraggedId(b.id)}
          onDragEnd={() => setDraggedId(null)}
          style={{ opacity: draggedId === b.id ? 0.4 : 1 }}
        >
          <span className="x-studio-item-icon">{b.icon}</span>
          <span className="x-studio-item-label">{b.label}</span>
        </div>
      ))}
    </div>
  );
}
