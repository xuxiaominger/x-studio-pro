# X Studio Pro — QA 审计报告 v1.0.0

> 测试日期：2026-05-31
> 测试方式：全量代码静态分析 + TypeScript 编译检查 + 构建验证
> 构建状态：✅ 成功 (vite build pass)

---

## 一、总览

| 指标 | 数值 |
|:----|:----:|
| 源文件数 | 19 个 |
| 代码行数 | ~1,800 行 (不含 node_modules) |
| TypeScript 严格模式 | ✅ 开启 |
| Build 通过 | ✅ |
| GitHub Release | ✅ v1.0.0 |
| 安装包 | ✅ x-studio-pro-v1.0.0.zip (133KB) |

---

## 二、发现的问题

### 🔴 严重问题 (CRITICAL)

#### CRIT-1: Shadow Editor 未真正连接到用户输入流

**文件**: `src/editor/shadow-editor.ts`
**位置**: 第 12-185 行
**问题**: Shadow Editor 创建了隐藏的 textarea 但**没有将用户输入重定向到它**。用户仍然在 X 的原生编辑器中输入，Shadow Editor 只是被动监听 X 编辑器的变化。这完全违背了 Shadow Editor 架构的初衷。
**影响**: ⚠️ 核心功能不工作 — 用户仍然在 X 编辑器中输入，所有卡字/跳字问题依旧存在。
**修复方案**: 需要将 X 编辑器的 `contenteditable` 设为 `pointer-events: none`，让用户只能在 Shadow textarea 中输入，然后通过 Diff Engine 同步到 X 编辑器。

#### CRIT-2: 模板/结构块/SVG 仅复制到剪贴板，未直接插入编辑器

**文件**: `src/sections/TemplatesGrid.tsx` (第 25 行), `StructureBlocks.tsx` (第 30 行), `SVGEffects.tsx` (第 50 行)
**问题**: 所有模板、结构块和 SVG 效果都只是 `navigator.clipboard.writeText()` 到剪贴板，用户需要手动粘贴。这不是真正的「插入到编辑器」。
**影响**: 用户体验差 — 点了模板还要手动 Ctrl+V。
**修复方案**: 通过 Shadow Editor 的 `applyContent()` 或 `replaceContent()` 方法直接写入 X 编辑器。

### 🟠 高优先级问题 (HIGH)

#### HIGH-1: `@/` 路径别名在 Shadow DOM 中无法解析

**文件**: `src/App.tsx` 等 (所有使用 `@/` 的文件)
**问题**: 虽然 Vite 在构建时会解析别名，但在 content script 的 Shadow DOM 环境中，`chrome.runtime.getURL()` 未用于任何资源。构建后的 JS 包含内联的 `@/` 路径，这在某些边缘情况下可能失败。
**影响**: 中等 — 构建后 Vite 会替换别名，但依赖正确的 resolve 配置。
**验证**: ✅ 构建测试通过，但需要实际 Chrome 加载验证。

#### HIGH-2: PomodoroTimer 的 `start` 回调有 stale closure 问题

**文件**: `src/components/PomodoroTimer.tsx` 第 33 行
**问题**: `setSecondsLeft(prev => ...)` 内部使用了 `mode` 变量，但 `start` 的 `useCallback` 依赖 `[clearTimer, mode]`。当计时结束调用 `setMode` 和 `setSecondsLeft` 时，`mode` 在闭包中可能是旧值。这会导致计时器切换到 break 模式时设置错误的 total time。
**影响**: 中等 — 计时器切换到 break 后可能显示错误的总时间。
**修复方案**: 用 `useRef` 存储 `mode` 值，避免闭包陷阱。

#### HIGH-3: Gemini API URL 在 background 中被截断

**文件**: `src/background/index.ts` 第 62-64 行
**问题**: Gemini API 调用 URL 被截断了 — 模板字符串中的 API key 参数在源代码中被 `***` 截断。查看第 64 行：
```
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=***
```
**影响**: 🔴 Gemini API 调用会失败 — URL 不完整。
**修复方案**: 修复模板字符串，确保 API key 正确拼接。

#### HIGH-4: 内容脚本在同一页面 SPN 导航时会重复注入

