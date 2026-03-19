import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

const solutionBullets = [
  "Centralize catalog, borrowing, reservations, and member records in one dependable operating layer.",
  "Improve day-to-day visibility with real-time status tracking, inventory signals, and role-aware workflows.",
  "Adopt library automation without overwhelming staff thanks to intuitive circulation and reporting experiences.",
];

export function SolutionSection() {
  return (
    <section className="py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="glass-panel rounded-[2rem] border border-white/8 p-6 md:p-8">
          <div className="rounded-[1.75rem] border border-white/8 bg-[#0b1224]/80 p-6">
            <p className="text-sm uppercase tracking-[0.26em] text-accent-secondary">
              Centralized Control
            </p>
            <div className="mt-6 space-y-4">
              {solutionBullets.map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-start gap-3 rounded-2xl border border-white/6 bg-white/5 px-4 py-4"
                >
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-accent-secondary" />
                  <p className="text-sm leading-7 text-muted-foreground">{bullet}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="The solution"
            title="Nikhil Library turns complex library workflows into one clear digital system."
            description="From book inventory management to online library software workflows, Nikhil Library gives teams a reliable command center for daily circulation, reservations, user record management, and accurate fine calculation. The platform is built to feel structured, fast, and easy to adopt."
          />
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            Instead of juggling registers, spreadsheets, and fragmented tools, staff work
            in a centralized library management system designed to improve speed, accuracy,
            and accessibility for members from the first interaction onward.
          </p>
          <div className="mt-8">
            <Button href="#contact">Modernize Your Library</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
