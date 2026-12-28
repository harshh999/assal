"use client";

import { useState } from "react";
import { CategoryGrid } from "./CategoryGrid";
import { CompleteMenu } from "./CompleteMenu";
import { SignaturePicks } from "./SignaturePicks";

export function MenuExperience() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  return (
    <>
      <SignaturePicks onSelectCategory={setActiveCategory} />
      <CategoryGrid onSelectCategory={setActiveCategory} />
      <CompleteMenu
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
    </>
  );
}
