"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type QuickActionCardProps = {
  title: string;
  description: string;
};

export function QuickActionCard({ title, description }: QuickActionCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="cursor-pointer border-border/60 bg-gradient-to-br from-card to-card/70 hover:border-cyan-300/40">
        <CardContent className="space-y-2 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">{title}</p>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </div>
          <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
