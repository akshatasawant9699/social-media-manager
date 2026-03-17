export interface MetricCard {
  label: string;
  value: number;
  change: number;
  platform: "instagram" | "youtube" | "all";
}

export interface Post {
  id: string;
  platform: "instagram" | "youtube";
  title: string;
  thumbnail: string;
  publishedAt: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  engagementRate: number;
  status: "published" | "scheduled" | "draft";
}

export interface ChartDataPoint {
  date: string;
  instagram: number;
  youtube: number;
}

export interface Insight {
  id: string;
  type: "tip" | "warning" | "success" | "trend";
  title: string;
  description: string;
  platform: "instagram" | "youtube" | "all";
  impact: "high" | "medium" | "low";
}

export interface AudienceData {
  ageGroup: string;
  percentage: number;
}

export interface TopContent {
  id: string;
  title: string;
  platform: "instagram" | "youtube";
  metric: string;
  value: number;
}

export const overviewMetrics: MetricCard[] = [
  { label: "Total Followers", value: 284500, change: 3.2, platform: "all" },
  { label: "Total Engagement", value: 45200, change: 5.8, platform: "all" },
  { label: "Posts This Month", value: 47, change: -2.1, platform: "all" },
  { label: "Avg. Reach", value: 128400, change: 12.4, platform: "all" },
];

export const instagramMetrics: MetricCard[] = [
  { label: "Followers", value: 182300, change: 2.8, platform: "instagram" },
  { label: "Engagement Rate", value: 4.7, change: 0.3, platform: "instagram" },
  { label: "Reach", value: 95200, change: 8.2, platform: "instagram" },
  { label: "Profile Visits", value: 12400, change: 15.6, platform: "instagram" },
  { label: "Story Views", value: 34100, change: -1.4, platform: "instagram" },
  { label: "Saves", value: 8900, change: 22.1, platform: "instagram" },
];

export const youtubeMetrics: MetricCard[] = [
  { label: "Subscribers", value: 102200, change: 4.1, platform: "youtube" },
  { label: "Watch Time (hrs)", value: 15400, change: 6.3, platform: "youtube" },
  { label: "Views", value: 342000, change: 11.5, platform: "youtube" },
  { label: "Avg. View Duration", value: 8.4, change: 1.2, platform: "youtube" },
  { label: "CTR", value: 6.8, change: 0.5, platform: "youtube" },
  { label: "Revenue", value: 2840, change: 9.7, platform: "youtube" },
];

export const followerGrowth: ChartDataPoint[] = [
  { date: "Jan", instagram: 158000, youtube: 82000 },
  { date: "Feb", instagram: 161200, youtube: 84500 },
  { date: "Mar", instagram: 164800, youtube: 87200 },
  { date: "Apr", instagram: 168100, youtube: 89800 },
  { date: "May", instagram: 170500, youtube: 92100 },
  { date: "Jun", instagram: 173200, youtube: 94600 },
  { date: "Jul", instagram: 175800, youtube: 96300 },
  { date: "Aug", instagram: 177400, youtube: 97800 },
  { date: "Sep", instagram: 178900, youtube: 99100 },
  { date: "Oct", instagram: 180200, youtube: 100400 },
  { date: "Nov", instagram: 181500, youtube: 101300 },
  { date: "Dec", instagram: 182300, youtube: 102200 },
];

export const engagementData: ChartDataPoint[] = [
  { date: "Jan", instagram: 3200, youtube: 5400 },
  { date: "Feb", instagram: 3800, youtube: 5100 },
  { date: "Mar", instagram: 4100, youtube: 6200 },
  { date: "Apr", instagram: 3600, youtube: 5800 },
  { date: "May", instagram: 4500, youtube: 7100 },
  { date: "Jun", instagram: 4200, youtube: 6500 },
  { date: "Jul", instagram: 3900, youtube: 5900 },
  { date: "Aug", instagram: 4800, youtube: 7800 },
  { date: "Sep", instagram: 5100, youtube: 8200 },
  { date: "Oct", instagram: 4600, youtube: 7400 },
  { date: "Nov", instagram: 5400, youtube: 8600 },
  { date: "Dec", instagram: 5800, youtube: 9100 },
];

