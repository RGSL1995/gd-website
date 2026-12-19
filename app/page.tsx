import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";

const VEHICLE_CATEGORIES = [
  {
    title: "Heavy Trucks & Trailers",
    desc: "Financing for cargo trucks, tippers, and multi-axle trailers to expand your freight and logistics fleet.",
  },
  {
    title: "Construction & Earthmoving",
    desc: "Tailored loans for JCBs, cranes, soil compactors, and heavy-duty site machinery.",
  },
  {
    title: "Tractors & Agri-Transport",
    desc: "Accessible funding for tractors and rural transport vehicles with flexible EMI schedules.",
  },
  {
    title: "Buses, Vans & Passenger Fleet",
    desc: "Loans for school vans, mini buses, tourist buses, and commercial passenger cars.",
  },
];

const MACHINERY_CATEGORIES = [
  {
    title: "Lathe & CNC Machines",
    desc: "Funding for precision lathe machines, CNC machining centers, and modern workshop tools.",
  },
  {
    title: "Material Handling Systems",
    desc: "Loans for forklifts, overhead cranes, conveyors, and warehouse handling equipment.",
  },
  {
    title: "Fabrication Equipment",
    desc: "Financing for welding, cutting, pressing, and industrial fabrication machinery.",
  },
  {
    title: "Plant & Factory Setups",
    desc: "Capital support for small businesses, contractors, and industrial units upgrading operations.",
  },
];

const PERSONAL_CATEGORIES = [
  {
    title: "Marriage & Family Functions",
    desc: "Timely financial support for weddings, celebrations, and important family milestones.",
  },
  {
    title: "Medical Emergencies",
    desc: "Fast approval and quick disbursal when urgent healthcare expenses arise.",
  },
  {
    title: "Education & Admissions",
    desc: "Smooth funding for school admissions, college tuition, and academic needs.",
  },
  {
    title: "Household & Immediate Needs",
    desc: "Flexible personal credit with minimal documentation and affordable EMIs.",
  },
];

