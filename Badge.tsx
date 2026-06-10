"use client";

import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "cyan" | "aurora" | "purple" | "gold" | "danger";
  pulse?: boolean;
  className?: string;
}

const badgeVariants = {
  cyan: "bg-cyan/10 text-cyan border-cyan/20",
  aurora: "bg-aurora/10 text-aurora border-aurora/20",
  purple: "bg-purple/10 text-purple border-purple/20",
  gold: "bg-gold/10 text-gold border-gold/20",
  danger: "bg-red-500/10 text-red-400 border-red-500/20",
};

export function Badge({
  children,
  variant = "cyan",
  pulse = false,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${badgeVariants[variant]} ${className}`}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
            variant === "cyan" ? "bg-cyan" :
            variant === "aurora" ? "bg-aurora" :
            variant === "purple" ? "bg-purple" :
            variant === "gold" ? "bg-gold" :
            "bg-red-400"
          }`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${
            variant === "cyan" ? "bg-cyan" :
            variant === "aurora" ? "bg-aurora" :
            variant === "purple" ? "bg-purple" :
            variant === "gold" ? "bg-gold" :
            "bg-red-400"
          }`} />
        </span>
      )}
      {children}
    </span>
  );
}
