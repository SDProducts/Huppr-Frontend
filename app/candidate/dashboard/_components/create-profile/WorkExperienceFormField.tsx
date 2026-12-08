"use client";

import { FieldArray, useField, useFormikContext } from "formik";
import {
  BriefcaseBusiness,
  CirclePlus,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import CustomInput from "@/components/form/Input";
import SearchableSelect from "@/components/form/SearchableSelect";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn, labelCase } from "@/lib/utils";

// --------------------------------------------------
// Types
// --------------------------------------------------

interface WorkExperienceFieldProps {
  name: string;
  disabled?: boolean;
  className?: string;
}

const employmentTypesOption = [
  "full_time",
  "part_time",
  "contract",
  "freelance",
  "internship",
  "temporary",
  "self_employed",
].map((i) => ({
  label: labelCase(i),
  value: i,
}));
// --------------------------------------------------
// Helpers
// --------------------------------------------------

const createExperience = (): CandidateExperienceForPatchMyProfilePayload => ({
  // id: crypto.randomUUID(),
  jobTitle: "",
  company: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
  employmentType: "",
});

function formatDate(value: string) {
  if (!value) return "";

  const [year, month] = value.split("-");
  if (!year || !month) return value;

  return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function getDuration(startDate: string, endDate: string) {
  if (!startDate) return "";

  const start = new Date(`${startDate}-01`);
  const end = endDate ? new Date(`${endDate}-01`) : new Date();

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return "";
  }

  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    end.getMonth() -
    start.getMonth();

  if (months < 0) return "";

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  const parts = [];

  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (remainingMonths)
    parts.push(`${remainingMonths} mo${remainingMonths > 1 ? "s" : ""}`);

  return parts.length ? parts.join(" ") : "Less than 1 mo";
}

// --------------------------------------------------
// Single experience card
// --------------------------------------------------

interface ExperienceCardProps {
  experience: CandidateExperienceForPatchMyProfilePayload;
  index: number;
  name: string;
  disabled?: boolean;
  onRemove: () => void;
}

