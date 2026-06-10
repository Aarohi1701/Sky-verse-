"use client";

import { ReactNode } from "react";

interface CyberButtonProps {
  children: ReactNode;
  variant?: "primary" | "ghost" | "danger" | "aurora";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const variants = {
  primary:
    "bg-gradient-to-r from-cyan to-cyan/80 text-space-black font-bold hover:shadow-lg hover:shadow-cyan/30 active:scale-95",
  ghost:
    "bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-cyan/30",
  danger:
    "bg-gradient-to-r from-red-500 to-red-600 text-white font-bold hover:shadow-lg hover:shadow-red-500/30",
  aurora:
    "bg-gradient-to-r from-aurora to-cyan text-space-black font-bold hover:shadow-lg hover:shadow-aurora/30 active:scale-95",
};

const sizes = {
  sm: "px-4 py-2 text-xs rounded-lg",
  md: "px-6 py-2.5 text-sm rounded-xl",
  lg: "px-8 py-3.5 text-base rounded-xl",
};

export function CyberButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled = false,
}: CyberButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 ${variants[variant]} ${sizes[size]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
}
