import { Badge } from "@/components/ui/badge";

const statusMap: Record<string, { label: string; variant: "muted" | "success" | "warning" | "danger" | "default" | "outline" }> = {
  Applied: { label: "Applied", variant: "muted" },
  OA: { label: "OA", variant: "default" },
  Interview: { label: "Interview", variant: "success" },
  Rejected: { label: "Rejected", variant: "danger" },
  Offer: { label: "Offer", variant: "success" },
  Ghosted: { label: "Ghosted", variant: "warning" },
  Pending: { label: "Pending", variant: "warning" },
  High: { label: "High", variant: "danger" },
  Medium: { label: "Medium", variant: "warning" },
  Low: { label: "Low", variant: "muted" },
  Remote: { label: "Remote", variant: "success" },
  Hybrid: { label: "Hybrid", variant: "outline" },
  Connected: { label: "Connected", variant: "success" },
  Active: { label: "Active", variant: "success" },
  Mock: { label: "Mock", variant: "warning" },
  Review: { label: "Review", variant: "warning" },
};

type StatusBadgeProps = {
  status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const style = statusMap[status] ?? { label: status, variant: "outline" as const };
  return <Badge variant={style.variant}>{style.label}</Badge>;
}
