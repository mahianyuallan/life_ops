"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  value: string | number;
  delta?: string;
  trend?: "up" | "down" | "neutral";
  className?: string;
};

function useAnimatedNumber(target: number) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const duration = 900;
    const steps = 24;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return value;
}

export function MetricCard({ label, value, delta, trend = "neutral", className }: MetricCardProps) {
  const numericValue = useMemo(() => {
    if (typeof value === "number") {
      return value;
    }
    const parsed = Number(value.toString().replace(/[^0-9.]/g, ""));
    return Number.isFinite(parsed) ? parsed : null;
  }, [value]);

  const animated = useAnimatedNumber(numericValue ?? 0);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <Card className={cn("bg-card/80", className)}>
        <CardContent className="space-y-3 p-5">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold tracking-tight">
            {numericValue !== null && typeof value !== "string" ? animated.toLocaleString() : value}
          </p>
          {delta ? (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {trend === "up" && <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" />}
              {trend === "down" && <ArrowDownRight className="h-3.5 w-3.5 text-rose-300" />}
              {trend === "neutral" && <Minus className="h-3.5 w-3.5" />}
              <span>{delta}</span>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </motion.div>
  );
}
