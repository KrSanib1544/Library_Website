import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-accent text-white shadow-[0_16px_40px_rgba(99,103,255,0.35)] hover:-translate-y-0.5 hover:bg-[#7578ff]",
  secondary:
    "border border-white/12 bg-white/6 text-white hover:-translate-y-0.5 hover:border-accent-secondary/50 hover:bg-white/10",
  ghost:
    "border border-accent/30 bg-accent-soft text-accent-secondary hover:-translate-y-0.5 hover:border-accent-secondary/60 hover:text-white",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-[0.02em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b18]",
        variants[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
