/* eslint-disable react/no-unescaped-entities */

"use client";

import {
  ArrowRight,
  Bell,
  Bookmark,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  GraduationCap,
  Home,
  MapPin,
  MessageCircle,
  RefreshCw,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Star,
  UserRound,
  Users,
} from "lucide-react";
import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// ------------------------------------------------------
// Types
// ------------------------------------------------------

type Job = {
  id: number;
  title: string;
  company: string;
  logo: string;
  logoColor: string;
  verified?: boolean;
  location: string;
  workMode: string;
  employmentType: string;
  posted: string;
  description: string;
  skills: string[];
  match: number;
  matchLabel: string;
  matchReasons: string[];
};

type NavigationItem = {
  label: string;
  description?: string;
  icon: React.ElementType;
  count?: number;
  active?: boolean;
};

// ------------------------------------------------------
// Sample data
// ------------------------------------------------------

const navigation: NavigationItem[] = [
  {
    label: "My Workspace",
    description: "Your jobs, applications, interviews and more.",
    icon: Home,
    active: true,
  },
  {
    label: "Find Jobs",
    description: "Discover opportunities tailored to you.",
    icon: Search,
  },
  {
    label: "Applications",
    description: "Track and manage your applications.",
    icon: FileText,
    count: 12,
  },
  {
    label: "AI Matches",
    description: "Jobs that fit your skills and experience.",
    icon: Sparkles,
    count: 24,
  },
  {
    label: "Saved Jobs",
    description: "Your shortlisted opportunities.",
    icon: Bookmark,
    count: 8,
  },
  {
    label: "Messages",
    description: "Conversations with employers.",
    icon: MessageCircle,
    count: 3,
  },
  {
    label: "Profile",
    description: "Manage your profile, skills and preferences.",
    icon: UserRound,
  },
  {
    label: "Preferences",
    description: "Job alerts, visibility and more.",
    icon: Settings,
  },
];

const filters = [
  "All",
  "Product Design",
  "UX Research",
  "Remote",
  "Full-time",
  "On-site",
  "Hybrid",
];

const jobs: Job[] = [
  {
    id: 1,
    title: "Product Designer",
    company: "Paystack",
    logo: "P",
    logoColor: "bg-slate-950",
    verified: true,
    location: "Lagos, Nigeria",
    workMode: "Hybrid",
    employmentType: "Full-time",
    posted: "Posted 2 days ago",
    description:
      "Help shape the next generation of financial products for millions of Africans. Work with a high-performing team solving real problems.",
    skills: [
      "Product Design",
      "Figma",
      "Design Systems",
      "User Research",
      "+3",
    ],
    match: 92,
    matchLabel: "Excellent fit",
    matchReasons: [
      "Strong skill match",
      "Relevant experience",
      "Matches your preferences",
    ],
  },
  {
    id: 2,
    title: "Senior Product Designer",
    company: "Flutterwave",
    logo: "◇",
    logoColor: "bg-amber-500",
    verified: true,
    location: "Lagos, Nigeria",
    workMode: "Remote",
    employmentType: "Full-time",
    posted: "Posted 3 days ago",
    description:
      "Join our design team to create exceptional payment experiences for businesses across Africa.",
    skills: [
      "UX Research",
      "UI Design",
      "Product Strategy",
      "Prototyping",
      "+2",
    ],
    match: 88,
    matchLabel: "Great fit",
    matchReasons: [
      "Strong skill match",
      "Relevant industry",
      "Good culture match",
    ],
  },
  {
    id: 3,
    title: "Product Designer (Fintech)",
    company: "Kuda Bank",
    logo: "K",
    logoColor: "bg-purple-800",
    verified: true,
    location: "Lagos, Nigeria",
    workMode: "On-site",
    employmentType: "Full-time",
    posted: "Posted 5 days ago",
    description:
      "Design intuitive banking experiences that make financial services simpler and more accessible.",
    skills: ["Product Design", "Mobile Design", "User Research", "Figma", "+2"],
    match: 84,
    matchLabel: "Great fit",
    matchReasons: [
      "Relevant experience",
      "Strong skill match",
      "Matches your location",
    ],
  },
  {
    id: 4,
    title: "Product Designer",
    company: "Andela",
    logo: "A",
    logoColor: "bg-slate-950",
    verified: true,
    location: "",
    workMode: "Remote",
    employmentType: "Full-time",
    posted: "Posted 1 week ago",
    description:
      "Work on global projects with top tech companies. Collaborate with world-class engineers and designers.",
    skills: [
      "Design Systems",
      "Figma",
      "Collaboration",
      "Product Strategy",
      "+2",
    ],
    match: 78,
    matchLabel: "Good fit",
    matchReasons: [
      "Skill match",
      "Global opportunity",
      "Matches your preferences",
    ],
  },
];