function ExperienceCard({
  experience,
  index,
  name,
  disabled,
  onRemove,
}: ExperienceCardProps) {
  const { setFieldValue, setFieldTouched } = useFormikContext();

  const prefix = `${name}[${index}]`;

  const missingEndDate =
    !experience.current && Boolean(experience.startDate) && !experience.endDate;

  const initials = experience.company
    ? experience.company
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "CO";

  const duration = getDuration(
    experience.startDate,
    experience.current ? "" : experience.endDate || ""
  );

  const updateCurrentRole = (checked: boolean) => {
    setFieldValue(`${prefix}.current`, checked);

    if (checked) {
      setFieldValue(`${prefix}.endDate`, "");
      setFieldTouched(`${prefix}.endDate`, false);
    }
  };

  return (
    <div
      className={cn(
        "rounded-2xl border bg-white p-4 sm:p-5",
        missingEndDate
          ? "border-red-200 ring-1 ring-red-100"
          : "border-slate-200"
      )}
    >
      {/* Card heading */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold",
              experience.current
                ? "bg-blue-50 text-blue-600"
                : "bg-slate-100 text-slate-600"
            )}
          >
            {initials}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-bold text-slate-900">
                {experience.jobTitle || "Untitled Position"}
              </h4>

              {experience.current && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  Current Role
                </span>
              )}

              {missingEndDate && (
                <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-600">
                  Missing End Date
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
              <span className="font-semibold text-blue-600">
                {experience.company || "Company"}
              </span>

              <span>•</span>

              <span>{experience.location || "Location"}</span>

              <span>•</span>

              <span>{experience.current ? "Current" : "Previous role"}</span>
            </div>

            <p className="mt-1.5 text-[11px] text-slate-500">
              {formatDate(experience.startDate) || "Start date"} —{" "}
              {experience.current
                ? "Present"
                : formatDate(experience.endDate || "") || "Incomplete"}
              {duration && ` (${duration})`}
            </p>
          </div>
        </div>

        {/* Card actions */}
        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            onClick={() =>
              document.getElementById(`${prefix}.jobTitle`)?.focus()
            }
            className="p-2 text-slate-400 hover:text-blue-600"
            aria-label="Edit experience"
          >
            <Pencil className="size-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            onClick={onRemove}
            className="p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
            aria-label="Delete experience"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>

      {/* Form fields */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Job title */}
        <div className="space-y-1.5">
          <Label className="text-[11px] font-medium text-slate-500">
            Job Title
          </Label>
          <Input
            id={`${prefix}.jobTitle`}
            name={`${prefix}.jobTitle`}
            value={experience.jobTitle}
            disabled={disabled}
            onChange={(event) =>
              setFieldValue(`${prefix}.jobTitle`, event.target.value)
            }
            placeholder="e.g. Software Engineer"
            className="h-9 text-xs"
          />
        </div>

        {/* Company */}
        <div className="space-y-1.5">
          <Label className="text-[11px] font-medium text-slate-500">
            Company
          </Label>
          <Input
            name={`${prefix}.company`}
            value={experience.company}
            disabled={disabled}
            onChange={(event) =>
              setFieldValue(`${prefix}.company`, event.target.value)
            }
            placeholder="Company name"
            className="h-9 text-xs"
          />
        </div>

        {/* Location */}
        <div className="space-y-1.5">
          <Label className="text-[11px] font-medium text-slate-500">
            Location
          </Label>
          <Input
            name={`${prefix}.location`}
            value={experience.location}
            disabled={disabled}
            onChange={(event) =>
              setFieldValue(`${prefix}.location`, event.target.value)
            }
            placeholder="City, Country"
            className="h-9 text-xs"
          />
        </div>
        {/* Employment Type */}
        <div className="">
          <SearchableSelect
            name={`${prefix}.employmentType`}
            options={employmentTypesOption}
            label="Employment Type"
            placeholder="Select employement type"
            labelClassName="text-[11px] font-medium text-slate-500 mb-1.5"
            className="max-h-11.5!"
          />
        </div>

        {/* Start date */}
        <div className="space-y-1.5">
          <Label className="text-[11px] font-medium text-slate-500">
            Start Date
          </Label>
          <Input
            // type="month"
            type="date"
            name={`${prefix}.startDate`}
            value={experience.startDate}
            disabled={disabled}
            onChange={(event) =>
              setFieldValue(`${prefix}.startDate`, event.target.value)
            }
            className="h-9 text-xs"
          />
        </div>

        {/* End date */}
        <div className="space-y-1.5">
          <Label
            className={cn(
              "text-[11px] font-medium",
              missingEndDate ? "text-red-600" : "text-slate-500"
            )}
          >
            End Date {!experience.current && "*"}
          </Label>

          {experience.current ? (
            <Input
              value="Present (Active)"
              disabled
              className="h-9 bg-slate-100 text-xs text-slate-500"
            />
          ) : (
            <Input
              type="month"
              name={`${prefix}.endDate`}
              value={experience.endDate}
              disabled={disabled}
              onChange={(event) =>
                setFieldValue(`${prefix}.endDate`, event.target.value)
              }
              className={cn(
                "h-9 text-xs",
                missingEndDate && "border-red-300 focus-visible:ring-red-200"
              )}
            />
          )}
        </div>
      </div>

      {/* Currently working */}
      <div className="mt-3 flex items-center gap-2">
        <Checkbox
          id={`${prefix}.current`}
          checked={experience.current}
          disabled={disabled}
          onCheckedChange={(checked) => updateCurrentRole(checked === true)}
        />

        <Label
          htmlFor={`${prefix}.current`}
          className="cursor-pointer text-xs font-medium text-slate-700"
        >
          Currently working in this role
        </Label>
      </div>

      {/* Responsibilities */}
      <div className="mt-4 space-y-1.5">
        <Label className="text-[11px] font-medium text-slate-500">
          Key Responsibilities & Scaled Achievements
        </Label>
        <CustomInput
          name={`${prefix}.description`}
          placeholder="Describe your responsibilities, achievements, and impact..."
          rows={2}
          type="textarea"
        />
        {/* <Textarea
          name={`${prefix}.description`}
          value={experience.description}
          disabled={disabled}
          onChange={(event) =>
            setFieldValue(`${prefix}.description`, event.target.value)
          }
          placeholder="Describe your responsibilities, achievements, and impact..."
          className="min-h-[75px] resize-none text-xs leading-relaxed"
        /> */}
      </div>
    </div>
  );
}

// --------------------------------------------------
// Main Formik field
// --------------------------------------------------

export function WorkExperienceField({
  name,
  disabled = false,
  className,
}: WorkExperienceFieldProps) {
  const [field, meta] =
    useField<CandidateExperienceForPatchMyProfilePayload[]>(name);

  const experiences = field.value ?? [];

  return (
    <div className={cn("w-full space-y-4", className)}>
      <FieldArray name={name}>
        {({ push, remove }) => (
          <>
            {/* Section heading */}
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-bold text-slate-900">Work Experience</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Unlimited milestones supported. Seniority trajectory mapped
                  automatically.
                </p>
              </div>

              <Button
                type="button"
                disabled={disabled}
                onClick={() => push(createExperience())}
                className="rounded-full p-4 text-xs font-semibold"
              >
                <Plus className="mr-1.5 h-4 w-4" />
                Create New Experience
              </Button>
            </div>

            {/* Experience cards */}
            {experiences.length > 0 ? (
              <div className="space-y-4">
                {experiences.map((experience, index) => (
                  <ExperienceCard
                    key={experience.id || index}
                    experience={experience}
                    index={index}
                    name={name}
                    disabled={disabled}
                    onRemove={() => remove(index)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-10 text-center">
                <BriefcaseBusiness className="h-7 w-7 text-slate-300" />
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No work experience added
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Add your current or previous work experience.
                </p>
              </div>
            )}

            {/* Add previous experience */}
            <button
              type="button"
              disabled={disabled}
              onClick={() => push(createExperience())}
              className="flex h-6 cursor-pointer w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 px-4 text-xs font-semibold text-slate-600 transition-colors hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CirclePlus className="size-4" />
              Add Prior Experience Entry (Startups, Contracts, Advisory)
            </button>
          </>
        )}
      </FieldArray>

      {meta.touched && meta.error && typeof meta.error === "string" && (
        <p className="text-xs text-red-500">{meta.error}</p>
      )}
    </div>
  );
}
