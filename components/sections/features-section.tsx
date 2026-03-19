import { SectionHeading } from "@/components/ui/section-heading";
import { features } from "@/lib/site-data";

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Core features"
          title="Everything needed to power a modern library management system."
          description="Each feature is designed to remove operational drag and give administrators, librarians, and members a faster, more dependable experience."
          centered
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="glass-panel rounded-[1.75rem] border border-white/8 p-6"
            >
              <div className="inline-flex rounded-2xl border border-accent-secondary/20 bg-accent-soft px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent-secondary">
                Feature
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-4 leading-7 text-muted-foreground">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
