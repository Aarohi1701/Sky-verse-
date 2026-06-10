"use client";

import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = "",
  glowColor = "rgba(0, 229, 255, 0.08)",
  hover = true,
  onClick,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={`glass-card p-6 transition-all duration-300 ${
        hover
          ? "hover:border-cyan/20 hover:translate-y-[-2px] cursor-pointer"
          : ""
      } ${className}`}
      style={{
        ...(hover
          ? {}
          : {}),
      }}
      onMouseEnter={(e) => {
        if (hover) {
          (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px ${glowColor}`;
        }
      }}
      onMouseLeave={(e) => {
        if (hover) {
          (e.currentTarget as HTMLElement).style.boxShadow = "none";
        }
      }}
    >
      {children}
    </div>
  );
}
