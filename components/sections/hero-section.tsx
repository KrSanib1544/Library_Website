import { Button } from "@/components/ui/button";
import { metrics } from "@/lib/site-data";

const panelItems = [
  { label: "Books indexed", value: "485,240", tone: "text-accent-secondary" },
  { label: "Reservations today", value: "1,284", tone: "text-white" },
  { label: "Overdue alerts automated", value: "96.4%", tone: "text-accent-secondary" },
];

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="section-shell grid gap-14 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:pb-28 lg:pt-20">
        <div>
          <span className="inline-flex rounded-full border border-accent-secondary/20 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-accent-secondary">
            Modern Library Automation
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.05] text-balance text-white md:text-6xl xl:text-7xl">
            Run a smarter library management system with faster borrowing, cleaner
            records, and automated control.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
            Nikhil Library helps schools, colleges, institutions, and public libraries
            modernize book tracking, online search, reservations, user record management,
            inventory visibility, and fine calculation from one reliable platform.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href="#contact" className="min-w-44">
              Request a Demo
            </Button>
            <Button href="#features" variant="secondary" className="min-w-44">
              Get Started
            </Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-3xl border border-white/8 bg-white/5 px-5 py-4"
              >
                <p className="text-2xl font-semibold text-white">{metric.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-x-14 top-0 h-36 rounded-full bg-accent/30 blur-3xl" />
          <div className="glass-panel story-grid relative overflow-hidden rounded-[2rem] border border-white/10 p-5 md:p-6">
            <div className="flex items-center justify-between rounded-[1.5rem] border border-white/8 bg-[#091020]/70 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white">Operations Dashboard</p>
                <p className="text-xs text-muted-foreground">
                  Live visibility into digital library operations
                </p>
              </div>
              <div className="rounded-full border border-accent-secondary/25 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-secondary">
                Syncing live
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[1.5rem] border border-white/8 bg-white/6 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Catalog performance</p>
                    <p className="mt-1 text-3xl font-semibold text-white">98.7%</p>
                  </div>
                  <div className="rounded-2xl bg-accent-soft px-3 py-2 text-sm font-medium text-accent-secondary">
                    Search accuracy
                  </div>
                </div>
                <div className="mt-6 grid gap-3">
                  {[72, 88, 64, 93, 81, 90, 84].map((bar, index) => (
                    <div key={bar + index} className="grid grid-cols-[96px_1fr] items-center gap-3">
                      <span className="text-xs text-muted-foreground">
                        Day {index + 1}
                      </span>
                      <div className="h-2 rounded-full bg-white/8">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-accent to-accent-secondary"
                          style={{ width: `${bar}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {panelItems.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.5rem] border border-white/8 bg-[#0b1428]/80 p-5"
                  >
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className={`mt-3 text-2xl font-semibold ${item.tone}`}>{item.value}</p>
                  </div>
                ))}
                <div className="rounded-[1.5rem] border border-accent-secondary/20 bg-gradient-to-br from-accent-soft to-white/6 p-5">
                  <p className="text-sm text-muted-foreground">Member experience</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    Online book borrowing system with reservation-first discovery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
