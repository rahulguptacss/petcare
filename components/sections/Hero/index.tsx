"use client";

import React, { useState } from "react";
import {
  Scissors,
  PawPrint,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  User,
  Phone,
  Mail,
  Calendar,
  ChevronDown,
  Check,
} from "lucide-react";
import type { HeroData } from "@/components/types";

interface HeroProps {
  data: HeroData;
}

function FeatureIcon({ icon }: { icon: string }) {
  const cls = "w-4 h-4 text-[#8b362b]";
  switch (icon) {
    case "sparkles":
      return <Scissors className={cls} />;
    case "award":
      return <PawPrint className={cls} />;
    case "heart":
      return <ShieldCheck className={cls} />;
    default:
      return <PawPrint className={cls} />;
  }
}

export default function Hero({ data }: HeroProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [petType, setPetType] = useState("");
  const [serviceOpen, setServiceOpen] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    setName("");
    setPhone("");
    setEmail("");
    setPetType("");
    setPreferredDate("");
  };

  return (
    <section
      className="relative bg-[#faf5ef] overflow-hidden py-12 lg:py-16 bg-cover"
      style={{
        backgroundImage: `url(${data.image})`,
        backgroundPosition: "68% center",
      }}
    >
      {/* Soft warm overlay for text readability */}
      <div className="pointer-events-none absolute inset-0 bg-[#faf5ef]/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#faf5ef]/75 lg:via-[#faf5ef]/40 lg:to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-px bg-[#8b362b]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#3b231d]">
                {data.eyebrow}
              </p>
              <span className="w-8 h-px bg-[#8b362b]" />
            </div>

            <h1 className="font-serif text-4xl sm:text-[42px] font-bold text-[#3b231d] leading-[1.12]">
              {data.title.split(" ").slice(0, 1).join(" ")}
              <span className="block italic text-[#8b362b]">
                {data.title.split(" ").slice(1).join(" ")}
              </span>
              <span className="block italic text-[#3b231d]">
                {data.highlight}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-[#5c4742] leading-relaxed max-w-sm">
              {data.subtitle}
            </p>

            {/* 3 Feature Badges with Vertical Dividers */}
            <div className="grid grid-cols-3 divide-x divide-[#e2d4c8] pt-1">
              {data.features.map((feat) => (
                <div
                  key={feat.label}
                  className="px-2 first:pl-0 last:pr-0 text-center space-y-1.5"
                >
                  <div className="w-14 h-9 rounded-full bg-[#dcebe1] flex items-center justify-center mx-auto transition-transform duration-300 hover:scale-110">
                    <FeatureIcon icon={feat.icon} />
                  </div>
                  <p className="text-[11px] font-bold text-[#3b231d] leading-tight">
                    {feat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <a
                href={data.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#8b362b] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-[#702920] hover:-translate-y-0.5 transition-all"
              >
                <span>{data.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-4 lg:col-start-9 flex lg:justify-end mt-6 lg:mt-0" id="enquire">
            <div className="relative w-full max-w-[340px] bg-[#8b362b] rounded-3xl p-5 sm:p-6 text-white shadow-xl">
              <div className="w-12 h-12 rounded-full bg-[#c8ded0] text-[#3b231d] flex items-center justify-center mx-auto -mt-12 mb-2 shadow-md border-4 border-[#faf5ef]">
                <PawPrint className="w-5 h-5" />
              </div>

              <h2 className="font-serif text-2xl font-bold text-center">
                {data.form.title}
              </h2>
              <p className="text-[11px] text-rose-100/90 text-center mb-4">
                {data.form.subtitle}
              </p>

              {submitted ? (
                <div className="py-10 text-center space-y-2 bg-white/10 rounded-2xl p-4">
                  <CheckCircle2 className="w-9 h-9 text-[#c8ded0] mx-auto" />
                  <p className="text-sm font-bold">Enquiry Received!</p>
                  <p className="text-xs text-rose-100">
                    Our pet care team will call you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs underline font-semibold mt-1 cursor-pointer"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8b362b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={data.form.namePlaceholder}
                      className="w-full rounded-lg bg-white pl-10 pr-3.5 py-2.5 text-xs text-[#2b1815] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8b362b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={data.form.phonePlaceholder}
                      className="w-full rounded-lg bg-white pl-10 pr-3.5 py-2.5 text-xs text-[#2b1815] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8b362b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={data.form.emailPlaceholder}
                      className="w-full rounded-lg bg-white pl-10 pr-3.5 py-2.5 text-xs text-[#2b1815] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  <div className="relative">
                    <PawPrint className="w-4 h-4 text-[#8b362b] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <button
                      type="button"
                      onClick={() => setServiceOpen(!serviceOpen)}
                      className="w-full rounded-lg bg-white pl-10 pr-9 py-2.5 text-xs text-left flex items-center justify-between focus:outline-none cursor-pointer"
                    >
                      <span className={petType ? "text-[#2b1815]" : "text-slate-400"}>
                        {petType || data.form.servicePlaceholder}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8b362b] absolute right-3 top-1/2 -translate-y-1/2 transition-transform duration-200 ${
                          serviceOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {serviceOpen && (
                      <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white rounded-xl shadow-xl border border-[#e7dcd3] py-1.5 overflow-hidden">
                        {data.form.services.map((s) => {
                          const selected = petType === s;
                          return (
                            <button
                              key={s}
                              type="button"
                              onClick={() => {
                                setPetType(s);
                                setServiceOpen(false);
                              }}
                              className={`w-full px-3.5 py-2 text-xs text-left flex items-center justify-between transition-colors cursor-pointer ${
                                selected
                                  ? "bg-[#faf5ef] text-[#8b362b] font-bold"
                                  : "text-[#2b1815] hover:bg-[#faf5ef] hover:text-[#8b362b]"
                              }`}
                            >
                              <span>{s}</span>
                              {selected && <Check className="w-3.5 h-3.5 text-[#8b362b]" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#8b362b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-lg bg-white pl-10 pr-3.5 py-2.5 text-xs text-[#2b1815] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#c8ded0] hover:bg-[#b5d2c0] text-[#2b1815] font-bold text-xs sm:text-sm py-3 transition-all cursor-pointer"
                  >
                    <span>{data.form.submitLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
