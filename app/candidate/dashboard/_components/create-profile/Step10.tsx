"use client";
import { ResumeFileField } from "@/app/candidate/dashboard/_components/create-profile/ResumeDownloadOrReplace";
import { InLineLoader } from "@/components/global/PageLoader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { modalServices } from "@/data/modal.actions";
import {
  useGetMyProfile,
  useGetMyProfileFiles,
  usePatchMyProfileFiles,
} from "@/hooks/job seeker/useJobs";
import { cn } from "@/lib/utils";
import { Form, Formik } from "formik";
import { ArrowRight, Loader2 } from "lucide-react";
import * as yup from "yup";
export default function Step10() {
  const { data: filesData, isLoading: isGettingFiles } =
    useGetMyProfileFiles("cv");
  const { data, isLoading } = useGetMyProfile();
  const { mutate: saveChanges, isPending } = usePatchMyProfileFiles();
  if (isLoading) {
    return <InLineLoader />;
  }
  const userData = data?.data;

  const formData = {
    cv: filesData,
  };

  const validation = yup.object({
    // linkedin: yup
    //   .string()
    //   .url("Enter a valid URL (include http:// or https://)")
    //   .required("Link is required"),
  });
  function handleSave(params: typeof formData) {
    const payload = {
      kind: "cv",
      file: params.cv instanceof File ? params.cv : undefined,
    };
    saveChanges(payload, {
      onSuccess() {
        modalServices.completeProfileSetup();
      },
    });
  }

  return (
    <div className="p-4 space-y-12">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <div className="">Step 9 of 10</div>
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
                        <h2 className="font-bold">
                          Professional Links & Repositories
                        </h2>
                        <div className="bg-primary/5 p-1.5 font-semibold rounded-sm text-primary text-xs">
                          Crucial for Vita Match
                        </div>
                      </div>
                      <p className="text-xs text-slate-400">
                        Public commit histories and design showcases indexed for
                        validation.{" "}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <ResumeFileField name="cv" />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200 pt-6">
                <Button
                  className={cn("p-4.5")}
                  variant={"ghost"}
                  onClick={modalServices.setUpProfileStep8}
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
