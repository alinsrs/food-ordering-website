"use client";

import { getUrl } from "@/lib/helper";

export default function CategoryTabs({ categories, activeCategory, onCategoryChange }) {
    return (
        <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
                <button
                    key={category.id}
                    onClick={() => onCategoryChange(category.id)}
                    className={`flex items-center gap-2 px-4 py-2 whitespace-nowrap transition border-b ${
                        activeCategory === category.id
                            ? "border-primary-default text-white"
                            : "text-text-6 hover:bg-background-4"
                    }`}
                >
                    <span>{category.title}</span>

                </button>
            ))}
        </div>
    );
}
