"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Shuffle } from "lucide-react";
import { BUSINESS_INFO, menuCategories } from "@/data/menu";

interface SignaturePicksProps {
  onSelectCategory: (categoryId: string) => void;
}

interface FlatMenuItem {
  name: string;
  priceLabel: string;
  categoryName: string;
  categoryId: string;
}

const signatureItems: FlatMenuItem[] = [
  {
    name: "Assal LariLappa Special Lassi",
    priceLabel: "₹120",
    categoryName: "Lassi",
    categoryId: "lassi",
  },
  {
    name: "Dryfruit Rabadi Faluda",
    priceLabel: "₹180",
    categoryName: "Faluda",
    categoryId: "faluda",
  },
  {
    name: "Matka Rabdi",
    priceLabel: "₹60",
    categoryName: "Rabdi",
    categoryId: "rabdi",
  },
  {
    name: "Ganga Jamuna Saraswati",
    priceLabel: "₹80 / ₹120",
    categoryName: "Fresh Juices",
    categoryId: "fresh-juices",
  },
  {
    name: "American Dry Fruit Special",
    priceLabel: "₹250",
    categoryName: "Thickshakes",
    categoryId: "thickshakes",
  },
  {
    name: "Forbidden Kingdom",
    priceLabel: "₹220",
    categoryName: "Special Variety in Lassi",
    categoryId: "special-variety-in-lassi",
  },
];

export function SignaturePicks({ onSelectCategory }: SignaturePicksProps) {
  const allFlatItems = useMemo<FlatMenuItem[]>(() => {
    const list: FlatMenuItem[] = [];
    for (const cat of menuCategories) {
      for (const item of cat.items ?? []) {
        list.push({
          name: item.name,
          priceLabel: `${BUSINESS_INFO.currency}${item.price}`,
          categoryName: cat.name,
          categoryId: cat.id,
        });
      }
      for (const dual of cat.dualItems ?? []) {
        list.push({
          name: dual.name,
          priceLabel: `${BUSINESS_INFO.currency}${dual.regular} (R) / ${BUSINESS_INFO.currency}${dual.large} (L)`,
          categoryName: cat.name,
          categoryId: cat.id,
        });
      }
      for (const sub of cat.subSections ?? []) {
        for (const subItem of sub.items) {
          list.push({
            name: subItem.name,
            priceLabel: `${BUSINESS_INFO.currency}${subItem.price}`,
            categoryName: `${cat.name} — ${sub.title}`,
            categoryId: cat.id,
          });
        }
      }
    }
    return list;
  }, []);

  const [surpriseItem, setSurpriseItem] = useState<FlatMenuItem | null>(null);
  const [rollKey, setRollKey] = useState(0);

  const handleSurpriseMe = () => {
    if (allFlatItems.length === 0) return;
    let next = allFlatItems[Math.floor(Math.random() * allFlatItems.length)];
    if (allFlatItems.length > 1 && surpriseItem && next.name === surpriseItem.name) {
      next = allFlatItems[(allFlatItems.indexOf(next) + 1) % allFlatItems.length];
    }
    setSurpriseItem(next);
    setRollKey((k) => k + 1);
  };

  const jumpToCategory = (categoryId: string) => {
    onSelectCategory(categoryId);
    const el = document.getElementById("menu");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="surprise-me"
      className="border-b-2 border-[#30251F] bg-[#701D2B] py-12 text-[#FFF8ED] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Row: Heading + Surprise Me Interactive Box */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-sm border border-[#30251F] bg-[#E9A23B] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#30251F] uppercase">
              From The Counter
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Signature House Favourites
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#FFF8ED]/85 sm:text-base">
              Not sure what to order? Explore a few house favourites below, or
              tap <strong className="font-semibold text-[#E9A23B]">Surprise Me</strong> to
              pick a drink at random from our menu.
            </p>
          </div>

          {/* Surprise Me Interactive Panel */}
          <div className="border-2 border-[#30251F] bg-[#FFF8ED] p-5 text-[#30251F] lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#701D2B] uppercase">
                  Can&apos;t Decide?
                </p>
                <p className="font-heading text-lg font-bold text-[#30251F]">
                  Let us pick your next sip
                </p>
              </div>

              <button
                type="button"
                onClick={handleSurpriseMe}
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#30251F] bg-[#E9A23B] px-4 py-2.5 text-sm font-bold text-[#30251F] transition-transform duration-150 hover:bg-[#e1972b] active:translate-y-0.5"
              >
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                <span>{surpriseItem ? "Pick Another" : "Surprise Me"}</span>
              </button>
            </div>

            {surpriseItem ? (
              <div
                key={rollKey}
                className="animate-surprise mt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#30251F]/25 pt-4"
              >
                <div>
                  <span className="inline-block rounded-sm bg-[#47764B] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                    {surpriseItem.categoryName}
                  </span>
                  <p className="mt-1.5 font-heading text-xl font-bold text-[#701D2B]">
                    {surpriseItem.name}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-heading text-xl font-bold text-[#30251F]">
                    {surpriseItem.priceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => jumpToCategory(surpriseItem.categoryId)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#701D2B] underline underline-offset-4 hover:text-[#30251F]"
                  >
                    <span>See Category</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-3 border-t border-[#30251F]/15 pt-3 text-xs text-[#30251F]/70">
                Tap &ldquo;Surprise Me&rdquo; to get a random drink suggestion with
                its exact menu price.
              </p>
            )}
          </div>
        </div>

        {/* Asymmetric 3x2 / 2x3 Editorial Strip of Signature Items */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {signatureItems.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => jumpToCategory(item.categoryId)}
              className="group flex items-center justify-between gap-4 border-2 border-[#30251F] bg-[#FFF8ED] px-4 py-3.5 text-left text-[#30251F] transition-colors duration-150 hover:bg-[#E9A23B] active:translate-y-0.5"
            >
              <div className="min-w-0">
                <span className="block text-[11px] font-semibold tracking-wider text-[#701D2B] uppercase group-hover:text-[#30251F]">
                  {item.categoryName}
                </span>
                <span className="mt-0.5 block truncate font-heading text-base font-bold text-[#30251F]">
                  {item.name}
                </span>
              </div>
              <span className="shrink-0 font-heading text-lg font-bold text-[#701D2B] group-hover:text-[#30251F]">
                {item.priceLabel}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
