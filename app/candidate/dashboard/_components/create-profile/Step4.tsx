"use client";
import { WorkExperienceField } from "@/app/candidate/dashboard/_components/create-profile/WorkExperienceFormField";
import { InLineLoader } from "@/components/global/PageLoader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { modalServices } from "@/data/modal.actions";
import { useGetMyProfile, usePatchMyProfile } from "@/hooks/job seeker/useJobs";
import { cn } from "@/lib/utils";
import { Form, Formik } from "formik";
import { ArrowRight, Loader2 } from "lucide-react";
import * as yup from "yup";

export default function Step4() {
  const { data, isLoading } = useGetMyProfile();
  const { mutate: saveChanges, isPending } = usePatchMyProfile();
  if (isLoading) {
    return <InLineLoader />;
  }
  const userData = data?.data;

  const formData = {
    experience: userData?.experience || [],
  };

  const experienceSchema = yup.object({
    jobTitle: yup.string().trim().required("Job title is required"),

    company: yup.string().trim().required("Company name is required"),

    location: yup.string().trim().required("Location is required"),

    startDate: yup.string().required("Start date is required"),
    // .matches(/^\d{4}-\d{2}$/, "Enter a valid start date"),

    current: yup.boolean().required(),

    endDate: yup.string().when("currentlyWorking", {
      is: false,
      then: (schema) =>
        schema
          .required("End date is required")
          .matches(/^\d{4}-\d{2}$/, "Enter a valid end date")
          .test(
            "end-date-after-start",
            "End date must be after start date",
            function (value) {
              const { startDate } = this.parent;

              if (!value || !startDate) return true;

              return value >= startDate;
            }
          ),
      otherwise: (schema) => schema.notRequired(),
    }),

    description: yup
      .string()
      .trim()
      .required("Responsibilities and achievements are required")
      .min(10, "Please provide at least 10 characters"),
  });

  const validation = yup.object({
    experience: yup
      .array()
      .of(experienceSchema)
      .min(1, "Add at least one work experience")
      .required("Work experience is required"),
  });
  function handleSave(params: typeof formData) {
    const experience = params.experience.map((i) => ({
      jobTitle: i.jobTitle,
      company: i.company,
      location: i.location,
      startDate: i.startDate,
      endDate: i.endDate || undefined,
      current: i.current,
      description: i.description,
      employmentType: i.employmentType,
    }));

    saveChanges(
      { experience: experience },
      {
        onSuccess() {
          modalServices.setUpProfileStep5();
        },
      }
    );
  }

  return (
    <div className="p-4 space-y-12">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <div className="">Step 4 of 10</div>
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
                <div className="p-6 bg-white rounded-2xl space-y-5">
                  <div className="grid gap-2">
                    <WorkExperienceField name="experience" />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200 pt-6">
                <Button
                  className={cn("p-4.5")}
                  variant={"ghost"}
                  onClick={modalServices.setUpProfileStep3}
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
