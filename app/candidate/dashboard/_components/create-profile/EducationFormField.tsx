"use client";

import { FieldArray, useField, useFormikContext } from "formik";
import { ChevronUp, GraduationCap, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface EducationFormFieldProps {
  name: string;
  disabled?: boolean;
  className?: string;
}

const createEducation = (): CandidateEducationForPatchMyProfilePayload => ({
  institution: "",
  degree: "",
  fieldOfStudy: "",
  grade: "",
  startDate: "",
  endDate: "",
});

function formatDate(value: string) {
  if (!value) return "";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    year: "numeric",
  });
}

function EducationCard({
  education,
  index,
  name,
  expanded,
  onToggle,
  onRemove,
  disabled,
}: {
  education: CandidateEducationForPatchMyProfilePayload;
  index: number;
  name: string;
  expanded: boolean;
  onToggle: () => void;
  onRemove: () => void;
  disabled?: boolean;
}) {
  const { setFieldValue } = useFormikContext();

  const prefix = `${name}[${index}]`;

  const updateField = (
    field: keyof CandidateEducationForPatchMyProfilePayload,
    value: string
  ) => {
    setFieldValue(`${prefix}.${field}`, value);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {/* Summary */}
      <div className="flex items-center justify-between gap-3 p-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <GraduationCap className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h4 className="truncate text-sm font-bold text-slate-900">
              {education.degree || "Degree not specified"}
              {education.fieldOfStudy && ` in ${education.fieldOfStudy}`}
            </h4>

            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
              <span className="font-medium">
                {education.institution || "Institution not specified"}
              </span>

              {(education.startDate || education.endDate) && (
                <>
                  <span>•</span>
                  <span>
                    {formatDate(education.startDate) || "—"} —{" "}
                    {formatDate(education.endDate) || "Present"}
                  </span>
                </>
              )}

              {education.grade && (
                <>
                  <span>•</span>
                  <span className="font-semibold text-emerald-700">
                    GPA {education.grade}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            onClick={onToggle}
            className="p-2 text-slate-400 hover:text-blue-600"
            aria-label={expanded ? "Collapse education" : "Edit education"}
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <Pencil className="h-4 w-4" />
            )}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            onClick={onRemove}
            className="p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
            aria-label="Remove education"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Editable fields */}
      {expanded && (
        <div className="space-y-4 border-t border-slate-100 bg-slate-50/50 p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">Institution</Label>
              <Input
                value={education.institution}
                onChange={(e) => updateField("institution", e.target.value)}
                placeholder="e.g. University of California"
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">Degree</Label>
              <Input
                value={education.degree}
                onChange={(e) => updateField("degree", e.target.value)}
                placeholder="e.g. B.S., M.Sc., Ph.D."
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">Field of Study</Label>
              <Input
                value={education.fieldOfStudy}
                onChange={(e) => updateField("fieldOfStudy", e.target.value)}
                placeholder="e.g. Computer Science"
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">Grade / GPA</Label>
              <Input
                value={education.grade}
                onChange={(e) => updateField("grade", e.target.value)}
                placeholder="e.g. 3.84 / 4.0"
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">Start Date</Label>
              <Input
                type="date"
                value={education.startDate}
                onChange={(e) => updateField("startDate", e.target.value)}
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">End Date</Label>
              <Input
                type="date"
                value={education.endDate}
                min={education.startDate || undefined}
                onChange={(e) => updateField("endDate", e.target.value)}
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function EducationFormField({
  name,
  disabled = false,
  className,
}: EducationFormFieldProps) {
  const [field] = useField<CandidateEducationForPatchMyProfilePayload[]>(name);

  const education: CandidateEducationForPatchMyProfilePayload[] =
    field.value ?? [];

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className={cn("w-full space-y-4", className)}>
      <FieldArray name={name}>
        {({ push, remove }) => (
          <>
            {/* Section heading */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-bold text-slate-900">Education</h3>
                <p className="mt-1 text-[11px] text-slate-400">
                  Academic institutions and degree credentials.
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                disabled={disabled}
                onClick={() => {
                  push(createEducation());
                  setExpandedIndex(education.length);
                }}
                className="p-4 text-xs font-semibold"
              >
                <Plus className="size-3.5" />
                Add Education
              </Button>
            </div>

            {/* Education entries */}
            {education.length > 0 ? (
              <div className="space-y-3">
                {education.map((item, index) => (
                  <EducationCard
                    key={index}
                    education={item}
                    index={index}
                    name={name}
                    expanded={expandedIndex === index}
                    onToggle={() =>
                      setExpandedIndex(expandedIndex === index ? null : index)
                    }
                    onRemove={() => {
                      remove(index);

                      if (expandedIndex === index) {
                        setExpandedIndex(null);
                      } else if (
                        expandedIndex !== null &&
                        expandedIndex > index
                      ) {
                        setExpandedIndex(expandedIndex - 1);
                      }
                    }}
                    disabled={disabled}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center">
                <GraduationCap className="mx-auto h-7 w-7 text-slate-300" />
                <p className="mt-2 text-sm font-semibold text-slate-700">
                  No education added
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Add your academic qualifications.
                </p>
              </div>
            )}
          </>
        )}
      </FieldArray>
    </div>
  );
}
