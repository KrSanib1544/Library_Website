import { DemoRequestForm } from "@/components/forms/demo-request-form";

export function FinalCtaSection() {
  return (
    <section id="contact" className="py-20">
      <div className="section-shell">
        <div className="glass-panel relative overflow-hidden rounded-[2.25rem] border border-white/10 px-6 py-10 md:px-10 md:py-14">
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-accent/25 via-accent-secondary/12 to-accent/25 blur-2xl" />
          <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-accent-secondary/20 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-accent-secondary">
                Ready before the next term
              </span>
              <h2 className="mt-5 font-display text-4xl leading-tight text-balance text-white md:text-5xl">
                Reduce admin overhead now and give your library a system built for speed,
                accuracy, and growth.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                Request a demo to see how Nikhil Library can modernize search, borrowing,
                reservations, reporting, and fine management with a professional, low-friction
                rollout.
              </p>
              <div className="mt-8 rounded-[1.5rem] border border-white/8 bg-white/5 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent-secondary">
                  Direct contact
                </p>
                <p className="mt-3 text-white">7080507847.yadav@gmail.com</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Demo requests from this form are delivered through FormSubmit to your inbox.
                </p>
              </div>
            </div>
            <DemoRequestForm />
          </div>
        </div>
      </div>
    </section>
  );
}
