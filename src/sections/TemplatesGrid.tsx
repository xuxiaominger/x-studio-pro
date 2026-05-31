import React from "react";
import type { ArticleTemplate } from "@/types";

const templates: ArticleTemplate[] = [
  { id: "story", name: "故事模板", icon: "📖", description: "引人入胜的故事叙述", structure: ["标题", "Hook", "背景", "冲突", "转折", "结局", "CTA"] },
  { id: "seo", name: "SEO 博客", icon: "🔍", description: "搜索引擎优化文章", structure: ["H1标题", "导语", "H2节", "H3小节", "要点列表", "总结"] },
  { id: "news", name: "新闻模板", icon: "📰", description: "新闻快讯格式", structure: ["标题", "导语(5W1H)", "正文", "引语", "背景", "展望"] },
  { id: "tech", name: "技术博客", icon: "💻", description: "技术文章结构", structure: ["标题", "问题陈述", "解决方案", "代码示例", "性能对比", "总结"] },
  { id: "ai-review", name: "AI 产品评测", icon: "🤖", description: "AI 工具深度评测", structure: ["标题", "背景", "核心功能", "实测体验", "优缺点", "评分", "推荐"] },
  { id: "invest", name: "投资分析", icon: "📈", description: "市场与投资分析", structure: ["标题", "市场概况", "关键数据", "趋势分析", "风险评估", "建议"] },
  { id: "thread", name: "Twitter 串文", icon: "🧵", description: "推文串结构", structure: ["Hook推文", "背景(2-3条)", "核心论点", "证据/数据", "总结推文", "CTA"] },
];

function insertTemplate(t: ArticleTemplate) {
  const structure = t.structure.map((s) => `## ${s}\n\n`).join("\n---\n\n");
  const text = `# ${t.name}\n\n${structure}\n\n---\n`;
  navigator.clipboard.writeText(text);
}

export default function TemplatesGrid() {
  return (
    <div className="x-studio-grid">
      {templates.map((t) => (
        <div key={t.id} className="x-studio-item" onClick={() => insertTemplate(t)} title={t.description}>
          <span className="x-studio-item-icon">{t.icon}</span>
          <span className="x-studio-item-label">{t.name}</span>
        </div>
      ))}
    </div>
  );
}
