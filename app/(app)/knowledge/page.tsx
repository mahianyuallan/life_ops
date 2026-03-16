"use client";

import { Send, Sparkles } from "lucide-react";

import { SectionCard } from "@/components/cards/section-card";
import { ChatMessage } from "@/components/knowledge/chat-message";
import { SourceCard } from "@/components/knowledge/source-card";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  chatMessages,
  favoriteKnowledge,
  knowledgeSources,
  retrievedSources,
  suggestedPrompts,
} from "@/data/mock-data";

export default function KnowledgePage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title="Knowledge"
        subtitle="Query your personal principles, books, notes, and operating frameworks with AI-guided retrieval."
      />

      <div className="grid gap-6 xl:grid-cols-[280px_1fr_320px]">
        <SectionCard title="Knowledge Sources" description="Connected to your personal memory vault">
          <div className="space-y-2">
            {knowledgeSources.map((source) => (
              <div key={source} className="rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-sm">
                {source}
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="LifeOps RAG Chat"
          description="High-context decision support"
          action={<Badge variant="success">Context loaded</Badge>}
        >
          <div className="space-y-4">
            <div className="h-[360px] space-y-3 overflow-y-auto rounded-2xl border border-border/60 bg-background/35 p-4 scrollbar-thin">
              {chatMessages.map((message) => (
                <ChatMessage key={message.id} role={message.role as "assistant" | "user"} content={message.content} timestamp={message.timestamp} />
              ))}
            </div>

            <div className="space-y-3 rounded-2xl border border-border/60 bg-muted/15 p-3">
              <p className="text-xs text-muted-foreground">Suggested prompts</p>
              <div className="flex flex-wrap gap-2">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="rounded-full border border-border/70 bg-card/70 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Input placeholder="Ask LifeOps what to do based on your knowledge system..." />
              <Button size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Retrieved Sources" description="Top citations used in the latest response">
            <div className="space-y-3">
              {retrievedSources.map((source) => (
                <SourceCard key={source.title} title={source.title} snippet={source.snippet} />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Favorites" description="Most referenced sources in your system">
            <div className="space-y-2">
              {favoriteKnowledge.map((item) => (
                <div key={item.title} className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-3 py-2">
                  <p className="text-sm">{item.title}</p>
                  <Badge variant="outline">{item.tag}</Badge>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-cyan-300/20 bg-cyan-400/10 p-3 text-xs text-cyan-100">
              <p className="inline-flex items-center gap-1 font-medium">
                <Sparkles className="h-3.5 w-3.5" />
                Retrieval quality: excellent
              </p>
              <p className="mt-1 text-cyan-100/80">Responses currently draw from 7 high-confidence sources with strong relevance scores.</p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
