"use client";
import TagsInput from "@/components/form/TagsInput";
import { InLineLoader } from "@/components/global/PageLoader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { modalServices } from "@/data/modal.actions";
import { useGetMyProfile, usePatchMyProfile } from "@/hooks/job seeker/useJobs";
import { cn } from "@/lib/utils";
import { Form, Formik } from "formik";
import { AlertCircle, ArrowRight, Lightbulb, Loader2 } from "lucide-react";
import * as yup from "yup";

export default function Step3() {
  const { data, isLoading } = useGetMyProfile();
  const { mutate: saveChanges, isPending } = usePatchMyProfile();
  if (isLoading) {
    return <InLineLoader />;
  }
  const userData = data?.data;

  const formData = {
    preferredTitles: userData?.preferredTitles || [],
  };

  const validation = yup.object({
    preferredTitles: yup.array().required("required"),
  });

  function handleSave(params: typeof formData) {
    saveChanges(params, {
      onSuccess() {
        modalServices.setUpProfileStep4();
      },
    });
  }

  return (
    <div className="p-4 space-y-12">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <div className="">Step 3 of 11</div>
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
                      <div className="flex items-center gap-2">
                        <div className="font-bold">Preferred Job Titles</div>
                        {!isValid && (
                          <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-3 py-1 rounded-sm text-xs">
                            Required to Apply
                          </div>
                        )}
                      </div>
                      <p className="text-xs ">
                        Taxonomies evaluated by Vita fit algorithm to rank
                        candidate relevancy.{" "}
                      </p>
                    </div>
                    {!isValid && (
                      <div className="px-2 py-1 flex gap-1 bg-red-500/10 text-red-500 border border-red-500/30 rounded-full text-xs">
                        <AlertCircle className="size-4" />
                        <span>Action Required</span>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-2">
                    <div className="flex gap-2 font-light text-sm text-yellow-700 bg-yellow-700/10 border border-yellow-700/30 rounded-lg p-3">
                      <Lightbulb />
                      <div className="flex-1">
                        <b className="text-yellow-700 font-bold">
                          Why Vita requires this:{" "}
                        </b>
                        <span>
                          Matching brackets require at least 1 verified primary
                          target taxonomy to index compensation benchmarks. Add
                          your target roles below.
                        </span>
                      </div>
                    </div>
                    <TagsInput
                      name="preferredTitles"
                      inputClassName="rounded-lg"
                      placeholder="Type target title (e.g. Principal AI Platform Engineer, Systems Lead)..."
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200 pt-6">
                <Button
                  className={cn("p-4.5")}
                  variant={"ghost"}
                  onClick={modalServices.setUpProfileStep2}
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
