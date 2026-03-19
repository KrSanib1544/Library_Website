import { Button } from "@/components/ui/button";
import { PortalSetupForm } from "@/components/forms/portal-setup-form";

const portalHighlights = [
  "Private member access for borrowing history, reservations, and account status",
  "Role-based dashboards for librarians, admins, and institutional teams",
  "Secure login workflows can be connected to Auth.js, Clerk, Supabase Auth, or custom backend systems",
];

export default function LoginPage() {
  return (
    <main className="section-shell py-14 md:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <section className="glass-panel rounded-[2rem] border border-white/10 p-8 md:p-10">
          <span className="inline-flex rounded-full border border-accent-secondary/20 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-accent-secondary">
            Library Portal
          </span>
          <h1 className="mt-5 font-display text-4xl leading-tight text-white md:text-5xl">
            Give every library user a private, organized sign-in experience.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            This portal page gives your website a dedicated login entry point for members,
            librarians, and administrators. Real privacy and secure personal access require a
            backend authentication system behind this screen.
          </p>
          <div className="mt-8 grid gap-4">
            {portalHighlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-[1.5rem] border border-white/8 bg-white/5 px-5 py-4"
              >
                <p className="leading-7 text-white/90">{highlight}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href="#portal-access">Request Secure Setup</Button>
            <Button href="/" variant="secondary">
              Back to Homepage
            </Button>
          </div>
        </section>

        <section
          id="portal-access"
          className="glass-panel rounded-[2rem] border border-white/10 p-8 md:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-accent-secondary">
                Secure access consultation
              </p>
              <h2 className="mt-3 font-display text-3xl text-white">Request private portal setup</h2>
            </div>
            <div className="rounded-full border border-accent-secondary/20 bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-accent-secondary">
              Backend auth required
            </div>
          </div>

          <PortalSetupForm />
        </section>
      </div>
    </main>
  );
}
