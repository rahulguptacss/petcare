import React from "react";
import type { WhyChooseData } from "@/components/types";

interface WhyChooseProps {
  data: WhyChooseData;
}

export default function WhyChoose({ data }: WhyChooseProps) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Image with Sage Accent */}
          <div className="lg:col-span-5 relative flex">
            <div className="hidden sm:block absolute -top-3 -left-3 w-48 h-64 rounded-3xl bg-[#d6e4da] z-0" />
            <div className="relative z-10 w-full rounded-3xl overflow-hidden shadow-lg border-4 border-white group">
              <img
                src={data.image}
                alt={data.imageAlt}
                className="w-full h-[300px] lg:h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-px bg-[#8b1e24]" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2b1815]">
                  {data.eyebrow}
                </p>
                <span className="w-8 h-px bg-[#8b1e24]" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#4a3228] leading-[1.15]">
                {data.title}
                <span className="block italic text-[#8b1e24]">
                  {data.titleHighlight}
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-[#6b5651] leading-relaxed max-w-xl">
                {data.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {data.features.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-2xl bg-[#faf4ef] border border-[#efe4dc] p-5 space-y-1.5 hover:-translate-y-1 hover:shadow-md hover:border-[#8b1e24]/30 transition-all duration-300"
                >
                  <h3 className="font-serif text-base font-bold text-[#8b1e24]">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-[#4a3228]/85 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
