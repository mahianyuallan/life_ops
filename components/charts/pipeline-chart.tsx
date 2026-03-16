"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type PipelinePoint = {
  stage: string;
  count: number;
  color: string;
};

type PipelineChartProps = {
  data: PipelinePoint[];
};

export function PipelineChart({ data }: PipelineChartProps) {
  return (
    <div className="h-[220px] w-full">
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="stage" axisLine={false} tickLine={false} stroke="#94a3b8" />
          <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" allowDecimals={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15,23,42,0.95)",
              borderColor: "rgba(148,163,184,0.3)",
              borderRadius: "12px",
            }}
          />
          <Bar dataKey="count" radius={[8, 8, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.stage} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
