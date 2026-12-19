import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Grievance Redressal",
  description:
    "Grievance Redressal Mechanism of Goodluck Advances and Finlease Limited (GA&F Ltd.).",
};

const OBJECTIVES = [
  "Resolve complaints quickly",
  "Maintain transparency",
  "Improve customer satisfaction",
  "Prevent recurring issues",
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Lodge Complaint",
    detail:
      "Submit your complaint via email (goodluckbathinda@gmail.com), phone (+91 7307524024), or written application at our Bathinda office with your loan account number.",
  },
  {
    step: "02",
    title: "Acknowledgement & Documentation",
    detail:
      "All grievances received are duly acknowledged, documented, and assigned for review with utmost fairness.",
  },
  {
    step: "03",
    title: "Resolution & Review",
    detail:
      "Our team investigates the issue and provides a timely, transparent resolution to the customer.",
  },
  {
    step: "04",
    title: "Escalation to GRO",
    detail:
      "If unresolved or unsatisfactory, escalate directly to our Grievance Redressal Officer, Mr. Sanjeev Kumar (+91 7696470728).",
  },
];

export default function GrievanceRedressalPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Customer Support"
        title="Grievance Redressal Mechanism"
        subtitle="GA&F Ltd. is committed to providing fair, transparent, and timely grievance redressal to all customers."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm space-y-3">
            <h2 className="text-lg font-bold text-[#0f2942]">Policy Statement</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              GA&amp;F Ltd. is committed to providing fair, transparent, and timely grievance redressal to all customers.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm space-y-3">
            <h2 className="text-lg font-bold text-[#0f2942]">
              Objectives of the Policy
            </h2>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {OBJECTIVES.map((obj) => (
                <li key={obj} className="flex items-center gap-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm space-y-3">
            <h2 className="text-lg font-bold text-[#0f2942]">
              Applicability of the Policy
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              This policy applies to all customers of the company and covers all types of service-related grievances.
            </p>
          </div>
        </div>

        {/* Grievance Redressal Officer Card */}
        <div className="bg-[#0f2942] text-white rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              Grievance Redressal Officer
            </p>
            <h2 className="text-2xl font-bold">Mr. Sanjeev Kumar</h2>
            <p className="text-slate-300 text-sm">
              Phone:{" "}
              <a
                href="tel:+917696470728"
                className="text-amber-400 font-semibold hover:underline"
              >
                +91 7696470728
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/customer-grievance/contact-us"
              className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-[#0a1929] font-semibold text-sm transition-colors"
            >
              Contact Helpline
            </Link>
            <a
              href="https://drive.google.com/file/d/1VD153nv8jQhmJ_BDxqE5BSNZOdbYtBEE/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors"
            >
              View Policy PDF ↗
            </a>
          </div>
        </div>

        {/* Workflow of Grievance */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-[#0f2942]">
              Workflow of Grievance
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Detailed Grievance Redressal Process
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3"
              >
                <span className="inline-block px-2.5 py-1 rounded bg-amber-50 text-amber-700 font-bold text-xs border border-amber-200">
                  Step {item.step}
                </span>
                <h3 className="text-base font-bold text-[#0f2942]">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
