"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqData } from "@/components/types";

interface FaqProps {
  data: FaqData;
}

export default function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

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
            <span className="italic text-[#8b1e24]">{data.titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#6b5651]">{data.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Image with Sage Accent */}
          <div className="lg:col-span-5 relative">
            <div className="hidden sm:block absolute -top-3 -left-3 w-44 h-44 rounded-3xl bg-[#d6e4da] z-0" />
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-md border-4 border-white">
              <img
                src={data.image}
                alt={data.imageAlt}
                className="w-full h-[280px] sm:h-[330px] object-cover"
              />
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-xl overflow-hidden transition-all ${
                    isOpen
                      ? "bg-[#fdfaf7] border border-[#f0e4dc] shadow-xs"
                      : "bg-[#faf4ef] border border-transparent"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span
                      className={`font-serif text-sm sm:text-base font-bold transition-colors ${
                        isOpen ? "text-[#8b1e24]" : "text-[#2b1815]"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 ${
                        isOpen ? "text-[#8b1e24]" : "text-[#2b1815]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-4 text-xs sm:text-sm text-[#6b5651] leading-relaxed bg-white/80 pt-3 border-t border-[#f0e4dc]">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