const applications = [
  {
    company: "Paystack",
    title: "Product Designer",
    logo: "P",
    color: "bg-slate-950",
    status: "Application submitted",
    statusColor: "bg-emerald-50 text-emerald-700",
    date: "2 days ago",
  },
  {
    company: "Moniepoint",
    title: "UX Designer",
    logo: "M",
    color: "bg-blue-600",
    status: "Under review",
    statusColor: "bg-blue-50 text-blue-700",
    date: "4 days ago",
  },
  {
    company: "Flutterwave",
    title: "Product Designer",
    logo: "F",
    color: "bg-amber-500",
    status: "Interview scheduled",
    statusColor: "bg-purple-50 text-purple-700",
    date: "1 week ago",
  },
];

const upcoming = [
  {
    title: "Interview with Paystack",
    subtitle: "Product Designer",
    date: "Thu, 16 Oct 2026 • 10:00 AM",
    icon: CalendarDays,
    color: "text-blue-600 bg-blue-50",
  },
  {
    title: "Application deadline",
    subtitle: "Senior Product Designer – Kuda Bank",
    date: "20 Oct 2026",
    icon: Bell,
    color: "text-red-500 bg-red-50",
  },
];

const resources = [
  {
    title: "How to build a standout portfolio",
    description: "Practical tips and examples",
    icon: FileText,
    color: "text-amber-600 bg-amber-50",
  },
  {
    title: "Top product design skills in 2026",
    description: "Skills employers are looking for",
    icon: GraduationCap,
    color: "text-cyan-600 bg-cyan-50",
  },
];

// ------------------------------------------------------
// Sidebar
// ------------------------------------------------------

function Sidebar() {
  return (
    <aside className="hidden w-[250px] shrink-0 lg:block">
      <nav className="space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href="#"
              className={`flex gap-3 rounded-xl px-3 py-3 transition-colors ${
                item.active
                  ? "border border-blue-100 bg-blue-50/80"
                  : "hover:bg-slate-100"
              }`}
            >
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  item.active
                    ? "bg-blue-100 text-blue-600"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-medium ${
                      item.active ? "text-blue-700" : "text-slate-700"
                    }`}
                  >
                    {item.label}
                  </span>

                  {item.count !== undefined && (
                    <span className="rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600">
                      {item.count}
                    </span>
                  )}
                </div>

                {item.description && (
                  <p className="mt-0.5 text-[10px] leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

// ------------------------------------------------------
// Header
// ------------------------------------------------------

function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-slate-100 bg-white/95 px-5 backdrop-blur sm:px-8 lg:px-12">
      <Link
        href="#"
        className="text-2xl font-extrabold tracking-tight text-blue-700"
      >
        Huppr
      </Link>

      <div className="flex items-center gap-5">
        <Button variant="ghost" size="icon" className="relative text-slate-500">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </Button>

        <Separator orientation="vertical" className="h-8" />

        <button className="flex items-center gap-2">
          <Avatar className="h-8 w-8 border border-slate-200">
            <AvatarImage src="/images/profile.jpg" alt="Aisha Bello" />
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold text-slate-800">Aisha Bello</p>
            <p className="text-[10px] text-slate-400">Job Seeker</p>
          </div>

          <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}

// ------------------------------------------------------
// Overview stats
// ------------------------------------------------------

function OverviewStats() {
  const stats = [
    {
      value: "12",
      label: "Applications",
      description: "5 in progress",
      icon: FileText,
      iconColor: "text-blue-600 bg-blue-50",
      dotColor: "bg-emerald-500",
    },
    {
      value: "3",
      label: "Interviews",
      description: "1 this week",
      icon: CalendarDays,
      iconColor: "text-emerald-600 bg-emerald-50",
      dotColor: "bg-blue-500",
    },
    {
      value: "8",
      label: "Saved jobs",
      description: "View all →",
      icon: Bookmark,
      iconColor: "text-purple-600 bg-purple-50",
      dotColor: "",
    },
    {
      value: "24",
      label: "AI matches",
      description: "High relevance",
      icon: Star,
      iconColor: "text-amber-500 bg-amber-50",
      dotColor: "bg-emerald-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card
            key={stat.label}
            className="rounded-xl border-slate-200 shadow-sm"
          >
            <CardContent className="flex items-start justify-between p-3 sm:p-4">
              <div>
                <p className="text-2xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-slate-600">
                  {stat.label}
                </p>

                <p className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-500">
                  {stat.dotColor && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${stat.dotColor}`}
                    />
                  )}
                  {stat.description}
                </p>
              </div>

              <div className={`rounded-xl p-2 ${stat.iconColor}`}>
                <Icon className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

