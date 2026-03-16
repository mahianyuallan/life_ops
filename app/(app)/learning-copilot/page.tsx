"use client";

import { Target } from "lucide-react";

import { MetricCard } from "@/components/cards/metric-card";
import { SectionCard } from "@/components/cards/section-card";
import { StudyRoadmapCard } from "@/components/learning/study-roadmap-card";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  courseProgress,
  learningObjective,
  learningQueue,
  recommendedTopics,
  skillGaps,
  studyPlanner,
  weeklyRoadmap,
  whatNext,
} from "@/data/mock-data";

export default function LearningCopilotPage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title="Learning Copilot"
        subtitle="Stay on the shortest path to high-signal execution and role readiness."
      />

      <div className="rounded-2xl border border-cyan-300/30 bg-gradient-to-r from-cyan-500/20 to-teal-500/10 p-5">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-cyan-100">
          <Target className="h-4 w-4" />
          Main objective
        </p>
        <p className="mt-2 text-xl font-semibold">Goal: {learningObjective}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Weekly Focus Hours" value="13.5h" delta="Target 15h" trend="up" />
        <MetricCard label="Roadmap Completion" value="68%" delta="+9% this week" trend="up" />
        <MetricCard label="Project Milestones" value="7" delta="2 due this week" trend="neutral" />
        <MetricCard label="Interview Readiness" value="74%" delta="Steady growth" trend="up" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <SectionCard title="Skill Gaps" description="Highest leverage skills for your target role">
          <div className="space-y-4">
            {skillGaps.map((item) => (
              <div key={item.skill} className="space-y-2 rounded-xl border border-border/60 bg-muted/20 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{item.skill}</p>
                  <Badge variant={item.priority === "High" ? "danger" : "warning"}>{item.priority}</Badge>
                </div>
                <Progress value={item.progress} />
                <p className="text-xs text-muted-foreground">{item.progress}% confidence</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Study Planner" description="Daily cadence">
          <div className="space-y-3">
            {studyPlanner.map((slot) => (
              <div key={slot.slot} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                <p className="text-xs text-cyan-300">{slot.slot}</p>
                <p className="text-sm">{slot.task}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <SectionCard title="Weekly Learning Roadmap" description="Structured progression by day">
          <div className="grid gap-3 sm:grid-cols-2">
            {weeklyRoadmap.map((item) => (
              <StudyRoadmapCard key={item.day} {...item} />
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Learning Queue" description="Execution backlog">
          <div className="space-y-2">
            {learningQueue.map((item) => (
              <div key={item} className="rounded-xl border border-border/60 bg-muted/20 p-3 text-sm">
                {item}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <SectionCard title="Recommended Topics" description="Focus areas">
          <div className="flex flex-wrap gap-2">
            {recommendedTopics.map((topic) => (
              <Badge key={topic} variant="outline">
                {topic}
              </Badge>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Course Progress" description="Current active programs" className="xl:col-span-2">
          <div className="grid gap-3 md:grid-cols-2">
            {courseProgress.map((course) => (
              <div key={course.title} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                <p className="text-sm font-medium">{course.title}</p>
                <p className="text-xs text-muted-foreground">{course.provider}</p>
                <Progress value={course.progress} className="mt-3" />
                <p className="mt-1 text-xs text-muted-foreground">{course.progress}% completed</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="What to learn next" description="High-impact sequence for the next milestone">
        <div className="grid gap-3 md:grid-cols-3">
          {whatNext.map((item, index) => (
            <div key={item} className="rounded-xl border border-border/60 bg-muted/20 p-4">
              <p className="text-xs text-cyan-300">Step {index + 1}</p>
              <p className="mt-1 text-sm">{item}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
