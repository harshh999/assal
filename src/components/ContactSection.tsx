import { Mail, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/menu";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-b-2 border-[#30251F] bg-[#701D2B] py-12 text-[#FFF8ED] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-sm border border-[#30251F] bg-[#E9A23B] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#30251F] uppercase">
              Contact
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Say Hello to {BUSINESS_INFO.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#FFF8ED]/85 sm:text-base">
              Questions about our menu, seasonal fruits, or bulk rabdi packs?
              Reach us directly on phone, WhatsApp, or email.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="group flex flex-col justify-between border-2 border-[#30251F] bg-[#FFF8ED] p-4 text-[#30251F] transition-colors duration-150 hover:bg-[#E9A23B] active:translate-y-0.5"
            >
              <Phone className="h-5 w-5 text-[#701D2B] group-hover:text-[#30251F]" aria-hidden="true" />
              <div className="mt-4">
                <span className="block text-[11px] font-bold tracking-wider text-[#701D2B] uppercase group-hover:text-[#30251F]">
                  Call Us
                </span>
                <span className="mt-0.5 block font-heading text-base font-bold">
                  {BUSINESS_INFO.phone}
                </span>
              </div>
            </a>

            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border-2 border-[#30251F] bg-[#FFF8ED] p-4 text-[#30251F] transition-colors duration-150 hover:bg-[#E9A23B] active:translate-y-0.5"
            >
              <MessageCircle className="h-5 w-5 text-[#47764B] group-hover:text-[#30251F]" aria-hidden="true" />
              <div className="mt-4">
                <span className="block text-[11px] font-bold tracking-wider text-[#47764B] uppercase group-hover:text-[#30251F]">
                  WhatsApp
                </span>
                <span className="mt-0.5 block font-heading text-base font-bold">
                  {BUSINESS_INFO.phone}
                </span>
              </div>
            </a>

            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="group flex min-w-0 flex-col justify-between border-2 border-[#30251F] bg-[#FFF8ED] p-4 text-[#30251F] transition-colors duration-150 hover:bg-[#E9A23B] active:translate-y-0.5"
            >
              <Mail className="h-5 w-5 text-[#701D2B] group-hover:text-[#30251F]" aria-hidden="true" />
              <div className="mt-4 min-w-0">
                <span className="block text-[11px] font-bold tracking-wider text-[#701D2B] uppercase group-hover:text-[#30251F]">
                  Email
                </span>
                <span className="mt-0.5 block truncate font-heading text-sm font-bold">
                  {BUSINESS_INFO.email}
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
