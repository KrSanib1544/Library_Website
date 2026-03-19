import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { benefits } from "@/lib/site-data";

export function BenefitsSection() {
  return (
    <section className="py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Outcomes"
            title="Better workflows lead to better member experiences and stronger library performance."
            description="The practical value of a modern library management system shows up in the everyday experience: fewer errors, faster service, cleaner records, and more time for high-value work."
          />
          <div className="mt-8">
            <Button href="#contact">Request a Demo</Button>
          </div>
        </div>
        <div className="grid gap-4">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="glass-panel flex items-start gap-4 rounded-[1.5rem] border border-white/8 p-5"
            >
              <span className="mt-1 h-3 w-3 rounded-full bg-gradient-to-r from-accent to-accent-secondary" />
              <p className="leading-7 text-white/90">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
