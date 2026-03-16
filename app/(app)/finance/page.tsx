"use client";

import { ArrowUpRight, Wallet } from "lucide-react";

import { ChartCard } from "@/components/cards/chart-card";
import { MetricCard } from "@/components/cards/metric-card";
import { SectionCard } from "@/components/cards/section-card";
import { GoalProjectionChart } from "@/components/charts/goal-projection-chart";
import { IncomeExpenseChart } from "@/components/charts/income-expense-chart";
import { SpendingDonut } from "@/components/charts/spending-donut";
import { GoalProgressCard } from "@/components/finance/goal-progress-card";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  financeGoals,
  financeSummary,
  goalProjection,
  incomeVsExpenses,
  spendingByCategory,
  transactions,
} from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function FinancePage() {
  const goalProgress = 72;

  return (
    <div className="space-y-6">
      <PageHeading
        title="Finance"
        subtitle="Track cashflow, spending behavior, and progress toward monthly freedom targets."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {financeSummary.map((summary) => (
          <MetricCard
            key={summary.label}
            label={summary.label}
            value={summary.label === "Savings Rate" ? `${summary.value}%` : formatCurrency(summary.value as number)}
            delta={summary.detail}
            trend="up"
          />
        ))}
      </div>

      <SectionCard
        title="Progress toward $6,000/month goal"
        description="Current run-rate and projected milestone"
        action={<Badge variant="success">On Track</Badge>}
      >
        <div className="space-y-3">
          <Progress value={goalProgress} className="h-3" />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">$4,320 achieved</span>
            <span className="font-medium text-cyan-200">72%</span>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Spending by Category" description="Distribution of this month's expenses">
          <SpendingDonut data={spendingByCategory} />
        </ChartCard>
        <ChartCard title="Income vs Expenses" description="Weekly cashflow comparison">
          <IncomeExpenseChart data={incomeVsExpenses} />
        </ChartCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <ChartCard
          title="Goal Projection"
          description="Projected trajectory against your monthly income target"
          footer={<p className="text-xs text-muted-foreground">Projection assumes current contract pipeline and spending discipline remain stable.</p>}
        >
          <GoalProjectionChart data={goalProjection} />
        </ChartCard>

        <SectionCard title="Recent Transactions" description="Latest financial activity">
          <div className="space-y-3">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 p-3">
                <div>
                  <p className="text-sm font-medium">{tx.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {tx.category} . {tx.date}
                  </p>
                </div>
                <p className={`text-sm font-medium ${tx.amount > 0 ? "text-emerald-300" : "text-rose-300"}`}>
                  {tx.amount > 0 ? "+" : ""}
                  {formatCurrency(tx.amount)}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {financeGoals.map((goal) => (
          <GoalProgressCard key={goal.title} {...goal} />
        ))}
      </div>

      <div className="rounded-2xl border border-border/60 bg-gradient-to-r from-emerald-400/15 to-cyan-400/10 p-4">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-200">
          <Wallet className="h-4 w-4" />
          Insight
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Subscriptions and tool expenses are trending higher. Pruning two low-value tools could add {formatCurrency(90)} monthly to savings.
        </p>
        <button type="button" className="mt-3 inline-flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-200">
          Review subscriptions
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
