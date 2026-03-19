import { Button } from "@/components/ui/button";

export default function DemoRequestSuccessPage() {
  return (
    <main className="section-shell flex min-h-screen items-center py-16">
      <div className="glass-panel mx-auto max-w-3xl rounded-[2rem] border border-white/10 p-8 text-center md:p-12">
        <span className="inline-flex rounded-full border border-accent-secondary/20 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-accent-secondary">
          Request received
        </span>
        <h1 className="mt-5 font-display text-4xl leading-tight text-white md:text-5xl">
          Your demo request has been sent successfully.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          Thanks for reaching out to Nikhil Library. Your inquiry has been delivered through
          FormSubmit, and the team can follow up to discuss demos, onboarding, and private
          portal requirements.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button href="/">Back to Homepage</Button>
          <Button href="/login" variant="secondary">
            Visit Library Portal
          </Button>
        </div>
      </div>
    </main>
  );
}
