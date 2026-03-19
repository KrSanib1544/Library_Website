import { SectionHeading } from "@/components/ui/section-heading";
import { steps } from "@/lib/site-data";

export function ProcessSection() {
  return (
    <section id="process" className="py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="How it works"
          title="A low-friction rollout designed for real library teams."
          description="Nikhil Library is structured to help teams move from setup to smooth digital library operations without a heavy implementation burden."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="glass-panel rounded-[1.75rem] border border-white/8 p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-secondary/20 bg-accent-soft text-sm font-semibold text-accent-secondary">
                0{index + 1}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
