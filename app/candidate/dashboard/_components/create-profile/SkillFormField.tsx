"use client";

import { FieldArray, useField, useFormikContext } from "formik";
import { Plus, Sparkles, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface Skill {
  name: string;
  proficiency: SkillProficiency;
}

interface SkillsFormFieldProps {
  name: string;
  disabled?: boolean;
  className?: string;
  suggestions?: string[];
}

const proficiencyOptions = [
  { label: "Beginner", value: "beginner" },
  { label: "Intermediate", value: "intermediate" },
  { label: "Advanced", value: "advanced" },
  { label: "Expert", value: "expert" },
];

export function SkillsFormField({
  name,
  disabled = false,
  className,
  suggestions = [],
}: SkillsFormFieldProps) {
  const { setFieldTouched } = useFormikContext();
  const [field] = useField<SkillForPatchMyProfilePayload[]>(name);

  const skills: SkillForPatchMyProfilePayload[] = field.value ?? [];

  const [skillName, setSkillName] = useState("");
  const [proficiency, setProficiency] = useState<SkillProficiency>("beginner");

  const [inputError, setInputError] = useState("");

  const handleAddSkill = (push: (value: Skill) => void) => {
    const trimmedName = skillName.trim();

    if (!trimmedName) {
      setInputError("Enter a skill name.");
      return;
    }

    const alreadyExists = skills.some(
      (skill) => skill.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (alreadyExists) {
      setInputError("This skill has already been added.");
      return;
    }

    push({
      name: trimmedName,
      proficiency,
    });

    setSkillName("");
    setInputError("");
    setFieldTouched(name, true, false);
  };

  return (
    <div className={cn("w-full space-y-5", className)}>
      <FieldArray name={name}>
        {({ push, remove }) => (
          <>
            {/* Heading */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Skills & Core Competencies
                </h3>
                <p className="mt-1 text-[11px] text-slate-400">
                  Correlated against employer tech stack requirements in
                  real-time.
                </p>
              </div>

              <span className="shrink-0 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
                {skills.length} Verified
              </span>
            </div>

            {/* Skill tags */}
            <div className="flex flex-wrap content-start gap-2.5">
              {skills.map((skill, index) => (
                <div
                  key={`${skill.name}-${index}`}
                  className="inline-flex items-center gap-2 rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1.5"
                >
                  {index === 5 && (
                    <Sparkles className="h-3.5 w-3.5 text-violet-500" />
                  )}

                  <span className="text-xs font-semibold text-slate-800">
                    {skill.name}
                  </span>

                  <span className="text-[10px] text-slate-400">
                    {skill.proficiency
                      ? skill.proficiency.charAt(0).toUpperCase() +
                        skill.proficiency.slice(1)
                      : ""}
                  </span>

                  <div
                    onClick={() => remove(index)}
                    className="ml-0.5 text-slate-400 transition-colors hover:text-red-500 disabled:opacity-50"
                    aria-label={`Remove ${skill.name}`}
                  >
                    <X className="h-3 w-3" />
                  </div>
                </div>
              ))}

              {skills.length === 0 && (
                <p className="py-3 text-xs text-slate-400">
                  No skills added yet.
                </p>
              )}
            </div>

            {/* Add skill */}
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-[1fr_160px_auto]">
              <div className="space-y-1">
                <Input
                  value={skillName}
                  disabled={disabled}
                  onChange={(event) => {
                    setSkillName(event.target.value);
                    setInputError("");
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      handleAddSkill(push);
                    }
                  }}
                  placeholder="+ Add Skill (e.g. Redis, PyTorch, Kubernetes, Vector DB)..."
                  className="p-3 rounded-full text-xs"
                />

                {inputError && (
                  <p className="text-[11px] text-red-500">{inputError}</p>
                )}
              </div>
              <select
                name=""
                id=""
                className="border border-gray-200 rounded-full focus:border-gray-200 focus:outline-none text-xs px-3"
                value={proficiency ?? "beginner"}
                disabled={disabled}
                onChange={(event) => setProficiency(event.target.value)}
              >
                {proficiencyOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                variant="outline"
                disabled={disabled || !skillName.trim()}
                onClick={() => handleAddSkill(push)}
                className="rounded-xl p-4 text-xs font-semibold"
              >
                <Plus className="size-3.5" />
                Add Tag
              </Button>
            </div>

            {/* Optional suggestions */}
            {suggestions.length > 0 && (
              <div className="space-y-2">
                <p className="text-[11px] font-medium text-slate-500">
                  Suggested skills
                </p>

                <div className="flex flex-wrap gap-2">
                  {suggestions
                    .filter(
                      (suggestion) =>
                        !skills.some(
                          (skill) =>
                            skill.name.toLowerCase() ===
                            suggestion.toLowerCase()
                        )
                    )
                    .map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                          push({
                            name: suggestion,
                            proficiency,
                          })
                        }
                        className="rounded-lg border border-dashed border-slate-200 px-2.5 py-1.5 text-xs text-slate-500 hover:border-blue-300 hover:text-blue-600"
                      >
                        + {suggestion}
                      </button>
                    ))}
                </div>
              </div>
            )}
          </>
        )}
      </FieldArray>
    </div>
  );
}
