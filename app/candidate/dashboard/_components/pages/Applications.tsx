"use client";

import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  MapPin,
  MoreVertical,
  Search,
  Trash2,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import Link from "next/link";

// --------------------------------------------------
// Types
// --------------------------------------------------

type ApplicationStatus =
  | "submitted"
  | "under_review"
  | "interview"
  | "offer"
  | "not_selected";

interface Application {
  id: string;
  jobTitle: string;
  company: string;
  companyLogo: string;
  companyColor: string;
  verified?: boolean;
  location: string;
  workMode: string;
  employmentType: string;
  appliedDate: string;
  match: number;
  status: ApplicationStatus;
  interviewDate?: string;
}

type StatusFilter = "all" | ApplicationStatus;

// --------------------------------------------------
// Data
// --------------------------------------------------

const applications: Application[] = [
  {
    id: "1",
    jobTitle: "Product Designer",
    company: "Paystack",
    companyLogo: "☰",
    companyColor: "bg-slate-950",
    verified: true,
    location: "Lagos, Nigeria",
    workMode: "Hybrid",
    employmentType: "Full-time",
    appliedDate: "12 Oct 2026",
    match: 92,
    status: "under_review",
  },
  {
    id: "2",
    jobTitle: "Senior Product Designer",
    company: "Flutterwave",
    companyLogo: "〰",
    companyColor: "bg-amber-500",
    verified: true,
    location: "Lagos, Nigeria",
    workMode: "Remote",
    employmentType: "Full-time",
    appliedDate: "10 Oct 2026",
    match: 88,
    status: "interview",
    interviewDate: "16 Oct 2026 • 10:00 AM",
  },
  {
    id: "3",
    jobTitle: "UX Designer",
    company: "Moniepoint",
    companyLogo: "M",
    companyColor: "bg-blue-600",
    verified: true,
    location: "Lagos, Nigeria",
    workMode: "Hybrid",
    employmentType: "Full-time",
    appliedDate: "8 Oct 2026",
    match: 85,
    status: "under_review",
  },
  {
    id: "4",
    jobTitle: "Product Designer (Fintech)",
    company: "Kuda Bank",
    companyLogo: "K",
    companyColor: "bg-purple-900",
    verified: true,
    location: "Lagos, Nigeria",
    workMode: "On-site",
    employmentType: "Full-time",
    appliedDate: "5 Oct 2026",
    match: 84,
    status: "interview",
    interviewDate: "20 Oct 2026 • 02:00 PM",
  },
  {
    id: "5",
    jobTitle: "Product Designer",
    company: "Andela",
    companyLogo: "A",
    companyColor: "bg-black",
    verified: true,
    location: "",
    workMode: "Remote",
    employmentType: "Full-time",
    appliedDate: "1 Oct 2026",
    match: 78,
    status: "not_selected",
  },
];

const statusConfig: Record<
  ApplicationStatus,
  { label: string; color: string; icon: React.ElementType }
> = {
  submitted: {
    label: "Submitted",
    color: "bg-emerald-50 text-emerald-700",
    icon: FileText,
  },
  under_review: {
    label: "Under review",
    color: "bg-blue-50 text-blue-700",
    icon: Clock3,
  },
  interview: {
    label: "Interview scheduled",
    color: "bg-purple-50 text-purple-700",
    icon: CalendarDays,
  },
  offer: {
    label: "Offer",
    color: "bg-emerald-50 text-emerald-700",
    icon: CheckCircle2,
  },
  not_selected: {
    label: "Not selected",
    color: "bg-rose-50 text-rose-600",
    icon: XCircle,
  },
};

const stages = [
  { key: "submitted", label: "Application" },
  { key: "under_review", label: "Under review" },
  { key: "interview", label: "Interview" },
  { key: "offer", label: "Offer" },
];

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function getStageIndex(status: ApplicationStatus) {
  if (status === "submitted") return 0;
  if (status === "under_review") return 1;
  if (status === "interview") return 2;
  if (status === "offer") return 3;
  return 1;
}

