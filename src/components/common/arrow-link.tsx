import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { StaticPath } from "@/data/site";
import { cn } from "@/lib/utils";

export function ArrowLink({ to, children, light = false, className }: { to: StaticPath; children: string; light?: boolean; className?: string }) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex min-h-11 items-center gap-3 border-b pb-1 text-sm font-semibold tracking-wide transition-colors",
        light ? "border-primary-foreground/40 text-primary-foreground hover:border-sun hover:text-sun" : "border-forest/25 text-forest hover:border-primary hover:text-primary",
        className,
      )}
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
    </Link>
  );
}
