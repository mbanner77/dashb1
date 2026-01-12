"use client";

import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "warning" | "error" | "info";
}

export function Badge({ children, variant = "default" }: BadgeProps): JSX.Element {
  const variants: Record<string, string> = {
    default: "bg-zinc-800 text-zinc-300 border-zinc-700",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    error: "bg-red-500/10 text-red-400 border-red-500/20",
    info: "bg-blue-500/10 text-blue-400 border-blue-500/20"
  };

  const inlineStyles: Record<
    string,
    { backgroundColor: string; color: string; borderColor: string }
  > = {
    default: {
      backgroundColor: "#27272a",
      color: "#d4d4d8",
      borderColor: "#3f3f46"
    },
    success: {
      backgroundColor: "#022c22",
      color: "#22c55e",
      borderColor: "#14532d"
    },
    warning: {
      backgroundColor: "#451a03",
      color: "#f59e0b",
      borderColor: "#854d0e"
    },
    error: {
      backgroundColor: "#450a0a",
      color: "#ef4444",
      borderColor: "#7f1d1d"
    },
    info: {
      backgroundColor: "#0b1120",
      color: "#3b82f6",
      borderColor: "#1d4ed8"
    }
  };

  const style = inlineStyles[variant ?? "default"];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 10px",
        fontSize: "12px",
        fontWeight: 500,
        borderRadius: "9999px",
        borderWidth: 1,
        borderStyle: "solid",
        backgroundColor: style.backgroundColor,
        color: style.color,
        borderColor: style.borderColor
      }}
      className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full border ${variants[variant ?? "default"]}`}
    >
      {children}
    </span>
  );
}