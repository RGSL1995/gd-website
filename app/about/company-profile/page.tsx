import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Company Profile",
  description:
    "Corporate overview, governance, capital structure, and strategic focus of Goodluck Advances and Finlease Limited.",
};

const HIGHLIGHTS = [
  { label: "Incorporated", value: "31st December 1995" },
  { label: "Entity Type", value: "Non-government public limited NBFC" },
  { label: "Registrar", value: "Registrar of Companies, Chandigarh" },
  { label: "NIC Code", value: "74 (Business & Financial Services)" },
  { label: "Authorized Share Capital", value: "₹70 Lakhs" },
  { label: "Paid-up Capital", value: "₹65.85 Lakhs" },
];

const SECTIONS = [
  {
    title: "Diversification of Revenue Streams",
    body: "Goodluck Advances and Finlease Limited is steadily transitioning from a traditionally business-activity-oriented model to a more diversified portfolio that includes revenue generation through credit income and lending-based financial services. The company is focused on building integrated and synergistic platforms within its NBFC operations, exploring structured lending, financial advisory, and alternate credit strategies to foster scalability and long-term value creation. With an efficient cost structure in place, Goodluck Advances and Finlease Limited aims to optimize returns while ensuring disciplined credit deployment. The company continues to strengthen its disbursement capabilities, prioritizing collections from its existing portfolio and reallocation of capital into high-yield structured finance opportunities.",
  },
  {
    title: "Servicing & Advisory",
    body: "Goodluck Advances and Finlease Limited aims to strengthen its presence in the financial services space by exploring opportunities in corporate servicing and credit advisory. This strategic move aligns with the company’s long-term vision to expand its footprint in the credit and asset segments through multiple verticals. By leveraging its established foundation and operational experience, the company seeks to enhance its revenue streams and overall profitability. With prudent financial management and a disciplined approach, Goodluck Advances and Finlease Limited is focused on delivering sustainable growth and is targeting a Return on Equity (RoE) of 20% across its evolving platforms in the near future.",
  },
  {
    title: "Integrated Equity Investments & Credit Business",
    body: "Goodluck Advances and Finlease Limited is among the established NBFCs operating with a focus on business services and financial facilitation, with a steady evolution toward diversified financial offerings. While traditionally engaged in business activities, the company is now working towards building a balanced model that integrates both investment oversight and credit-based revenue generation. On the advisory and services side, the company is positioned to leverage emerging opportunities within India’s growing financial ecosystem, particularly by supporting structured financial solutions and extending advisory to SMEs and corporates. On the credit front, the company is exploring selective lending opportunities aligned with its prudent risk framework, targeting segments with consistent repayment behavior and growth linkage. Together, these efforts reflect a disciplined and sustainable financial approach, aiming to ensure long-term value creation for all stakeholders.",
  },
  {
    title: "Strategic Capital Allocation",
    body: "Goodluck Advances and Finlease Limited aims to strategically allocate capital toward strengthening its lending operations, while continuing its core business activities. The company plans to reinvest collections and a portion of its capital base into credit-linked ventures, targeting a balanced long-term portfolio across advisory, services, and structured finance.",
  },
  {
    title: "Maintaining a Strong Balance Sheet",
    body: "Goodluck Advances and Finlease Limited remains committed to maintaining a strong and stable balance sheet, with minimal leverage, ensuring financial discipline and supporting sustainable growth across its evolving credit and advisory operations.",
  },
  {
    title: "Strong Management & Governance",
    body: "Goodluck Advances and Finlease Limited emphasizes strong governance, guided by an experienced board and leadership team, ensuring prudent decision-making and effective execution across its financial and advisory initiatives.",
  },
  {
    title: "Credit Rating",
    body: "Goodluck Advances and Finlease Limited maintains regulatory compliance and financial discipline; however, no formal credit rating has been publicly disclosed as of the latest available records.",
  },
];

export default function CompanyProfilePage() {
  return (
    <div>
      <PageHeader
        breadcrumb="About"
        title="Company Profile"
        subtitle="Corporate overview, capital structure, governance, and strategic direction of Goodluck Advances and Finlease Limited."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
        {/* Key Corporate Facts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
            >
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                {item.label}
              </p>
              <p className="text-base font-bold text-[#0f2942] mt-1">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Overview */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4">
          <p className="text-slate-700 leading-relaxed">
            <strong className="text-[#0f2942]">GOODLUCK ADVANCES AND FINLEASE LIMITED</strong> is a registered Non-Banking Financial Company (NBFC) incorporated on 31st December 1995. The company is classified as a Non-government public limited entity and is registered with the Registrar of Companies, Chandigarh. It is headquartered in Punjab and operates under NIC Code 74, which includes a range of other business and financial service activities.
          </p>
          <p className="text-slate-700 leading-relaxed">
            Historically, the company has focused on offering financial services and business activities, maintaining a stable capital structure and regulatory compliance since inception. The company’s governance is overseen by an experienced board including Mr. Tejinder Singh Walia, Mr. Sadhu Singh Walia, Mrs. Sukhvinder Kaur Walia, Mr. Loveleen Kumar Garg and Mr. Sanjeev Kumar, who bring deep insights into finance and management.
          </p>
          <p className="text-slate-700 leading-relaxed">
            As of the latest filings, Goodluck Advances and Finlease Limited has an authorized share capital of ₹70 lakhs and a paid-up capital of ₹65.85 lakhs, reflecting a healthy financial base. The company held its most recent Annual General Meeting (AGM) on 30th December 2023, and its financial statements were last filed for the year ending 31st March 2023, in accordance with the Ministry of Corporate Affairs (MCA) norms.
          </p>
          <p className="text-slate-700 leading-relaxed">
            While primarily engaged in business activities categorized under its NIC code, the company continues to explore opportunities in financial advancement, advisory, and structured commercial engagement, aligning with long-term value creation objectives for its stakeholders.
          </p>
        </div>

        {/* Strategic Sections */}
        <div className="space-y-6">
          {SECTIONS.map((sec) => (
            <div
              key={sec.title}
              className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm space-y-2.5"
            >
              <h2 className="text-xl font-bold text-[#0f2942]">{sec.title}</h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