function MatchIndicator({ value }: { value: number }) {
  const color =
    value >= 85
      ? "text-emerald-600"
      : value >= 75
      ? "text-amber-500"
      : "text-rose-500";

  const ringColor =
    value >= 85 ? "#10b981" : value >= 75 ? "#f59e0b" : "#f43f5e";

  return (
    <div
      className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
      style={{
        background: `conic-gradient(${ringColor} ${
          value * 3.6
        }deg, #e5e7eb 0deg)`,
      }}
    >
      <div className="absolute inset-[3px] rounded-full bg-white" />
      <span className={cn("relative text-xs font-bold", color)}>{value}%</span>
    </div>
  );
}

// --------------------------------------------------
// Application summary
// --------------------------------------------------

function ApplicationSummary({
  selected,
  onSelect,
}: {
  selected: StatusFilter;
  onSelect: (status: StatusFilter) => void;
}) {
  const summary = [
    {
      key: "all",
      label: "All",
      count: applications.length,
      icon: FileText,
      color: "bg-blue-50 text-blue-600",
    },
    {
      key: "submitted",
      label: "Submitted",
      count: 5,
      icon: AlertCircle,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      key: "under_review",
      label: "Under review",
      count: 3,
      icon: Clock3,
      color: "bg-blue-50 text-blue-600",
    },
    {
      key: "interview",
      label: "Interview",
      count: 2,
      icon: CalendarDays,
      color: "bg-purple-50 text-purple-600",
    },
    {
      key: "offer",
      label: "Offer",
      count: 1,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      key: "not_selected",
      label: "Not selected",
      count: 1,
      icon: XCircle,
      color: "bg-rose-50 text-rose-500",
    },
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
      {summary.map((item) => {
        const Icon = item.icon;
        const active = selected === item.key;

        return (
          <button
            key={item.key}
            onClick={() => onSelect(item.key as StatusFilter)}
            className={cn(
              "flex min-h-[88px] items-center gap-3 rounded-xl border bg-white p-3 text-left transition-all hover:border-blue-300",
              active
                ? "border-2 border-blue-600 ring-2 ring-blue-100"
                : "border-slate-200"
            )}
          >
            <div className={cn("rounded-lg p-2.5", item.color)}>
              <Icon className="h-4 w-4" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-slate-500">{item.label}</p>
              <p className="mt-0.5 text-lg font-bold text-slate-900">
                {item.count}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// --------------------------------------------------
// Application progress
// --------------------------------------------------

function ApplicationProgress({ status }: { status: ApplicationStatus }) {
  const activeIndex = getStageIndex(status);
  const rejected = status === "not_selected";

  return (
    <div className="flex min-w-[270px] items-start">
      {stages.map((stage, index) => {
        const completed = index < activeIndex;
        const active = index === activeIndex;
        const isLast = index === stages.length - 1;

        return (
          <div key={stage.key} className="flex flex-1 flex-col items-center">
            <div className="flex w-full items-center">
              {index > 0 && (
                <div
                  className={cn(
                    "h-[2px] flex-1",
                    index <= activeIndex ? "bg-blue-500" : "bg-slate-200"
                  )}
                />
              )}

              <div
                className={cn(
                  "relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 bg-white",
                  completed && "border-emerald-500 bg-emerald-500",
                  active && "border-blue-600 ring-2 ring-blue-100",
                  !completed && !active && "border-slate-300",
                  rejected && index === activeIndex && "border-blue-600"
                )}
              >
                {completed && <Check className="h-3 w-3 text-white" />}

                {active && (
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                )}
              </div>

              {!isLast && (
                <div
                  className={cn(
                    "h-[2px] flex-1",
                    completed || active ? "bg-blue-500" : "bg-slate-200"
                  )}
                />
              )}
            </div>

            <span
              className={cn(
                "mt-2 whitespace-nowrap text-[9px]",
                active
                  ? "font-bold text-blue-600"
                  : completed
                  ? "text-slate-500"
                  : "text-slate-400"
              )}
            >
              {stage.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// --------------------------------------------------
// Application card
// --------------------------------------------------

function ApplicationCard({ application }: { application: Application }) {
  const config = statusConfig[application.status];
  const StatusIcon = config.icon;

  return (
    <Card className="rounded-xl border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={`/candidate/dashboard/applications/${application.id}`}
        className=""
      >
        <CardContent className="p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.15fr)_125px_minmax(270px,1fr)_auto] xl:items-center">
            {/* Job information */}
            <div className="flex min-w-0 gap-3">
              <div
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl font-bold text-white",
                  application.companyColor
                )}
              >
                {application.companyLogo}
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900">
                  {application.jobTitle}
                </h3>

                <div className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  {application.company}
                  {application.verified && (
                    <CheckCircle2 className="h-3.5 w-3.5 fill-blue-600 text-white" />
                  )}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
                  {application.location && (
                    <>
                      <MapPin className="h-3.5 w-3.5" />
                      {application.location}
                      <span>•</span>
                    </>
                  )}
                  {application.workMode}
                  <span>•</span>
                  {application.employmentType}
                </div>

                <p className="mt-1.5 text-[10px] text-slate-400">
                  Applied on {application.appliedDate}
                </p>
              </div>
            </div>

            {/* AI match */}
            <div className="flex items-center gap-3 xl:justify-center">
              <MatchIndicator value={application.match} />

              <div>
                <p className="text-xs font-semibold tracking-wide text-slate-400">
                  AI MATCH
                </p>
                <Badge
                  className={cn(
                    "mt-0.5 border-0 text-[10px] font-medium",
                    application.match >= 85
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  )}
                >
                  {application.match >= 90
                    ? "Excellent fit"
                    : application.match >= 80
                    ? "Great fit"
                    : "Good fit"}
                </Badge>
              </div>
            </div>

            {/* Progress and status */}
            <div className="flex min-w-0 flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <ApplicationProgress status={application.status} />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-2 xl:min-w-[135px] xl:flex-col xl:items-end">
              <div className="flex flex-col items-end gap-1">
                <Badge
                  className={cn(
                    "whitespace-nowrap border-0 text-[10px] font-semibold",
                    config.color
                  )}
                >
                  {application.status === "under_review" && (
                    <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-blue-600" />
                  )}
                  {application.status === "not_selected" && (
                    <StatusIcon className="mr-1 h-3 w-3" />
                  )}
                  {config.label}
                </Badge>

                {application.interviewDate && (
                  <span className="flex items-center gap-1 whitespace-nowrap text-[9px] text-slate-400">
                    <CalendarDays className="h-3 w-3" />
                    {application.interviewDate}
                  </span>
                )}

                {!application.interviewDate && (
                  <span className="text-[9px] text-slate-400">
                    {application.appliedDate}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  className="h-8 border-blue-200 px-3 text-[11px] font-semibold text-blue-600 hover:bg-blue-50"
                >
                  View details <ArrowRight className="ml-1 h-3 w-3" />
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-6 text-slate-400"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      View application
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Bookmark className="mr-2 h-4 w-4" />
                      Save job
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Withdraw application
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}

// --------------------------------------------------
// Filters
// --------------------------------------------------

function ApplicationFilters({
  search,
  setSearch,
  status,
  setStatus,
  jobType,
  setJobType,
  location,
  setLocation,
  date,
  setDate,
  sort,
  setSort,
}: {
  search: string;
  setSearch: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
  jobType: string;
  setJobType: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  date: string;
  setDate: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2 xl:flex-row">
      <div className="relative min-w-0 flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by job title or company..."
          className="h-10 border-slate-200 bg-white pl-9 text-xs"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:flex">
        <Select
          value={status}
          // onValueChange={setStatus}
        >
          <SelectTrigger className="h-10 w-full bg-white text-xs xl:w-[110px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="submitted">Submitted</SelectItem>
            <SelectItem value="under_review">Under review</SelectItem>
            <SelectItem value="interview">Interview</SelectItem>
            <SelectItem value="offer">Offer</SelectItem>
            <SelectItem value="not_selected">Not selected</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={date}
          // onValueChange={setDate}
        >
          <SelectTrigger className="h-10 w-full bg-white text-xs xl:w-[125px]">
            <SelectValue placeholder="Date applied" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any date</SelectItem>
            <SelectItem value="week">Last 7 days</SelectItem>
            <SelectItem value="month">Last 30 days</SelectItem>
            <SelectItem value="older">Older</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={jobType}
          // onValueChange={setJobType}
        >
          <SelectTrigger className="h-10 w-full bg-white text-xs xl:w-[120px]">
            <SelectValue placeholder="Job type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="Full-time">Full-time</SelectItem>
            <SelectItem value="Part-time">Part-time</SelectItem>
            <SelectItem value="Contract">Contract</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={location}
          // onValueChange={setLocation}
        >
          <SelectTrigger className="h-10 w-full bg-white text-xs xl:w-[115px]">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All locations</SelectItem>
            <SelectItem value="Lagos, Nigeria">Lagos</SelectItem>
            <SelectItem value="Remote">Remote</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Select
        value={sort}
        //   onValueChange={setSort}
      >
        <SelectTrigger className="h-10 w-full bg-white text-xs xl:ml-auto xl:w-[145px]">
          <SelectValue placeholder="Most recent" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="recent">Most recent</SelectItem>
          <SelectItem value="oldest">Oldest first</SelectItem>
          <SelectItem value="match">Highest AI match</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

// --------------------------------------------------
// Main page
// --------------------------------------------------

export default function ApplicationsPage() {
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("all");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [date, setDate] = useState("all");
  const [jobType, setJobType] = useState("all");
  const [location, setLocation] = useState("all");
  const [sort, setSort] = useState("recent");

  const filteredApplications = useMemo(() => {
    let result = [...applications];

    if (selectedStatus !== "all") {
      result = result.filter(
        (application) => application.status === selectedStatus
      );
    }

    if (status !== "all") {
      result = result.filter((application) => application.status === status);
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (application) =>
          application.jobTitle.toLowerCase().includes(query) ||
          application.company.toLowerCase().includes(query)
      );
    }

    if (jobType !== "all") {
      result = result.filter(
        (application) => application.employmentType === jobType
      );
    }

    if (location === "Remote") {
      result = result.filter(
        (application) => application.workMode === "Remote"
      );
    } else if (location !== "all") {
      result = result.filter(
        (application) => application.location === location
      );
    }

    if (date !== "all") {
      const parseDay = (value: string) => Number(value.split(" ")[0]);

      result = result.filter((application) => {
        const day = parseDay(application.appliedDate);

        if (date === "week") return day >= 8;
        if (date === "month") return day >= 1;
        return day < 1;
      });
    }

    if (sort === "match") {
      result.sort((a, b) => b.match - a.match);
    } else if (sort === "oldest") {
      result.reverse();
    }

    return result;
  }, [selectedStatus, search, status, date, jobType, location, sort]);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-[1500px] space-y-5">
        {/* Page heading */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              My Applications
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Track your applications and monitor your progress throughout the
              hiring process.
            </p>
          </div>

          <Button className="h-10 rounded-full bg-blue-600 px-5 text-xs font-semibold hover:bg-blue-700">
            Browse more jobs
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Status summary */}
        <ApplicationSummary
          selected={selectedStatus}
          onSelect={(value) => {
            setSelectedStatus(value);
            setStatus("all");
          }}
        />

        {/* Filters */}
        <ApplicationFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={(value) => {
            setStatus(value);
            setSelectedStatus("all");
          }}
          date={date}
          setDate={setDate}
          jobType={jobType}
          setJobType={setJobType}
          location={location}
          setLocation={setLocation}
          sort={sort}
          setSort={setSort}
        />

        {/* Application list */}
        <div className="space-y-3">
          {filteredApplications.length > 0 ? (
            filteredApplications.map((application) => (
              <ApplicationCard key={application.id} application={application} />
            ))
          ) : (
            <Card className="rounded-xl border-slate-200">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <div className="rounded-full bg-slate-100 p-4">
                  <Search className="h-6 w-6 text-slate-400" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-slate-900">
                  No applications found
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Try changing your filters or search query.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setSearch("");
                    setStatus("all");
                    setSelectedStatus("all");
                    setDate("all");
                    setJobType("all");
                    setLocation("all");
                  }}
                >
                  Clear filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
