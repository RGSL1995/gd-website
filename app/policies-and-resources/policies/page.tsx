import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Policies",
  description:
    "Corporate governance, regulatory, Fair Practices Code, KYC/AML, and compliance policies of Goodluck Advances and Finlease Limited.",
};

const POLICIES = [
  {
    title: "Code of Conduct for Board Members & Senior Management Policy.pdf",
    driveId: "1VN777B01ULvcyqv7COtWel9UNEacqGGJ",
  },
  {
    title: "Code of Conduct for Employees.pdf",
    driveId: "1PoYOltcG9HqePmJPrjRvJTFFZypxdQSv",
  },
  {
    title: "Consumer Education Literature_NPA_SMA.pdf",
    driveId: "1f-gwkdNx38QtiEv2N0kgwu8KPv2rW9Cu",
  },
  {
    title: "Fair Practices Code.pdf",
    driveId: "1_6aNM6MrB1qbGk6225bBKSlkqOWNnvr_",
  },
  {
    title: "Disclaimer.pdf",
    driveId: "1a6_U__bz0XuWbaYt5McLFLfrQ9U9nov9",
  },
  {
    title: "Grievance Redressal Mechanism.pdf",
    driveId: "1VD153nv8jQhmJ_BDxqE5BSNZOdbYtBEE",
  },
  {
    title: "Operational Risk Management Policy.pdf",
    driveId: "1JFYzM5LrCI_yH9UBtlKVMqTt05iyq-_P",
  },
  {
    title: "KYC, AML & CFT policy.pdf",
    driveId: "1TnahvCXpTssC-U11achlg9DcRPvJ75H_",
  },
  {
    title: "Privacy Policy.pdf",
    driveId: "1TySwxHjMp83QNBU7I4TVY8cUvd9zxIWN",
  },
  {
    title: "Responsible lending conduct policy.pdf",
    driveId: "1nTqyOGWx4k6PY7dgNV5_1aBv26Utewj1",
  },
  {
    title: "Terms of Use.pdf",
    driveId: "1iOHu7S44Bsi_2EaITNc2jE4dcZn8ZRGH",
  },
];

export default function PoliciesPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Policies And Resources"
        title="Policies"
        subtitle="Official regulatory, governance, and customer protection policies of Goodluck Advances and Finlease Limited."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {POLICIES.map((doc) => (
            <a
              key={doc.driveId}
              href={`https://drive.google.com/file/d/${doc.driveId}/view?usp=sharing`}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-amber-400 transition-all flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0 font-bold text-xs border border-red-100">
                PDF
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-semibold text-[#0f2942] group-hover:text-amber-600 transition-colors break-words">
                  {doc.title}
                </h2>
                <p className="text-xs text-slate-500 mt-2 inline-flex items-center gap-1">
                  View Document ↗
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
