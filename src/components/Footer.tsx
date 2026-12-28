import Image from "next/image";
import { BUSINESS_INFO } from "@/data/menu";

export function Footer() {
  return (
    <footer className="bg-[#30251F] py-10 text-[#FFF8ED]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 border-b border-[#FFF8ED]/20 pb-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <div className="inline-flex border-2 border-[#30251F] bg-white px-3.5 py-2">
              <Image
                src="/lari-lappa-logo.png"
                alt="Assal LariLappa"
                width={2000}
                height={666}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="mt-3 font-heading text-lg font-bold text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="text-xs font-medium text-[#E9A23B]">
              Established {BUSINESS_INFO.established} • Founder:{" "}
              {BUSINESS_INFO.founder}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-medium text-[#FFF8ED]/85 md:col-span-3 md:justify-center">
            <a href="#categories" className="hover:text-[#E9A23B]">
              Categories
            </a>
            <a href="#menu" className="hover:text-[#E9A23B]">
              Menu
            </a>
            <a href="#our-story" className="hover:text-[#E9A23B]">
              Our Story
            </a>
            <a href="#contact" className="hover:text-[#E9A23B]">
              Contact
            </a>
          </div>

          <div className="space-y-1 text-sm text-[#FFF8ED]/85 md:col-span-4 md:text-right">
            <p>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="hover:text-[#E9A23B]"
              >
                Phone: {BUSINESS_INFO.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="hover:text-[#E9A23B]"
              >
                {BUSINESS_INFO.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-[#FFF8ED]/65 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
            reserved.
          </p>
          <p>Good Times. Great Sips. Since {BUSINESS_INFO.established}.</p>
        </div>

        <div className="mt-5 border-t border-[#FFF8ED]/15 pt-4 text-left text-xs text-[#FFF8ED]/75 sm:text-center">
          <p className="font-medium text-[#FFF8ED]/90">
            Website &amp; Digital Menu by Lazlle &amp; Co.
          </p>
          <p className="mt-1">
            Want a QR Menu like this for your business? Get in touch with{" "}
            <a
              href="https://www.lazlle.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E9A23B] underline underline-offset-4 transition-colors hover:text-white"
            >
              Lazlle &amp; Co.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
