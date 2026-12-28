import Image from "next/image";
import { ArrowDown, Shuffle } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="border-b-2 border-[#30251F] bg-[#FFF8ED]"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Typographic Block */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-sm border border-[#30251F] bg-[#E9A23B] px-3 py-1">
                <span className="text-xs font-bold tracking-wider text-[#30251F] uppercase">
                  Since 1949 • Assal Beverage Cafe
                </span>
              </div>

              <h1 className="mt-4 font-heading text-3xl leading-[1.12] font-bold tracking-tight text-[#30251F] sm:text-5xl lg:text-[54px]">
                Good Times.{" "}
                <span className="text-[#701D2B]">Great Sips.</span>{" "}
                <span className="block sm:inline">Since 1949.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#30251F]/85 sm:text-lg">
                From refreshing fresh juices to rich lassis, faludas and shakes.
                Discover the flavours of Assal LariLappa.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#30251F] bg-[#701D2B] px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:bg-[#581521] active:translate-y-0.5 sm:text-base"
              >
                <span>Explore Our Menu</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#surprise-me"
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#30251F] bg-[#E9A23B] px-5 py-3 text-sm font-semibold text-[#30251F] transition-transform duration-150 hover:bg-[#dfa030] active:translate-y-0.5 sm:text-base"
              >
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                <span>Surprise Me</span>
              </a>
            </div>
          </div>

          {/* Right Retro-Modern Composition */}
          <div className="flex flex-col border-2 border-[#30251F] bg-[#701D2B] lg:col-span-5">
            {/* Top Mango Accent Bar */}
            <div className="flex items-center justify-between border-b-2 border-[#30251F] bg-[#E9A23B] px-4 py-2 text-xs font-bold tracking-wider text-[#30251F] uppercase">
              <span>Digital Menu</span>
              <span>8 Categories • 100+ Sips</span>
            </div>

            {/* Official Logo Framed */}
            <div className="flex flex-1 flex-col items-center justify-center bg-white p-6 sm:p-8">
              <div className="w-full max-w-[320px]">
                <Image
                  src="/lari-lappa-logo.png"
                  alt="Assal LariLappa Official Logo"
                  width={2000}
                  height={666}
                  priority
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            {/* Bottom Maroon Retro Menu Strip */}
            <div className="border-t-2 border-[#30251F] bg-[#701D2B] px-4 py-3 text-center text-xs font-semibold tracking-wider text-[#FFF8ED] uppercase">
              Lassi • Fresh Juices • Faluda • Rabdi • Shakes • Chhas
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
