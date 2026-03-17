"use client";

import { MetricCard } from "@/components/ui/metric-card";
import { AreaChartCard } from "@/components/charts/area-chart";
import { BarChartCard } from "@/components/charts/bar-chart";
import { PieChartCard } from "@/components/charts/pie-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  youtubeMetrics,
  followerGrowth,
  youtubeContentTypes,
  audienceAge,
  audienceGender,
  posts,
} from "@/data/mock-data";
import { formatNumber } from "@/lib/utils";
import {
  Users,
  Clock,
  Eye,
  Timer,
  MousePointerClick,
  DollarSign,
  ThumbsUp,
} from "lucide-react";

const icons = [
  <Users key="a" className="h-4 w-4" />,
  <Clock key="b" className="h-4 w-4" />,
  <Eye key="c" className="h-4 w-4" />,
  <Timer key="d" className="h-4 w-4" />,
  <MousePointerClick key="e" className="h-4 w-4" />,
  <DollarSign key="f" className="h-4 w-4" />,
];

const ytSubData = followerGrowth.map((d) => ({
  date: d.date,
  subscribers: d.youtube,
}));

export default function YouTubePage() {
  const ytPosts = posts.filter(
    (p) => p.platform === "youtube" && p.status === "published"
  );

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold sm:text-3xl">YouTube</h1>
          <Badge variant="youtube">Connected</Badge>
        </div>
        <p className="mt-1 text-muted-foreground">
          Detailed analytics for your YouTube channel
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {youtubeMetrics.map((metric, i) => (
          <MetricCard
            key={metric.label}
            {...metric}
            icon={icons[i]}
            platform="youtube"
            isPercentage={metric.label === "CTR"}
            valuePrefix={metric.label === "Revenue" ? "$" : ""}
            valueSuffix={metric.label === "Avg. View Duration" ? " min" : ""}
          />
        ))}
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="audience">Audience</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-6 lg:grid-cols-2">
            <AreaChartCard
              title="Subscriber Growth"
              data={ytSubData}
              lines={[
                { key: "subscribers", color: "#FF0000", name: "Subscribers" },
              ]}
            />
            <PieChartCard title="Content Types" data={youtubeContentTypes} />
          </div>
        </TabsContent>

        <TabsContent value="content">
          <Card>
            <CardHeader>
              <CardTitle>Recent Videos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {ytPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-center gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-accent/50"
                  >
                    <div className="flex h-12 w-20 items-center justify-center rounded-lg bg-muted">
                      <Eye className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{post.title}</p>
                      <div className="mt-1 flex gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {formatNumber(post.views)}
                        </span>
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="h-3 w-3" />
                          {formatNumber(post.likes)}
                        </span>
                        <span>
                          {formatNumber(post.comments)} comments
                        </span>
                      </div>
                    </div>
                    <Badge variant="secondary">{post.engagementRate}% ER</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audience">
          <div className="grid gap-6 lg:grid-cols-2">
            <PieChartCard title="Gender Distribution" data={audienceGender} />
            <BarChartCard
              title="Age Distribution"
              data={audienceAge.map((a) => ({
                ageGroup: a.ageGroup,
                percentage: a.percentage,
              }))}
              bars={[
                { key: "percentage", color: "#FF0000", name: "Percentage" },
              ]}
              xKey="ageGroup"
              height={280}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
