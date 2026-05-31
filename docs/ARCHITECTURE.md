# X Studio Pro — Architecture

## Overview
```
┌─────────────────────────────────────────────┐
│              X Article Page                  │
│  ┌──────────────────────────────────────┐   │
│  │         X Studio Pro Panel           │   │
│  │  ┌────────────────────────────────┐  │   │
│  │  │  Top 75%: Templates/Blocks/    │  │   │
│  │  │  SVG Effects/Backgrounds/Tools │  │   │
│  │  ├────────────────────────────────┤  │   │
│  │  │  Bottom 25%: Grok | Gemini     │  │   │
│  │  └────────────────────────────────┘  │   │
│  └──────────────────────────────────────┘   │
│  ┌──────────────────────────────────────┐   │
│  │         X Official Editor            │   │
│  │         (contentEditable div)        │   │
│  └──────────────────────────────────────┘   │
│  ┌──────────────────────────────────────┐   │
│  │         Shadow Editor (hidden)       │   │
│  │         ← Diff Engine →              │   │
│  └──────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

## Tech Stack
- **Chrome Extension Manifest V3**
- **React 19** + **TypeScript** (strict)
- **Vite 6** + vite-plugin-web-extension (build)
- **Tailwind CSS v4** (inline styles via Shadow DOM)
- **Zustand** (state management)
- **IndexedDB** (via idb library) + Chrome Storage (API keys)
- **MutationObserver** (X editor DOM tracking)

## Shadow Editor Architecture
1. Content script detects X article editor
2. Creates hidden textarea (shadow editor)
3. Captures all user input in shadow editor
4. Diff Engine computes changes between shadow ↔ X editor
5. Synchronizer applies minimal diffs to X's native editor
6. Bi-directional sync keeps both editors consistent

## Data Flow
```
User types → Shadow Editor captures → 
  → Diff Engine compares with X editor →
    → Apply minimal diff to X editor →
      → X detects input event →
        → X saves/drafts article
```

## Storage
- **IndexedDB**: User documents, custom templates, settings
- **chrome.storage.local**: API keys (for security)

## AI Provider Framework
```
Background Service Worker
├── OpenAI (gpt-4o)
├── Grok (grok-2 via x.ai)
├── Gemini (gemini-2.0-flash via Google AI)
└── DeepSeek (deepseek-chat)
```

## Chrome Extension Structure
```
x-studio-pro/
├── src/
│   ├── content/        # Content script (injects panel)
│   ├── background/     # Service worker (AI calls)
│   ├── sections/       # UI sections
│   ├── editor/         # Shadow Editor + Diff Engine
│   ├── store/          # Zustand state
│   ├── components/     # Reusable UI components
│   ├── lib/            # Storage, utils
│   └── types/          # TypeScript types
├── public/icons/       # Extension icons
└── dist/              # Build output
```
