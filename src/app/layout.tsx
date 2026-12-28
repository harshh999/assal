import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#701D2B",
};

export const metadata: Metadata = {
  title: "Assal LariLappa | Traditional Beverages Since 1949",
  description:
    "Explore the menu at Assal LariLappa. Discover our range of lassi, fresh juices, faluda, rabdi, milkshakes and thickshakes. Serving flavours since 1949.",
  keywords: [
    "Assal LariLappa",
    "LariLappa",
    "Lassi",
    "Faluda",
    "Rabdi",
    "Fresh Juices",
    "Milk Shakes",
    "Thickshakes",
    "Chhas",
    "Traditional Indian Beverages",
    "Since 1949",
  ],
  icons: {
    icon: "/lari-lappa-logo.png",
    apple: "/lari-lappa-logo.png",
  },
  openGraph: {
    title: "Assal LariLappa | Traditional Beverages Since 1949",
    description:
      "Explore the menu at Assal LariLappa. Discover our range of lassi, fresh juices, faluda, rabdi, milkshakes and thickshakes. Serving flavours since 1949.",
    type: "website",
    locale: "en_IN",
    siteName: "Assal LariLappa",
    images: [
      {
        url: "/lari-lappa-logo.png",
        width: 2000,
        height: 666,
        alt: "Assal LariLappa — Lassi & More Since 1949",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Assal LariLappa | Traditional Beverages Since 1949",
    description:
      "Explore the menu at Assal LariLappa. Discover our range of lassi, fresh juices, faluda, rabdi, milkshakes and thickshakes. Serving flavours since 1949.",
    images: ["/lari-lappa-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#FFF8ED] text-[#30251F] antialiased selection:bg-[#701D2B] selection:text-[#FFF8ED]">
        {children}
      </body>
    </html>
  );
}
