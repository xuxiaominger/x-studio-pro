import { create } from "zustand";

interface StudioState {
  visible: boolean;
  setVisible: (v: boolean) => void;
  togglePanel: () => void;

  // Editor
  title: string;
  content: string;
  setTitle: (t: string) => void;
  setContent: (c: string) => void;

  // Background
  bgId: string | null;
  setBgId: (id: string | null) => void;

  // Grok
  grokApiKey: string;
  setGrokApiKey: (key: string) => void;

  // Gemini
  geminiApiKey: string;
  setGeminiApiKey: (key: string) => void;

  // Title score
  titleScore: { seo: number; ctr: number; engagement: number; overall: number; suggestions: string[] } | null;
  setTitleScore: (s: any) => void;
}

export const useStudioStore = create<StudioState>((set) => ({
  visible: true,
  setVisible: (v) => set({ visible: v }),
  togglePanel: () => set((s) => ({ visible: !s.visible })),

  title: "",
  content: "",
  setTitle: (t) => set({ title: t }),
  setContent: (c) => set({ content: c }),

  bgId: null,
  setBgId: (id) => set({ bgId: id }),

  grokApiKey: "",
  setGrokApiKey: (key) => set({ grokApiKey: key }),

  geminiApiKey: "",
  setGeminiApiKey: (key) => set({ geminiApiKey: key }),

  titleScore: null,
  setTitleScore: (s) => set({ titleScore: s }),
}));
