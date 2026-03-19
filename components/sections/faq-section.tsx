import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/lib/site-data";

export function FaqSection() {
  return (
    <section id="faq" className="py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions libraries usually ask before choosing a new system."
          description="This section helps reduce hesitation around onboarding, scalability, staff training, data handling, and operational fit."
          centered
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="glass-panel group rounded-[1.5rem] border border-white/8 p-6"
            >
              <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                {faq.question}
              </summary>
              <p className="mt-4 leading-7 text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
