"use client";

import { useState, useCallback } from "react";
import { getAllTools, getAllCategories, getToolsByCategory, searchTools } from "@/lib/tools";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import ToolGrid from "@/components/ToolGrid";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const categories = getAllCategories();

  const getFilteredTools = useCallback(() => {
    let filtered = getToolsByCategory(selectedCategory);
    if (searchQuery) {
      const searchResults = searchTools(searchQuery);
      filtered = filtered.filter((tool) =>
        searchResults.some((s) => s.slug === tool.slug)
      );
    }
    return filtered;
  }, [selectedCategory, searchQuery]);

  const filteredTools = getFilteredTools();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Hero */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
          📡 AI Radar
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          发现最好的 AI 工具，提升你的工作效率
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <SearchBar onSearch={setSearchQuery} />
      </div>

      {/* Categories */}
      <div className="mb-8">
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      {/* Stats */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          共 {filteredTools.length} 个工具
        </p>
      </div>

      {/* Grid */}
      <ToolGrid tools={filteredTools} />
    </div>
  );
}
