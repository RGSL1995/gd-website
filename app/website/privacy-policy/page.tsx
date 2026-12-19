import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Website Privacy Policy of Goodluck Advances & Finlease Limited (GA&FL).",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Website Legal"
        title="Privacy Policy"
        subtitle="Goodluck Advances & Finlease Limited — Non-Banking Financial Company"
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <p>
            At <strong>GA&amp;FL</strong>, a trusted non-banking financial company (NBFC), we are committed to protecting your privacy and ensuring the security of any information you share with us. This Privacy Policy explains how we manage and safeguard your information when you interact with our website. We want to assure you that our website is designed with your privacy in mind.
          </p>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              1. Scope of this Privacy Policy
            </h2>
            <p>
              This Privacy Policy applies to all visitors accessing the GA&amp;FL website. As a non-banking financial company, GA&amp;FL operates its website purely for informational purposes. No log-in or registration is required to browse the website. We do not collect or process personal data through our website. This policy does not cover data that may be shared with us through offline channels, such as visits to our physical offices, phone calls, or email communications.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              2. No Collection of Personal Data
            </h2>
            <p>
              GA&amp;FL’s website does not require you to log in, create an account, or provide any personal information such as your name, phone number, email address, or financial details. Visitors can freely access all sections of our website without submitting any identifiable information. We do not request, collect, or store customer information when you browse or use our website.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              3. No Use or Sharing of Customer Data
            </h2>
            <p>
              GA&amp;FL does not use any tools or practices to collect personal data from website visitors. We do not process, sell, rent, or share any customer information through the website, as no such data is collected in the first place. Any information that you provide to GA&amp;FL through offline means (e.g., physical office visits, emails, or telephone calls) is handled with the highest level of security and confidentiality, in compliance with applicable laws and regulations.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              4. Cookies and Tracking Technologies
            </h2>
            <p>
              Our website does not use cookies, analytics tools, or tracking technologies to monitor your browsing activities or collect data about your preferences. You can browse the GA&amp;FL website anonymously, knowing that your online activity is neither tracked nor stored.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              5. Third-Party Links
            </h2>
            <p>
              The GA&amp;FL website may include links to third-party websites for your convenience and information (e.g., regulatory bodies, financial news portals, or partner organizations). Please note that GA&amp;FL is not responsible for the privacy practices, content, or policies of any third-party websites. If you choose to access these external sites, we recommend reviewing their privacy policies before sharing any personal or financial information.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              6. Data Security and Protection
            </h2>
            <p>
              While our website does not collect or store customer data, GA&amp;FL takes extensive measures to ensure the protection of any information shared with us through offline means. GA&amp;FL follows industry best practices to safeguard sensitive data, including implementing secure storage solutions, restricted access, and compliance with applicable data protection laws. We are committed to maintaining the confidentiality, integrity, and security of any information entrusted to us.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">
              7. Updates to this Privacy Policy
            </h2>
            <p>
              GA&amp;FL reserves the right to update or modify this Privacy Policy from time to time to reflect changes in legal requirements or company practices. Any updates will be posted on this page, and the revised policy will include the &quot;Effective Date&quot; at the top. We encourage you to review this page periodically to stay informed about how we continue to protect your privacy.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f2942]">8. Contact Us</h2>
            <p>
              If you have any questions, concerns, or feedback regarding this Privacy Policy or how GA&amp;FL protects your information, please feel free to contact us:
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
