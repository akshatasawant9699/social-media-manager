# SocialPulse - Social Media Manager

A modern social media management dashboard for tracking Instagram and YouTube posts, metrics, and insights. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Dashboard Overview** - Key metrics, follower growth, engagement trends, and weekly activity at a glance
- **Instagram Analytics** - Follower growth, content mix, hashtag performance, audience demographics
- **YouTube Analytics** - Subscriber growth, watch time, CTR, revenue tracking, content breakdown
- **Post Management** - View, search, and filter all posts across platforms with status tracking
- **AI Insights** - Actionable recommendations with impact scoring and cross-platform tips
- **Settings** - Connected accounts, notification preferences, data export
- **Dark Mode** - Full light/dark theme support
- **Responsive** - Works on desktop, tablet, and mobile

## Tech Stack

- **Next.js 16** with App Router
- **React 19** + TypeScript
- **Tailwind CSS 4**
- **Recharts** for data visualization
- **Lucide React** for icons
- **date-fns** for date formatting

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

This project is Vercel-ready. Push to GitHub and import into [Vercel](https://vercel.com) for instant deployment.

```bash
npm run build   # Production build
npm run start   # Start production server
```

## Project Structure

```
src/
  app/              # Next.js App Router pages
    instagram/      # Instagram analytics
    youtube/        # YouTube analytics
    posts/          # Post management
    insights/       # AI-powered insights
    settings/       # Account settings
  components/
    charts/         # Recharts wrapper components
    layout/         # App shell, sidebar, theme
    ui/             # Reusable UI primitives
  data/             # Mock data layer
  lib/              # Utility functions
```
