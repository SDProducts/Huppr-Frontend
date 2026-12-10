"use client";
import Input from "@/components/form/Input";
import { InLineLoader } from "@/components/global/PageLoader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { modalServices } from "@/data/modal.actions";
import { useGetMyProfile, usePatchMyProfile } from "@/hooks/job seeker/useJobs";
import { cn } from "@/lib/utils";
import { Form, Formik } from "formik";
import { ArrowRight, Loader2 } from "lucide-react";
import { FaDesktop, FaGithub, FaGlobeAfrica, FaLinkedin } from "react-icons/fa";
import * as yup from "yup";
export default function Step9() {
  const { data, isLoading } = useGetMyProfile();
  const { mutate: saveChanges, isPending } = usePatchMyProfile();
  if (isLoading) {
    return <InLineLoader />;
  }
  const userData = data?.data;
  const links = userData?.links;

  const formData = {
    linkedin: links?.linkedin || "",
    github: links?.github || "",
    website: links?.website || "",
    portfolio: links?.portfolio || "",
  };

  const validation = yup.object({
    linkedin: yup
      .string()
      .url("Enter a valid URL (include http:// or https://)")
      .required("Link is required"),
    github: yup
      .string()
      .url("Enter a valid URL (include http:// or https://)")
      .required("Link is required"),
    website: yup
      .string()
      .url("Enter a valid URL (include http:// or https://)")
      .required("Link is required"),
    portfolio: yup
      .string()
      .url("Enter a valid URL (include http:// or https://)")
      .required("Link is required"),
  });
  function handleSave(params: typeof formData) {
    const payload = {
      links: params,
    };
    saveChanges(payload, {
      onSuccess() {
        modalServices.setUpProfileStep10();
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
                    <div className="grid md:grid-cols-2 gap-2 sm:gap-4">
                      <Input
                        name="linkedin"
                        icon={<FaLinkedin className="text-slate-400" />}
                        label="LinkedIn Profile"
                        placeholder="https://linkedin.com/in/alexmorgan-dev"
                        inputClassName="px-2!"
                        LabelClassName="text-sm mb-1 font-semibold"
                      />
                      <Input
                        name="github"
                        icon={<FaGithub className="text-slate-400" />}
                        label="GitHub Organization / Profile"
                        placeholder="https://github.com/alexmorgan-dev"
                        inputClassName="px-2!"
                        LabelClassName="text-sm mb-1 font-semibold"
                      />
                      <Input
                        name="website"
                        icon={<FaGlobeAfrica className="text-slate-400" />}
                        label="Portfolio & Interactive Demos"
                        placeholder="https://alexmorgan.design"
                        inputClassName="px-2!"
                        LabelClassName="text-sm mb-1 font-semibold"
                      />
                      <Input
                        name="portfolio"
                        icon={<FaDesktop className="text-slate-400" />}
                        label="Personal Website / Tech Blog"
                        placeholder="https://alexmorgan.io/notes"
                        inputClassName="px-2!"
                        LabelClassName="text-sm mb-1 font-semibold"
                      />
                    </div>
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
