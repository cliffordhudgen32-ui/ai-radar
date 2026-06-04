export interface AITool {
  slug: string;
  name: string;
  description: string;
  category: string;
  url: string;
  isFree: boolean;
  features: string[];
  faq: { question: string; answer: string }[];
}

export type Category =
  | "chatbot"
  | "image"
  | "video"
  | "code"
  | "writing"
  | "search"
  | "audio"
  | "productivity"
  | "design"
  | "other";
