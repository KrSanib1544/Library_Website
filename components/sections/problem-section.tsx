import { SectionHeading } from "@/components/ui/section-heading";
import { painPoints } from "@/lib/site-data";

export function ProblemSection() {
  return (
    <section className="py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Why change now"
          title="Libraries lose time and trust when critical processes stay manual."
          description="Across schools, colleges, institutions, and public libraries, disconnected tools create daily friction. The result is slower service, weaker inventory visibility, and administrative effort that keeps growing before each new term."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {painPoints.map((item, index) => (
            <article
              key={item.title}
              className="glass-panel rounded-[1.75rem] border border-white/8 p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent-secondary/25 bg-accent-soft text-sm font-semibold text-accent-secondary">
                  0{index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
