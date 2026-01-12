"use client";

type Trend = "up" | "down" | "neutral";

interface KpiCardProps {
  label: string;
  value: string;
  change?: string;
  trend?: Trend;
}

export function KpiCard({
  label,
  value,
  change,
  trend = "neutral"
}: KpiCardProps): JSX.Element {
  const trendColorClass =
    trend === "up"
      ? "text-emerald-400"
      : trend === "down"
      ? "text-red-400"
      : "text-zinc-400";

  const trendColorInline =
    trend === "up"
      ? "#22c55e"
      : trend === "down"
      ? "#ef4444"
      : "#a1a1aa";

  const trendSymbol = trend === "up" ? "▲" : trend === "down" ? "▼" : "●";

  return (
    <div
      style={{
        borderRadius: "16px",
        backgroundColor: "#18181b",
        border: "1px solid #27272a",
        padding: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
      }}
      className="rounded-xl bg-zinc-900/60 border border-zinc-800 p-4 md:p-5 shadow-sm"
    >
      <p
        style={{ fontSize: "13px", color: "#a1a1aa", marginBottom: "4px" }}
        className="text-sm text-zinc-400 mb-1"
      >
        {label}
      </p>
      <p
        style={{ fontSize: "24px", fontWeight: 600, color: "#ffffff", marginBottom: "8px" }}
        className="text-2xl font-semibold text-white mb-2"
      >
        {value}
      </p>
      {change && (
        <p
          style={{
            fontSize: "12px",
            fontWeight: 500,
            color: trendColorInline,
            display: "flex",
            alignItems: "center"
          }}
          className={`text-xs font-medium ${trendColorClass}`}
        >
          <span style={{ marginRight: "4px" }} className="mr-1">
            {trendSymbol}
          </span>
          {change} vs. Vortag
        </p>
      )}
    </div>
  );
}