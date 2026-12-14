import React from "react";
import { PawPrint, BriefcaseMedical, Heart } from "lucide-react";
import type { AboutData } from "@/components/types";

interface AboutProps {
  data: AboutData;
}

function HighlightIcon({ icon }: { icon: string }) {
  const cls = "w-5 h-5 text-[#9b2c25]";
  switch (icon) {
    case "paw":
      return <PawPrint className={cls} />;
    case "shield":
      return <BriefcaseMedical className={cls} />;
    case "heart":
      return <Heart className={cls} />;
    default:
      return <PawPrint className={cls} />;
  }
}

export default function About({ data }: AboutProps) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Image + Overlapping Inset */}
          <div className="lg:col-span-6 relative pb-10 sm:pl-4">
            <div className="rounded-[36px] overflow-hidden shadow-xl border-[6px] border-white bg-white">
              <img
                src={data.image}
                alt={data.imageAlt}
                className="w-full h-[300px] sm:h-[380px] object-cover"
              />
            </div>
            <div className="hidden sm:block absolute bottom-0 left-0 w-56 h-44 lg:w-64 lg:h-48 rounded-[32px] overflow-hidden shadow-2xl border-[6px] border-white bg-white">
              <img
                src={data.insetImage}
                alt={data.insetImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-px bg-[#9b2c25]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2b1815]">
                {data.eyebrow}
              </p>
              <span className="w-8 h-px bg-[#9b2c25]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#4a3228] leading-[1.15]">
              {data.title}
              <span className="block italic text-[#9b2c25]">
                {data.titleHighlight}
              </span>
            </h2>

            <p className="text-sm sm:text-[15px] text-[#5c4742] leading-[1.75] max-w-xl">
              {data.description}
            </p>

            <div className="grid grid-cols-3 divide-x divide-[#c99b96]/60 pt-3">
              {data.highlights.map((item) => (
                <div
                  key={item.title}
                  className="px-3 first:pl-0 last:pr-0 text-center space-y-2"
                >
                  <div className="w-14 h-10 rounded-xl bg-[#dcebe1] flex items-center justify-center mx-auto">
                    <HighlightIcon icon={item.icon} />
                  </div>
                  <p className="text-xs font-bold text-[#2b1815] leading-snug">
                    {item.title}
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
