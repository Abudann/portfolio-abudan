import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
} = {}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-[6px] font-medium tracking-[-0.005em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-highlight disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

  const variants = {
    primary: "bg-accent-primary text-accent-primary-fg hover:bg-accent-primary-hover",
    secondary:
      "border border-border-strong bg-surface text-ink-primary hover:border-ink-primary hover:bg-subtle/60",
    ghost: "text-ink-secondary hover:bg-subtle hover:text-ink-primary",
  };

  const sizes = {
    sm: "h-9 px-3.5 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-[15px]",
  };

  return cn(base, variants[variant], sizes[size], className);
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button ref={ref} className={buttonClasses({ variant, size, className })} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, type ButtonProps };
