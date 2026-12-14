import React from "react";
import { Check, ArrowRight } from "lucide-react";
import type { PackagesData } from "@/components/types";

interface PackagesProps {
  data: PackagesData;
}

export default function Packages({ data }: PackagesProps) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="w-10 h-px bg-[#7a2e2e]" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2b1815]">
              {data.eyebrow}
            </p>
            <span className="w-10 h-px bg-[#7a2e2e]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2b1815]">
            {data.title}{" "}
            <span className="italic text-[#7a2e2e]">{data.titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#6b5651]">{data.subtitle}</p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {data.items.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative rounded-2xl bg-[#fdf7f4] p-7 flex flex-col justify-between transition-all duration-300 border-[1.5px] border-[#f0e4dc] hover:border-[#991b1b] hover:-translate-y-1.5 hover:shadow-xl ${
                pkg.popular ? "shadow-md" : "shadow-sm"
              }`}
            >
              {pkg.popular && pkg.popularLabel && (
                <span className="absolute top-0 right-0 rounded-bl-xl rounded-tr-[14px] bg-[#991b1b] px-4 py-1.5 text-xs font-bold text-white">
                  {pkg.popularLabel}
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#2b1815]">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-[#6b5651] mt-1">{pkg.subtitle}</p>
                </div>

                <div className="flex items-baseline gap-1.5 pb-4 border-b border-[#e8d9d0]">
                  <span className="font-serif text-4xl font-bold text-[#7a2e2e]">
                    {pkg.price}
                  </span>
                  <span className="text-sm font-semibold text-[#2b1815]">
                    {pkg.period}
                  </span>
                </div>

                <ul className="space-y-3 pt-1">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2b1815]"
                    >
                      <span className="w-4 h-4 rounded-full bg-[#6d191e] text-white flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-7">
                <a
                  href="#enquire"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6d191e] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#541216] transition-colors"
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
