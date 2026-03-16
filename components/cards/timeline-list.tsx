import { Circle } from "lucide-react";

type TimelineItem = {
  title: string;
  context: string;
  time: string;
};

type TimelineListProps = {
  items: TimelineItem[];
};

export function TimelineList({ items }: TimelineListProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={`${item.title}-${item.time}`} className="flex gap-3">
          <Circle className="mt-1 h-3 w-3 fill-cyan-300 text-cyan-300" />
          <div>
            <p className="text-sm font-medium">{item.title}</p>
            <p className="text-xs text-muted-foreground">{item.context}</p>
            <p className="mt-1 text-xs text-muted-foreground/80">{item.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
