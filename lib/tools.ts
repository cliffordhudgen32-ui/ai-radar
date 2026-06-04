import toolsData from "@/data/tools.json";
import { AITool, Category } from "@/types/tool";

const tools: AITool[] = toolsData as AITool[];

export function getAllTools(): AITool[] {
  return tools;
}

export function getToolBySlug(slug: string): AITool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(category: string): AITool[] {
  if (category === "all") return tools;
  return tools.filter((tool) => tool.category === category);
}

export function searchTools(query: string): AITool[] {
  const q = query.toLowerCase();
  return tools.filter(
    (tool) =>
      tool.name.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.category.toLowerCase().includes(q)
  );
}

export function getAllCategories(): string[] {
  const categories = new Set(tools.map((tool) => tool.category));
  return ["all", ...Array.from(categories)];
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    all: "全部",
    chatbot: "聊天助手",
    image: "图像生成",
    video: "视频生成",
    code: "编程工具",
    writing: "写作工具",
    search: "搜索引擎",
    audio: "音频工具",
    productivity: "效率工具",
    design: "设计工具",
    other: "其他",
  };
  return labels[category] || category;
}

export function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    chatbot: "💬",
    image: "🎨",
    video: "🎬",
    code: "💻",
    writing: "✍️",
    search: "🔍",
    audio: "🎵",
    productivity: "⚡",
    design: "🎯",
    other: "📦",
  };
  return emojis[category] || "📦";
}
