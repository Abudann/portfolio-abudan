import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "highlight" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "border border-border-default bg-subtle text-ink-secondary",
    highlight:
      "border border-accent-highlight/40 bg-accent-highlight-soft text-accent-highlight font-medium",
    outline: "border border-border-default bg-surface text-ink-muted",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 font-mono text-xs leading-tight",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
