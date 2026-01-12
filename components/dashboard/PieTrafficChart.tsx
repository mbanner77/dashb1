"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

interface TrafficDatum {
  name: string;
  value: number;
}

interface PieTrafficChartProps {
  data: TrafficDatum[];
}

const PIE_COLORS = ["#6366F1", "#22C55E", "#F97316", "#EC4899", "#EAB308"];

export function PieTrafficChart({ data }: PieTrafficChartProps): JSX.Element {
  return (
    <div
      style={{ width: "100%", height: "100%" }}
      className="w-full h-full"
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={4}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={PIE_COLORS[index % PIE_COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#09090b",
              border: "1px solid #27272a",
              borderRadius: "8px",
              fontSize: 12
            }}
            labelStyle={{ color: "#e5e7eb" }}
            formatter={(value: unknown) => [`${value}%`, "Anteil"]}
          />
          <Legend
            wrapperStyle={{ color: "#e5e7eb", fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}