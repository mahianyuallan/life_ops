"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type FinancialTrendPoint = {
  month: string;
  income: number;
  savings: number;
  expenses: number;
};

type FinancialTrendChartProps = {
  data: FinancialTrendPoint[];
};

export function FinancialTrendChart({ data }: FinancialTrendChartProps) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="savings" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#34d399" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="#94a3b8" />
          <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15,23,42,0.95)",
              borderColor: "rgba(148,163,184,0.3)",
              borderRadius: "12px",
            }}
          />
          <Area type="monotone" dataKey="income" stroke="#22d3ee" fill="url(#income)" strokeWidth={2} />
          <Area type="monotone" dataKey="savings" stroke="#34d399" fill="url(#savings)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
