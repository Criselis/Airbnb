"use client";

import { useRef } from "react";
import { categories } from "@/data/listings";
import Icon from "@/components/icons/Icon";

interface CategoryFiltersProps {
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export default function CategoryFilters({
  activeCategory,
  onCategoryChange,
}: CategoryFiltersProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full border-b border-gray-200 bg-white sticky top-20 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto scrollbar-hide py-2 smooth-scroll"
        >
          <button
            onClick={() => onCategoryChange("")}
            className={`flex flex-col items-center gap-1 pb-3 border-b-2 transition-all duration-200 min-w-16 ${
              activeCategory === ""
                ? "border-gray-900 text-gray-900"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <Icon name="sparkles" size={24} className="mb-0.5" />
            <span className="text-xs font-medium whitespace-nowrap">
              Todos
            </span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex flex-col items-center gap-1 pb-3 border-b-2 transition-all duration-200 min-w-16 ${
                activeCategory === cat.id
                  ? "border-gray-900 text-gray-900"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <Icon name={cat.icon} size={24} className="mb-0.5" />
              <span className="text-xs font-medium whitespace-nowrap">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}