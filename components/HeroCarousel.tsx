"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    line1: "COMMERCIAL",
    line2: "VEHICLE LOANS",
    description:
      "Expand your transport and logistics business with affordable EMIs, minimal documentation, and quick disbursal on trucks, trailers, buses, cranes, JCBs, and soil compactors.",
    ctaLabel: "Vehicle Loan Details",
    ctaHref: "/products/loan-services#vehicle-loan",
    secondaryLabel: "Consult Our Desk",
    secondaryHref: "/customer-grievance/contact-us",
    image: "/images/cv-fleet.jpg",
    imageAlt:
      "Modern heavy-duty commercial trucks, tippers, and construction equipment financed by Goodluck",
  },
  {
    line1: "MACHINERY &",
    line2: "EQUIPMENT LOANS",
    description:
      "Upgrade your plant and workshop with hassle-free funding for lathe machines, CNC centers, material handling systems, fabrication tools, and industrial setups.",
    ctaLabel: "Machinery Loan Details",
    ctaHref: "/products/loan-services#machinery-loan",
    secondaryLabel: "Company Profile",
    secondaryHref: "/about/company-profile",
    image: "/images/machinery-equipment.jpg",
    imageAlt:
      "Modern industrial manufacturing floor with CNC and lathe machinery financed by Goodluck",
  },
  {
    line1: "PERSONAL",
    line2: "LOANS",
    description:
      "Quick access to funds for marriage, medical emergencies, school admissions, or household needs — with minimal documentation, competitive interest rates, and flexible repayment.",
    ctaLabel: "Personal Loan Details",
    ctaHref: "/products/loan-services#personal-loan",
    secondaryLabel: "Consult Our Desk",
    secondaryHref: "/customer-grievance/contact-us",
    image: "/images/personal-loan.jpg",
    imageAlt:
      "Happy Indian family planning personal finances with Goodluck Advances Personal Loan",
  },
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  return (
    <section
      aria-label="Commercial Vehicle Loans Hero"
      className="relative bg-white overflow-hidden border-b border-slate-200"
    >
      {/* Top Decorative Edge Bar (matching reference) */}
      <div className="flex items-center">
        <div className="h-2.5 w-32 sm:w-52 bg-[#165341]" />
        <div className="hidden sm:flex items-center gap-1.5 ml-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="w-0.5 h-2.5 bg-slate-300" />
          ))}
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Left Edge Vertical Accent Bar */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-0 top-12 w-2.5 h-48 bg-[#141414]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 md:pl-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#165341]/10 text-[#165341] text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#f5b041]" />
              RBI-Registered NBFC • Since 1995
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-extrabold tracking-tight leading-[1.05] uppercase">
              <span className="block text-[#165341]">{slide.line1}</span>
              <span className="block text-[#f5b041] mt-1">{slide.line2}</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              {slide.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={slide.ctaHref}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#165341] hover:bg-[#0f3d2f] text-white font-semibold text-sm transition-colors shadow-sm"
              >
                {slide.ctaLabel}
              </Link>
              <Link
                href={slide.secondaryHref}
                className="inline-flex items-center justify-center px-6 py-3.5 border border-slate-300 hover:border-[#165341] text-[#141414] hover:text-[#165341] font-semibold text-sm transition-colors"
              >
                {slide.secondaryLabel}
              </Link>
            </div>

            {/* Slide Switcher Dots */}
            <div className="flex items-center gap-2 pt-4">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.line1}
                  type="button"
                  aria-label={`Show slide ${idx + 1}: ${s.line1} ${s.line2}`}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === current
                      ? "w-7 bg-[#165341]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Visual Column with Geometric Accents */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            {/* Dot Matrix Pattern (left of image) */}
            <div
              aria-hidden="true"
              className="hidden sm:grid grid-cols-6 gap-2.5 mr-4 self-center"
            >
              {Array.from({ length: 42 }).map((_, i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[#141414]/80"
                />
              ))}
            </div>

            {/* Image Frame + Diagonal Hatch + Dark Edge Block */}
            <div className="relative w-full max-w-[480px]">
              {/* Top thin divider line */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -left-16 right-8 h-px bg-slate-200"
              />

              {/* Diagonal Hatched Accent (bottom-left) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -left-8 w-20 h-20 z-10"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, #141414 0, #141414 3px, transparent 3px, transparent 9px)",
                }}
              />

              {/* Main Photo */}
              <div className="relative h-[300px] sm:h-[360px] w-full overflow-hidden border-l-4 border-[#141414] shadow-xl bg-slate-100">
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-top transition-all duration-500"
                />
              </div>

              {/* Right Dark Contrast Strip */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-12 -right-4 w-4 h-36 bg-[#141414]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Forest Green Stats Bar (matching reference) */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-stretch">
          {/* Gold Diagonal Stripe Accent on Left */}
          <div
            aria-hidden="true"
            className="hidden sm:block w-8 shrink-0 mr-1"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #f5b041 0, #f5b041 3px, transparent 3px, transparent 9px)",
            }}
          />

          {/* Main Green Stats Bar */}
          <div className="flex-1 bg-[#165341] text-white px-6 sm:px-10 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            {/* Stat 1 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-[#f5b041]/40 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6 text-[#f5b041]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-extrabold leading-none">30+ Yrs</p>
                <p className="text-xs text-emerald-100 mt-1">
                  RBI-Registered NBFC Since 1995
                </p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-[#f5b041]/40 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6 text-[#f5b041]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1"
                  />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-extrabold leading-none">100%</p>
                <p className="text-xs text-emerald-100 mt-1">
                  Transparent Vehicle &amp; Machinery Finance
                </p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-[#f5b041]/40 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6 text-[#f5b041]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-extrabold leading-none">Fast</p>
                <p className="text-xs text-emerald-100 mt-1">
                  Approval &amp; Minimal Paperwork
                </p>
              </div>
            </div>
          </div>

          {/* Right Dark Contrast End-Cap */}
          <div className="hidden lg:flex w-24 bg-[#141414] items-center justify-center shrink-0">
            <div className="flex gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-white/70" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
