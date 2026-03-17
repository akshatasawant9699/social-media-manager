"use client";

import { Card, CardContent } from "./card";
import { formatNumber, formatPercent, cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: number;
  change: number;
  icon?: React.ReactNode;
  platform?: "instagram" | "youtube" | "all";
  valuePrefix?: string;
  valueSuffix?: string;
  isPercentage?: boolean;
}

export function MetricCard({
  label,
  value,
  change,
  icon,
  platform = "all",
  valuePrefix = "",
  valueSuffix = "",
  isPercentage = false,
}: MetricCardProps) {
  const isPositive = change >= 0;

  const platformAccent =
    platform === "instagram"
      ? "border-t-instagram"
      : platform === "youtube"
      ? "border-t-youtube"
      : "border-t-primary";

  return (
    <Card className={cn("border-t-2", platformAccent)}>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          {icon && (
            <div className="text-muted-foreground">{icon}</div>
          )}
        </div>
        <div className="mt-2 flex items-end gap-2">
          <p className="text-2xl font-bold">
            {valuePrefix}
            {isPercentage ? `${value}%` : formatNumber(value)}
            {valueSuffix}
          </p>
          <div
            className={cn(
              "flex items-center gap-0.5 text-xs font-medium",
              isPositive ? "text-emerald-600" : "text-red-500"
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {formatPercent(change)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
