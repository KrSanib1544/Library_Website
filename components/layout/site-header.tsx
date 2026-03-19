import Image from "next/image";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Results", href: "#results" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Portal", href: "/login" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#070b18]/72 backdrop-blur-xl">
      <div className="section-shell flex min-h-20 items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-white p-1.5 shadow-[0_10px_35px_rgba(99,103,255,0.2)]">
            <Image
              src="/Logo.jpg"
              alt="Nikhil Library logo"
              width={48}
              height={48}
              priority
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="font-display text-xl text-white">Nikhil Library</p>
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Library Management System
            </p>
          </div>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button href="/login" variant="ghost" className="hidden md:inline-flex">
            Library Login
          </Button>
          <Button href="#features" variant="secondary" className="hidden sm:inline-flex">
            Explore Features
          </Button>
          <Button href="#contact">Request a Demo</Button>
        </div>
      </div>
    </header>
  );
}
