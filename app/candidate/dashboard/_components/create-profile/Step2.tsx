"use client";
import Input from "@/components/form/Input";
import { InLineLoader } from "@/components/global/PageLoader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { modalServices } from "@/data/modal.actions";
import { useGetMyProfile, usePatchMyProfile } from "@/hooks/job seeker/useJobs";
import { cn } from "@/lib/utils";
import { Form, Formik } from "formik";
import { ArrowRight, Loader2, PencilSparkles } from "lucide-react";
import * as yup from "yup";

export default function Step2() {
  const { data, isLoading } = useGetMyProfile();
  const { mutate: saveChanges, isPending } = usePatchMyProfile();
  if (isLoading) {
    return <InLineLoader />;
  }
  const userData = data?.data;

  const formData = {
    headline: userData?.headline || "",
    summary: userData?.summary || "",
  };

  const validation = yup.object({
    headline: yup.string().required("required"),
    summary: yup.string().required("required"),
  });

  function handleSave(params: typeof formData) {
    saveChanges(params, {
      onSuccess() {
        modalServices.setUpProfileStep3();
      },
    });
  }

  return (
    <div className="p-4 space-y-12">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <div className="">Step 2 of 11</div>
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
                  <div className="flex justify-between items-start">
                    <div className="">
                      <div className="font-bold">Professional Summary</div>
                      <p className="text-xs ">
                        Target architectural scope, leadership paradigm, and
                        core mission.{" "}
                      </p>
                    </div>
                    <div className="px-2 py-1 flex gap-1 bg-primary/10 text-primary border border-primary/30 rounded-full text-xs">
                      <PencilSparkles className="size-4" />
                      <span>Enhance with Vita AI</span>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Input
                      name="headline"
                      label="Headline Title"
                      placeholder="Lead Full-Stack & AI Systems Architect"
                      LabelClassName="text-xs mb-1"
                      className="py-2.5!"
                    />
                    <Input
                      name="summary"
                      type="textarea"
                      label="Executive Biography & Technical Scope"
                      placeholder="Staff software engineer with 8+ years building scalable distributed microservices, TypeScript/React architectures, and LLM orchestration pipelines. Proven track record leading multi-disciplinary core teams, reducing end-to-end model latency by 45%, and architecting mission-critical platforms serving over 4M+ daily active enterprise users."
                      LabelClassName="text-xs mb-1"
                      className="py-2.5!"
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200 pt-6">
                <Button
                  className={cn("p-4.5")}
                  variant={"ghost"}
                  onClick={modalServices.setUpProfileStep1}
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
