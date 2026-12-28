export interface SinglePriceItem {
  name: string;
  price: number;
  seasonal?: boolean;
  note?: string;
}

export interface DualPriceItem {
  name: string;
  regular: number;
  large: number;
  seasonal?: boolean;
}

export interface MenuSubSection {
  title: string;
  items: SinglePriceItem[];
}

export interface MenuCategory {
  id: string;
  name: string;
  subtitle?: string;
  tagline: string;
  image?: string;
  priceType?: "single" | "regular-large";
  items?: SinglePriceItem[];
  dualItems?: DualPriceItem[];
  subSections?: MenuSubSection[];
  additionalCharge?: {
    name: string;
    price: number;
  };
  note?: string;
}

export const BUSINESS_INFO = {
  name: "Assal LariLappa",
  founder: "Haresh Kalwani",
  established: "1949",
  phone: "7984157146",
  phoneFormatted: "+91 79841 57146",
  email: "lkalwani450@gmail.com",
  whatsappUrl: "https://wa.me/917984157146",
  currency: "₹",
} as const;

export const menuCategories: MenuCategory[] = [
  {
    id: "lassi",
    name: "Lassi",
    tagline: "Thick, churned traditional curd lassi in classic and rich flavours",
    image: "/images/categories/lassi.jpg",
    priceType: "single",
    items: [
      { name: "Flavour Rose Lassi", price: 40 },
      { name: "Plain Lassi", price: 40 },
      { name: "Flavour Rajbhog Lassi", price: 60 },
      { name: "Pista Elaichi Lassi", price: 60 },
      { name: "Mango Lass", price: 60 },
      { name: "Chocolate Lassi", price: 60 },
      { name: "Black Current Lassi", price: 80 },
      { name: "Strawberry Lassi", price: 60 },
      { name: "Sitafal Lassi (Seasonal)", price: 100, seasonal: true },
      { name: "Pineapple Lassi", price: 80 },
      { name: "Pinachips Lassi", price: 100 },
      { name: "Ice-Cream Lassi", price: 60 },
      { name: "Butterscotch Lassi", price: 90 },
      { name: "Kajudraksh Lassi", price: 80 },
      { name: "Kaju Badam Lassi", price: 90 },
      { name: "Kesar Badam Lassi", price: 100 },
      { name: "Special Plain Lassi", price: 100 },
      { name: "Fresh Fruit Lassi", price: 100 },
      { name: "Kaju Mango Lassi", price: 100 },
      { name: "Dry Fruit Lassi", price: 100 },
      { name: "Assal LariLappa Special Lassi", price: 120 },
      { name: "Anjeer Lassi", price: 100 },
      { name: "Rabadi Lassi", price: 80 },
    ],
    subSections: [
      {
        title: "Additional Items",
        items: [{ name: "Jeera Chhas", price: 20 }],
      },
    ],
  },
  {
    id: "fresh-juices",
    name: "Fresh Juices",
    tagline: "Pressed fresh to order in Regular and Large servings",
    image: "/images/categories/fresh-juices.jpg",
    priceType: "regular-large",
    dualItems: [
      { name: "Mosambi", regular: 50, large: 100 },
      { name: "Orange", regular: 70, large: 100 },
      { name: "Pineapple", regular: 70, large: 100 },
      { name: "Apple", regular: 80, large: 120 },
      { name: "Watermelon", regular: 50, large: 100 },
      { name: "Ganga Jamuna", regular: 70, large: 100 },
      { name: "Ganga Jamuna Saraswati", regular: 80, large: 120 },
      { name: "Black Grapes (S)", regular: 70, large: 100, seasonal: true },
      { name: "Green Grapes", regular: 80, large: 120 },
      { name: "Anar (Pomegranate)", regular: 100, large: 140 },
      { name: "Kiwi", regular: 100, large: 140 },
      { name: "Strawberry (S)", regular: 100, large: 140, seasonal: true },
      { name: "Mango (S)", regular: 100, large: 140, seasonal: true },
      { name: "Cocktail", regular: 100, large: 140 },
      { name: "Fruit Punch", regular: 120, large: 160 },
      { name: "Dragon Fruit", regular: 100, large: 140 },
      { name: "Pink Guava", regular: 80, large: 120 },
      { name: "Papita", regular: 80, large: 120 },
      { name: "Mosambi + Pineapple", regular: 80, large: 120 },
      { name: "Orange + Pineapple", regular: 80, large: 120 },
      { name: "Kiwi + Orange", regular: 80, large: 120 },
      { name: "Dragon Fruit + Kiwi", regular: 100, large: 140 },
      { name: "Black Grapes + Anar", regular: 120, large: 160 },
      { name: "Jamun", regular: 100, large: 140 },
      { name: "Anar + Orange", regular: 100, large: 140 },
      { name: "Anar + Pineapple", regular: 100, large: 140 },
    ],
    note: "(S) indicates seasonal availability.",
  },
  {
    id: "faluda",
    name: "Faluda",
    tagline: "Silky vermicelli, sabja seeds, rabdi, and ice cream classics",
    image: "/images/categories/faluda.jpg",
    priceType: "single",
    items: [
      { name: "Rose Faluda", price: 80 },
      { name: "Butterscotch Faluda", price: 140 },
      { name: "Kesar Pista Faluda", price: 140 },
      { name: "Rajbhog Faluda", price: 140 },
      { name: "Chocolate Faluda", price: 150 },
      { name: "American Dryfruit Faluda", price: 150 },
      { name: "Mango Faluda", price: 150 },
      { name: "Strawberry Faluda", price: 160 },
    ],
    subSections: [
      {
        title: "Dry Faluda",
        items: [
          { name: "Sev Faluda", price: 80 },
          { name: "Butterscotch Dry Faluda", price: 140 },
          { name: "Kesar Pista Dry Faluda", price: 140 },
          { name: "Kulfi Faluda", price: 140 },
          { name: "Kulfi Rabdi", price: 160 },
          { name: "Rajbhog Dry Faluda", price: 150 },
          { name: "Chocolate Dry Faluda", price: 150 },
          { name: "Mango Dry Faluda", price: 150 },
          { name: "American Dry Faluda", price: 150 },
          { name: "Mawa Rabadi Faluda", price: 150 },
          { name: "Pineapple Rabadi Faluda", price: 150 },
          { name: "Strawberry Rabadi Faluda", price: 160 },
          { name: "Dryfruit Rabadi Faluda", price: 180 },
          { name: "Mawa Dryfruit Rabadi Faluda", price: 180 },
        ],
      },
    ],
  },
  {
    id: "rabdi",
    name: "Rabdi",
    tagline: "Slow-simmered, rich condensed milk delicacy in matka and packs",
    image: "/images/categories/rabdi.jpg",
    priceType: "single",
    items: [
      { name: "Matka Rabdi", price: 60 },
      { name: "Mawa Rabdi", price: 70 },
      { name: "Chocolate Rabdi", price: 80 },
      { name: "Butterscotch Rabdi", price: 80 },
      { name: "Pineapple Rabdi", price: 80 },
      { name: "Strawberry Rabdi", price: 80 },
      { name: "Mango Rabdi", price: 80 },
      { name: "Blackcurrant Rabdi", price: 80 },
      { name: "Guava Rabdi", price: 80 },
      { name: "Dry Fruit Rabdi", price: 100 },
    ],
    subSections: [
      {
        title: "Bulk Options",
        items: [
          { name: "Rabdi 500 grams", price: 200 },
          { name: "Rabdi 1 kg", price: 390 },
        ],
      },
    ],
  },
  {
    id: "milk-shakes",
    name: "Milk Shakes",
    tagline: "Creamy, chilled milkshakes blended with fruits, nuts, and cocoa",
    image: "/images/categories/milk-shakes.jpg",
    priceType: "single",
    items: [
      { name: "Milk Rose", price: 50 },
      { name: "Chocolate", price: 60 },
      { name: "Cold Coffee", price: 80 },
      { name: "Chicku", price: 60 },
      { name: "Mango", price: 100 },
      { name: "Pineapple", price: 100 },
      { name: "Strawberry", price: 100 },
      { name: "Badam Shake", price: 60 },
      { name: "Sitafal", price: 140 },
      { name: "Mix Fruit", price: 100 },
      { name: "Kaju Shake", price: 140 },
      { name: "Vanila", price: 100 },
      { name: "Kajumango", price: 140 },
      { name: "Kaju Chiku", price: 140 },
      { name: "Chocolate Chiku", price: 100 },
      { name: "Kajubadam", price: 140 },
      { name: "Kesarpista", price: 140 },
      { name: "Butterscotch", price: 140 },
      { name: "Oreo", price: 130 },
      { name: "Kitkat", price: 130 },
      { name: "Kaju Anjeer", price: 180 },
      { name: "Dryfruit Shake", price: 200 },
    ],
  },
  {
    id: "thickshakes",
    name: "Thickshakes",
    tagline: "Indulgent, extra-thick shakes crafted for dessert lovers",
    priceType: "single",
    items: [
      { name: "Vanila", price: 150 },
      { name: "Sitafal", price: 150 },
      { name: "Strawberry", price: 150 },
      { name: "Cold Coffee", price: 150 },
      { name: "Pineapple", price: 150 },
      { name: "Mango", price: 160 },
      { name: "Chicku", price: 150 },
      { name: "Chocolate", price: 150 },
      { name: "Milk Rose", price: 150 },
      { name: "Kaju Shake", price: 180 },
      { name: "Kaju Mango", price: 180 },
      { name: "Kaju Chicku", price: 180 },
      { name: "Chocolate Chiku", price: 180 },
      { name: "Badam Shake", price: 180 },
      { name: "Kaju Badam", price: 180 },
      { name: "Oreo", price: 180 },
      { name: "Kit Kat", price: 180 },
      { name: "Kaju Anjeer", price: 200 },
      { name: "American Dry Fruit Special", price: 250 },
    ],
    additionalCharge: {
      name: "Extra Ice Cream",
      price: 20,
    },
  },
  {
    id: "special-variety-in-lassi",
    name: "Special Variety in Lassi",
    subtitle: "With Ice Cream and Dry Fruit",
    tagline: "Signature lassi creations crowned with ice cream and dry fruits",
    priceType: "single",
    items: [
      { name: "Dry Fruit Pineapple Lassi", price: 150 },
      { name: "Dry Fruit Chocolate Lassi", price: 150 },
      { name: "Dry Fruit Kit Kat Lassi", price: 170 },
      { name: "Dry Fruit Mango Lassi", price: 160 },
      { name: "Dry Fruit Strawberry Lassi", price: 160 },
      { name: "Dry Fruit Pinachips Lassi", price: 170 },
      { name: "American Dry Fruit Lassi", price: 160 },
      { name: "Double Sunday Lassi", price: 160 },
      { name: "Tripple Sunday Lassi", price: 180 },
      { name: "Forbidden Kingdom", price: 220 },
      { name: "Anjeer Dryfruit Lassi", price: 160 },
    ],
    note: "Extra toppings will be charged ₹20.",
  },
  {
    id: "chhas",
    name: "Chhas",
    tagline: "Light, spiced buttermilk for a cooling finish",
    priceType: "single",
    items: [{ name: "Jeera Chhas", price: 20 }],
  },
];

export function getCategoryItemCount(category: MenuCategory): number {
  const baseCount = category.items?.length ?? 0;
  const dualCount = category.dualItems?.length ?? 0;
  const subCount =
    category.subSections?.reduce((acc, sub) => acc + sub.items.length, 0) ?? 0;
  return baseCount + dualCount + subCount;
}
