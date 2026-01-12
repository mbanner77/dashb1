"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

interface DataPoint {
  date: string;
  revenue: number;
  sessions: number;
  conversions: number;
}

interface LineRevenueChartProps {
  data: DataPoint[];
}

export function LineRevenueChart({ data }: LineRevenueChartProps): JSX.Element {
  const formatCurrency = (value: number): string =>
    value.toLocaleString("de-DE", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0
    });

  return (
    <div
      style={{ width: "100%", height: "100%" }}
      className="w-full h-full"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="date"
            tick={{ fill: "#a1a1aa", fontSize: 11 }}
          />
          <YAxis
            tick={{ fill: "#a1a1aa", fontSize: 11 }}
            tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#09090b",
              border: "1px solid #27272a",
              borderRadius: "8px",
              fontSize: 12
            }}
            labelStyle={{ color: "#e5e7eb" }}
            formatter={(value: unknown) => [
              formatCurrency(value as number),
              "Umsatz"
            ]}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ r: 3, strokeWidth: 1, stroke: "#eef2ff" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}