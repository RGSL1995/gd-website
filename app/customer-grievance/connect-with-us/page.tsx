import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Connect With Us",
  description:
    "Connect with Goodluck Advances and Finlease Limited Corporate Office in Bathinda, Punjab.",
};

export default function ConnectWithUsPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Customer Grievance"
        title="Connect With Us"
        subtitle="Get in touch with us for personalized investment solutions and expert financial guidance."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm space-y-6">
          <div className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200">
            Corporate Office
          </div>
          <h2 className="text-2xl font-bold text-[#0f2942]">
            Goodluck Advances and Finlease Limited
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="bg-[#f9fafb] rounded-xl p-5 border border-slate-200 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                E-Mail
              </p>
              <a
                href="mailto:goodluckbathinda@gmail.com"
                className="text-base font-bold text-[#0f2942] hover:text-amber-600"
              >
                goodluckbathinda@gmail.com
              </a>
            </div>

            <div className="bg-[#f9fafb] rounded-xl p-5 border border-slate-200 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Phone
              </p>
              <a
                href="tel:+917307524024"
                className="text-base font-bold text-[#0f2942] hover:text-amber-600"
              >
                +91 7307524024
              </a>
            </div>
          </div>

          <div className="bg-[#f9fafb] rounded-xl p-5 border border-slate-200 space-y-1.5">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
              Corporate Office Address
            </p>
            <p className="text-slate-700 font-medium">
              SCO No.8, Puda Complex Market, 100 Feet Road, Bathinda, Punjab, India - 151001
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href="/customer-grievance/contact-us"
              className="px-6 py-3 rounded-lg bg-[#0f2942] hover:bg-[#163a5c] text-white font-semibold text-sm transition-colors"
            >
              Customer Service Helpline
            </Link>
            <a
              href="https://www.linkedin.com/in/goodluck-advances-bathinda-a0226399/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-slate-300 hover:border-[#0f2942] text-[#0f2942] font-semibold text-sm transition-colors"
            >
              Connect on LinkedIn ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
