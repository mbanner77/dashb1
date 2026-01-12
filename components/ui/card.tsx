"use client";

import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({
  children,
  className = "",
  hover = false,
  onClick
}: CardProps): JSX.Element {
  return (
    <div
      onClick={onClick}
      style={{
        backgroundColor: "#18181b",
        borderRadius: "16px",
        border: "1px solid #27272a",
        padding: "24px",
        cursor: onClick ? "pointer" : "default"
      }}
      className={`bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 ${
        hover ? "hover:border-zinc-700 hover:shadow-xl cursor-pointer" : ""
      } transition-all duration-300 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}): JSX.Element {
  return (
    <div
      style={{ marginBottom: "16px" }}
      className={`mb-4 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}): JSX.Element {
  return (
    <h3
      style={{ fontSize: "18px", fontWeight: 600, color: "#ffffff" }}
      className={`text-lg font-semibold text-zinc-100 ${className ?? ""}`}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}): JSX.Element {
  return (
    <p
      style={{ fontSize: "14px", color: "#a1a1aa", marginTop: "4px" }}
      className={`text-sm text-zinc-400 mt-1 ${className ?? ""}`}
    >
      {children}
    </p>
  );
}

export function CardContent({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}): JSX.Element {
  return <div className={className ?? ""}>{children}</div>;
}

export function CardFooter({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}): JSX.Element {
  return (
    <div
      style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid #27272a" }}
      className={`mt-4 pt-4 border-t border-zinc-800 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}