"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AccessibilityButton } from "./AccessibilityProvider";

interface NavChild {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  children?: NavChild[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Grievance Redressal", href: "/grievance-redressal" },
  {
    label: "About",
    children: [
      { label: "About Us", href: "/about/about-us" },
      { label: "People", href: "/about/people" },
      { label: "Mission And Vision", href: "/about/mission-and-vision" },
      { label: "Company Profile", href: "/about/company-profile" },
    ],
  },
  {
    label: "Products",
    children: [{ label: "Loan Services", href: "/products/loan-services" }],
  },
  {
    label: "Customer Grievance",
    children: [
      { label: "Contact Us", href: "/customer-grievance/contact-us" },
      { label: "Connect With Us", href: "/customer-grievance/connect-with-us" },
    ],
  },
  {
    label: "Policies And Resources",
    children: [
      { label: "Policies", href: "/policies-and-resources/policies" },
      {
        label: "Interest Rate and Service Charges",
        href: "/policies-and-resources/interest-rate-and-service-charges",
      },
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (href?: string, children?: NavChild[]) => {
    if (href) {
      if (href === "/") return pathname === "/" || pathname === "/home";
      return pathname === href;
    }
    if (children) {
      return children.some((c) => pathname === c.href);
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm border-b border-slate-200">
      {/* Top Info Strip */}
      <div className="bg-[#165341] text-slate-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#f5b041]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5b041]" />
              RBI-Registered NBFC (Since 1995)
            </span>
            <span className="hidden sm:inline text-emerald-200/50">|</span>
            <span className="hidden sm:inline text-emerald-100/90">
              Mon - Fri : 10:00 AM - 05:00 PM
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+917307524024"
              className="hover:text-[#f5b041] transition-colors"
            >
              +91 7307524024
            </a>
            <span className="hidden sm:inline text-emerald-200/50">|</span>
            <a
              href="mailto:goodluckbathinda@gmail.com"
              className="hidden sm:inline hover:text-[#f5b041] transition-colors"
            >
              goodluckbathinda@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#165341] flex items-center justify-center shadow-sm border border-[#f5b041]/50">
              <span className="text-[#f5b041] font-bold text-lg tracking-tight font-[family-name:var(--font-montserrat)]">
                GL
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-[#141414] leading-none group-hover:text-[#165341] transition-colors font-[family-name:var(--font-montserrat)]">
                Goodluck
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">
                Advances &amp; Finlease Ltd.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href, item.children);
              if (item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      active
                        ? "text-[#0f2942] bg-amber-50 font-semibold"
                        : "text-slate-700 hover:text-[#0f2942] hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === item.label ? null : item.label
                      )
                    }
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      active
                        ? "text-[#0f2942] bg-amber-50 font-semibold"
                        : "text-slate-700 hover:text-[#0f2942] hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                    <svg
                      className="w-3.5 h-3.5 text-slate-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {openDropdown === item.label && item.children && (
                    <div className="absolute left-0 top-full pt-1 w-64 z-50">
                      <div className="bg-white rounded-lg shadow-lg border border-slate-200 py-1.5">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className={`block px-4 py-2 text-sm transition-colors ${
                              pathname === child.href
                                ? "bg-amber-50 text-[#0f2942] font-semibold"
                                : "text-slate-700 hover:bg-slate-50 hover:text-[#0f2942]"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="pl-2 ml-1 border-l border-slate-200">
              <AccessibilityButton />
            </div>
          </nav>

          {/* Mobile Actions */}
          <div className="lg:hidden flex items-center gap-2">
            <AccessibilityButton />
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-md text-slate-700 hover:bg-slate-100"
            >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            if (item.href) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm font-medium ${
                    isActive(item.href)
                      ? "bg-amber-50 text-[#0f2942] font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <div key={item.label} className="py-1">
                <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {item.label}
                </div>
                <div className="pl-3 space-y-1">
                  {item.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-2 rounded-md text-sm ${
                        pathname === child.href
                          ? "bg-amber-50 text-[#0f2942] font-semibold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
}
