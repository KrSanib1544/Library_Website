import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/site-data";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by librarians and administrators who need accuracy without extra complexity."
          description="The strongest conversion pages reduce uncertainty. These testimonials reinforce ease of use, time savings, and dependable operational control."
          centered
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              className="glass-panel rounded-[1.75rem] border border-white/8 p-6"
            >
              <p className="text-lg leading-8 text-white">“{testimonial.quote}”</p>
              <footer className="mt-6 border-t border-white/8 pt-5">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{testimonial.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
