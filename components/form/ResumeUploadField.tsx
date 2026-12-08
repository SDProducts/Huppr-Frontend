"use client";

import { useField } from "formik";
import {
  CheckCircle2,
  FileText,
  Pencil,
  RotateCw,
  Sparkles,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ParsingMode = "ai" | "manual";

interface ResumeInputFieldProps {
  name: string;
  existingFileName?: string;
  existingFileSize?: string;
  extractedFieldsCount?: number;
  mode?: ParsingMode;
  onModeChange?: (mode: ParsingMode) => void;
  onReparse?: (file: File | null) => void;
  accept?: string;
  maxSizeMB?: number;
  disabled?: boolean;
  className?: string;
}

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ResumeInputField({
  name,
  existingFileName,
  existingFileSize,
  extractedFieldsCount = 0,
  mode = "ai",
  onModeChange,
  onReparse,
  accept = ".pdf,application/pdf",
  maxSizeMB = 10,
  disabled = false,
  className,
}: ResumeInputFieldProps) {
  const [field, meta, helpers] = useField<File | null>(name);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [parsingMode, setParsingMode] = useState<ParsingMode>(mode);
  const [uploadError, setUploadError] = useState("");

  const selectedFile = field.value;

  const fileName = selectedFile?.name || existingFileName;
  const fileSize = selectedFile
    ? formatFileSize(selectedFile.size)
    : existingFileSize;

  const handleModeChange = (nextMode: ParsingMode) => {
    setParsingMode(nextMode);
    onModeChange?.(nextMode);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];

    if (!file) return;

    setUploadError("");

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setUploadError("Please upload a PDF file.");
      event.currentTarget.value = "";
      return;
    }

    if (file.size > maxSizeMB * 1024 * 1024) {
      setUploadError(`File size must not exceed ${maxSizeMB}MB.`);
      event.currentTarget.value = "";
      return;
    }

    helpers.setValue(file);
    helpers.setTouched(true);
  };

  const handleReparse = () => {
    onReparse?.(selectedFile);
  };

  return (
    <div
      className={cn(
        "w-full rounded-xl border border-slate-200 bg-white p-3.5",
        className
      )}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        {/* File information */}
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
            <FileText className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <p className="max-w-full truncate text-sm font-semibold text-slate-800">
                {fileName || "No resume uploaded"}
              </p>

              {fileSize && (
                <span className="shrink-0 text-[11px] text-slate-400">
                  ({fileSize})
                </span>
              )}
            </div>

            {extractedFieldsCount > 0 && (
              <div className="mt-2 inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-700">
                <CheckCircle2 className="h-3 w-3" />
                {extractedFieldsCount} Fields Auto-Extracted
              </div>
            )}

            {uploadError && (
              <p className="mt-1.5 text-xs text-red-500">{uploadError}</p>
            )}

            {meta.touched && meta.error && !uploadError && (
              <p className="mt-1.5 text-xs text-red-500">{meta.error}</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          {/* Parsing mode */}
          <div className="inline-flex h-8.5 p-0.5 items-start rounded-lg border border-slate-200 bg-slate-50">
            <div
              onClick={() => handleModeChange("ai")}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-[11px] font-medium transition-colors",
                parsingMode === "ai"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              <Sparkles className="size-3" />
              AI Ingestion
            </div>

            <div
              onClick={() => handleModeChange("manual")}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-[11px] font-medium transition-colors",
                parsingMode === "manual"
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              <Pencil className="size-3" />
              Manual
            </div>
          </div>

          {/* Re-parse */}
          <Button
            type="button"
            variant="outline"
            disabled={disabled || !fileName}
            onClick={handleReparse}
            className="h-8 py-2 rounded-lg border-slate-200 px-3 text-[11px] font-medium text-slate-600"
          >
            <RotateCw className="size-3" />
            Re-parse
          </Button>

          {/* Upload new CV */}
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            disabled={disabled}
            onChange={handleFileChange}
            className="hidden"
          />

          <Button
            type="button"
            disabled={disabled}
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg bg-blue-600 p-4 text-[11px] font-medium text-white hover:bg-blue-700"
          >
            <Upload className="size-4" />
            Upload New CV
          </Button>
        </div>
      </div>
    </div>
  );
}
