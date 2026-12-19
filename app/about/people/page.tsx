import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "People",
  description:
    "Leadership, Board of Directors, and Management Team of Goodluck Advances and Finlease Limited.",
};

const TEAM = [
  {
    name: "Mr. Tejinder Singh Walia",
    role: "Managing Director",
    description:
      "Provides strategic leadership, ensures regulatory compliance, and drives sustainable growth across all business verticals.",
    initials: "TW",
  },
  {
    name: "Mr. Sadhu Singh Walia",
    role: "Director",
    description:
      "Supports leadership in decision-making, risk management, and policy implementation across business functions.",
    initials: "SW",
  },
  {
    name: "Mrs. Sukhvinder Kaur Walia",
    role: "Director",
    description:
      "Provides oversight and governance, ensuring alignment of business operations with the company’s strategic goals.",
    initials: "SK",
  },
  {
    name: "Mr. Loveleen Kumar Garg",
    role: "General Manager",
    description:
      "Leads overall operations, ensuring efficiency, growth, and strategic alignment.",
    initials: "LG",
  },
  {
    name: "Mr. Sanjeev Kumar",
    role: "Accounts Head (Manager)",
    description:
      "Oversees financial operations, reporting accuracy, compliance, and budget management.",
    initials: "SK",
  },
];

export default function PeoplePage() {
  return (
    <div>
      <PageHeader
        breadcrumb="About"
        title="Team"
        subtitle="Goodluck Advances and Finlease Limited is led by a seasoned Board of Directors including Mr. Sadhu Singh Walia, Mr. Tejinder Singh Walia, and Mrs. Sukhvinder Kaur Walia, who collectively bring deep experience in finance, governance, and strategic business oversight."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-amber-400/60 transition-all flex flex-col gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0f2942] to-[#1d4e7a] text-amber-400 font-bold text-lg flex items-center justify-center shrink-0">
                  {member.initials}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0f2942]">
                    {member.name}
                  </h2>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 mt-0.5">
                    {member.role}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
