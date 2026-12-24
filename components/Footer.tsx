import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0e2d24] text-slate-300 border-t border-[#165341]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Company */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              About Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about/about-us" className="hover:text-amber-400 transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/about/people" className="hover:text-amber-400 transition-colors">
                  People
                </Link>
              </li>
              <li>
                <Link href="/about/mission-and-vision" className="hover:text-amber-400 transition-colors">
                  Mission &amp; Vision
                </Link>
              </li>
              <li>
                <Link href="/about/company-profile" className="hover:text-amber-400 transition-colors">
                  Company Profile
                </Link>
              </li>
              <li>
                <Link href="/website/privacy-policy" className="hover:text-amber-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/website/terms-conditions" className="hover:text-amber-400 transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Products & Policies */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Products &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/products/loan-services" className="hover:text-amber-400 transition-colors">
                  Loan Services
                </Link>
              </li>
              <li>
                <Link href="/policies-and-resources/policies" className="hover:text-amber-400 transition-colors">
                  Policies
                </Link>
              </li>
              <li>
                <Link
                  href="/policies-and-resources/interest-rate-and-service-charges"
                  className="hover:text-amber-400 transition-colors"
                >
                  Interest Rate &amp; Service Charges
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Grievance */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Customer Grievance
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/customer-grievance/contact-us" className="hover:text-amber-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/customer-grievance/connect-with-us" className="hover:text-amber-400 transition-colors">
                  Connect With Us
                </Link>
              </li>
              <li>
                <Link href="/grievance-redressal" className="hover:text-amber-400 transition-colors">
                  Grievance Redressal Mechanism
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-2">
              GOODLUCK ADVANCES AND FINLEASE
            </h3>
            <p className="text-amber-400 text-xs font-medium mb-4">
              Your trusted partner in commercial vehicle and personal finance.
            </p>
            <div className="space-y-2.5 text-sm text-slate-300">
              <p>
                <span className="font-semibold text-white">E-Mail :- </span>
                <a
                  href="mailto:goodluckbathinda@gmail.com"
                  className="hover:text-amber-400 transition-colors"
                >
                  goodluckbathinda@gmail.com
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Phone :- </span>
                <a
                  href="tel:+917307524024"
                  className="hover:text-amber-400 transition-colors"
                >
                  +91 7307524024
                </a>
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-white">Address :- </span>
                SCO No.08, Puda Complex market, 100 feet road, opposite dashmesh public school, Bathinda -151001 (Punjab)
              </p>
              <div className="pt-2">
                <a
                  href="https://www.linkedin.com/in/goodluck-advances-bathinda-a0226399/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Goodluck Advances LinkedIn"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#0f2942] hover:bg-[#163a5c] text-white text-xs font-medium transition-colors border border-slate-700"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            Copyright © 2025 Goodluck Advances and Finlease Limited. All Rights Reserved.
          </p>
          <p>Non Deposit taking NBFC | Registered with RBI since 1995</p>
        </div>
      </div>
    </footer>
  );
}
