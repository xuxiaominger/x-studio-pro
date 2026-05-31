export interface ArticleTemplate {
  id: string;
  name: string;
  icon: string;
  description: string;
  structure: string[];
}

export interface StructureBlock {
  id: string;
  type: "h1" | "h2" | "h3" | "intro" | "body" | "summary" | "cta" | "faq" | "quote" | "takeaway";
  label: string;
  icon: string;
  markdown: string;
}

export interface SVGEffect {
  id: string;
  name: string;
  icon: string;
  svg: string;
}

export interface ArticleBackground {
  id: string;
  name: string;
  gradient: string;
}

export interface AIProvider {
  id: "openai" | "grok" | "gemini" | "deepseek";
  name: string;
  enabled: boolean;
  apiKey?: string;
}

export interface AIConfig {
  providers: AIProvider[];
  defaultProvider: AIProvider["id"];
}

export interface TitleScore {
  seo: number;
  ctr: number;
  engagement: number;
  overall: number;
  suggestions: string[];
}

export interface LongImageConfig {
  type: "twitter" | "xiaohongshu" | "wechat";
  width: number;
  height: number;
}

export interface EditorState {
  content: string;
  title: string;
  cursorPosition: number;
  lastSynced: number;
}

export interface GrokMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface GeminiMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}
