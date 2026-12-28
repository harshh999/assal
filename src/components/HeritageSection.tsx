import { BUSINESS_INFO } from "@/data/menu";

export function HeritageSection() {
  return (
    <section
      id="our-story"
      className="border-b-2 border-[#30251F] bg-[#FFF8ED] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 border-2 border-[#30251F] bg-white lg:grid-cols-12">
          {/* Left Mango Yellow Year Block */}
          <div className="flex flex-col justify-between border-b-2 border-[#30251F] bg-[#E9A23B] p-6 text-[#30251F] lg:col-span-4 lg:border-r-2 lg:border-b-0 lg:p-8">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase">
                Established
              </p>
              <p className="mt-1 font-heading text-5xl font-bold tracking-tight sm:text-6xl">
                {BUSINESS_INFO.established}
              </p>
            </div>

            <div className="mt-6 border-t-2 border-[#30251F] pt-4">
              <p className="text-xs font-bold tracking-wider uppercase">
                Founder
              </p>
              <p className="mt-0.5 font-heading text-xl font-bold">
                {BUSINESS_INFO.founder}
              </p>
            </div>
          </div>

          {/* Right Story Copy */}
          <div className="flex flex-col justify-center p-6 lg:col-span-8 lg:p-10">
            <p className="text-xs font-bold tracking-wider text-[#701D2B] uppercase">
              Our Story
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#30251F] sm:text-3xl">
              Traditional Taste. Honest Ingredients. Since 1949.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#30251F]/85 sm:text-base">
              Founded in{" "}
              <strong className="font-semibold text-[#30251F]">
                {BUSINESS_INFO.established}
              </strong>{" "}
              by{" "}
              <strong className="font-semibold text-[#30251F]">
                {BUSINESS_INFO.founder}
              </strong>
              , Assal LariLappa has been a welcoming stop for refreshing
              beverages — from thick churned lassis and spiced jeera chhas to
              matka rabdi, faludas, fresh juices, and creamy shakes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
