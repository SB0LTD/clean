"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "navy" | "success" | "popular";
  className?: string;
}

export function Badge({ children, variant = "gold", className = "" }: BadgeProps) {
  const styles = {
    gold: "bg-gold/10 text-gold border border-gold/30",
    navy: "bg-navy/10 text-navy border border-navy/20",
    success: "bg-success/10 text-success border border-success/30",
    popular: "bg-gold text-navy-dark font-bold shimmer",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
