"use client";
import { CertificationsFormField } from "@/app/candidate/dashboard/_components/create-profile/CertificationFormField";
import { InLineLoader } from "@/components/global/PageLoader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { modalServices } from "@/data/modal.actions";
import { useGetMyProfile, usePatchMyProfile } from "@/hooks/job seeker/useJobs";
import { cn } from "@/lib/utils";
import { Form, Formik } from "formik";
import { ArrowRight, Loader2 } from "lucide-react";
import * as yup from "yup";

export default function Step7() {
  const { data, isLoading } = useGetMyProfile();
  const { mutate: saveChanges, isPending } = usePatchMyProfile();
  if (isLoading) {
    return <InLineLoader />;
  }
  const userData = data?.data;

  const formData = {
    certifications: userData?.certifications || [],
  };

  const credentialSchema = yup.object({
    name: yup.string().trim().required("Name is required"),
    issuer: yup.string().trim().required("Issuer is required"),
    issueDate: yup.string().trim().required("Issuer is required"),
    credentialId: yup.string().trim().required("Issuer is required"),
    credentialUrl: yup.string().trim().required("Issuer is required"),
  });

  const validation = yup.object({
    certifications: yup
      .array()
      .of(credentialSchema)
      .min(1, "Add at least one Award")
      .required("Award is required"),
  });
  function handleSave(params: typeof formData) {
    saveChanges(params, {
      onSuccess() {
        modalServices.setUpProfileStep8();
      },
    });
  }

  return (
    <div className="p-4 space-y-12">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <div className="">Step 7 of 10</div>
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
                    <CertificationsFormField name="certifications" />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200 pt-6">
                <Button
                  className={cn("p-4.5")}
                  variant={"ghost"}
                  onClick={modalServices.setUpProfileStep6}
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
