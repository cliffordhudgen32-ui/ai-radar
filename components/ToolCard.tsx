import Link from "next/link";
import { AITool } from "@/types/tool";
import { getCategoryLabel, getCategoryEmoji } from "@/lib/tools";

interface ToolCardProps {
  tool: AITool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      href={`/tool/${tool.slug}`}
      className="group block rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-primary-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-primary-600"
    >
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 dark:text-white dark:group-hover:text-primary-400">
            {tool.name}
          </h3>
          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
            {getCategoryEmoji(tool.category)} {getCategoryLabel(tool.category)}
          </span>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            tool.isFree
              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
              : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
          }`}
        >
          {tool.isFree ? "免费" : "付费"}
        </span>
      </div>
      <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
        {tool.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {tool.features.slice(0, 3).map((feature) => (
          <span
            key={feature}
            className="rounded-md bg-primary-50 px-2 py-0.5 text-xs text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
          >
            {feature}
          </span>
        ))}
        {tool.features.length > 3 && (
          <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-500 dark:bg-gray-800 dark:text-gray-400">
            +{tool.features.length - 3}
          </span>
        )}
      </div>
    </Link>
  );
}