const LOAN_USP = [
  "Fast loan approval & quick disbursal",
  "Minimal documentation & simple process",
  "Flexible repayment tenure & affordable EMIs",
  "Transparent terms with zero hidden charges",
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section (Reference Layout + Vehicle & Machinery Focus) */}
      <HeroCarousel />

      {/* Section 1: Commercial Vehicle Loans Showcase */}
      <section className="py-16 sm:py-20 bg-[#f8faf9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Fleet Image */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[320px] sm:h-[380px] w-full overflow-hidden shadow-lg border-b-4 border-[#f5b041]">
                <Image
                  src="/images/cv-fleet.jpg"
                  alt="Commercial vehicles, tipper trucks, and construction equipment financed by Goodluck Advances"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {LOAN_USP.map((item) => (
                  <div
                    key={item}
                    className="bg-white border border-slate-200 p-3 text-xs font-semibold text-[#165341]"
                  >
                    <span className="text-[#f5b041] font-bold mr-1">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Commercial Vehicle Details */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-widest text-[#165341] font-bold">
                Core Vertical 01
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#141414] leading-tight">
                Commercial Vehicle{" "}
                <span className="text-[#165341]">Loan</span>
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Goodluck Advances and Finlease Limited helps transporters, contractors, and self-employed operators expand their fleet with ease. Our Commercial Vehicle Loans cover heavy-duty vehicles with transparent terms and dedicated local support.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {VEHICLE_CATEGORIES.map((cat) => (
                  <div
                    key={cat.title}
                    className="bg-white p-5 border border-slate-200 hover:border-[#165341] transition-colors"
                  >
                    <h3 className="text-sm font-bold text-[#165341] mb-1.5">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/products/loan-services#vehicle-loan"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#165341] hover:bg-[#0f3d2f] text-white font-semibold text-sm transition-colors"
                >
                  View Vehicle Loan Details →
                </Link>
                <Link
                  href="/customer-grievance/contact-us"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#f5b041] hover:bg-[#e09e2f] text-[#141414] font-semibold text-sm transition-colors"
                >
                  Consult Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Machinery & Equipment Loan Showcase */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Machinery Details */}
            <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
              <p className="text-xs uppercase tracking-widest text-[#165341] font-bold">
                Core Vertical 02
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#141414] leading-tight">
                Machinery &amp; Equipment{" "}
                <span className="text-[#f5b041]">Loan</span>
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Goodluck makes investing in essential industrial machinery and plant equipment simple and hassle-free. Designed for small businesses, contractors, and industrial units looking to expand or upgrade their operations with affordable EMIs.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MACHINERY_CATEGORIES.map((cat) => (
                  <div
                    key={cat.title}
                    className="bg-[#f8faf9] p-5 border border-slate-200 hover:border-[#165341] transition-colors"
                  >
                    <h3 className="text-sm font-bold text-[#165341] mb-1.5">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/products/loan-services#machinery-loan"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#165341] hover:bg-[#0f3d2f] text-white font-semibold text-sm transition-colors"
                >
                  View Machinery Loan Details →
                </Link>
                <Link
                  href="/customer-grievance/contact-us"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 hover:border-[#165341] text-[#141414] font-semibold text-sm transition-colors"
                >
                  Request Callback
                </Link>
              </div>
            </div>

            {/* Machinery Image */}
            <div className="lg:col-span-6 relative order-1 lg:order-2">
              <div className="relative h-[320px] sm:h-[380px] w-full overflow-hidden shadow-lg border-b-4 border-[#165341]">
                <Image
                  src="/images/machinery-equipment.jpg"
                  alt="Industrial CNC, lathe machines, and material handling equipment financed by Goodluck Advances"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 bg-[#f8faf9] border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#141414]">
                  Supporting MSMEs, workshops &amp; industrial contractors since 1995
                </p>
                <span className="px-2.5 py-1 bg-[#f5b041] text-[#141414] text-xs font-bold">
                  No Hidden Fees
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Personal Loan Showcase */}
      <section className="py-16 sm:py-20 bg-[#f8faf9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Personal Loan Image */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[320px] sm:h-[380px] w-full overflow-hidden shadow-lg border-b-4 border-[#f5b041]">
                <Image
                  src="/images/personal-loan.jpg"
                  alt="Indian family planning personal finances with Goodluck Advances Personal Loan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#141414]">
                  Competitive interest rates &amp; flexible repayment options
                </p>
                <span className="px-2.5 py-1 bg-[#165341] text-[#f5b041] text-xs font-bold">
                  Fast Disbursal
                </span>
              </div>
            </div>

            {/* Personal Loan Details */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-widest text-[#165341] font-bold">
                Core Vertical 03
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#141414] leading-tight">
                Personal <span className="text-[#165341]">Loan</span>
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Our Personal Loan is designed to offer quick access to funds for your immediate personal and family needs — backed by minimal documentation, transparent terms, and personalized support.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PERSONAL_CATEGORIES.map((cat) => (
                  <div
                    key={cat.title}
                    className="bg-white p-5 border border-slate-200 hover:border-[#165341] transition-colors"
                  >
                    <h3 className="text-sm font-bold text-[#165341] mb-1.5">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/products/loan-services#personal-loan"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#165341] hover:bg-[#0f3d2f] text-white font-semibold text-sm transition-colors"
                >
                  View Personal Loan Details →
                </Link>
                <Link
                  href="/customer-grievance/contact-us"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#f5b041] hover:bg-[#e09e2f] text-[#141414] font-semibold text-sm transition-colors"
                >
                  Consult Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: About Goodluck & Contact Strip */}
      <section className="py-16 sm:py-20 bg-[#165341] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs uppercase tracking-widest text-[#f5b041] font-bold">
                Since 1995 • RBI-Registered NBFC
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                About Goodluck Advances &amp; Finlease
              </h2>
              <p className="text-emerald-100 leading-relaxed">
                Goodluck Advances is an RBI-registered Non-Banking Financial Company engaged in lending activities since 1995. Over decades of trusted service, we have empowered transporters, industrial units, small businesses, and individuals with reliable credit backed by ethical lending, strong governance, and transparent processes.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about/about-us"
                  className="px-6 py-3 bg-[#f5b041] hover:bg-[#e09e2f] text-[#141414] font-semibold text-sm transition-colors"
                >
                  About Us
                </Link>
                <Link
                  href="/about/mission-and-vision"
                  className="px-6 py-3 border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
                >
                  Mission &amp; Vision
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#0e382c] border border-emerald-700 p-7 space-y-4">
                <h3 className="text-lg font-bold text-[#f5b041]">
                  Consult Our Loan Desk
                </h3>
                <div className="space-y-3 text-sm text-emerald-100">
                  <p>
                    <span className="block text-xs uppercase text-emerald-300 font-semibold">
                      Phone Helpline
                    </span>
                    <a
                      href="tel:+917307524024"
                      className="text-lg font-bold text-white hover:text-[#f5b041]"
                    >
                      +91 7307524024
                    </a>
                  </p>
                  <p>
                    <span className="block text-xs uppercase text-emerald-300 font-semibold">
                      E-Mail
                    </span>
                    <a
                      href="mailto:goodluckbathinda@gmail.com"
                      className="text-white hover:text-[#f5b041]"
                    >
                      goodluckbathinda@gmail.com
                    </a>
                  </p>
                  <p>
                    <span className="block text-xs uppercase text-emerald-300 font-semibold">
                      Registered Office
                    </span>
                    SCO No.08, Puda Complex Market, 100 Feet Road, Bathinda - 151001 (Punjab)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
