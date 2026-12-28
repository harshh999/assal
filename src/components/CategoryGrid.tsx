"use client";

import { ArrowRight } from "lucide-react";
import { getCategoryItemCount, menuCategories } from "@/data/menu";
import { CategoryIllustration } from "./CategoryIllustration";

interface CategoryGridProps {
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
  const handleCategoryClick = (categoryId: string) => {
    onSelectCategory(categoryId);
    const menuEl = document.getElementById("menu");
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="categories"
      className="border-b-2 border-[#30251F] bg-[#FFF8ED] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#701D2B] uppercase">
              Browse By Section
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#30251F] sm:text-3xl">
              8 Beverage Categories
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#30251F]/75">
            Tap any section below to jump straight to its full menu and prices.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {menuCategories.map((category, index) => {
            const count = getCategoryItemCount(category);
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryClick(category.id)}
                className="group flex flex-col overflow-hidden border-2 border-[#30251F] bg-white text-left transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701D2B]"
              >
                <CategoryIllustration
                  categoryId={category.id}
                  categoryName={category.name}
                  index={index}
                  image={category.image}
                />

                <div className="flex flex-1 items-center justify-between gap-3 px-4 py-3.5">
                  <span className="text-xs font-semibold text-[#30251F]/75">
                    {count} {count === 1 ? "variety" : "varieties"}
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#701D2B] uppercase">
                    <span>View Menu</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
