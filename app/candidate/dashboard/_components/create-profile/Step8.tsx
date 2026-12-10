"use client";
import Checkbox from "@/components/form/Checkbox";
import Input from "@/components/form/Input";
import RadioGroup from "@/components/form/RadioGroup";
import SearchableSelect from "@/components/form/SearchableSelect";
import { InLineLoader } from "@/components/global/PageLoader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { modalServices } from "@/data/modal.actions";
import { useGetMyProfile, usePatchMyProfile } from "@/hooks/job seeker/useJobs";
import { cn, labelCase } from "@/lib/utils";
import { Form, Formik } from "formik";
import { ArrowRight, Loader2 } from "lucide-react";
import * as yup from "yup";
const employmentTypeOptions = ["full_time", "contract", "part_time"].map(
  (i) => ({
    label: `${labelCase(i)} Employment`,
    value: i,
  })
);
const workArrangementOptions = ["remote", "hybrid", "on_site"].map((i) => ({
  label: `${labelCase(i)}`,
  value: i,
}));
const noticePeriodOptions = ["2 weeks", "4 weeks", "8 weeks"].map((i) => ({
  label: labelCase(i),
  value: i,
}));
const relocationOptions = ["yes", "no"].map((i) => ({
  label: labelCase(i),
  value: i,
}));
export default function Step8() {
  const { data, isLoading } = useGetMyProfile();
  const { mutate: saveChanges, isPending } = usePatchMyProfile();
  if (isLoading) {
    return <InLineLoader />;
  }
  const userData = data?.data;
  const preferences = userData?.preferences;

  const formData = {
    employmentTypes: preferences?.employmentTypes || [],
    workArrangements: preferences?.workArrangements || [],
    availability: preferences?.availability || "",
    willingToRelocate: preferences?.willingToRelocate ? "yes" : "no",
    locations: preferences?.locations || "",
    salaryMin: preferences?.salaryMin || 75000,
    salaryMax: preferences?.salaryMax || 200000,
    currency: preferences?.currency || "NGN",
  };

  const validation = yup.object({
    salaryMin: yup.string().trim().required("Name is required"),
    salaryMax: yup.string().trim().required("Name is required"),
    availability: yup.string().trim().required("Name is required"),
    willingToRelocate: yup.string().trim().required("Name is required"),
    employmentTypes: yup
      .array()
      .min(1, "Add at least one")
      .required("employment type is required"),
    workArrangements: yup
      .array()
      .min(1, "Add at least one")
      .required("work arrangement type is required"),
  });
  function handleSave(params: typeof formData) {
    const { willingToRelocate, locations, ...rest } = params;
    const payload: PatchMyProfilePayload = {
      preferences: {
        ...rest,
        willingToRelocate: willingToRelocate === "yes" ? true : false,
        locations: typeof locations === "string" ? [locations] : locations,
      },
    };
    saveChanges(payload, {
      onSuccess() {
        modalServices.setUpProfileStep9();
      },
    });
  }

  return (
    <div className="p-4 space-y-12">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <div className="">Step 8 of 10</div>
          <div className="text-primary">{data?.progressPercent || 0}%</div>
        </div>
        <Progress
          value={(data?.progressPercent || 0) + 1}
          indicatorClassName=""
        />
      </div>
      <Formik
        initialValues={formData}
        validateOnMount
        validationSchema={validation}
        onSubmit={handleSave}
      >
        {({ isValid }) => {
          return (
            <Form className="space-y-12">
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-2xl space-y-10">
                  <div className="flex justify-between items-start">
                    <div className="">
                      <div className="flex gap-2 items-center">
                        <h2 className="font-bold">Job Preferences</h2>
                        <div className="bg-primary/5 p-1.5 font-semibold rounded-sm text-primary text-xs">
                          Crucial for Vita Match
                        </div>
                      </div>
                      <p className="text-xs text-slate-400">
                        Determines automated recruiter routing and salary filter
                        match thresholds.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-6">
                      <div className="">
                        <Checkbox
                          name="employmentTypes"
                          type="multiple"
                          options={employmentTypeOptions}
                          orientationStyle="grid gap-1"
                          label="Employment Type"
                          labelClassName="font-bold"
                        />
                      </div>
                      <div className="">
                        <Checkbox
                          name="workArrangements"
                          type="multiple"
                          options={workArrangementOptions}
                          orientationStyle="grid gap-1"
                          label="Work Arrangement"
                          labelClassName="font-bold"
                        />
                      </div>
                      <div className="space-y-4">
                        <SearchableSelect
                          name="availability"
                          options={noticePeriodOptions}
                          label="Availability / Notice"
                          labelClassName="font-bold text-sm! mb-1.5"
                        />
                        <RadioGroup
                          name="willingToRelocate"
                          options={relocationOptions}
                          orientation="horizontal"
                          label="Willingness to Relocate"
                          labelClassName="font-bold!"
                          optionClassName="font-medium min-w-[calc(48%)] max-w-[calc(48%)]"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-[2fr_1fr] gap-4">
                      <Input
                        name="locations"
                        placeholder="San Francisco Bay Area, New York (NYC), or Remote (US/Global)"
                        label="Target Locations & Hubs"
                        LabelClassName="text-sm mb-1 font-bold"
                      />
                      <div className="space-y-1">
                        <p className=" font-bold text-sm">
                          Expected Base (NGN / yr)
                        </p>
                        <div className="flex items-center gap-2">
                          <Input formatMoney name="salaryMin" />
                          <div className="">to</div>
                          <Input formatMoney name="salaryMax" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200 pt-6">
                <Button
                  className={cn("p-4.5")}
                  variant={"ghost"}
                  onClick={modalServices.setUpProfileStep7}
                >
                  <span>Back</span>
                </Button>
                <Button
                  type="submit"
                  className={cn("p-4.5")}
                  disabled={isLoading || isPending || !isValid}
                >
                  <span>{isPending ? "Saving" : "Proceed"}</span>
                  {isPending ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <ArrowRight />
                  )}
                </Button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}
