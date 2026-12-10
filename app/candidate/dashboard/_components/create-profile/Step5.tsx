"use client";
import { EducationFormField } from "@/app/candidate/dashboard/_components/create-profile/EducationFormField";
import { InLineLoader } from "@/components/global/PageLoader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { modalServices } from "@/data/modal.actions";
import { useGetMyProfile, usePatchMyProfile } from "@/hooks/job seeker/useJobs";
import { cn } from "@/lib/utils";
import { Form, Formik } from "formik";
import { ArrowRight, Loader2 } from "lucide-react";
import * as yup from "yup";

export default function Step5() {
  const { data, isLoading } = useGetMyProfile();
  const { mutate: saveChanges, isPending } = usePatchMyProfile();
  if (isLoading) {
    return <InLineLoader />;
  }
  const userData = data?.data;

  const formData = {
    education: userData?.education || [],
  };

  const educationSchema = yup.object({
    institution: yup.string().trim().required("Institution is required"),

    degree: yup.string().trim().required("Degree is required"),

    fieldOfStudy: yup.string().trim().required("Field of study is required"),
    grade: yup.string().trim().required("Grade is required"),

    startDate: yup.string().required("Start date is required"),
    // .matches(/^\d{4}-\d{2}$/, "Enter a valid start date"),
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
  });

  const validation = yup.object({
    education: yup
      .array()
      .of(educationSchema)
      .min(1, "Add at least one Education")
      .required("Education is required"),
  });
  function handleSave(params: typeof formData) {
    saveChanges(params, {
      onSuccess() {
        modalServices.setUpProfileStep6();
      },
    });
  }

  return (
    <div className="p-4 space-y-12">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <div className="">Step 5 of 10</div>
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
                    <EducationFormField name="education" />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200 pt-6">
                <Button
                  className={cn("p-4.5")}
                  variant={"ghost"}
                  onClick={modalServices.setUpProfileStep4}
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
