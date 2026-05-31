import { create } from "zustand";
export const useStudioStore = create((set) => ({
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
