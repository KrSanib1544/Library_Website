import { SectionHeading } from "@/components/ui/section-heading";
import { caseStudies } from "@/lib/site-data";

export function CaseStudiesSection() {
  return (
    <section id="results" className="py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Results"
          title="Libraries see measurable gains when operations move into one modern system."
          description="These realistic outcomes show how a better library management system reduces delays, cuts record errors, and improves access for members and staff alike."
        />
        <div className="mt-10 grid gap-5 xl:grid-cols-3">
          {caseStudies.map((study) => (
            <article
              key={study.name}
              className="glass-panel rounded-[1.75rem] border border-white/8 p-6"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-accent-secondary">
                {study.name}
              </p>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Before
                  </p>
                  <p className="mt-2 leading-7 text-white/90">{study.before}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    After
                  </p>
                  <p className="mt-2 leading-7 text-white/90">{study.after}</p>
                </div>
                <div className="rounded-2xl border border-accent-secondary/20 bg-accent-soft px-4 py-4">
                  <p className="text-sm font-medium leading-6 text-accent-secondary">
                    {study.impact}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
