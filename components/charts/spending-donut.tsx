"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

type SpendingDatum = {
  name: string;
  value: number;
};

const colors = ["#22d3ee", "#34d399", "#38bdf8", "#a78bfa", "#f59e0b", "#fb7185", "#94a3b8"];

type SpendingDonutProps = {
  data: SpendingDatum[];
};

export function SpendingDonut({ data }: SpendingDonutProps) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={72} outerRadius={100} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15,23,42,0.95)",
              borderColor: "rgba(148,163,184,0.3)",
              borderRadius: "12px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
