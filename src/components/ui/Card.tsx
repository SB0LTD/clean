"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  highlight?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = "", hover = true, highlight = false, onClick }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className={`
        relative rounded-2xl bg-white p-6
        border ${highlight ? "border-gold shadow-xl shadow-gold/10" : "border-gray-100 shadow-md"}
        ${hover ? "card-hover" : ""}
        ${onClick ? "cursor-pointer" : ""}
        ${className}
      `}
    >
      {highlight && (
        <div className="absolute -top-px left-4 right-4 h-1 bg-gradient-gold rounded-full" />
      )}
      {children}
    </motion.div>
  );
}
