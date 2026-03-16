import { FileText } from "lucide-react";

import { Card, CardContent } from "../ui/card";

type SourceCardProps = {
  title: string;
  snippet: string;
};

export function SourceCard({ title, snippet }: SourceCardProps) {
  return (
    <Card className="border-border/60 bg-card/60">
      <CardContent className="space-y-2 p-4">
        <p className="inline-flex items-center gap-2 text-sm font-medium">
          <FileText className="h-4 w-4 text-cyan-300" />
          {title}
        </p>
        <p className="text-xs text-muted-foreground">{snippet}</p>
      </CardContent>
    </Card>
  );
}
