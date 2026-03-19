import { logos, metrics } from "@/lib/site-data";

export function SocialProofSection() {
  return (
    <section className="py-20">
      <div className="section-shell">
        <div className="glass-panel rounded-[2rem] border border-white/8 p-6 md:p-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-accent-secondary">
                Trusted by growing institutions
              </p>
              <h2 className="mt-4 font-display text-3xl text-white md:text-4xl">
                Social proof that feels credible, measurable, and operations-focused.
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
                Libraries choose Nikhil Library when they need stronger control over book
                borrowing systems, member services, reporting, and scalable digital library
                operations before demand increases.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {logos.map((logo) => (
                  <div
                    key={logo}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted-foreground"
                  >
                    {logo}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[1.5rem] border border-white/8 bg-[#0b1224]/80 p-6"
                >
                  <p className="text-3xl font-semibold text-white">{metric.value}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