export const reachData: ChartDataPoint[] = [
  { date: "Mon", instagram: 12400, youtube: 18200 },
  { date: "Tue", instagram: 15600, youtube: 21300 },
  { date: "Wed", instagram: 18200, youtube: 24100 },
  { date: "Thu", instagram: 14800, youtube: 19800 },
  { date: "Fri", instagram: 22100, youtube: 28400 },
  { date: "Sat", instagram: 28500, youtube: 35200 },
  { date: "Sun", instagram: 25400, youtube: 31800 },
];

export const posts: Post[] = [
  {
    id: "1",
    platform: "instagram",
    title: "Morning routine for productivity",
    thumbnail: "",
    publishedAt: "2026-03-15T10:30:00Z",
    likes: 4520,
    comments: 234,
    shares: 187,
    views: 28400,
    engagementRate: 5.2,
    status: "published",
  },
  {
    id: "2",
    platform: "youtube",
    title: "Complete Guide to Social Media Growth in 2026",
    thumbnail: "",
    publishedAt: "2026-03-14T14:00:00Z",
    likes: 8900,
    comments: 612,
    shares: 1450,
    views: 142000,
    engagementRate: 7.8,
    status: "published",
  },
  {
    id: "3",
    platform: "instagram",
    title: "Behind the scenes at the studio",
    thumbnail: "",
    publishedAt: "2026-03-13T09:15:00Z",
    likes: 3200,
    comments: 156,
    shares: 98,
    views: 18200,
    engagementRate: 4.1,
    status: "published",
  },
  {
    id: "4",
    platform: "youtube",
    title: "How I Edit My Videos - Full Workflow",
    thumbnail: "",
    publishedAt: "2026-03-12T16:00:00Z",
    likes: 12400,
    comments: 890,
    shares: 2100,
    views: 198000,
    engagementRate: 8.2,
    status: "published",
  },
  {
    id: "5",
    platform: "instagram",
    title: "New collection drop - Spring 2026",
    thumbnail: "",
    publishedAt: "2026-03-18T12:00:00Z",
    likes: 0,
    comments: 0,
    shares: 0,
    views: 0,
    engagementRate: 0,
    status: "scheduled",
  },
  {
    id: "6",
    platform: "youtube",
    title: "Top 10 Tools Every Creator Needs",
    thumbnail: "",
    publishedAt: "2026-03-20T15:00:00Z",
    likes: 0,
    comments: 0,
    shares: 0,
    views: 0,
    engagementRate: 0,
    status: "scheduled",
  },
  {
    id: "7",
    platform: "instagram",
    title: "Sunset timelapse from Bali",
    thumbnail: "",
    publishedAt: "2026-03-11T18:30:00Z",
    likes: 6800,
    comments: 312,
    shares: 245,
    views: 42100,
    engagementRate: 6.1,
    status: "published",
  },
  {
    id: "8",
    platform: "youtube",
    title: "Q&A - Answering Your Most Asked Questions",
    thumbnail: "",
    publishedAt: "2026-03-10T14:00:00Z",
    likes: 5600,
    comments: 1240,
    shares: 890,
    views: 87000,
    engagementRate: 9.1,
    status: "published",
  },
  {
    id: "9",
    platform: "instagram",
    title: "Minimalist desk setup tour",
    thumbnail: "",
    publishedAt: "",
    likes: 0,
    comments: 0,
    shares: 0,
    views: 0,
    engagementRate: 0,
    status: "draft",
  },
  {
    id: "10",
    platform: "youtube",
    title: "Day in My Life as a Content Creator",
    thumbnail: "",
    publishedAt: "",
    likes: 0,
    comments: 0,
    shares: 0,
    views: 0,
    engagementRate: 0,
    status: "draft",
  },
];

