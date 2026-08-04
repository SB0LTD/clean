"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";

type ButtonVariant = "gold" | "navy" | "outline" | "ghost" | "white";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pulse?: boolean;
  icon?: React.ReactNode;
  loading?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  gold: "bg-gold text-navy-dark font-bold hover:bg-gold-light shadow-lg shadow-gold/20",
  navy: "bg-navy text-white font-semibold hover:bg-navy-light border border-gold/20",
  outline: "border-2 border-gold text-gold font-semibold hover:bg-gold/10",
  ghost: "text-gold hover:bg-gold/10 font-medium",
  white: "bg-white text-navy font-semibold hover:bg-cream shadow-lg",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-base rounded-xl",
  lg: "px-8 py-4 text-lg rounded-xl",
  xl: "px-10 py-5 text-xl rounded-2xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "gold", size = "md", pulse, icon, loading, children, className = "", ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`
          inline-flex items-center justify-center gap-2 
          transition-colors duration-200 cursor-pointer
          disabled:opacity-50 disabled:cursor-not-allowed
          ${variants[variant]} ${sizes[size]} 
          ${pulse ? "pulse-glow" : ""} 
          ${className}
        `}
        disabled={loading || props.disabled}
        {...(props as any)}
      >
        {loading ? (
          <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : icon ? (
          <span className="shrink-0">{icon}</span>
        ) : null}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
