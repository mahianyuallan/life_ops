"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type IncomeExpense = {
  period: string;
  income: number;
  expenses: number;
};

type IncomeExpenseChartProps = {
  data: IncomeExpense[];
};

export function IncomeExpenseChart({ data }: IncomeExpenseChartProps) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
          <XAxis dataKey="period" axisLine={false} tickLine={false} stroke="#94a3b8" />
          <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15,23,42,0.95)",
              borderColor: "rgba(148,163,184,0.3)",
              borderRadius: "12px",
            }}
          />
          <Legend />
          <Bar dataKey="income" fill="#22d3ee" radius={[8, 8, 0, 0]} />
          <Bar dataKey="expenses" fill="#f97316" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
