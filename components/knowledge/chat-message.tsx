import { cn } from "@/lib/utils";

type ChatMessageProps = {
  role: "assistant" | "user";
  content: string;
  timestamp: string;
};

export function ChatMessage({ role, content, timestamp }: ChatMessageProps) {
  const isAssistant = role === "assistant";

  return (
    <div className={cn("flex", isAssistant ? "justify-start" : "justify-end")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
          isAssistant
            ? "border border-border/60 bg-muted/30 text-foreground"
            : "bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950"
        )}
      >
        <p>{content}</p>
        <p className={cn("mt-2 text-[11px]", isAssistant ? "text-muted-foreground" : "text-slate-800/80")}>{timestamp}</p>
      </div>
    </div>
  );
}
