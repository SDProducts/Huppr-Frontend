"use client";

import { FieldArray, useField, useFormikContext } from "formik";
import { Award, ChevronUp, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface Certification {
  name: string;
  issuer: string;
  credentialId: string;
  credentialUrl: string;
  issueDate: string;
  expiryDate: string;
}

interface CertificationsFormFieldProps {
  name: string;
  disabled?: boolean;
  className?: string;
}

const createCertification = (): Certification => ({
  name: "",
  issuer: "",
  credentialId: "",
  credentialUrl: "",
  issueDate: "",
  expiryDate: "",
});

function formatDate(value: string) {
  if (!value) return "";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

interface CertificationCardProps {
  certification: Certification;
  index: number;
  name: string;
  expanded: boolean;
  disabled?: boolean;
  onToggle: () => void;
  onRemove: () => void;
}

function CertificationCard({
  certification,
  index,
  name,
  expanded,
  disabled,
  onToggle,
  onRemove,
}: CertificationCardProps) {
  const { setFieldValue } = useFormikContext();

  const prefix = `${name}[${index}]`;

  const updateField = (field: keyof Certification, value: string) => {
    setFieldValue(`${prefix}.${field}`, value);
  };

  return (
    <div className="rounded-lg border bg-slate-50 border-slate-200">
      {/* Certification summary */}
      <div className="flex items-start justify-between gap-3 p-2">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Award className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h4 className="text-sm font-semibold line-clamp-1 text-slate-900">
              {certification.name || "Untitled Certification"}
            </h4>

            <div className="line-clamp-1 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
              <span>{certification.issuer || "Issuer not specified"}</span>

              {certification.issueDate && (
                <>
                  <span>•</span>
                  <span>Issued {formatDate(certification.issueDate)}</span>
                </>
              )}
            </div>
            <div className="flex justify-between">
              {certification.credentialId && (
                <p className="text-[10px] text-slate-400">
                  ID: {certification.credentialId}
                </p>
              )}

              {/* {certification.credentialUrl && (
                <a
                  href={certification.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-blue-600 hover:underline"
                >
                  View credential
                  <ExternalLink className="h-3 w-3" />
                </a>
              )} */}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            onClick={onToggle}
            className="p-1 text-slate-400 hover:text-blue-600"
            aria-label="Edit certification"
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
            className="p-1 text-slate-400 hover:text-red-600"
            aria-label="Edit certification"
          >
            <Trash2 className="size-4" />{" "}
          </Button>
        </div>
      </div>

      {/* Editable fields */}
      {expanded && (
        <div className="space-y-4 border-t border-slate-100 bg-slate-50/50 p-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-xs text-slate-600">
                Certification Name
              </Label>
              <Input
                value={certification.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="e.g. AWS Certified Solutions Architect"
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">
                Issuing Organization
              </Label>
              <Input
                value={certification.issuer}
                onChange={(e) => updateField("issuer", e.target.value)}
                placeholder="e.g. Amazon Web Services"
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">Credential ID</Label>
              <Input
                value={certification.credentialId}
                onChange={(e) => updateField("credentialId", e.target.value)}
                placeholder="Enter credential ID"
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-xs text-slate-600">Credential URL</Label>
              <Input
                type="url"
                value={certification.credentialUrl}
                onChange={(e) => updateField("credentialUrl", e.target.value)}
                placeholder="https://..."
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">Issue Date</Label>
              <Input
                type="date"
                value={certification.issueDate}
                onChange={(e) => updateField("issueDate", e.target.value)}
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-slate-600">Expiry Date</Label>
              <Input
                type="date"
                min={certification.issueDate || undefined}
                value={certification.expiryDate}
                onChange={(e) => updateField("expiryDate", e.target.value)}
                disabled={disabled}
                className="h-9 bg-white text-xs"
              />
              <p className="text-[10px] text-slate-400">
                Leave empty if this certification does not expire.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function CertificationsFormField({
  name,
  disabled = false,
  className,
}: CertificationsFormFieldProps) {
  const [field] = useField<CertificationForPatchMyProfilePayload[]>(name);

  const certifications: Certification[] = field.value ?? [];

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className={cn("w-full space-y-4", className)}>
      <FieldArray name={name}>
        {({ push, remove }) => (
          <>
            {/* Heading */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Certifications
                </h3>
                <p className="mt-1 text-[11px] text-slate-400">
                  Cloud architecture and specialized AI certifications.
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                disabled={disabled}
                onClick={() => {
                  push(createCertification());
                  setExpandedIndex(certifications.length);
                }}
                className="h-9 rounded-xl border-slate-200 px-3 text-xs font-semibold"
              >
                <Plus className="mr-1 h-3.5 w-3.5" />
                Add Certification
              </Button>
            </div>

            {/* Certification cards */}
            {certifications.length > 0 ? (
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2 items-start">
                {certifications.map((certification, index) => (
                  <CertificationCard
                    key={index}
                    certification={certification}
                    index={index}
                    name={name}
                    expanded={expandedIndex === index}
                    disabled={disabled}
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
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center">
                <Award className="mx-auto h-7 w-7 text-slate-300" />
                <p className="mt-2 text-sm font-semibold text-slate-700">
                  No certifications added
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Add your professional certifications and credentials.
                </p>
              </div>
            )}
          </>
        )}
      </FieldArray>
    </div>
  );
}
