"use client";

import { getCategoryLabel, getCategoryEmoji } from "@/lib/tools";

interface CategoryFilterProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            selected === category
              ? "bg-primary-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          {category !== "all" && (
            <span className="mr-1">{getCategoryEmoji(category)}</span>
          )}
          {getCategoryLabel(category)}
        </button>
      ))}
    </div>
  );
}