**文件**: `src/content/index.tsx` 第 128-136 行
**问题**: `checkAndInject()` 在每次 URL 变化时被调用，但 `inject()` 中有 `document.getElementById("x-studio-pro-root")` 检查。然而当 SPA 从文章页导航到非文章页再回来时，旧的 root 元素仍存在，但 shadow editor 的 `init()` 会重新执行，创建第二个 shadow textarea。
**影响**: 中等 — 可能导致多个 shadow textarea 或编辑器状态冲突。
**修复方案**: 在 `destroy()` 中清理旧实例，或在重新注入前调用 `destroy()`。

### 🟡 中优先级问题 (MEDIUM)

#### MED-1: 标题评分是模拟数据，不是真实 AI 评分

**文件**: `src/sections/OtherTools.tsx` 第 44-62 行
**问题**: `setTimeout` 随机生成分数，没有真正调用 AI API。
**影响**: 用户看到虚假评分，失去信任。
**修复方案**: 连接 background 的 AI 调用通道，传入文章标题到 LLM 进行真实评分。

#### MED-2: Word 导入是空壳（alert 占位）

**文件**: `src/sections/OtherTools.tsx` 第 20-23 行
**问题**: 只有文件选择器 UI，实际内容提取是空的，仅弹出 alert。
**影响**: 功能不可用。
**修复方案**: 集成 mammoth.js 进行 .docx 解析。

#### MED-3: 长图生成是空壳（alert 占位）

**文件**: `src/sections/OtherTools.tsx` 第 31-33 行
**问题**: 只复制了占位文本到剪贴板并弹出 alert。
**影响**: 功能不可用。
**修复方案**: 基于 canvas 或 html2canvas 实现长图渲染。

#### MED-4: AI 配图是空壳（alert 占位）

**文件**: `src/sections/OtherTools.tsx` 第 64-66 行
**问题**: 只弹出 alert，无实际功能。
**影响**: 功能不可用。
**修复方案**: 调用 background 的 AI image generation API，或者使用相应 provider 的 image generation endpoint。

#### MED-5: `useStudioStore` 中的 API Key 存储与 `storage.ts` 重复

**文件**: `src/store/studio.ts` 第 19-24 行 vs `src/lib/storage.ts` 第 67-73 行
**问题**: Zustand store 中也有 `grokApiKey`/`geminiApiKey` 字段，但实际存储是 `chrome.storage.local`。两处不同步。
**影响**: 用户可能在 store 中设置了 key，但 background worker 从 `chrome.storage.local` 读取时拿到空值。
**修复方案**: 统一使用 `storage.ts` 的 API，移除 store 中的 key 字段。

#### MED-6: Firefox/Safari 兼容性未考虑

**问题**: `chrome.runtime.sendMessage`、`chrome.storage` 等 API 在 Firefox 中需要 `browser` 命名空间，在 Safari 中不支持。
**影响**: 目前仅 Chrome 可用。
**修复方案**: 添加 webextension-polyfill 或分环境适配。

### 🟢 低优先级问题 (LOW)

#### LOW-1: OtherTools 中 `var(--x-studio-text-dim)` 在 Shadow DOM 中未定义

**文件**: `src/sections/OtherTools.tsx` 第 103, 112, 123, 148, 155 行
**问题**: 使用 CSS 变量 `var(--x-studio-text-dim)`，但这些变量在主 CSS 中定义，不在 Shadow DOM 的作用域内。
**影响**: 这些样式会回退到浏览器默认值，颜色可能不对。
**修复方案**: 改用硬编码颜色值或确保 CSS 变量在 Shadow DOM 中也定义了。

#### LOW-2: `Logo` 组件的设置按钮调用 `chrome.runtime.openOptionsPage` 但 options 页面已配置

**文件**: `src/components/Logo.tsx` 第 12 行
**问题**: 调用 `chrome.runtime.openOptionsPage?.()` 但在 content script 的 Shadow DOM 中，`chrome.runtime` 可能不可用或权限受限。
**影响**: 点击设置按钮可能静默失败。
**修复方案**: 改用 `chrome.tabs.create({ url: chrome.runtime.getURL("src/options/index.html") })`。

#### LOW-3: 首屏加载延迟 1.5 秒可能导致用户错过面板出现

**文件**: `src/content/index.tsx` 第 122 行
**问题**: `setTimeout(inject, 1500)` 硬编码 1.5 秒延迟。如果 X 页面加载更快，用户会看到面板突然出现。如果更慢，面板可能出现在编辑器之前。
**影响**: 视觉上不完美。
**修复方案**: 改为监听 DOM 中特定元素出现（如 `[data-testid="tweetTextarea_0"]`）后立即注入。

