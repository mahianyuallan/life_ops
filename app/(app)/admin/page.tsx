"use client";

import { CalendarClock, Inbox, Plus } from "lucide-react";

import { SectionCard } from "@/components/cards/section-card";
import { StatusBadge } from "@/components/cards/status-badge";
import { AdminTaskCard } from "@/components/admin/admin-task-card";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  adminTasks,
  appointments,
  bills,
  documents,
  priorityInbox,
  subscriptions,
  upcomingDeadlines,
} from "@/data/mock-data";

export default function AdminPage() {
  const reminders = [
    "Send tax documents to accountant",
    "Review apartment lease addendum",
    "Upload updated CV to portfolio drive",
  ];

  return (
    <div className="space-y-6">
      <PageHeading
        title="Admin"
        subtitle="Centralized life administration for deadlines, paperwork, subscriptions, and priority logistics."
      />

      <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <SectionCard title="Tasks" description="High-priority personal operations tasks">
          <div className="grid gap-3 sm:grid-cols-2">
            {adminTasks.map((task) => (
              <AdminTaskCard key={task.task} {...task} />
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Quick Add Task"
          description="Capture before context-switching"
          action={
            <Button size="sm" className="gap-1">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          }
        >
          <div className="space-y-3">
            <Input placeholder="Task title" />
            <Input placeholder="Due date" />
            <Textarea placeholder="Context or notes" />
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr_1fr]">
        <SectionCard title="Priority Inbox" description="Must-handle items this week">
          <div className="space-y-3">
            {priorityInbox.map((item) => (
              <div key={item} className="rounded-xl border border-border/60 bg-muted/20 p-3 text-sm">
                {item}
              </div>
            ))}
          </div>
          <p className="mt-4 inline-flex items-center gap-1 text-xs text-cyan-300">
            <Inbox className="h-3.5 w-3.5" />
            Inbox triage is active
          </p>
        </SectionCard>

        <SectionCard title="Bills" description="Upcoming payments">
          <div className="space-y-2">
            {bills.map((bill) => (
              <div key={bill.name} className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-3 py-2">
                <div>
                  <p className="text-sm">{bill.name}</p>
                  <p className="text-xs text-muted-foreground">Due {bill.due}</p>
                </div>
                <p className="text-sm font-medium">${bill.amount}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Upcoming Deadlines" description="Critical personal admin dates">
          <div className="space-y-2">
            {upcomingDeadlines.map((deadline) => (
              <div key={deadline.item} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                <p className="text-sm">{deadline.item}</p>
                <p className="text-xs text-muted-foreground">{deadline.due}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 inline-flex items-center gap-1 text-xs text-amber-200">
            <CalendarClock className="h-3.5 w-3.5" />
            Two high-priority deadlines this week
          </p>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-4">
        <SectionCard title="Documents" description="Core records inventory">
          <div className="flex flex-wrap gap-2">
            {documents.map((document) => (
              <Badge key={document} variant="outline">
                {document}
              </Badge>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Appointments" description="Scheduled commitments">
          <div className="space-y-2">
            {appointments.map((appointment) => (
              <div key={appointment.title} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                <p className="text-sm font-medium">{appointment.title}</p>
                <p className="text-xs text-muted-foreground">{appointment.date}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Reminders" description="Small but important items">
          <div className="space-y-2">
            {reminders.map((reminder) => (
              <div key={reminder} className="rounded-xl border border-border/60 bg-muted/20 p-3 text-sm">
                {reminder}
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Subscriptions" description="Recurring service stack">
          <div className="space-y-2">
            {subscriptions.map((subscription) => (
              <div key={subscription.name} className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-3 py-2">
                <div>
                  <p className="text-sm">{subscription.name}</p>
                  <p className="text-xs text-muted-foreground">{subscription.amount}</p>
                </div>
                <StatusBadge status={subscription.status} />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
