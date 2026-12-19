import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Interest Rate and Service Charges",
  description:
    "Interest Rate Model, Key Fact Statement (Vernacular), and Penal Charges & Interest Rate Policy of Goodluck Advances and Finlease Limited.",
};

const DOCUMENTS = [
  {
    title: "Interest Rate Model.pdf",
    driveId: "14nLY3xhWR5YZzLWiWm-l8sFNB-rbeQYG",
    description:
      "Methodology and principles used to determine interest rates across loan products.",
  },
  {
    title: "Key Fact Statement Vernacular.pdf",
    driveId: "10J5WTsonLjaG5O2Lms2xW9n0RiNO3t0T",
    description:
      "Key Fact Statement (KFS) in vernacular language for transparent borrower disclosures.",
  },
  {
    title: "Penal Charges & Interest rate policy.pdf",
    driveId: "1kF9NY7cieGEc5TH-5AURwonpqErNBsrc",
    description:
      "Policy governing penal charges, interest rate structure, and fair customer communication.",
  },
];

export default function InterestRatePage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Policies And Resources"
        title="Interest Rate and Service Charges"
        subtitle="Transparent disclosures on interest rate models, Key Fact Statements, and penal charges."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DOCUMENTS.map((doc) => (
            <a
              key={doc.driveId}
              href={`https://drive.google.com/file/d/${doc.driveId}/view?usp=sharing`}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-amber-400 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold text-xs border border-red-100">
                  PDF
                </div>
                <h2 className="text-base font-bold text-[#0f2942] group-hover:text-amber-600 transition-colors">
                  {doc.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {doc.description}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0f2942] group-hover:text-amber-600">
                Open Document ↗
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
