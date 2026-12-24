import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description:
    "Mission and Vision of Goodluck Advances and Finlease Limited — empowering financial aspirations since 1995.",
};

const MISSION_PILLARS = [
  "Trust and Transparency",
  "Regulatory Compliance and Ethical Standards",
  "Customer-Centric Innovation",
  "Operational Excellence and Accountability",
];

const VISION_COMMITMENTS = [
  "Upholding ethical lending practices",
  "Promoting financial literacy and inclusion",
  "Adapting to emerging financial technologies",
  "Building lifelong relationships based on trust and service",
];

export default function MissionVisionPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="About"
        title="Mission & Vision"
        subtitle="Empowering financial aspirations through responsible, transparent, and inclusive credit solutions since 1995."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Our Mission */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-5">
          <div className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200">
            Our Mission
          </div>
          <h2 className="text-2xl font-bold text-[#0f2942]">Our Mission</h2>
          <p className="text-slate-700 leading-relaxed">
            At <strong className="text-[#0f2942]">Goodluck Advances and Finlease Limited</strong>, our mission is to{" "}
            <strong className="text-[#0f2942]">empower financial aspirations</strong> by delivering reliable, transparent, and need-based credit services to individuals and small businesses across India.
          </p>
          <p className="text-slate-700 leading-relaxed">
            We are committed to bridging the financial gap by offering accessible Commercial Vehicle and Personal Loans that cater to both urgent needs and long-term goals. Since our inception in{" "}
            <strong className="text-[#0f2942]">1995</strong>, we have focused on simplifying the lending process, ensuring fast disbursal, minimal paperwork, and personalized support at every step.
          </p>

          <div className="bg-[#f9fafb] rounded-xl p-5 border border-slate-200 space-y-2.5">
            <p className="text-sm font-semibold text-[#0f2942]">
              We believe that financial services should be built on:
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              {MISSION_PILLARS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-amber-500 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-slate-700 leading-relaxed">
            Through responsible lending practices and a deep understanding of local communities, we aim to contribute to inclusive financial growth and help our clients lead more secure, confident, and fulfilling lives.
          </p>
          <p className="text-slate-700 leading-relaxed">
            As we move forward, our mission remains rooted in supporting India’s evolving credit landscape while staying true to the core values that have defined Goodluck for over two decades.
          </p>
        </div>

        {/* Our Vision */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-5">
          <div className="inline-block px-3 py-1 rounded-full bg-slate-100 text-[#0f2942] text-xs font-semibold border border-slate-200">
            Our Vision
          </div>
          <h2 className="text-2xl font-bold text-[#0f2942]">Our Vision</h2>
          <p className="text-slate-700 leading-relaxed">
            At <strong className="text-[#0f2942]">Goodluck Advances and Finlease Limited</strong>, our vision is to become a nationally respected and customer-first{" "}
            <strong className="text-[#0f2942]">Non-Banking Financial Company (NBFC)</strong>, known for integrity, innovation, and inclusive growth. We aspire to be a catalyst in India’s financial progress by ensuring that every individual—regardless of background or income level—has access to trustworthy, timely, and tailored credit solutions.
          </p>

          <div className="bg-[#0f2942] text-white rounded-xl p-5 space-y-2.5">
            <p className="text-sm font-semibold text-amber-400">
              As we grow, we remain committed to:
            </p>
            <ul className="space-y-2 text-sm text-slate-200">
              {VISION_COMMITMENTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-slate-700 leading-relaxed">
            Through sustained innovation and customer-centric strategies, Goodluck will continue to stand as a symbol of financial reliability for the communities we serve.
          </p>
        </div>
      </section>
    </div>
  );
}
