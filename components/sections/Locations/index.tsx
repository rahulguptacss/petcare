import React from "react";
import { MapPin } from "lucide-react";
import type { LocationsData } from "@/components/types";

interface LocationsProps {
  data: LocationsData;
}

export default function Locations({ data }: LocationsProps) {
  const chunkSize = Math.ceil(data.cities.length / 4);
  const columns = [0, 1, 2, 3].map((colIdx) =>
    data.cities.slice(colIdx * chunkSize, (colIdx + 1) * chunkSize)
  );

  return (
    <section className="py-10 bg-white border-t border-[#e7dcd3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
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

        {/* 4-Column City Grid with Vertical & Horizontal Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#e7dcd3]">
          {columns.map((colCities, colIdx) => (
            <div key={colIdx} className="lg:px-5 first:lg:pl-0 last:lg:pr-0">
              {colCities.map((city) => (
                <div
                  key={city}
                  className="flex items-center gap-2.5 py-3 border-b border-[#f0e6de] last:border-b-0 text-xs sm:text-sm"
                >
                  <MapPin className="w-4 h-4 text-[#7a2e2e] shrink-0 fill-[#7a2e2e]/15" />
                  <span className="text-[#2b1815]">
                    Pet Care Services in{" "}
                    <strong className="text-[#7a2e2e] font-bold">{city}</strong>
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
