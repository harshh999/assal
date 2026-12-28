"use client";

import { useMemo, useState } from "react";
import { Info, Search, X } from "lucide-react";
import {
  BUSINESS_INFO,
  type DualPriceItem,
  type MenuCategory,
  type SinglePriceItem,
  menuCategories,
} from "@/data/menu";

interface CompleteMenuProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

function formatPrice(amount: number): string {
  return `${BUSINESS_INFO.currency}${amount}`;
}

function SingleItemRow({ item }: { item: SinglePriceItem }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#30251F]/12 px-2 py-3 transition-colors duration-150 hover:bg-[#E9A23B]/15 active:bg-[#E9A23B]/25">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[15px] font-medium text-[#30251F] sm:text-base">
            {item.name}
          </span>
          {item.seasonal && (
            <span className="inline-flex items-center rounded-sm bg-[#47764B] px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-white uppercase">
              Seasonal
            </span>
          )}
        </div>
      </div>

      <span className="shrink-0 text-right font-sans text-base font-semibold tabular-nums text-[#701D2B] sm:text-[17px]">
        {formatPrice(item.price)}
      </span>
    </div>
  );
}

function DualItemRow({ item }: { item: DualPriceItem }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#30251F]/12 px-2 py-3 transition-colors duration-150 hover:bg-[#E9A23B]/15 active:bg-[#E9A23B]/25">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[15px] font-medium text-[#30251F] sm:text-base">
            {item.name}
          </span>
          {item.seasonal && (
            <span className="inline-flex items-center rounded-sm bg-[#47764B] px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-white uppercase">
              Seasonal
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-4 text-right sm:gap-6">
        <span className="w-14 font-sans text-base font-semibold tabular-nums text-[#701D2B] sm:w-16 sm:text-[17px]">
          {formatPrice(item.regular)}
        </span>
        <span className="w-14 font-sans text-base font-semibold tabular-nums text-[#701D2B] sm:w-16 sm:text-[17px]">
          {formatPrice(item.large)}
        </span>
      </div>
    </div>
  );
}

export function CompleteMenu({
  activeCategory,
  onSelectCategory,
}: CompleteMenuProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return menuCategories
      .filter(
        (category) =>
          activeCategory === "all" || category.id === activeCategory,
      )
      .map((category): MenuCategory | null => {
        if (!q) return category;

        const categoryMatches =
          category.name.toLowerCase().includes(q) ||
          (category.subtitle?.toLowerCase().includes(q) ?? false);

        if (categoryMatches) return category;

        const matchedItems = category.items?.filter((item) =>
          item.name.toLowerCase().includes(q),
        );
        const matchedDualItems = category.dualItems?.filter((item) =>
          item.name.toLowerCase().includes(q),
        );
        const matchedSubSections = category.subSections
          ?.map((sub) => ({
            ...sub,
            items: sub.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) ||
                sub.title.toLowerCase().includes(q),
            ),
          }))
          .filter((sub) => sub.items.length > 0);

        const hasAny =
          (matchedItems?.length ?? 0) > 0 ||
          (matchedDualItems?.length ?? 0) > 0 ||
          (matchedSubSections?.length ?? 0) > 0;

        if (!hasAny) return null;

        return {
          ...category,
          items: matchedItems,
          dualItems: matchedDualItems,
          subSections: matchedSubSections,
        };
      })
      .filter((cat): cat is MenuCategory => cat !== null);
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="menu"
      className="border-b-2 border-[#30251F] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Menu Heading + Instant Search */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-block rounded-sm border border-[#30251F] bg-[#E9A23B] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#30251F] uppercase">
              Full Menu
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#30251F] sm:text-4xl">
              Drinks &amp; Prices
            </h2>
            <p className="mt-1 text-sm text-[#30251F]/75">
              All prices in Indian Rupees ({BUSINESS_INFO.currency}). Tap any
              category to filter.
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#30251F]/65"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lassi, faluda, juice..."
              className="h-11 w-full rounded-md border-2 border-[#30251F] bg-[#FFF8ED] pr-10 pl-10 text-sm text-[#30251F] placeholder:text-[#30251F]/55 focus:border-[#701D2B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#30251F] hover:bg-[#E9A23B]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Sticky Horizontal Category Tabs */}
        <div className="sticky top-[76px] z-30 -mx-4 mt-6 border-y-2 border-[#30251F] bg-[#FFF8ED] px-4 py-2.5 sm:top-[88px] sm:mx-0 sm:border-2 sm:px-3">
          <div
            className="no-scrollbar flex items-center gap-2 overflow-x-auto"
            role="tablist"
            aria-label="Menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => onSelectCategory("all")}
              className={`shrink-0 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeCategory === "all"
                  ? "border-[#30251F] bg-[#701D2B] text-white"
                  : "border-[#30251F]/25 bg-white text-[#30251F] hover:border-[#30251F] hover:bg-[#E9A23B]/30"
              }`}
            >
              All
            </button>

            {menuCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`shrink-0 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "border-[#30251F] bg-[#701D2B] text-white"
                      : "border-[#30251F]/25 bg-white text-[#30251F] hover:border-[#30251F] hover:bg-[#E9A23B]/30"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Sections (Clean Hairline Lists, Not Individual Item Cards) */}
        <div className="mt-10 space-y-12">
          {filteredCategories.length === 0 ? (
            <div className="border-2 border-[#30251F] bg-[#FFF8ED] px-6 py-12 text-center">
              <p className="font-heading text-xl font-bold text-[#30251F]">
                No drinks matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-[#30251F]/75">
                Try another flavour or reset your filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  onSelectCategory("all");
                }}
                className="mt-4 inline-flex items-center rounded-md border-2 border-[#30251F] bg-[#701D2B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#581521]"
              >
                Show All Menu Items
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => {
              const categoryIndex =
                menuCategories.findIndex((c) => c.id === category.id) + 1;

              return (
                <section
                  key={category.id}
                  id={`cat-${category.id}`}
                  aria-labelledby={`heading-${category.id}`}
                >
                  {/* Distinctive Editorial Category Header */}
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#30251F] pb-3">
                    <div className="flex items-baseline gap-3">
                      <span className="inline-block rounded-sm bg-[#E9A23B] px-2 py-0.5 font-heading text-xs font-bold text-[#30251F]">
                        {String(categoryIndex).padStart(2, "0")}
                      </span>
                      <div>
                        <h3
                          id={`heading-${category.id}`}
                          className="font-heading text-2xl font-bold tracking-tight text-[#701D2B] sm:text-3xl"
                        >
                          {category.name}
                        </h3>
                        {category.subtitle && (
                          <p className="mt-0.5 text-xs font-semibold tracking-wider text-[#30251F]/75 uppercase">
                            {category.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    {category.priceType === "regular-large" && (
                      <div className="flex items-center gap-4 text-right text-xs font-bold tracking-wider text-[#30251F] uppercase sm:gap-6">
                        <span className="w-14 sm:w-16">Regular</span>
                        <span className="w-14 sm:w-16">Large</span>
                      </div>
                    )}
                  </div>

                  {/* Single Price Items */}
                  {category.items && category.items.length > 0 && (
                    <div className="mt-1 grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
                      {category.items.map((item) => (
                        <SingleItemRow key={item.name} item={item} />
                      ))}
                    </div>
                  )}

                  {/* Dual Price Items (Fresh Juices) */}
                  {category.dualItems && category.dualItems.length > 0 && (
                    <div className="mt-1 grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
                      {category.dualItems.map((item) => (
                        <DualItemRow key={item.name} item={item} />
                      ))}
                    </div>
                  )}

                  {/* Sub-Sections (Dry Faluda, Bulk Options, Additional Items) */}
                  {category.subSections?.map((sub) => (
                    <div key={sub.title} className="mt-6">
                      <div className="inline-block border-b-2 border-[#E9A23B] pb-1">
                        <h4 className="font-heading text-lg font-bold text-[#30251F]">
                          {sub.title}
                        </h4>
                      </div>
                      <div className="mt-1 grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
                        {sub.items.map((item) => (
                          <SingleItemRow key={item.name} item={item} />
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Extra Charges & Notes */}
                  {(category.additionalCharge || category.note) && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border border-[#30251F]/25 bg-[#FFF8ED] px-3.5 py-2.5 text-xs font-medium text-[#30251F] sm:text-sm">
                      <div className="flex items-center gap-2">
                        <Info
                          className="h-4 w-4 shrink-0 text-[#701D2B]"
                          aria-hidden="true"
                        />
                        <span>
                          {category.additionalCharge
                            ? `${category.additionalCharge.name}: ${formatPrice(category.additionalCharge.price)}`
                            : category.note}
                        </span>
                      </div>
                      {category.additionalCharge && category.note && (
                        <span className="text-xs text-[#30251F]/75">
                          {category.note}
                        </span>
                      )}
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
