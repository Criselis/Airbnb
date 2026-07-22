"use client";

import { SortOption } from "@/types";

interface ResultsHeaderProps {
  total: number;
  sortOption: SortOption;
  onSortChange: (option: SortOption) => void;
}

export default function ResultsHeader({
  total,
  sortOption,
  onSortChange,
}: ResultsHeaderProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between border-b border-gray-200">
      <p className="text-sm text-gray-600">
        <span className="font-semibold text-gray-900">{total}</span>{" "}
        propiedades encontradas
      </p>
      <div className="flex items-center gap-2">
        <label htmlFor="sort" className="text-sm text-gray-500">
          Ordenar:
        </label>
        <select
          id="sort"
          value={sortOption}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#FF385C]"
        >
          <option value="default">Relevancia</option>
          <option value="price-asc">Precio: menor a mayor</option>
          <option value="price-desc">Precio: mayor a menor</option>
        </select>
      </div>
    </div>
  );
}