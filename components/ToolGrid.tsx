import { AITool } from "@/types/tool";
import ToolCard from "./ToolCard";

interface ToolGridProps {
  tools: AITool[];
}

export default function ToolGrid({ tools }: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-4xl">🔍</p>
        <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
          没有找到匹配的 AI 工具
        </p>
        <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">
          试试其他关键词或分类
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tools.map((tool) => (
        <ToolCard key={tool.slug} tool={tool} />
      ))}
    </div>
  );
}
