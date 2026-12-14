"use client";

import React, { useEffect, useState } from "react";
import { Star, PawPrint, ChevronLeft, ChevronRight } from "lucide-react";
import type { TestimonialsData } from "@/components/types";

interface TestimonialsProps {
  data: TestimonialsData;
}

export default function Testimonials({ data }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const total = data.items.length;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (total <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3500);
    return () => clearInterval(timer);
  }, [total, paused]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Duplicate items so 3-card sliding track wraps seamlessly
  const trackItems = [...data.items, ...data.items];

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
          <p className="text-xs sm:text-sm text-[#6b5651]">{data.subtitle}</p>
        </div>

        {/* Smooth Sliding Carousel */}
        <div
          className="relative flex items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className="hidden md:flex w-9 h-9 rounded-full bg-[#f4ebe3] text-[#8b1e24] items-center justify-center hover:bg-[#8b1e24] hover:text-white transition-colors shrink-0 mr-4 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="overflow-hidden flex-1">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${
                  activeIndex * (isMobile ? 100 : 100 / 3)
                }%)`,
              }}
            >
              {trackItems.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="w-full md:w-1/3 shrink-0 px-2.5"
                >
                  <div className="h-full bg-[#faf6f2] rounded-2xl p-6 border border-[#efe4dc] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-5">
                    <div className="space-y-2">
                      <span className="font-serif text-4xl leading-none text-[#8b1e24] block">
                        &ldquo;
                      </span>
                      <p className="text-xs sm:text-sm text-[#4a3228]/90 leading-relaxed">
                        {item.quote}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="w-12 h-12 rounded-full bg-[#8b1e24] text-white font-serif font-bold text-sm flex items-center justify-center shrink-0 ring-2 ring-[#e2d4c8] ring-offset-2 ring-offset-[#faf6f2]">
                          {item.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>

                        <div className="flex-1 border-t border-[#e2d4c8] pt-2 flex items-center justify-between">
                          <div>
                            <p className="font-serif text-sm font-bold text-[#8b1e24]">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#6b5651]">
                              {item.role}
                            </p>
                          </div>
                          <PawPrint className="w-6 h-6 text-[#d8c8be] shrink-0" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="hidden md:flex w-9 h-9 rounded-full bg-[#f4ebe3] text-[#8b1e24] items-center justify-center hover:bg-[#8b1e24] hover:text-white transition-colors shrink-0 ml-4 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-7">
          {data.items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeIndex === idx
                  ? "w-6 bg-[#8b1e24]"
                  : "w-2.5 bg-[#e2d4c8] hover:bg-[#c9b5a6]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
