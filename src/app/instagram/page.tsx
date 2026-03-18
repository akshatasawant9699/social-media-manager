"use client";

import { MetricCard } from "@/components/ui/metric-card";
import { AreaChartCard } from "@/components/charts/area-chart";
import { BarChartCard } from "@/components/charts/bar-chart";
import { PieChartCard } from "@/components/charts/pie-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  instagramMetrics,
  followerGrowth,
  instagramPostTypes,
  hashtagPerformance,
  audienceAge,
  audienceGender,
  posts,
} from "@/data/mock-data";
import { formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Users,
  TrendingUp,
  Eye,
  UserPlus,
  BookMarked,
  Play,
  Hash,
  Instagram as InstagramIcon,
  Link,
} from "lucide-react";

const icons = [
  <Users key="a" className="h-4 w-4" />,
  <TrendingUp key="b" className="h-4 w-4" />,
  <Eye key="c" className="h-4 w-4" />,
  <UserPlus key="d" className="h-4 w-4" />,
  <Play key="e" className="h-4 w-4" />,
  <BookMarked key="f" className="h-4 w-4" />,
];

const igFollowerData = followerGrowth.map((d) => ({
  date: d.date,
  followers: d.instagram,
}));

export default function InstagramPage() {
  const igPosts = posts.filter((p) => p.platform === "instagram" && p.status === "published");
  const isConnected = false;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold sm:text-3xl">Instagram</h1>
          <Badge variant={isConnected ? "instagram" : "secondary"}>
            {isConnected ? "Connected" : "Not Connected"}
          </Badge>
        </div>
        <p className="mt-1 text-muted-foreground">
          Detailed analytics for your Instagram account
        </p>
      </div>

      {!isConnected && (
        <Card className="border-instagram/30 bg-instagram/5">
          <CardContent className="flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-instagram/10">
              <InstagramIcon className="h-7 w-7 text-instagram" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">Connect Your Instagram Account</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Link your Instagram account to start tracking followers, engagement, hashtag performance, and more.
              </p>
            </div>
            <Button variant="instagram" className="flex-shrink-0">
              <Link className="mr-2 h-4 w-4" />
              Connect Instagram
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {instagramMetrics.map((metric, i) => (
          <MetricCard
            key={metric.label}
            {...metric}
            icon={icons[i]}
            platform="instagram"
            isPercentage={
              metric.label === "Engagement Rate"
            }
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
              title="Follower Growth"
              data={igFollowerData}
              lines={[
                { key: "followers", color: "#E1306C", name: "Followers" },
              ]}
            />
            <PieChartCard title="Content Mix" data={instagramPostTypes} />
          </div>
        </TabsContent>

        <TabsContent value="content">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="h-5 w-5" />
                  Top Hashtags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hashtagPerformance.map((h) => (
                    <div key={h.hashtag} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{h.hashtag}</span>
                        <span className="text-muted-foreground">
                          {formatNumber(h.reach)} reach
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div
                          className="h-2 rounded-full bg-instagram"
                          style={{
                            width: `${(h.reach / 45200) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Posts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {igPosts.map((post) => (
                    <div
                      key={post.id}
                      className="flex items-center justify-between rounded-lg border border-border p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {post.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatNumber(post.likes)} likes /{" "}
                          {formatNumber(post.comments)} comments
                        </p>
                      </div>
                      <Badge variant="secondary">
                        {post.engagementRate}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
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
                {
                  key: "percentage",
                  color: "#E1306C",
                  name: "Percentage",
                },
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