export const insights: Insight[] = [
  {
    id: "1",
    type: "success",
    title: "Reels are outperforming static posts",
    description:
      "Your Instagram Reels get 3.2x more reach than carousel posts. Consider increasing Reel frequency from 3 to 5 per week.",
    platform: "instagram",
    impact: "high",
  },
  {
    id: "2",
    type: "tip",
    title: "Optimal posting time detected",
    description:
      "Your audience is most active between 6-8 PM on weekdays. Posts published in this window see 42% higher engagement.",
    platform: "all",
    impact: "high",
  },
  {
    id: "3",
    type: "warning",
    title: "YouTube CTR declining",
    description:
      "Your click-through rate dropped 1.2% this month. Consider A/B testing thumbnails and making titles more compelling.",
    platform: "youtube",
    impact: "medium",
  },
  {
    id: "4",
    type: "trend",
    title: "Subscriber growth accelerating",
    description:
      "YouTube subscriber growth rate increased 18% month-over-month. Your tutorial content is driving the most subscriptions.",
    platform: "youtube",
    impact: "high",
  },
  {
    id: "5",
    type: "tip",
    title: "Hashtag strategy needs refresh",
    description:
      "Top-performing hashtags have shifted. Replace #socialmedia with #contentcreator2026 for better discovery.",
    platform: "instagram",
    impact: "medium",
  },
  {
    id: "6",
    type: "success",
    title: "Audience retention above average",
    description:
      "Your average view duration of 8.4 minutes is 35% above your niche average. Long-form content resonates with your audience.",
    platform: "youtube",
    impact: "high",
  },
  {
    id: "7",
    type: "warning",
    title: "Story completion rate dropping",
    description:
      "Only 34% of viewers watch your full story sequence. Try keeping stories under 7 slides and add interactive stickers.",
    platform: "instagram",
    impact: "low",
  },
  {
    id: "8",
    type: "trend",
    title: "Cross-platform synergy working",
    description:
      "Posts that reference your YouTube content drive 28% more profile visits. Keep cross-promoting between platforms.",
    platform: "all",
    impact: "medium",
  },
];

export const audienceAge: AudienceData[] = [
  { ageGroup: "13-17", percentage: 8 },
  { ageGroup: "18-24", percentage: 32 },
  { ageGroup: "25-34", percentage: 38 },
  { ageGroup: "35-44", percentage: 14 },
  { ageGroup: "45-54", percentage: 5 },
  { ageGroup: "55+", percentage: 3 },
];

export const audienceGender = [
  { name: "Female", value: 58, color: "#EC4899" },
  { name: "Male", value: 38, color: "#6366F1" },
  { name: "Other", value: 4, color: "#10B981" },
];

export const topCountries = [
  { country: "United States", percentage: 34, flag: "US" },
  { country: "United Kingdom", percentage: 12, flag: "GB" },
  { country: "India", percentage: 11, flag: "IN" },
  { country: "Canada", percentage: 8, flag: "CA" },
  { country: "Australia", percentage: 6, flag: "AU" },
];

export const topContent: TopContent[] = [
  { id: "1", title: "Complete Guide to Social Media Growth", platform: "youtube", metric: "Views", value: 142000 },
  { id: "2", title: "How I Edit My Videos", platform: "youtube", metric: "Engagement", value: 15390 },
  { id: "3", title: "Sunset timelapse from Bali", platform: "instagram", metric: "Likes", value: 6800 },
  { id: "4", title: "Morning routine for productivity", platform: "instagram", metric: "Saves", value: 1240 },
  { id: "5", title: "Q&A - Your Most Asked Questions", platform: "youtube", metric: "Comments", value: 1240 },
];

export const instagramPostTypes = [
  { name: "Reels", value: 45, color: "#E1306C" },
  { name: "Carousels", value: 30, color: "#F77737" },
  { name: "Single Image", value: 15, color: "#FCAF45" },
  { name: "Stories", value: 10, color: "#833AB4" },
];

export const youtubeContentTypes = [
  { name: "Tutorials", value: 40, color: "#FF0000" },
  { name: "Vlogs", value: 25, color: "#FF4444" },
  { name: "Q&A", value: 20, color: "#FF8888" },
  { name: "Shorts", value: 15, color: "#FFBBBB" },
];

export const hashtagPerformance = [
  { hashtag: "#contentcreator", reach: 45200, posts: 12 },
  { hashtag: "#socialmedia", reach: 38100, posts: 18 },
  { hashtag: "#growthhacking", reach: 32400, posts: 8 },
  { hashtag: "#digitalmarketing", reach: 28900, posts: 15 },
  { hashtag: "#creatorlife", reach: 24100, posts: 10 },
];

export const weeklyActivity = [
  { day: "Mon", posts: 2, engagement: 3400 },
  { day: "Tue", posts: 3, engagement: 4200 },
  { day: "Wed", posts: 2, engagement: 3800 },
  { day: "Thu", posts: 4, engagement: 5100 },
  { day: "Fri", posts: 3, engagement: 6200 },
  { day: "Sat", posts: 5, engagement: 8400 },
  { day: "Sun", posts: 4, engagement: 7100 },
];
