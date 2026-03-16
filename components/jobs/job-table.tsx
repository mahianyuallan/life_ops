"use client";

import { CalendarDays, MapPin } from "lucide-react";

import type { JobApplication } from "@/data/mock-data";

import { StatusBadge } from "../cards/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

type JobTableProps = {
  data: JobApplication[];
  selectedId?: string;
  onSelect: (job: JobApplication) => void;
};

export function JobTable({ data, selectedId, onSelect }: JobTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Company</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Date Applied</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Salary Range</TableHead>
          <TableHead>Next Follow-up</TableHead>
          <TableHead>Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((job) => (
          <TableRow
            key={job.id}
            onClick={() => onSelect(job)}
            className={selectedId === job.id ? "bg-cyan-400/10" : "cursor-pointer"}
          >
            <TableCell>
              <p className="font-medium">{job.company}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {job.location}
              </p>
            </TableCell>
            <TableCell>{job.role}</TableCell>
            <TableCell>{job.dateApplied}</TableCell>
            <TableCell>
              <StatusBadge status={job.status} />
            </TableCell>
            <TableCell>{job.salaryRange}</TableCell>
            <TableCell>
              <span className="inline-flex items-center gap-1 text-sm">
                <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" />
                {job.nextFollowUp}
              </span>
            </TableCell>
            <TableCell className="max-w-[220px] truncate text-muted-foreground">{job.notes}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
