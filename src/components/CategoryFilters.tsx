"use client";

import React from "react";

interface CategoryFiltersProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

const CATEGORIES = ["All", "Sarees", "Kurtas", "Festive Wear"];

export default function CategoryFilters({
  activeCategory,
  onSelectCategory,
}: CategoryFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 py-8">
      {CATEGORIES.map((category) => {
        const isActive =
          category === "All"
            ? activeCategory === ""
            : activeCategory.toLowerCase() === category.toLowerCase();

        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category === "All" ? "" : category)}
            className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-300 transform active:scale-95 cursor-pointer ${
              isActive
                ? "bg-forest border-forest text-ivory shadow-md shadow-forest/10"
                : "bg-ivory border-forest/10 text-forest/70 hover:bg-pistachio/15 hover:border-pistachio hover:text-forest"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
