# X Studio Pro — UI Spec

## Theme
- **Dark Mode** with glassmorphism (backdrop-filter: blur(24px))
- Premium SaaS feel (Linear + Raycast + Notion inspired)
- Indigo accent (#6366f1 → #818cf8)
- Font: system stack (SF Pro / -apple-system)

## Layout
```
┌────────────────────────────────────────────┐
│ ✦ X Studio Pro                      ⚙ ✕   │ ← Header
├────────────────────────────────────────────┤
│  📝 文章模板                          ▼    │ ← Collapsible
│  ├── 📖 故事模板  🔍 SEO 博客              │
│  ├── 📰 新闻模板  💻 技术博客              │
│  └── 🤖 AI评测  📈 投资分析  🧵 串文      │
├────────────────────────────────────────────┤
│  🧱 结构块                            ▼    │
│  ├── H1 H2 H3 导语 正文 总结 CTA           │
│  └── FAQ 引用 关键要点                      │
├────────────────────────────────────────────┤
│  ✨ SVG 效果                          ▼    │
│  └── 分割线 时间线 发光分隔 引用卡片 提示框 │
├────────────────────────────────────────────┤
│  🎨 文章背景                          ▼    │
│  └── 6色主题预览                          │
├────────────────────────────────────────────┤
│  🔧 其他工具                          ▼    │
│  ├── 📄 Word导入  🖼️ 长图  🏆 标题评分  │
│  └── 🎨 AI配图  小红书  微信              │
├────────────────────────────────────────────┤
│  ⚡ Grok          │  🔮 Gemini            │
│  ┌──────────────┐ │  ┌──────────────┐     │
│  │ Chat msgs    │ │  │ Chat msgs    │     │
│  │ [input] [发]  │ │  │ [input] [发]  │     │
│  └──────────────┘ │  └──────────────┘     │
└────────────────────────────────────────────┘
```

## Dimensions
- Panel width: 360px
- Fixed left side
- Full viewport height
- Top 75%: scrollable sections
- Bottom 25%: AI panels (split 50/50)

## Interactions
- **Hover**: items get indigo glow border/background
- **Click**: inserts template/block copies to clipboard or applies directly
- **Collapse**: section headers toggle content
- **Drag**: structure blocks (prepared for drag-and-drop)
- **Hover bars**: title score rings with conic gradient
- **Chat**: send messages to AI panels
- **Background**: click to apply gradient background to X editor
