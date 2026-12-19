interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

export function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-r from-[#0e2d24] via-[#165341] to-[#1c6650] text-white py-14 px-4 sm:px-6 lg:px-8 border-b-4 border-[#f5b041]">
      <div className="max-w-7xl mx-auto">
        {breadcrumb && (
          <p className="text-xs uppercase tracking-widest text-[#f5b041] font-semibold mb-2">
            {breadcrumb}
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="mt-3 text-slate-300 max-w-2xl text-base leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
