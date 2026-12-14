"use client";

import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryData } from "@/components/types";

interface GalleryProps {
  data: GalleryData;
}

export default function Gallery({ data }: GalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [first, second, third, ...bottomThree] = data.images;
  const total = data.images.length;

  const openModal = (index: number) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + total) % total);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % total);
  };

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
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

        {/* 1 + (2 + 3) Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {first && (
            <button
              type="button"
              onClick={() => openModal(0)}
              className="md:col-span-5 rounded-2xl overflow-hidden shadow-sm border border-[#e7dcd3] h-72 md:h-[380px] group cursor-pointer"
            >
              <img
                src={first.src}
                alt={first.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </button>
          )}

          <div className="md:col-span-7 flex flex-col gap-3.5">
            {/* Top 2 */}
            <div className="grid grid-cols-2 gap-3.5">
              {[second, third].filter(Boolean).map((img, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => openModal(idx + 1)}
                  className="rounded-2xl overflow-hidden shadow-sm border border-[#e7dcd3] h-40 md:h-[205px] group cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              ))}
            </div>

            {/* Bottom 3 */}
            <div className="grid grid-cols-3 gap-3.5">
              {bottomThree.slice(0, 3).map((img, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => openModal(idx + 3)}
                  className="rounded-2xl overflow-hidden shadow-sm border border-[#e7dcd3] h-32 md:h-[161px] group cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Popup Modal */}
      {selectedIndex !== null && data.images[selectedIndex] && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close gallery"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[#8b1e24] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={prevImage}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[#8b1e24] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center gap-3"
          >
            <img
              src={data.images[selectedIndex].src}
              alt={data.images[selectedIndex].alt}
              className="max-h-[78vh] w-auto rounded-2xl shadow-2xl object-contain"
            />
            <p className="text-xs sm:text-sm text-white/90 font-medium">
              {data.images[selectedIndex].alt} ({selectedIndex + 1} / {total})
            </p>
          </div>

          <button
            type="button"
            onClick={nextImage}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[#8b1e24] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