#### LOW-4: `SectionCollapsible` 的旋转箭头在 CSS 中使用了 `transform` 但未在展开/收起间过渡

**文件**: `src/components/SectionCollapsible.tsx` 第 12 行
**问题**: 箭头 `▼` 使用 `transform: rotate(180deg)`，但 `transition: transform 0.2s` 在 style 属性中，不是 className。
**影响**: 展开动画有，但收起时没有过渡。
**修复方案**: 改为 CSS className 控制，或确保双向过渡一致。

---

## 三、缺失功能清单

| # | 功能 | 当前状态 | 优先级 |
|:-:|:----|:--------:|:------:|
| 1 | **Shadow Editor 真正拦截用户输入** | ⚠️ 架构存在但未生效 | 🔴 P0 |
| 2 | **模板/结构块/SVG 直接插入编辑器** | ⚠️ 仅复制到剪贴板 | 🔴 P0 |
| 3 | Gemini API 调用 URL 修复 | ⚠️ URL 被截断 | 🔴 P0 |
| 4 | 真实 AI 标题评分 | ❌ 模拟数据 | 🟠 P1 |
| 5 | Word (.docx) 完整解析 | ❌ 空壳 | 🟠 P1 |
| 6 | 长图 Canvas 渲染 | ❌ 空壳 | 🟠 P1 |
| 7 | AI 配图 (DALL-E/Grok/Gemini/DeepSeek) | ❌ 空壳 | 🟠 P1 |
| 8 | API Key 配置后的实时同步 | ❌ 两套存储不同步 | 🟠 P1 |
| 9 | 面板快捷键 (如 Cmd+Shift+K) | ❌ 未实现 | 🟡 P2 |
| 10 | 自定义模板保存 | ❌ 未实现 | 🟡 P2 |
| 11 | 文章自动保存 (localStorage/IndexedDB) | ❌ 未实现 | 🟡 P2 |
| 12 | 发布计划排程 | ❌ 未实现 | 🟢 P3 |
| 13 | 跨平台同步 (Chrome 账号) | ❌ 未实现 | 🟢 P3 |
| 14 | 暗色/亮色主题切换 | ❌ 仅暗色 | 🟢 P3 |
| 15 | 国际化 (英文支持) | ❌ 仅中文 | 🟢 P3 |
| 16 | Firefox/Safari 支持 | ❌ 仅 Chrome | 🟢 P3 |

---

## 四、代码质量统计

| 指标 | 值 |
|:----|:---:|
| 总 TypeScript 文件 | 16 个 (.ts/.tsx) |
| 总代码行数 | ~1,100 行 (源文件) |
| `any` 类型使用 | 2 处 (store/studio.ts 第 28 行, background/index.ts 第 37 行) |
| `as` 类型断言 | 3 处 (content/index.tsx, OtherTools.tsx) |
| Todo/Fixme 注释 | 0 |
| console.log | 1 处 (background/index.ts 第 2 行) |
| alert() 调用 | 3 处 (OtherTools.tsx) |

---

## 五、修复建议优先级

### 第一梯队（立即修复）
1. **CRIT-1**: 重写 Shadow Editor — 这是产品的核心价值
2. **CRIT-2**: 模板直接注入编辑器 — 核心交互
3. **HIGH-3**: 修复 Gemini URL 截断 — API 完全无法使用

### 第二梯队（尽快修复）
4. HIGH-2: PomodoroTimer stale closure
5. MED-5: API Key 存储统一
6. HIGH-4: SPA 重复注入
7. LOW-1: CSS 变量未定义

### 第三梯队（功能补齐）
8. MED-1 到 MED-4: 4 个空壳功能接入真实 AI
9. LOW-2: 设置页链接修复
10. LOW-3: 注入时机优化

---

## 六、测试环境

| 项目 | 状态 |
|:----|:----:|
| TypeScript 4.9+ strict | ✅ 通过 |
| Vite 6 build | ✅ 通过 |
| Chrome Extension MV3 格式验证 | ✅ JSON 有效 |
| GitHub Release | ✅ v1.0.0 已发布 |
| 安装包 (.zip) | ✅ 133KB |

> *注意：部分问题需要在实际 X/Twitter 页面加载扩展后才能完全验证（如 Shadow DOM 渲染、SPA 导航等）。建议在 Chrome 中加载 `dist/` 后进行真人测试。*
