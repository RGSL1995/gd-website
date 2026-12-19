import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Goodluck Advances and Finlease Limited is an RBI-registered Non-Deposit taking NBFC engaged in lending activities since 1995.",
};

export default function AboutUsPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="About"
        title="About Us"
        subtitle="GOODLUCK ADVANCES AND FINLEASE LIMITED (Non Deposit taking NBFC)"
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200">
            RBI-Registered NBFC • Since 1995
          </div>

          <p className="text-slate-700 text-lg leading-relaxed">
            Goodluck Advances is a RBI-registered Non-Banking Financial Company (NBFC) engaged in lending activities since 1995. With decades of trusted service, we specialize in providing accessible and reliable credit solutions to individuals and businesses. Our core offerings include{" "}
            <strong className="text-[#0f2942]">Personal Loans</strong>,{" "}
            <strong className="text-[#0f2942]">Machinery &amp; Equipment Loan</strong> and{" "}
            <strong className="text-[#0f2942]">Commercial Vehicle Loan</strong>, designed to meet the diverse financial needs of our clients with speed, transparency, and integrity.
          </p>

          <p className="text-slate-700 leading-relaxed">
            At Goodluck, we believe in empowering financial growth while building long-term trust through responsible lending practices.
          </p>

          <p className="text-slate-700 leading-relaxed">
            The company specializes in offering accessible Personal Loans, Machinery &amp; Equipment Loan and Commercial Vehicle Loan, focusing on speed, transparency, and customer satisfaction. Over the years, Goodluck has built a reputation for ethical lending, strong governance, and operational excellence.
          </p>

          <div className="bg-[#f9fafb] border-l-4 border-amber-500 p-6 rounded-r-xl">
            <p className="text-[#0f2942] font-medium leading-relaxed">
              At Goodluck, our mission is to empower financial growth through responsible lending, and our vision is to be a trusted financial partner for every borrower we serve.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              href="/customer-grievance/contact-us"
              className="px-6 py-3 rounded-lg bg-[#0f2942] hover:bg-[#163a5c] text-white font-semibold text-sm transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/products/loan-services"
              className="px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-[#0a1929] font-semibold text-sm transition-colors"
            >
              Explore Loan Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
