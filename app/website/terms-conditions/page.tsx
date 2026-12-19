import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Website Terms and Conditions of Goodluck Advances & Finlease Limited (GA&FL).",
};

export default function TermsConditionsPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Website Legal"
        title="Terms and Conditions"
        subtitle="Goodluck Advances & Finlease Limited Non-Banking Financial Company"
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <p>
            Welcome to the website of{" "}
            <strong>Goodluck Advances &amp; Finlease Limited (GA&amp;FL)</strong>{" "}
            Non-Banking Financial Company (NBFC). By accessing or using this website, you agree to comply with the following Terms and Conditions. These terms govern your use of the GA&amp;FL website and all associated content. If you do not agree with these Terms and Conditions, you should refrain from accessing or using the website.
          </p>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              1. Acceptance of Terms
            </h2>
            <p>
              By visiting or using the GA&amp;FL website, you agree to these Terms and Conditions in full. GA&amp;FL reserves the right to update, modify, or replace these terms at any time without prior notice. The latest version of the Terms and Conditions will always be available on this page. Continued use of the website after updates constitutes your acceptance of the revised terms.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              2. Informational Purpose Only
            </h2>
            <p>
              The content provided on the GA&amp;FL website is for general informational purposes only and does not constitute financial advice, consultation, or any form of professional recommendation. Visitors are encouraged to contact GA&amp;FL directly for any specific financial queries, products, or services.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              3. No Account Creation or Data Collection
            </h2>
            <p>
              The GA&amp;FL website does not require log-in, account creation, or the submission of any personal information to access its content. GA&amp;FL does not collect, store, or process any personal data from website visitors. For further information, please refer to our{" "}
              <Link
                href="/website/privacy-policy"
                className="text-amber-600 font-semibold hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              4. Intellectual Property Rights
            </h2>
            <p>
              All content available on the GA&amp;FL website, including but not limited to text, logos, images, graphics, and design, is the property of GA&amp;FL and protected under copyright, trademark, and other applicable intellectual property laws. You may not reproduce, modify, distribute, or use any website content without prior written consent from GA&amp;FL.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              5. Prohibited Activities
            </h2>
            <p>When using the GA&amp;FL website, you agree not to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Use the website for any unlawful or fraudulent purposes.</li>
              <li>
                Attempt to interfere with the website’s operation, including introducing viruses, malware, or harmful code.
              </li>
              <li>
                Copy, duplicate, or exploit website content for commercial purposes without GA&amp;FL&apos;s express permission.
              </li>
              <li>
                Engage in any activity that may disrupt or damage the website or its servers.
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              6. Third-Party Links
            </h2>
            <p>
              The GA&amp;FL website may include links to third-party websites for informational purposes. These external links are provided for convenience only. GA&amp;FL does not control or endorse the content, privacy practices, or terms of these third-party sites. You access third-party links at your own risk, and GA&amp;FL is not responsible for any consequences arising from their use.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              7. Limitation of Liability
            </h2>
            <p>
              While GA&amp;FL makes every effort to provide accurate and up-to-date information on the website, we do not guarantee the completeness, accuracy, or reliability of the content. GA&amp;FL shall not be held liable for any direct, indirect, incidental, or consequential damages resulting from:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Your use of or inability to access the website.</li>
              <li>Reliance on website content for decisions or actions.</li>
              <li>Unauthorized access to or alteration of your communications.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              8. Website Availability
            </h2>
            <p>
              GA&amp;FL aims to keep the website operational and accessible; however, we do not guarantee uninterrupted availability. The website may be temporarily unavailable due to maintenance, technical issues, or factors beyond GA&amp;FL&apos;s control.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              9. Indemnification
            </h2>
            <p>
              By using the website, you agree to indemnify and hold GA&amp;FL, its employees, officers, and affiliates harmless from any claims, damages, liabilities, or expenses (including legal fees) arising from your violation of these Terms and Conditions or misuse of the website.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              10. Governing Law
            </h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with the laws of India, without regard to conflict of law principles. Any disputes arising out of the use of this website will be subject to the exclusive jurisdiction of the courts in Bathinda, Punjab.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              11. Changes to Terms and Conditions
            </h2>
            <p>
              GA&amp;FL reserves the right to update or amend these Terms and Conditions at any time. Updates will be posted on this page with the &quot;Effective Date&quot; clearly indicated. Users are encouraged to review this page periodically to stay informed about any changes.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">12. Contact Us</h2>
            <p>
              If you have any questions, concerns, or feedback regarding these Terms and Conditions, please contact us:
            </p>
            <p className="font-medium text-[#0f2942]">
              E-Mail :- goodluckbathinda@gmail.com
              <br />
              Address - Regd. Office : SCO No.08, Puda Complex market, 100 feet road, opposite dashmesh public school, Bathinda -151001 (Punjab)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
