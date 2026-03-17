"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { posts } from "@/data/mock-data";
import { formatNumber } from "@/lib/utils";
import {
  Instagram,
  Youtube,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Calendar,
  Filter,
  Search,
} from "lucide-react";
import { format, parseISO } from "date-fns";

type StatusFilter = "all" | "published" | "scheduled" | "draft";
type PlatformFilter = "all" | "instagram" | "youtube";

export default function PostsPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = posts.filter((p) => {
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    if (platformFilter !== "all" && p.platform !== platformFilter) return false;
    if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Posts</h1>
          <p className="mt-1 text-muted-foreground">
            Manage and track all your social media posts
          </p>
        </div>
        <Button>
          <Calendar className="mr-2 h-4 w-4" />
          Schedule Post
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1 rounded-lg border border-border p-1">
                <Filter className="ml-2 h-4 w-4 text-muted-foreground" />
                {(["all", "instagram", "youtube"] as PlatformFilter[]).map(
                  (pf) => (
                    <button
                      key={pf}
                      onClick={() => setPlatformFilter(pf)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        platformFilter === pf
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {pf === "all" ? "All" : pf.charAt(0).toUpperCase() + pf.slice(1)}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all" onClick={() => setStatusFilter("all")}>
            All ({posts.length})
          </TabsTrigger>
          <TabsTrigger value="published" onClick={() => setStatusFilter("published")}>
            Published ({posts.filter((p) => p.status === "published").length})
          </TabsTrigger>
          <TabsTrigger value="scheduled" onClick={() => setStatusFilter("scheduled")}>
            Scheduled ({posts.filter((p) => p.status === "scheduled").length})
          </TabsTrigger>
          <TabsTrigger value="draft" onClick={() => setStatusFilter("draft")}>
            Drafts ({posts.filter((p) => p.status === "draft").length})
          </TabsTrigger>
        </TabsList>

        {["all", "published", "scheduled", "draft"].map((tab) => (
          <TabsContent key={tab} value={tab}>
            <div className="space-y-3">
              {filtered.length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-12">
                    <Search className="h-12 w-12 text-muted-foreground/40" />
                    <p className="mt-4 text-lg font-medium text-muted-foreground">
                      No posts found
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Try adjusting your filters
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filtered.map((post) => (
                  <Card key={post.id} className="transition-shadow hover:shadow-md">
                    <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-muted">
                        {post.platform === "instagram" ? (
                          <Instagram className="h-6 w-6 text-instagram" />
                        ) : (
                          <Youtube className="h-6 w-6 text-youtube" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate font-medium">{post.title}</p>
                          <Badge
                            variant={
                              post.status === "published"
                                ? "success"
                                : post.status === "scheduled"
                                ? "warning"
                                : "secondary"
                            }
                          >
                            {post.status}
                          </Badge>
                        </div>
                        {post.publishedAt && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {format(parseISO(post.publishedAt), "MMM d, yyyy 'at' h:mm a")}
                          </p>
                        )}
                      </div>
                      {post.status === "published" && (
                        <div className="flex gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {formatNumber(post.views)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            {formatNumber(post.likes)}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-4 w-4" />
                            {formatNumber(post.comments)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Share2 className="h-4 w-4" />
                            {formatNumber(post.shares)}
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
