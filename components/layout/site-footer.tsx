import { Button } from "@/components/ui/button";

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
  { label: "Portal", href: "/login" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8">
      <div className="section-shell py-12">
        <div className="glass-panel rounded-[2rem] border border-white/8 px-6 py-8 md:px-10">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-2xl text-white md:text-3xl">
                Nikhil Library helps institutions run calmer, faster, and more organized
                digital library operations.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                Built for schools, colleges, institutions, and public libraries that want
                dependable library automation, cleaner records, and stronger member service.
              </p>
            </div>
            <Button href="#contact">Modernize Your Library</Button>
          </div>
          <div className="mt-8 flex flex-col gap-5 border-t border-white/8 pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-white">Nikhil Library</p>
              <p>Modern library management system software for efficient library teams.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              {footerLinks.map((item) => (
                <a key={item.label} href={item.href} className="hover:text-white">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
