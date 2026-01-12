"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

interface CategoryDatum {
  category: string;
  revenue: number;
}

interface BarCategoryChartProps {
  data: CategoryDatum[];
}

export function BarCategoryChart({ data }: BarCategoryChartProps): JSX.Element {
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
        <BarChart
          data={data}
          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis
            dataKey="category"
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
          <Bar dataKey="revenue" fill="#22c55e" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}