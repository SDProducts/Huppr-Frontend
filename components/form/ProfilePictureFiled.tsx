"use client";

import { useField } from "formik";
import { Camera, ImagePlus } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProfilePictureFieldProps {
  name: string;
  displayName: string;
  className?: string;
  accept?: string;
  maxSizeMB?: number;
  disabled?: boolean;
}

export function ProfilePictureField({
  name,
  displayName,
  className,
  accept = "image/jpeg,image/png,image/webp",
  maxSizeMB = 5,
  disabled = false,
}: ProfilePictureFieldProps) {
  const [field, meta, helpers] = useField<File | string | null>(name);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const [preview, setPreview] = useState<string | undefined>(
    typeof field.value === "string" ? field.value : undefined
  );
  const [error, setError] = useState("");

  useEffect(() => {
    if (field.value instanceof File) {
      const objectUrl = URL.createObjectURL(field.value);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }

    setPreview(typeof field.value === "string" ? field.value : undefined);
  }, [field.value]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];

    if (!file) return;

    setError("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      event.currentTarget.value = "";
      return;
    }

    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Image must not exceed ${maxSizeMB}MB.`);
      event.currentTarget.value = "";
      return;
    }

    helpers.setValue(file);
    helpers.setTouched(true);
  };

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const fileSize =
    field.value instanceof File
      ? `${(field.value.size / (1024 * 1024)).toFixed(1)}MB`
      : "JPG/PNG";

  return (
    <div
      className={cn(
        "flex w-full flex-col items-center rounded-xl border border-slate-100 p-4 space-y-2",
        className
      )}
    >
      {/* Image preview */}
      <div className="relative">
        <Avatar className="size-25 border-[3px] border-white shadow-sm ring-1 ring-slate-100">
          <AvatarImage
            src={preview}
            alt={displayName}
            className="object-cover"
          />
          <AvatarFallback className="bg-blue-50 text-xl font-semibold text-blue-600">
            {initials || <Camera className="h-7 w-7" />}
          </AvatarFallback>
        </Avatar>
      </div>
      <div className="text-center">
        {/* Name */}
        <h3 className=" text-sm font-semibold text-slate-900 capitalize">
          {displayName}
        </h3>

        {/* File information */}
        <p className="text-xs text-slate-400">{fileSize}</p>
      </div>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        disabled={disabled}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Upload button */}
      <Button
        type="button"
        variant={"white"}
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        className="mt-2 h-9 p-4 w-full rounded-lg border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
      >
        <ImagePlus className="size-3" strokeWidth={2.5} />
        {preview ? "Change Photo" : "Upload Photo"}
      </Button>

      {/* Validation */}
      {(error || (meta.touched && meta.error)) && (
        <p className="mt-2 text-center text-xs text-red-500">
          {error || meta.error}
        </p>
      )}
    </div>
  );
}
