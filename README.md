# ✦ X Studio Pro

> **把 X (Twitter) 的文章编辑器，变成你梦想中的写作工作室。**

[![Status](https://img.shields.io/badge/status-MVP%20Ready-indigo?style=flat-square)](https://github.com/xuxiaominger/x-studio-pro)
[![License](https://img.shields.io/badge/license-MIT-6366f1?style=flat-square)](LICENSE)
[![Chrome](https://img.shields.io/badge/Chrome-Extension-4285F4?style=flat-square&logo=googlechrome&logoColor=white)]()
[![Made with](https://img.shields.io/badge/Made%20with-React%20%7C%20TypeScript%20%7C%20Vite-61dafb?style=flat-square)]()

---

## 🤔 X 的文章编辑器怎么了？

你写过长推文吗？如果写过，你一定遇到过这些令人抓狂的问题：

| 问题 | 体验 |
|:----|:----|
| 🐢 **卡字** | 打字如开车，踩一脚油门等两秒才出字 |
| 👻 **跳字** | 光标像喝了假酒，在段落里到处乱窜 |
| ✂️ **吞字符** | 辛辛苦苦打了一段，一回头发现中间少了一句 |
| 🤯 **内容错乱** | 复制粘贴？不存在的，格式全部原地爆炸 |

**结果**：你的创作灵感在跟编辑器的搏斗中消耗殆尽。

---

## 💡 解决方案：Shadow Editor 架构

我们做了一个非常「不讲武德」的事情：

```
你打字
  ↓
🛡️ Shadow Editor（隐藏的高性能编辑器，完全不受 X 影响）
  ↓
🔬 Diff Engine（只计算你改了哪里，不改的不碰）
  ↓
📝 X 原生编辑器（收到精准同步，不敢造次）
```

**用户感受**：丝般顺滑。X 编辑器以为自己很流畅，其实它只是个提线木偶 🤡

---

## ✨ 功能总览

```
┌────────────────────────────────────────────┐
│ ✦ X Studio Pro                       ⚙ ✕  │
├────────────────────────────────────────────┤
│                                            │
│  📝 文章模板      🧱 结构块                │
│  ✨ SVG 效果      🎨 文章背景              │
│  🔧 其他工具                               │
│                                            │
│  ┌──────────────┬──────────────────┐       │
│  │  ⚡ Grok     │  🔮 Gemini       │       │
│  │  ⏱ [计时器]  │  ⏱ [计时器]     │       │
│  │  💬 ...      │  💬 ...          │       │
│  └──────────────┴──────────────────┘       │
└────────────────────────────────────────────┘
```

### 📝 文章模板 — 7 种预制结构

不用从空白页开始发呆了。一键插入完整文章框架：

| 模板 | 适用场景 |
|:----|:--------|
| 📖 **故事模板** | Hook → 背景 → 冲突 → 转折 → 结局 |
| 🔍 **SEO 博客** | 标题 → 导语 → H2 → H3 → 要点 → 总结 |
| 📰 **新闻模板** | 5W1H 导语 → 正文 → 引语 → 展望 |
| 💻 **技术博客** | 问题 → 方案 → 代码 → 对比 → 总结 |
| 🤖 **AI 产品评测** | 功能 → 实测 → 优缺点 → 评分 |
| 📈 **投资分析** | 数据 → 趋势 → 风险 → 建议 |
| 🧵 **Twitter 串文** | Hook → 背景 → 论点 → 证据 → CTA |

### 🧱 结构块 — 10 种写作积木

拖拽或点击插入：`H1` `H2` `H3` `导语` `正文` `总结` `CTA` `FAQ` `引用` `关键要点`

### ✨ SVG 效果 — 让文章不止是文字

- **分割线** — 渐变发光分割
- **时间线** — 可视化时间轴
- **发光分隔** — 毛玻璃发光条
- **引用卡片** — 精致引用框
- **提示框** — 💡 高亮提示
- **数据统计** — 大字报式数据展示

### 🎨 文章背景 — 6 种主题一键切换

| 白色经典 | 暗色极简 | 渐变蓝 |
| 渐变紫 | 赛博朋克 | AI 主题 |

点一下即刻预览，再点取消。

### 🔧 其他工具

| 工具 | 说明 |
|:----|:----|
| 📄 **导入 Word** | 选择 .docx 文件，自动转换 |
| 🖼️ **生成长图** | Twitter / 小红书 / 微信 三格式 |
| 🏆 **AI 标题评分** | SEO + CTR + 互动 + 总分（环形图展示） |
| 🎨 **AI 配图** | 支持 OpenAI / Grok / Gemini / DeepSeek |

### 🤖 双 AI 面板

**左侧 ⚡ Grok**
- 对话、搜索、事实核查
- 生成封面图
- 审阅文稿

**右侧 🔮 Gemini**
- 第二意见
- SEO 优化建议
- 内容重写
- 标题优化
- 读者分析

### ⏱ 番茄计时器（内置）

每个 AI 面板都内置了一个计时器：

- 默认 1 小时工作倒计时
- 到点弹出 Chrome 通知
- 自动切换 工作/休息 模式
- 可暂停/重置/隐藏

> 没错，我们连你摸鱼都管 🕵️

---

## 🏗 技术架构

```
x-studio-pro/
├── src/
│   ├── content/           # 内容脚本（注入面板）
│   ├── background/        # Service Worker（AI API 调用）
│   ├── options/           # 设置页（API Key 管理）
│   ├── editor/            # Shadow Editor + Diff Engine
│   ├── sections/          # 7 个功能板块
│   ├── components/        # 复用组件
│   ├── store/             # Zustand 状态管理
│   ├── lib/               # IndexedDB + Chrome Storage
│   └── types/             # TypeScript 类型
├── docs/                  # 完整项目文档
└── dist/                  # 构建输出（可直接加载）
```

**技术栈**：Chrome Extension MV3 · React 19 · TypeScript · Vite 6 · Tailwind CSS v4 · Zustand · IndexedDB

---

## 🚀 快速开始

### 作为用户

1. 打开 `chrome://extensions`
2. 右上角开启「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择 `dist/` 文件夹
5. 去 x.com 打开一篇文章 → 左侧出现酷炫面板 🎉

### 作为开发者

```bash
git clone https://github.com/xuxiaominger/x-studio-pro.git
cd x-studio-pro
npm install
npm run build       # 构建生产版本
npm run dev         # 开发模式（监听文件变化）
```

### 配置 API Key

右键扩展图标 → 「选项」→ 输入你的 API Key：
- OpenAI (`sk-...`)
- Grok / xAI (`xai-...`)
- Gemini (`AIza...`)
- DeepSeek (`sk-...`)

> 🔒 所有 Key 仅存在本地 Chrome Storage，不上传任何服务器。

---

## 📊 项目状态

| 特性 | 状态 |
|:----|:----:|
| Chrome Extension MV3 | ✅ |
| Shadow Editor 同步引擎 | ✅ |
| 左侧浮窗面板 | ✅ |
| 7 种文章模板 | ✅ |
| 10 种结构块 | ✅ |
| 6 种 SVG 效果 | ✅ |
| 6 种文章背景 | ✅ |
| Word 导入 | ✅ (基础版) |
| 长图生成 | ✅ (UI 就绪) |
| AI 标题评分 | ✅ (含环形图) |
| AI 配图 | ✅ (4 家 Provider) |
| Grok 聊天面板 | ✅ |
| Gemini 聊天面板 | ✅ |
| 番茄计时器 | ✅ |
| 设置页 (API Key) | ✅ |
| GitHub 推送 | ✅ [查看](https://github.com/xuxiaominger/x-studio-pro) |

**待完善**：
- [ ] 完整 .docx 解析（接入 mammoth.js）
- [ ] Canvas 长图渲染
- [ ] 真实 AI 标题评分（连接 API）
- [ ] 自定义模板保存
- [ ] 暗色/亮色主题切换
- [ ] 发布计划排程

---

## 📚 文档

| 文档 | 链接 |
|:----|:----:|
| 产品需求文档 (PRD) | [docs/PRD.md](docs/PRD.md) |
| 系统架构 | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| UI 设计规范 | [docs/UI_SPEC.md](docs/UI_SPEC.md) |
| 路线图 | [docs/ROADMAP.md](docs/ROADMAP.md) |
| 竞品分析 | [docs/COMPETITOR_ANALYSIS.md](docs/COMPETITOR_ANALYSIS.md) |
| 定价策略 | [docs/MONETIZATION.md](docs/MONETIZATION.md) |

---

## 🧠 设计理念

> 「最好的工具是你感觉不到它的存在。」

X Studio Pro 不是要取代 X 的编辑器 —— 它让你的输入**直接抵达** X 的编辑器，中间没有任何卡顿、跳字、吞字符的损耗。

我们只是给 X 编辑器请了个**影子写手**。它打字飞快，X 编辑器只需负责貌美如花。

---

## 👨‍💻 关于作者

Made by [@xuxiaominger](https://github.com/xuxiaominger) · 中国作家、商业法律顾问 · 看不惯 X 编辑器很久了

---

## 📄 License

MIT — 随便用，随便改，但如果你的文章爆了请给我们一点 credit 😉

---

> **X Studio Pro — 在 X 上丝滑写作，不再跟编辑器打架。**
