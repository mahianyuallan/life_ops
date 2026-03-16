"use client";

import { HeartHandshake, Users } from "lucide-react";

import { SectionCard } from "@/components/cards/section-card";
import { StatusBadge } from "@/components/cards/status-badge";
import { RelationshipCard } from "@/components/social/relationship-card";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  keyPeople,
  reachOutThisWeek,
  relationshipReminders,
  relationshipTimeline,
} from "@/data/mock-data";

const categories = ["Family", "Friends", "Professional", "Romantic"];

export default function SocialPage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title="Social / Relationships"
        subtitle="Maintain meaningful momentum with the people who matter most to your life and growth."
      />

      <div className="rounded-2xl border border-rose-300/30 bg-gradient-to-r from-rose-500/20 to-pink-500/10 p-5">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-rose-100">
          <HeartHandshake className="h-4 w-4" />
          People to reach out to this week
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {reachOutThisWeek.map((person) => (
            <Badge key={person} variant="outline" className="border-rose-200/35 text-rose-100">
              {person}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <SectionCard title="Key People" description="Priority relationship records">
          <div className="overflow-hidden rounded-2xl border border-border/60">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Relationship Type</TableHead>
                  <TableHead>Importance</TableHead>
                  <TableHead>Last Contact</TableHead>
                  <TableHead>Follow-up Due</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {keyPeople.map((person) => (
                  <TableRow key={person.name}>
                    <TableCell className="font-medium">{person.name}</TableCell>
                    <TableCell>{person.type}</TableCell>
                    <TableCell>
                      <StatusBadge status={person.importance} />
                    </TableCell>
                    <TableCell>{person.lastContact}</TableCell>
                    <TableCell>{person.followUpDue}</TableCell>
                    <TableCell className="max-w-[220px] truncate text-muted-foreground">{person.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Reminder Cards" description="Time-sensitive follow-ups">
            <div className="space-y-3">
              {relationshipReminders.map((item) => (
                <div key={item.title} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                  <p className="text-sm font-medium">{item.title}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">{item.when}</p>
                    <StatusBadge status={item.priority} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Categories" description="Current relationship map">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge key={category} variant="outline">
                  {category}
                </Badge>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <SectionCard title="People Profiles" description="Relationship snapshots">
          <div className="grid gap-3 md:grid-cols-2">
            {keyPeople.map((person) => (
              <RelationshipCard key={person.name} {...person} />
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Follow-up Timeline" description="Recent connection activity">
          <div className="space-y-3">
            {relationshipTimeline.map((event) => (
              <div key={event.event} className="rounded-xl border border-border/60 bg-muted/20 p-3">
                <p className="text-sm font-medium">{event.event}</p>
                <p className="text-xs text-muted-foreground">{event.date}</p>
                <p className="mt-1 text-sm text-muted-foreground">{event.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-cyan-300/20 bg-cyan-400/10 p-3 text-xs text-cyan-100">
            <p className="inline-flex items-center gap-1 font-medium">
              <Users className="h-3.5 w-3.5" />
              Relationship health signal
            </p>
            <p className="mt-1 text-cyan-100/80">You are in a strong rhythm. 3 high-priority contacts are due this week.</p>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
