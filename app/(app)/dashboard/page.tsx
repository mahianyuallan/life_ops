"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Sparkles } from "lucide-react";

import { ChartCard } from "@/components/cards/chart-card";
import { MetricCard } from "@/components/cards/metric-card";
import { QuickActionCard } from "@/components/cards/quick-action-card";
import { SectionCard } from "@/components/cards/section-card";
import { TimelineList } from "@/components/cards/timeline-list";
import { FinancialTrendChart } from "@/components/charts/financial-trend-chart";
import { PipelineChart } from "@/components/charts/pipeline-chart";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  currentUser,
  dashboardMetrics,
  financeTrend,
  jobsPipeline,
  lifeOpsIntelligence,
  quickActions,
  recentActivity,
  todaysPriorities,
  upcomingReminders,
} from "@/data/mock-data";
import { formatDate } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title={`Welcome back, ${currentUser.name}`}
        subtitle="Your personal operating system is synced and ready for high-leverage execution."
        action={
          <Button className="gap-2">
            Open Command Center
            <ArrowRight className="h-4 w-4" />
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dashboardMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, duration: 0.35 }}
          >
            <MetricCard {...metric} />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
        <ChartCard
          title="Financial Trajectory"
          description="Income and savings momentum over the past six months"
          footer={<p className="text-xs text-muted-foreground">Goal pace is healthy. Projected to cross $6,000 monthly by August.</p>}
        >
          <FinancialTrendChart data={financeTrend} />
        </ChartCard>

        <SectionCard
          title="LifeOps Intelligence"
          description="AI-curated strategy insights from your activity"
          action={<Badge variant="default">Live</Badge>}
        >
          <div className="space-y-3">
            {lifeOpsIntelligence.map((insight) => (
              <div key={insight} className="rounded-xl border border-border/60 bg-muted/25 p-3">
                <p className="text-sm text-muted-foreground">{insight}</p>
              </div>
            ))}
            <Button variant="secondary" className="w-full gap-2">
              <Bot className="h-4 w-4" />
              Ask LifeOps Intelligence
            </Button>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr_1fr]">
        <SectionCard title="Jobs Pipeline" description="Current funnel health and stage distribution">
          <PipelineChart data={jobsPipeline} />
        </SectionCard>

        <SectionCard title="Today's Priorities" description="High-impact tasks for Monday">
          <div className="space-y-3">
            {todaysPriorities.map((item) => (
              <div key={item.title} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.due} . {item.tag}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Upcoming Reminders" description="Next critical events">
          <div className="space-y-3">
            {upcomingReminders.map((reminder) => (
              <div key={reminder.title} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                <p className="text-sm font-medium">{reminder.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{formatDate(reminder.date)}</p>
                <p className="mt-2 text-xs text-cyan-300">{reminder.detail}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <SectionCard title="Recent Activity" description="Everything that changed in your operating system">
          <TimelineList items={recentActivity} />
        </SectionCard>

        <SectionCard title="Quick Actions" description="One-click actions to keep momentum high">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {quickActions.map((action) => (
              <QuickActionCard key={action.title} title={action.title} description={action.description} />
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="rounded-2xl border border-border/60 bg-gradient-to-r from-cyan-400/15 to-teal-400/10 p-4 text-sm text-cyan-50">
        <p className="inline-flex items-center gap-2 font-medium">
          <Sparkles className="h-4 w-4" />
          Performance note
        </p>
        <p className="mt-2 text-cyan-100/85">
          Mondays are your highest-output day. Keep your first deep-work block protected and reserve meetings for late afternoon.
        </p>
      </div>
    </div>
  );
}
