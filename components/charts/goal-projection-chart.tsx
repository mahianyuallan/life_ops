"use client";

import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type ProjectionPoint = {
  month: string;
  projected: number;
  goal: number;
};

type GoalProjectionChartProps = {
  data: ProjectionPoint[];
};

export function GoalProjectionChart({ data }: GoalProjectionChartProps) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} stroke="#94a3b8" />
          <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15,23,42,0.95)",
              borderColor: "rgba(148,163,184,0.3)",
              borderRadius: "12px",
            }}
          />
          <ReferenceLine y={6000} stroke="#34d399" strokeDasharray="6 6" />
          <Line type="monotone" dataKey="projected" stroke="#22d3ee" strokeWidth={3} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
