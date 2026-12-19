import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Customer Service Helpline and Grievance Redressal Officer contact details for Goodluck Advances and Finlease Limited.",
};

export default function ContactUsPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Customer Grievance"
        title="Contact Us"
        subtitle="Customer Service Helpline and Grievance Redressal Officer details."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
        {/* Customer Service Helpline */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold text-[#0f2942]">
            Customer Service Helpline
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f9fafb] rounded-xl p-5 border border-slate-200 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Submit Your Complaint
              </p>
              <p className="text-sm font-medium text-slate-800 leading-relaxed">
                SCO No.08, Puda Complex market, 100 feet road, opposite dashmesh public school, Bathinda -151001 (Punjab)
              </p>
            </div>

            <div className="bg-[#f9fafb] rounded-xl p-5 border border-slate-200 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Mail Your Enquiries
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
                Call Us
              </p>
              <a
                href="tel:+917307524024"
                className="text-base font-bold text-[#0f2942] hover:text-amber-600"
              >
                +91 7307524024
              </a>
            </div>

            <div className="bg-[#f9fafb] rounded-xl p-5 border border-slate-200 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Our Timing
              </p>
              <p className="text-base font-bold text-[#0f2942]">
                Mon - Fri : 10:00 AM - 05:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Grievance Redressal Officer */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-5">
          <h2 className="text-2xl font-bold text-[#0f2942]">
            Grievance Redressal Officer
          </h2>
          <p className="text-slate-700 leading-relaxed">
            At Goodluck Advances and Finlease Limited, we are dedicated to resolving customer complaints in a transparent, efficient, and timely manner. All grievances received are duly acknowledged, documented, and processed with utmost fairness. Customers may lodge their complaints through email or by submitting a written application, ensuring that they mention key details such as their loan account number to facilitate quicker resolution.
          </p>
          <p className="text-slate-700 leading-relaxed">
            In case your issue remains unresolved through our initial Customer Support Helpline, or if you are not satisfied with the response provided, you are encouraged to escalate the matter to the Grievance Redressal Officer of Goodluck Advances and Finlease Limited. Please refer to the contact details below to reach out for further assistance.
          </p>

          <div className="bg-[#0f2942] text-white rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-lg font-bold">Mr. Sanjeev Kumar</p>
              <p className="text-sm text-amber-400">
                Grievance Redressal Officer (GRO)
              </p>
            </div>
            <a
              href="tel:+917696470728"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-[#0a1929] font-bold text-sm transition-colors"
            >
              +91 7696470728
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
