import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "accent" | "cyan" | "success";
  size?: "sm" | "md";
  dot?: boolean;
}

export function Badge({
  children,
  className,
  variant = "default",
  size = "sm",
  dot = false,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-card border-border text-foreground/80 hover:border-accent-primary/30",
    outline: "border-border text-foreground/70 bg-transparent",
    accent: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400 dark:text-indigo-300",
    cyan: "bg-cyan-500/10 border-cyan-500/20 text-cyan-500 dark:text-cyan-300",
    success: "bg-emerald-500/10 border-emerald-500/20 text-emerald-500 dark:text-emerald-400",
  };

  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-xs font-mono",
    md: "px-3 py-1 text-xs font-mono",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
      )}
      {children}
    </span>
  );
}
