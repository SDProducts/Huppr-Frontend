/* eslint-disable react/no-unescaped-entities */

"use client";

import {
  ArrowDownToLine,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  Globe,
  Hash,
  Info,
  Link2,
  MapPin,
  MoreHorizontal,
  ShieldCheck,
  Trash2,
  Upload,
  XCircle,
  Zap,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// --------------------------------------------------
// Types
// --------------------------------------------------

type ApplicationStage =
  | "submitted"
  | "under_review"
  | "assessment"
  | "interview"
  | "offer"
  | "hired"
  | "rejected";

type TabValue =
  | "overview"
  | "application"
  | "assessment"
  | "interview"
  | "messages"
  | "team"
  | "documents"
  | "notes";

interface SubmittedMaterial {
  id: string;
  name: string;
  date: string;
  type: "pdf" | "link";
  url: string;
}

interface ApplicationDetails {
  id: string;
  jobTitle: string;
  company: string;
  companyLogo: string;
  companyVerified: boolean;
  location: string;
  workArrangement: string;
  jobType: string;
  description: string;
  skills: string[];
  match: number;
  matchLabel: string;
  status: ApplicationStage;
  appliedAt: string;
  lastUpdated: string;
  source: string;
  materials: SubmittedMaterial[];
}

// --------------------------------------------------
// Sample application data
// --------------------------------------------------

const application: ApplicationDetails = {
  id: "APP-2026-10452",
  jobTitle: "Product Designer",
  company: "Paystack",
  companyLogo: "P",
  companyVerified: true,
  location: "Lagos, Nigeria",
  workArrangement: "Hybrid",
  jobType: "Full-time",
  description:
    "Help shape the next generation of financial products for millions of Africans. Work with a high-performing team solving real problems.",
  skills: ["Product Design", "Figma", "Design Systems", "User Research", "+2"],
  match: 92,
  matchLabel: "Excellent fit",
  status: "under_review",
  appliedAt: "12 Oct 2026, 10:15 AM",
  lastUpdated: "14 Oct 2026, 3:24 PM",
  source: "Huppr AI Match",
  materials: [
    {
      id: "1",
      name: "Victoria_Idris_CV.pdf",
      date: "Uploaded 12 Oct 2026",
      type: "pdf",
      url: "#",
    },
    {
      id: "2",
      name: "https://www.victoriaidris.design",
      date: "Added 12 Oct 2026",
      type: "link",
      url: "https://www.victoriaidris.design",
    },
    {
      id: "3",
      name: "Cover_Letter.pdf",
      date: "Uploaded 12 Oct 2026",
      type: "pdf",
      url: "#",
    },
  ],
};

// --------------------------------------------------
// Timeline data
// --------------------------------------------------

const stages = [
  {
    id: "submitted",
    label: "Application",
    description: "Application submitted",
  },
  {
    id: "under_review",
    label: "Under review",
    description: "Hiring team reviewing",
  },
  {
    id: "assessment",
    label: "Assessment",
    description: "Skills evaluation",
  },
  {
    id: "interview",
    label: "Interview",
    description: "Interview process",
  },
  {
    id: "offer",
    label: "Offer",
    description: "Offer decision",
  },
  {
    id: "hired",
    label: "Hired",
    description: "Successfully hired",
  },
] as const;

const tabs: { value: TabValue; label: string; notification?: boolean }[] = [
  { value: "overview", label: "Overview" },
  { value: "application", label: "Application details" },
  { value: "assessment", label: "Assessment" },
  { value: "interview", label: "Interview" },
  { value: "messages", label: "Messages", notification: true },
  { value: "team", label: "Team" },
  { value: "documents", label: "Documents" },
  { value: "notes", label: "Notes" },
];

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function getCurrentStageIndex(status: ApplicationStage) {
  if (status === "rejected") return -1;
  return stages.findIndex((stage) => stage.id === status);
}

function getStatusLabel(status: ApplicationStage) {
  const labels: Record<ApplicationStage, string> = {
    submitted: "Application submitted",
    under_review: "Under review",
    assessment: "Assessment",
    interview: "Interview",
    offer: "Offer",
    hired: "Hired",
    rejected: "Not selected",
  };

  return labels[status];
}

// --------------------------------------------------
// Match indicator
// --------------------------------------------------

function MatchIndicator({ value }: { value: number }) {
  return (
    <div
      className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
      style={{
        background: `conic-gradient(#10b981 ${value * 3.6}deg, #e5e7eb 0deg)`,
      }}
    >
      <div className="absolute inset-[5px] rounded-full bg-white" />
      <span className="relative text-sm font-bold text-slate-900">
        {value}%
      </span>
    </div>
  );
}

// --------------------------------------------------
// Job overview
// --------------------------------------------------

function JobOverview({ job }: { job: ApplicationDetails }) {
  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardContent className="p-5 sm:p-7">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_365px] lg:items-center">
          {/* Job information */}
          <div className="flex min-w-0 gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-2xl font-bold text-white">
              <span className="relative">
                <span className="absolute -top-2 left-0 h-1.5 w-5 rounded bg-blue-500" />
                <span className="absolute top-1.5 left-0 h-1.5 w-5 rounded bg-cyan-400" />
                <span className="absolute top-5 left-0 h-1.5 w-5 rounded bg-emerald-400" />
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-slate-900">
                  {job.company}
                </span>
                {job.companyVerified && (
                  <CheckCircle2 className="h-4 w-4 fill-blue-600 text-white" />
                )}
              </div>

              <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                {job.jobTitle}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5" />
                  {job.workArrangement}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock3 className="h-3.5 w-3.5" />
                  {job.jobType}
                </span>
              </div>

              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-slate-500">
                {job.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {job.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Match and actions */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row lg:items-start">
            <div className="flex items-center gap-3">
              <MatchIndicator value={job.match} />

              <div>
                <p className="text-xs font-bold text-slate-800">AI Match</p>
                <Badge className="mt-1 border-0 bg-emerald-50 text-[10px] font-semibold text-emerald-700 hover:bg-emerald-50">
                  {job.matchLabel}
                </Badge>

                <ul className="mt-2 space-y-1.5">
                  {[
                    "Matches your skills",
                    "Relevant experience",
                    "Aligns with your preferences",
                    "High growth company",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[11px] text-slate-500"
                    >
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex shrink-0 flex-row gap-2 sm:flex-col lg:w-[128px]">
              <Button
                variant="outline"
                className="h-9 flex-1 border-blue-100 bg-blue-50 text-xs font-semibold text-blue-600 hover:bg-blue-100"
              >
                View job
                <ExternalLink className="ml-2 h-3.5 w-3.5" />
              </Button>

              <Button
                variant="outline"
                className="h-9 flex-1 text-xs font-semibold text-slate-600"
              >
                <BookmarkIcon />
                Save job
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BookmarkIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mr-1"
    >
      <path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z" />
    </svg>
  );
}

// --------------------------------------------------
// Application timeline
// --------------------------------------------------

function ApplicationTimeline({
  status,
  appliedAt,
  lastUpdated,
}: {
  status: ApplicationStage;
  appliedAt: string;
  lastUpdated: string;
}) {
  const currentIndex = getCurrentStageIndex(status);
  const rejected = status === "rejected";

  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardContent className="px-5 py-8 sm:px-8">
        {rejected ? (
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-red-600">
            <XCircle className="h-5 w-5" />
            Application not selected
          </div>
        ) : (
          <div className="relative">
            {/* Timeline connector */}
            <div className="absolute left-[8.3%] right-[8.3%] top-[13px] h-[2px] bg-slate-200" />
            <div
              className="absolute left-[8.3%] top-[13px] h-[2px] bg-emerald-500 transition-all"
              style={{
                width:
                  currentIndex === 0
                    ? "0%"
                    : `${(currentIndex / (stages.length - 1)) * 83.4}%`,
              }}
            />

            <div className="relative grid grid-cols-6 gap-1">
              {stages.map((stage, index) => {
                const completed = index < currentIndex;
                const active = index === currentIndex;

                return (
                  <div
                    key={stage.id}
                    className="flex min-w-0 flex-col items-center text-center"
                  >
                    <div
                      className={cn(
                        "z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 bg-white",
                        completed && "border-emerald-500 bg-emerald-500",
                        active &&
                          "border-blue-600 bg-blue-600 ring-4 ring-blue-100",
                        !completed && !active && "border-slate-300"
                      )}
                    >
                      {completed ? (
                        <Check className="h-4 w-4 text-white" />
                      ) : active ? (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                      )}
                    </div>

                    <p
                      className={cn(
                        "mt-2 text-[10px] sm:text-xs",
                        active
                          ? "font-bold text-blue-600"
                          : completed
                          ? "font-semibold text-slate-800"
                          : "text-slate-500"
                      )}
                    >
                      {stage.label}
                    </p>

                    {active && (
                      <Badge className="mt-1 border-0 bg-blue-50 px-1.5 py-0 text-[9px] text-blue-600 hover:bg-blue-50">
                        Current stage
                      </Badge>
                    )}

                    {index === 0 && (
                      <span className="mt-1 text-[9px] text-slate-400">
                        {appliedAt.split(",")[0]}
                      </span>
                    )}

                    {active && (
                      <span className="mt-1 text-[9px] text-slate-400">
                        {lastUpdated.split(",")[0]}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// --------------------------------------------------
// Tabs
// --------------------------------------------------

function ApplicationTabs({
  activeTab,
  onTabChange,
}: {
  activeTab: TabValue;
  onTabChange: (tab: TabValue) => void;
}) {
  return (
    <div className="overflow-x-auto border-b border-slate-200">
      <div className="flex min-w-max items-center gap-6">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onTabChange(tab.value)}
            className={cn(
              "relative flex items-center gap-1.5 whitespace-nowrap py-3 text-xs font-medium transition-colors",
              activeTab === tab.value
                ? "text-blue-600"
                : "text-slate-500 hover:text-slate-900"
            )}
          >
            {tab.label}

            {tab.notification && (
              <span className="h-2 w-2 rounded-full bg-rose-500" />
            )}

            {activeTab === tab.value && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-blue-600" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// --------------------------------------------------
// Application status card
// --------------------------------------------------

function ApplicationStatusCard({
  status,
  lastUpdated,
}: {
  status: ApplicationStage;
  lastUpdated: string;
}) {
  const isRejected = status === "rejected";

  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardContent className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
              <ShieldCheck className="h-4 w-4" />
            </div>

            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-700">
              Application status
            </p>
          </div>

          <div className="text-right">
            <p className="text-[10px] text-slate-400">Last updated</p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-600">
              {lastUpdated}
            </p>
          </div>
        </div>

        <h2 className="mt-5 flex items-center gap-2 text-base font-bold text-slate-900">
          {getStatusLabel(status)}
          {isRejected ? (
            <XCircle className="h-4 w-4 text-red-500" />
          ) : (
            <CheckCircle2 className="h-4 w-4 fill-blue-600 text-white" />
          )}
        </h2>

        <p className="mt-2 text-xs text-slate-500">
          {isRejected
            ? "The hiring team has decided not to move forward with your application."
            : "The hiring team is reviewing your application."}
        </p>

        <div
          className={cn(
            "mt-5 flex items-start gap-2.5 rounded-xl border p-3.5",
            isRejected
              ? "border-red-100 bg-red-50"
              : "border-blue-100 bg-blue-50/70"
          )}
        >
          <Info
            className={cn(
              "mt-0.5 h-4 w-4 shrink-0",
              isRejected ? "text-red-500" : "text-blue-600"
            )}
          />
          <p className="text-[11px] leading-relaxed text-slate-600">
            {isRejected
              ? "You can continue exploring other opportunities that match your profile."
              : "We'll notify you once there's an update. You can also check back here anytime."}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// --------------------------------------------------
// Latest update
// --------------------------------------------------

function LatestUpdate({ lastUpdated }: { lastUpdated: string }) {
  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardContent className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900">Latest update</h3>
          <span className="text-[10px] text-slate-400">{lastUpdated}</span>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
          <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
            <FileText className="h-4 w-4" />
          </div>

          <p className="pt-0.5 text-xs leading-relaxed text-slate-500">
            Your application is currently being reviewed by the hiring team.
            We'll get back to you soon.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// --------------------------------------------------
// What happens next
// --------------------------------------------------

function WhatHappensNext({ status }: { status: ApplicationStage }) {
  const items = [
    {
      title: "Application review",
      description: "The hiring team reviews your CV and application.",
    },
    {
      title: "Interview",
      description: "If shortlisted, you'll be invited for an interview.",
    },
    {
      title: "Offer",
      description: "If successful, you'll receive a job offer.",
    },
    {
      title: "Hired",
      description: "You'll be able to view your offer details here.",
    },
  ];

  const currentIndex = getCurrentStageIndex(status);

  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-bold">What happens next?</CardTitle>
      </CardHeader>

      <CardContent className="px-5 pb-5">
        <div className="space-y-0">
          {items.map((item, index) => {
            const completed = currentIndex >= 0 && index < currentIndex;
            const active = index === currentIndex;
            const next = index === currentIndex + 1;

            return (
              <div
                key={item.title}
                className="relative flex gap-3 pb-6 last:pb-0"
              >
                {index !== items.length - 1 && (
                  <div className="absolute left-[7px] top-4 h-full w-[2px] bg-slate-200" />
                )}

                <div
                  className={cn(
                    "relative z-10 mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 bg-white",
                    completed && "border-emerald-500 bg-emerald-500",
                    active && "border-blue-600 ring-2 ring-blue-100",
                    !completed && !active && "border-slate-300"
                  )}
                >
                  {completed && <Check className="h-3 w-3 text-white" />}
                  {active && (
                    <span className="absolute inset-[3px] rounded-full bg-blue-600" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className={cn(
                        "text-xs font-semibold",
                        active ? "text-slate-900" : "text-slate-700"
                      )}
                    >
                      {item.title}
                    </p>

                    <Badge
                      className={cn(
                        "shrink-0 border-0 text-[9px]",
                        active
                          ? "bg-blue-50 text-blue-600"
                          : completed
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-500"
                      )}
                    >
                      {active
                        ? "In progress"
                        : completed
                        ? "Completed"
                        : next
                        ? "Next"
                        : "Upcoming"}
                    </Badge>
                  </div>

                  <p className="mt-1 text-[10px] leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

// --------------------------------------------------
// Application summary
// --------------------------------------------------

function ApplicationSummary({ job }: { job: ApplicationDetails }) {
  const details = [
    {
      label: "Applied on",
      value: job.appliedAt,
      icon: CalendarDays,
    },
    {
      label: "Application ID",
      value: job.id,
      icon: Hash,
    },
    {
      label: "Job type",
      value: job.jobType,
      icon: BriefcaseBusiness,
    },
    {
      label: "Work arrangement",
      value: job.workArrangement,
      icon: Upload,
    },
    {
      label: "Location",
      value: job.location,
      icon: MapPin,
    },
    {
      label: "Source",
      value: job.source,
      icon: Zap,
    },
  ];

  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-bold">Application summary</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 px-5 pb-5">
        {details.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-start justify-between gap-3 text-xs"
            >
              <span className="flex items-center gap-2 text-slate-500">
                <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                {item.label}
              </span>

              <span className="text-right font-medium text-slate-700">
                {item.value}
              </span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

// --------------------------------------------------
// Submitted materials
// --------------------------------------------------

function SubmittedMaterials({ materials }: { materials: SubmittedMaterial[] }) {
  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-sm font-bold">
          Your submitted materials
        </CardTitle>

        <Button
          variant="link"
          className="h-auto p-0 text-[11px] font-semibold text-blue-600"
        >
          View all
        </Button>
      </CardHeader>

      <CardContent className="space-y-2 px-5 pb-5">
        {materials.map((material) => {
          const isLink = material.type === "link";

          return (
            <div
              key={material.id}
              className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3"
            >
              <div
                className={cn(
                  "rounded-lg p-2.5",
                  isLink
                    ? "bg-indigo-50 text-indigo-600"
                    : "bg-blue-50 text-blue-600"
                )}
              >
                {isLink ? (
                  <Link2 className="h-4 w-4" />
                ) : (
                  <FileText className="h-4 w-4" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-semibold text-slate-700">
                  {material.name}
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  {material.date}
                </p>
              </div>

              {isLink ? (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0 text-slate-400"
                >
                  <a
                    href={material.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open submitted link"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0 text-slate-400"
                >
                  <a
                    href={material.url}
                    download
                    aria-label="Download document"
                  >
                    <ArrowDownToLine className="h-4 w-4" />
                  </a>
                </Button>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-6 shrink-0 text-slate-400"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View material</DropdownMenuItem>
                  <DropdownMenuItem>Download</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

// --------------------------------------------------
// Withdraw application
// --------------------------------------------------

function WithdrawApplication({ onWithdraw }: { onWithdraw: () => void }) {
  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardContent className="p-5">
        <h3 className="text-sm font-bold text-slate-900">
          Need to make a change?
        </h3>

        <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
          You can withdraw your application if you no longer wish to be
          considered for this role.
        </p>

        <AlertDialog>
          <AlertDialogTrigger>
            <Button
              variant="outline"
              className="mt-4 h-9 w-full border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 hover:text-red-700"
            >
              <Trash2 className="mr-2 h-3.5 w-3.5" />
              Withdraw application
            </Button>
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Withdraw your application?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to withdraw your application for Product
                Designer at Paystack? This action may not be reversible.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>Keep application</AlertDialogCancel>
              <AlertDialogAction
                onClick={onWithdraw}
                className="bg-red-600 hover:bg-red-700"
              >
                Yes, withdraw
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
}

// --------------------------------------------------
// Other tab placeholders
// --------------------------------------------------

function TabPlaceholder({ tab }: { tab: TabValue }) {
  const labels: Record<TabValue, string> = {
    overview: "Overview",
    application: "Application details",
    assessment: "Assessment",
    interview: "Interview",
    messages: "Messages",
    team: "Hiring team",
    documents: "Documents",
    notes: "Notes",
  };

  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardContent className="flex min-h-[260px] flex-col items-center justify-center text-center">
        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
          <FileText className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-sm font-bold text-slate-900">{labels[tab]}</h3>
        <p className="mt-1 max-w-sm text-xs text-slate-500">
          This section will display the {labels[tab].toLowerCase()} information
          for this application.
        </p>
      </CardContent>
    </Card>
  );
}

// --------------------------------------------------
// Main page
// --------------------------------------------------

export default function ApplicationDetailsPage() {
  const [activeTab, setActiveTab] = useState<TabValue>("overview");
  const [status, setStatus] = useState<ApplicationStage>(application.status);

  const handleWithdraw = () => {
    // Replace with your withdrawal API mutation.
    setStatus("rejected");
  };

  return (
    <div className="min-h-screen ">
      <div className="mx-auto max-w-[1500px] space-y-5">
        {/* Job overview */}
        <JobOverview job={application} />

        {/* Application progress */}
        <ApplicationTimeline
          status={status}
          appliedAt={application.appliedAt}
          lastUpdated={application.lastUpdated}
        />

        {/* Tabs */}
        <ApplicationTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main content */}
        {activeTab === "overview" ? (
          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1.35fr_0.95fr]">
            {/* Left column */}
            <div className="space-y-5">
              <ApplicationStatusCard
                status={status}
                lastUpdated={application.lastUpdated}
              />

              <LatestUpdate lastUpdated={application.lastUpdated} />

              <WhatHappensNext status={status} />
            </div>

            {/* Right column */}
            <div className="space-y-5">
              <ApplicationSummary job={application} />

              <SubmittedMaterials materials={application.materials} />

              {status !== "rejected" && status !== "hired" && (
                <WithdrawApplication onWithdraw={handleWithdraw} />
              )}
            </div>
          </div>
        ) : (
          <TabPlaceholder tab={activeTab} />
        )}
      </div>
    </div>
  );
}
