import React from "react";
import type { ServicesData } from "@/components/types";

interface ServicesProps {
  data: ServicesData;
}

export default function Services({ data }: ServicesProps) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="w-10 h-px bg-[#8b1e24]" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2b1815]">
              {data.eyebrow}
            </p>
            <span className="w-10 h-px bg-[#8b1e24]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4a3228]">
            {data.title}{" "}
            <span className="italic text-[#8b1e24]">{data.titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#6b5651] leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* 4x2 Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.items.map((item) => (
            <div
              key={item.title}
              className="group bg-[#faf6f2] rounded-2xl overflow-hidden border border-[#efe4dc] shadow-xs hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 space-y-1.5">
                <h3 className="font-serif text-base font-bold text-[#8b1e24]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#4a3228]/85 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
