"use client";

import { MetricCard } from "@/components/ui/metric-card";
import { AreaChartCard } from "@/components/charts/area-chart";
import { BarChartCard } from "@/components/charts/bar-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  overviewMetrics,
  followerGrowth,
  engagementData,
  reachData,
  topContent,
  weeklyActivity,
} from "@/data/mock-data";
import { formatNumber } from "@/lib/utils";
import {
  Users,
  Heart,
  FileText,
  Eye,
  Instagram,
  Youtube,
  ArrowUpRight,
} from "lucide-react";

const metricIcons = [
  <Users key="u" className="h-4 w-4" />,
  <Heart key="h" className="h-4 w-4" />,
  <FileText key="f" className="h-4 w-4" />,
  <Eye key="e" className="h-4 w-4" />,
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Overview of your social media performance
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewMetrics.map((metric, i) => (
          <MetricCard key={metric.label} {...metric} icon={metricIcons[i]} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AreaChartCard
          title="Follower Growth"
          data={followerGrowth}
          lines={[
            { key: "instagram", color: "#E1306C", name: "Instagram" },
            { key: "youtube", color: "#FF0000", name: "YouTube" },
          ]}
        />
        <BarChartCard
          title="Weekly Engagement"
          data={engagementData}
          bars={[
            { key: "instagram", color: "#E1306C", name: "Instagram" },
            { key: "youtube", color: "#FF0000", name: "YouTube" },
          ]}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AreaChartCard
            title="Daily Reach"
            data={reachData}
            lines={[
              { key: "instagram", color: "#E1306C", name: "Instagram" },
              { key: "youtube", color: "#FF0000", name: "YouTube" },
            ]}
            height={250}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weeklyActivity.map((day) => (
                <div key={day.day} className="flex items-center justify-between">
                  <span className="w-10 text-sm font-medium text-muted-foreground">
                    {day.day}
                  </span>
                  <div className="flex-1 px-3">
                    <div className="h-2 rounded-full bg-muted">
                      <div
                        className="h-2 rounded-full bg-primary"
                        style={{
                          width: `${(day.engagement / 8400) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-medium">
                    {formatNumber(day.engagement)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Performing Content</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topContent.map((item, i) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-accent/50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-bold text-muted-foreground">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="truncate font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.metric}: {formatNumber(item.value)}
                  </p>
                </div>
                <Badge
                  variant={
                    item.platform === "instagram" ? "instagram" : "youtube"
                  }
                  className="flex items-center gap-1"
                >
                  {item.platform === "instagram" ? (
                    <Instagram className="h-3 w-3" />
                  ) : (
                    <Youtube className="h-3 w-3" />
                  )}
                  {item.platform}
                </Badge>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
