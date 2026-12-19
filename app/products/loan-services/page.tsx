import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Loan Services",
  description:
    "Personal Loans, Machinery & Equipment Loans, and Commercial Vehicle Loans from Goodluck Advances and Finlease Limited.",
};

const USP_LIST = [
  "RBI-registered NBFC",
  "Quick loan approval and disbursal",
  "Simple process with minimal documentation",
  "Tailored Personal and Commercial Loan solutions",
  "Transparent terms with no hidden charges",
  "Strong customer support and guidance",
  "Committed to ethical and compliant lending",
  "Trusted by individuals and families since 1995",
];

export default function LoanServicesPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Products"
        title="Loan Services"
        subtitle="At Goodluck Advances and Finlease Limited, we offer secure, transparent, and efficient loan solutions designed to support both individual and business needs."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
        {/* Intro */}
        <p className="text-slate-700 text-lg leading-relaxed max-w-4xl">
          Our offerings cater to a wide range of financial requirements with flexible terms and reliable service. We currently offer the following loan products:
        </p>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href="#personal-loan"
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-amber-400 transition-all"
          >
            <h2 className="text-lg font-bold text-[#0f2942] mb-2">Personal Loan</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Quick access to funds for personal needs such as marriage, medical emergencies, school admissions, or household expenses.
            </p>
          </a>
          <a
            href="#machinery-loan"
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-amber-400 transition-all"
          >
            <h2 className="text-lg font-bold text-[#0f2942] mb-2">
              Machinery &amp; Equipment Loan
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Financing for industrial machinery, lathe machines, material handling equipment, and other plant and factory setups.
            </p>
          </a>
          <a
            href="#vehicle-loan"
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-amber-400 transition-all"
          >
            <h2 className="text-lg font-bold text-[#0f2942] mb-2">
              Commercial Vehicle Loan
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Easy funding for tractors, trailers, cranes, JCBs, soil compactors, and other heavy-duty commercial vehicles.
            </p>
          </a>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-8">
          <div
            id="personal-loan"
            className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4 scroll-mt-24"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200">
              Individual Credit
            </span>
            <h2 className="text-2xl font-bold text-[#0f2942]">Personal Loan</h2>
            <p className="text-slate-700 leading-relaxed">
              Our Personal Loan is designed to offer quick access to funds for your immediate needs. Whether it&apos;s a medical emergency, educational expense, or a family function, we provide timely assistance with:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 pt-1">
              <li className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">✓</span> Minimal documentation
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">✓</span> Flexible repayment options
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">✓</span> Competitive interest rates
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">✓</span> Fast approval and disbursal
              </li>
            </ul>
            <p className="text-sm text-slate-600 pt-2">
              We prioritize your convenience and financial well-being.
            </p>
          </div>

          <div
            id="machinery-loan"
            className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4 scroll-mt-24"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200">
              Industrial &amp; Business Finance
            </span>
            <h2 className="text-2xl font-bold text-[#0f2942]">
              Machinery &amp; Equipment Loan
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Goodluck makes investing in essential machinery and industrial equipment simple and hassle-free. With our Machinery &amp; Equipment Loan, you can finance a wide range of plant and factory assets to expand or upgrade your operations. We offer:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Loans for small businesses, contractors, and industrial units</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Financing for lathe machines, material handling systems, fabrication equipment, and more</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Flexible repayment tenure with affordable EMIs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Fast approvals with minimal documentation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Transparent process with no hidden fees</span>
              </li>
            </ul>
          </div>

          <div
            id="vehicle-loan"
            className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4 scroll-mt-24"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200">
              Transport &amp; Logistics
            </span>
            <h2 className="text-2xl font-bold text-[#0f2942]">
              Commercial Vehicle Loan
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Goodluck Advances and Finlease Limited helps you expand your transport and logistics capabilities with ease. Our Commercial Vehicle Loan is designed to finance a wide range of vehicles essential for business operations. We offer:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Loans for tractors, trailers, buses, mini buses, cars, school van, tourist buses, cranes, JCBs, soil compactors, and more</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Suitable for transporters, contractors, and self-employed individuals</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Flexible repayment options and affordable EMIs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Quick loan disbursal with minimal documentation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">✓</span>
                <span>Transparent terms with no hidden charges</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Our USP */}
        <div className="bg-[#0f2942] text-white rounded-2xl p-8 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                Why Choose Us
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">Our USP</h2>
            </div>
            <Link
              href="/customer-grievance/contact-us"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-[#0a1929] font-semibold text-sm transition-colors"
            >
              Enquire Now
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {USP_LIST.map((usp) => (
              <div
                key={usp}
                className="bg-white/10 border border-white/15 rounded-xl p-4 text-sm text-slate-100 flex items-start gap-2.5"
              >
                <span className="text-amber-400 font-bold">✓</span>
                <span>{usp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
