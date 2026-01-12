"use client";

import { ReactNode } from "react";

interface ChartCardProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function ChartCard({
  title,
  description,
  children
}: ChartCardProps): JSX.Element {
  return (
    <div
      style={{
        borderRadius: "16px",
        backgroundColor: "#18181b",
        border: "1px solid #27272a",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        minHeight: "260px"
      }}
      className="rounded-xl bg-zinc-900/60 border border-zinc-800 p-4 md:p-5 shadow-sm flex flex-col"
    >
      <div
        style={{ marginBottom: "16px" }}
        className="mb-4"
      >
        <h2
          style={{ fontSize: "14px", fontWeight: 600, color: "#ffffff" }}
          className="text-sm font-semibold text-white"
        >
          {title}
        </h2>
        {description && (
          <p
            style={{
              fontSize: "12px",
              color: "#a1a1aa",
              marginTop: "4px"
            }}
            className="text-xs text-zinc-400 mt-1"
          >
            {description}
          </p>
        )}
      </div>
      <div
        style={{ flex: 1, minHeight: "220px" }}
        className="flex-1 min-h-[220px]"
      >
        {children}
      </div>
    </div>
  );
}