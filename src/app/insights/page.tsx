"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { insights, topCountries } from "@/data/mock-data";
import {
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Instagram,
  Youtube,
  Globe,
  Target,
  Zap,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const typeConfig = {
  tip: {
    icon: Lightbulb,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-800",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-800",
  },
  success: {
    icon: CheckCircle2,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
  },
  trend: {
    icon: TrendingUp,
    color: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-50 dark:bg-purple-950/30",
    border: "border-purple-200 dark:border-purple-800",
  },
};

const platformIcon = {
  instagram: <Instagram className="h-3.5 w-3.5" />,
  youtube: <Youtube className="h-3.5 w-3.5" />,
  all: <Globe className="h-3.5 w-3.5" />,
};

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Insights</h1>
        <p className="mt-1 text-muted-foreground">
          AI-powered recommendations to grow your social presence
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-t-2 border-t-emerald-500">
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/30">
              <Zap className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {insights.filter((i) => i.type === "success").length}
              </p>
              <p className="text-sm text-muted-foreground">Wins This Month</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-2 border-t-blue-500">
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/30">
              <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {insights.filter((i) => i.type === "tip").length}
              </p>
              <p className="text-sm text-muted-foreground">Action Items</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-2 border-t-amber-500">
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/30">
              <BarChart3 className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {insights.filter((i) => i.impact === "high").length}
              </p>
              <p className="text-sm text-muted-foreground">High Impact</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="instagram">Instagram</TabsTrigger>
          <TabsTrigger value="youtube">YouTube</TabsTrigger>
        </TabsList>

        {["all", "instagram", "youtube"].map((tab) => (
          <TabsContent key={tab} value={tab}>
            <div className="space-y-4">
              {insights
                .filter((i) => tab === "all" || i.platform === tab)
                .map((insight) => {
                  const config = typeConfig[insight.type];
                  const Icon = config.icon;
                  return (
                    <Card
                      key={insight.id}
                      className={cn("border-l-4", config.border)}
                    >
                      <CardContent className="flex gap-4 p-5">
                        <div
                          className={cn(
                            "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg",
                            config.bg
                          )}
                        >
                          <Icon className={cn("h-5 w-5", config.color)} />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-semibold">{insight.title}</h3>
                            <Badge
                              variant={
                                insight.platform === "instagram"
                                  ? "instagram"
                                  : insight.platform === "youtube"
                                  ? "youtube"
                                  : "secondary"
                              }
                              className="flex items-center gap-1"
                            >
                              {platformIcon[insight.platform]}
                              {insight.platform === "all"
                                ? "Cross-platform"
                                : insight.platform}
                            </Badge>
                            <Badge
                              variant={
                                insight.impact === "high"
                                  ? "destructive"
                                  : insight.impact === "medium"
                                  ? "warning"
                                  : "secondary"
                              }
                            >
                              {insight.impact} impact
                            </Badge>
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                            {insight.description}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Top Audience Locations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topCountries.map((c, i) => (
              <div key={c.country} className="flex items-center gap-3">
                <span className="w-6 text-sm font-bold text-muted-foreground">
                  {i + 1}
                </span>
                <span className="w-8 text-center text-lg">{c.flag}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{c.country}</span>
                    <span className="text-muted-foreground">{c.percentage}%</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{ width: `${(c.percentage / 34) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