// ------------------------------------------------------
// Job match indicator
// ------------------------------------------------------

function MatchIndicator({ value }: { value: number }) {
  const color =
    value >= 85
      ? "text-emerald-600"
      : value >= 75
      ? "text-amber-500"
      : "text-amber-600";

  return (
    <div
      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] border-emerald-100 ${color}`}
      style={{
        background: `conic-gradient(#10b981 ${value * 3.6}deg, #e5e7eb 0deg)`,
      }}
    >
      <div className="absolute inset-[3px] rounded-full bg-white" />
      <span className="relative text-[10px] font-bold text-slate-800">
        {value}%
      </span>
    </div>
  );
}

// ------------------------------------------------------
// Job card
// ------------------------------------------------------

function JobCard({ job }: { job: Job }) {
  const [firstSkill, ...remainingSkills] = job.skills;

  return (
    <Card className="rounded-xl border-slate-200 shadow-sm transition-shadow hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="flex min-w-0 flex-1 gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white ${job.logoColor}`}
            >
              {job.logo}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-sm font-bold text-slate-900">
                  {job.title}
                </h3>
                <span className="ml-auto text-[9px] text-slate-400 lg:hidden">
                  {job.posted}
                </span>
              </div>

              <div className="mt-0.5 flex flex-wrap items-center gap-1 text-[11px] font-medium text-slate-700">
                {job.company}
                {job.verified && (
                  <CheckCircle2 className="h-3 w-3 fill-blue-500 text-white" />
                )}
                <span className="text-slate-300">•</span>
                {job.location && (
                  <>
                    <MapPin className="h-3 w-3 text-slate-400" />
                    {job.location}
                    <span className="text-slate-300">•</span>
                  </>
                )}
                <RefreshCw className="h-3 w-3 text-slate-400" />
                {job.workMode}
                <span className="text-slate-300">•</span>
                <BriefcaseBusiness className="h-3 w-3 text-slate-400" />
                {job.employmentType}
              </div>

              <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                {job.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {job.skills.map((skill, index) => (
                  <Badge
                    key={`${job.id}-${skill}-${index}`}
                    variant="secondary"
                    className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-normal text-slate-600 hover:bg-slate-100"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-t border-slate-100 pt-3 lg:w-[185px] lg:flex-col lg:items-stretch lg:justify-between lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
            <div>
              <div className="flex items-center gap-2">
                <MatchIndicator value={job.match} />
                <div>
                  <p className="text-[11px] font-semibold text-slate-700">
                    AI Match
                  </p>
                  <Badge
                    className={`mt-0.5 border-0 px-2 py-0.5 text-[9px] ${
                      job.match >= 85
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {job.matchLabel}
                  </Badge>
                </div>
              </div>

              <ul className="mt-2 hidden space-y-1 lg:block">
                {job.matchReasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-center gap-1.5 text-[10px] text-slate-500"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-2 lg:w-full">
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9 shrink-0 border-slate-200 text-slate-500"
                aria-label="Save job"
              >
                <Bookmark className="h-4 w-4" />
              </Button>

              <Button className="h-9 flex-1 bg-blue-600 text-xs font-semibold hover:bg-blue-700">
                View details
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ------------------------------------------------------
// Recommended jobs
// ------------------------------------------------------

function RecommendedJobs() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Recommended for you
          </h2>
          <p className="mt-1 text-[10px] text-slate-500">
            Jobs we think you'll love based on your skills, experience and
            preferences.
          </p>
        </div>

        <Button
          variant="link"
          className="hidden h-auto p-0 text-[11px] font-semibold text-blue-600 sm:flex"
        >
          See all jobs <ArrowRight className="ml-1 h-3 w-3" />
        </Button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {filters.map((filter, index) => (
          <Button
            key={filter}
            variant={index === 0 ? "default" : "outline"}
            className={`h-7 shrink-0 rounded-full px-3 text-[10px] ${
              index === 0
                ? "bg-slate-900 text-white hover:bg-slate-800"
                : "border-slate-200 text-slate-600"
            }`}
          >
            {filter}
          </Button>
        ))}

        <Button
          variant="outline"
          className="ml-auto hidden h-7 shrink-0 rounded-full px-3 text-[10px] sm:flex"
        >
          <SlidersHorizontal className="mr-1.5 h-3 w-3" />
          More filters
        </Button>
      </div>

      <div className="space-y-3">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}

// ------------------------------------------------------
// Profile match
// ------------------------------------------------------

function ProfileMatch() {
  return (
    <Card className="overflow-hidden rounded-xl border-blue-100 bg-gradient-to-br from-blue-50 to-blue-100/80 shadow-none">
      <CardContent className="p-4">
        <Badge className="border-0 bg-blue-100 text-[9px] font-bold uppercase tracking-wide text-blue-700 hover:bg-blue-100">
          Your profile match
        </Badge>

        <div className="mt-3 flex items-center gap-3">
          <MatchIndicator value={92} />

          <div>
            <p className="text-[11px] font-bold text-slate-900">
              You're a strong match
            </p>
            <p className="mt-1 text-[9px] leading-relaxed text-slate-500">
              Your profile is 92% complete. Keep it updated to get even better
              job matches.
            </p>
          </div>
        </div>

        <div className="relative mt-4 flex h-[105px] items-end justify-between overflow-hidden rounded-xl bg-gradient-to-r from-blue-100 to-slate-100">
          <div className="flex flex-col gap-1.5 p-2">
            {["Product Design", "Remote", "Full-time"].map((tag) => (
              <Badge
                key={tag}
                className="w-fit border-0 bg-white text-[9px] font-medium text-slate-600 hover:bg-white"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="absolute bottom-0 right-0 flex h-full w-[48%] items-center justify-center bg-blue-200/40">
            <Users className="h-12 w-12 text-blue-400" />
          </div>
          <Sparkles className="absolute right-3 top-2 h-4 w-4 text-blue-500" />
        </div>

        <Button className="mt-2 h-8 w-full bg-white text-[11px] font-semibold text-blue-700 shadow-sm hover:bg-blue-50">
          Update profile <ArrowRight className="ml-1 h-3 w-3" />
        </Button>
      </CardContent>
    </Card>
  );
}

// ------------------------------------------------------
// Recent applications
// ------------------------------------------------------

function RecentApplications() {
  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardContent className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900">
            Recent applications
          </h3>
          <Button
            variant="link"
            className="h-auto p-0 text-[10px] text-blue-600"
          >
            View all
          </Button>
        </div>

        <div className="space-y-3">
          {applications.map((application) => (
            <div key={application.company} className="flex items-start gap-2.5">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-white ${application.color}`}
              >
                {application.logo}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <p className="truncate text-[10px] font-semibold text-slate-800">
                    {application.title}
                  </p>
                  <span className="shrink-0 text-[9px] text-slate-400">
                    {application.date}
                  </span>
                </div>

                <p className="text-[9px] text-slate-400">
                  {application.company}
                </p>

                <Badge
                  className={`mt-1 border-0 px-1.5 py-0.5 text-[9px] font-medium ${application.statusColor}`}
                >
                  {application.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// ------------------------------------------------------
// Upcoming events
// ------------------------------------------------------

function UpcomingEvents() {
  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardContent className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900">Upcoming</h3>
          <Button
            variant="link"
            className="h-auto p-0 text-[10px] text-blue-600"
          >
            View all
          </Button>
        </div>

        <div className="space-y-2">
          {upcoming.map((event) => {
            const Icon = event.icon;

            return (
              <div
                key={event.title}
                className="flex items-center gap-2.5 rounded-lg border border-slate-100 p-2.5"
              >
                <div className={`rounded-lg p-2 ${event.color}`}>
                  <Icon className="h-4 w-4" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold text-slate-800">
                    {event.title}
                  </p>
                  <p className="mt-0.5 truncate text-[9px] text-slate-400">
                    {event.subtitle}
                  </p>
                  <p className="mt-0.5 text-[9px] text-slate-400">
                    {event.date}
                  </p>
                </div>

                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

// ------------------------------------------------------
// Recommended resources
// ------------------------------------------------------

function RecommendedResources() {
  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardContent className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900">
            Recommended resources
          </h3>
          <Button
            variant="link"
            className="h-auto p-0 text-[10px] text-blue-600"
          >
            View all
          </Button>
        </div>

        <div className="space-y-2">
          {resources.map((resource) => {
            const Icon = resource.icon;

            return (
              <div
                key={resource.title}
                className="flex items-center gap-2.5 rounded-lg border border-slate-100 p-2"
              >
                <div className={`rounded-lg p-2 ${resource.color}`}>
                  <Icon className="h-4 w-4" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold text-slate-800">
                    {resource.title}
                  </p>
                  <p className="mt-0.5 text-[9px] text-slate-400">
                    {resource.description}
                  </p>
                </div>

                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

// ------------------------------------------------------
// Main dashboard
// ------------------------------------------------------

export default function JobSeekerDashboard() {
  return (
    <div className="grid grid-cols-[2fr_1fr]">
      <main className="min-w-0 space-y-5">
        <OverviewStats />
        <RecommendedJobs />
      </main>

      <div className="min-w-0 space-y-4 xl:border-l xl:border-slate-200 xl:pl-4">
        <ProfileMatch />
        <RecentApplications />
        <UpcomingEvents />
        <RecommendedResources />
      </div>
    </div>
  );
}
