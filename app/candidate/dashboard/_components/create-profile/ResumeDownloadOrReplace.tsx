"use client";

import { useField } from "formik";
import { Download, FileText, FileUp, ShieldCheck } from "lucide-react";
import { useRef } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ExistingResume {
  name: string;
  size?: number;
  uploadedAt?: string;
  sha256?: string;
  url?: string;
  verified?: boolean;
  isPrimary?: boolean;
}

interface ResumeFileFieldProps {
  name: string;
  existingResume?: ExistingResume | null;
  disabled?: boolean;
  accept?: string;
  maxSize?: number;
  onDownload?: (resume: ExistingResume) => void;
  className?: string;
}

function formatFileSize(bytes?: number) {
  if (!bytes) return "Unknown size";

  const mb = bytes / (1024 * 1024);

  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(bytes / 1024).toFixed(0)} KB`;
}

function formatUploadDate(value?: string) {
  if (!value) return "Uploaded recently";

  return `Uploaded ${new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}

export function ResumeFileField({
  name,
  existingResume,
  disabled = false,
  accept = ".pdf",
  maxSize = 10,
  onDownload,
  className,
}: ResumeFileFieldProps) {
  const [field, meta, helpers] = useField<File | null>(name);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectedFile = field.value;

  const fileName = selectedFile?.name || existingResume?.name;
  const fileSize = selectedFile?.size ?? existingResume?.size;

  const hasResume = Boolean(fileName);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      helpers.setError("Only PDF files are allowed.");
      event.currentTarget.value = "";
      return;
    }

    if (file.size > maxSize * 1024 * 1024) {
      helpers.setError(`File size must not exceed ${maxSize} MB.`);
      event.currentTarget.value = "";
      return;
    }

    helpers.setError(undefined);
    helpers.setValue(file);
    helpers.setTouched(true);

    // Allow selecting the same file again.
    event.currentTarget.value = "";
  };

  const handleDownload = () => {
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      const link = document.createElement("a");

      link.href = url;
      link.download = selectedFile.name;
      link.click();

      URL.revokeObjectURL(url);
      return;
    }

    if (existingResume && onDownload) {
      onDownload(existingResume);
      return;
    }

    if (existingResume?.url) {
      window.open(existingResume.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className={cn("w-full space-y-2", className)}>
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-start sm:justify-between">
        {/* File information */}
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
            <FileText className="h-7 w-7" />
          </div>

          <div className="min-w-0 space-y-0">
            <div className="flex flex-wrap items-center gap-1">
              <h4 className="max-w-full truncate text-sm font-bold text-slate-900">
                {fileName || "No resume uploaded"}
              </h4>

              {hasResume && (
                <Badge className="rounded-full border-0 bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 hover:bg-emerald-100">
                  Primary
                </Badge>
              )}
            </div>

            <p className="text-[11px] text-slate-500">
              {formatFileSize(fileSize)}
              {existingResume?.uploadedAt && !selectedFile && (
                <> · {formatUploadDate(existingResume.uploadedAt)}</>
              )}
              {selectedFile && <> · Ready to upload</>}
            </p>

            {existingResume?.sha256 && !selectedFile && (
              <div className="flex flex-wrap items-center gap-2 text-[10px]">
                <span className="text-slate-400">
                  SHA-256: {existingResume.sha256}
                </span>

                {existingResume.verified && (
                  <>
                    <span className="text-slate-300">•</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <ShieldCheck className="h-3 w-3" />
                      Cryptographically Verified
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">
          {hasResume && (
            <Button
              type="button"
              variant="outline"
              disabled={disabled}
              onClick={handleDownload}
              className="rounded-md border-slate-200 bg-white p-4 text-xs font-semibold"
            >
              <Download className="size-3.5" />
              Download
            </Button>
          )}

          <input
            ref={inputRef}
            type="file"
            accept={accept}
            disabled={disabled}
            onChange={handleFileChange}
            className="hidden"
          />

          <Button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="rounded-md bg-blue-600 p-4 text-xs font-semibold hover:bg-blue-700"
          >
            <FileUp className="size-3.5" />
            {hasResume ? "Replace File" : "Upload Resume"}
          </Button>
        </div>
      </div>

      {meta.error && <p className="text-xs text-red-500">{meta.error}</p>}
    </div>
  );
}
