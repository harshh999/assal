import Image from "next/image";

interface CategoryIllustrationProps {
  categoryId: string;
  categoryName: string;
  index: number;
  image?: string;
}

const blockStyles: Record<
  string,
  { bg: string; text: string; badgeBg: string; badgeText: string; tag: string }
> = {
  lassi: {
    bg: "bg-[#701D2B]",
    text: "text-[#FFF8ED]",
    badgeBg: "bg-[#E9A23B]",
    badgeText: "text-[#30251F]",
    tag: "Classic Churned",
  },
  "fresh-juices": {
    bg: "bg-[#E9A23B]",
    text: "text-[#30251F]",
    badgeBg: "bg-[#FFF8ED]",
    badgeText: "text-[#30251F]",
    tag: "Regular & Large",
  },
  faluda: {
    bg: "bg-[#47764B]",
    text: "text-[#FFF8ED]",
    badgeBg: "bg-[#E9A23B]",
    badgeText: "text-[#30251F]",
    tag: "Liquid & Dry",
  },
  rabdi: {
    bg: "bg-[#30251F]",
    text: "text-[#FFF8ED]",
    badgeBg: "bg-[#E9A23B]",
    badgeText: "text-[#30251F]",
    tag: "Matka & Packs",
  },
  "milk-shakes": {
    bg: "bg-[#E9A23B]",
    text: "text-[#30251F]",
    badgeBg: "bg-[#701D2B]",
    badgeText: "text-white",
    tag: "Chilled & Creamy",
  },
  thickshakes: {
    bg: "bg-[#701D2B]",
    text: "text-[#FFF8ED]",
    badgeBg: "bg-[#FFF8ED]",
    badgeText: "text-[#701D2B]",
    tag: "Extra Thick",
  },
  "special-variety-in-lassi": {
    bg: "bg-[#30251F]",
    text: "text-[#FFF8ED]",
    badgeBg: "bg-[#E9A23B]",
    badgeText: "text-[#30251F]",
    tag: "Ice Cream & Dry Fruit",
  },
  chhas: {
    bg: "bg-[#47764B]",
    text: "text-[#FFF8ED]",
    badgeBg: "bg-[#FFF8ED]",
    badgeText: "text-[#30251F]",
    tag: "Spiced Cooling",
  },
};

export function CategoryIllustration({
  categoryId,
  categoryName,
  index,
  image,
}: CategoryIllustrationProps) {
  const style = blockStyles[categoryId] ?? blockStyles.lassi;
  const numberLabel = String(index + 1).padStart(2, "0");

  if (image) {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b-2 border-[#30251F] bg-[#FFF8ED]">
        <Image
          src={image}
          alt={categoryName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Top badges over photo */}
        <div className="relative z-10 flex items-center justify-between gap-2 p-3">
          <span className="rounded-sm border border-[#30251F] bg-[#E9A23B] px-2 py-0.5 font-heading text-sm font-bold leading-none text-[#30251F]">
            {numberLabel}
          </span>
          <span className="rounded-sm border border-[#30251F] bg-[#FFF8ED] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#30251F] uppercase">
            {style.tag}
          </span>
        </div>

        {/* Crisp solid bottom label bar for high contrast */}
        <div className="relative z-10 border-t-2 border-[#30251F] bg-[#30251F]/90 px-4 py-2 text-[#FFF8ED]">
          <p className="font-heading text-xl leading-tight font-bold tracking-tight">
            {categoryName}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b-2 border-[#30251F] p-4 transition-transform duration-200 group-hover:scale-[1.02] ${style.bg} ${style.text}`}
      aria-label={`${categoryName} category`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-heading text-2xl font-bold leading-none opacity-90">
          {numberLabel}
        </span>
        <span
          className={`rounded-sm border border-[#30251F] px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${style.badgeBg} ${style.badgeText}`}
        >
          {style.tag}
        </span>
      </div>

      {/* Bold Editorial Category Label */}
      <div className="pt-4">
        <p className="font-heading text-xl leading-tight font-bold tracking-tight sm:text-2xl">
          {categoryName}
        </p>
      </div>
    </div>
  );
}
