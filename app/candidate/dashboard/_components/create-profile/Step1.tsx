"use client";
import Input from "@/components/form/Input";
import { ProfilePictureField } from "@/components/form/ProfilePictureFiled";
import { ResumeInputField } from "@/components/form/ResumeUploadField";
import { InLineLoader } from "@/components/global/PageLoader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { modalServices } from "@/data/modal.actions";
import { useGetMyProfile, usePatchMyProfile } from "@/hooks/job seeker/useJobs";
import { cn } from "@/lib/utils";
import { Form, Formik } from "formik";
import Cookies from "js-cookie";
import { ArrowRight, CheckCircle2, Loader2, Mail, Phone } from "lucide-react";

export default function Step1() {
  const email = Cookies.get("user_email");
  const { data, isLoading } = useGetMyProfile();
  const { mutate: saveChanges, isPending } = usePatchMyProfile();
  if (isLoading) {
    return <InLineLoader />;
  }
  const userData = data?.data;
  const formData = {
    cv: undefined,
    firstName: userData?.firstName || "",
    lastName: userData?.lastName || "",
    phone: userData?.phone || "",
    location: userData?.location || "",
    profilePicture: undefined,
  };
  function handleSave(params: typeof formData) {
    const { cv, profilePicture, ...rest } = params;
    saveChanges(rest, {
      onSuccess() {
        modalServices.setUpProfileStep2();
      },
    });
  }
  return (
    <div className="p-4 space-y-12">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <div className="">Step 1 of 11</div>
          <div className="text-primary">{data?.progressPercent || 0}%</div>
        </div>
        <Progress
          value={(data?.progressPercent || 0) + 1}
          indicatorClassName=""
        />
      </div>
      <Formik initialValues={formData} onSubmit={handleSave}>
        {({ values }) => {
          const fullName = `${values.firstName || "..."} ${
            values.lastName || "..."
          }`;
          return (
            <Form className="space-y-12">
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-2xl">
                  <ResumeInputField name="cv" />
                  {/* <FileUpload name="cv" label="Upload Cv" /> */}
                </div>
                <div className="p-6 bg-white rounded-2xl space-y-5">
                  <div className="flex justify-between items-start">
                    <div className="">
                      <div className="font-bold">Personsal Information</div>
                      <p className="text-xs ">
                        Core identity validated against enterprise SOC2
                        standards.
                      </p>
                    </div>
                    <div className="px-2 py-1 flex gap-1 bg-emerald-500/10 text-emerald-500 border border-emerald-300 rounded-full text-xs">
                      <CheckCircle2 className="size-4" />
                      <span>Verified</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-[1.7fr_4fr] gap-4">
                    <div className="">
                      <ProfilePictureField
                        name="profilePicture"
                        displayName={fullName}
                        className="bg-gray-200 rounded-lg"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        name="firstName"
                        label="First Name"
                        placeholder="Alex"
                        LabelClassName="text-xs mb-1"
                        className="py-2.5!"
                      />
                      <Input
                        name="lastName"
                        label="Last Name"
                        placeholder="Morgan"
                        LabelClassName="text-xs mb-1"
                        className="py-2.5!"
                      />
                      <div className="cursor-not-allowed">
                        <div className="text-xs mb-1">Email Address</div>
                        <div className="border border-gray-200 rounded-lg px-2 py-2.5 flex gap-1.5 text-sm items-center">
                          <Mail className="size-4 text-gray-300" />
                          <div className="flex-1 truncate">{email}</div>
                        </div>
                      </div>
                      {/* <Input
                        name="headline"
                        label="Headline"
                        LabelClassName="text-xs mb-1"
                        className="py-2.5!"
                        placeholder="e.g. Frontend Developer"
                        inputClassName="px-2!"
                        readonly
                        icon={<Mail className="size-4 text-gray-300" />}
                      /> */}
                      <Input
                        name="phone"
                        label="Phone Number"
                        placeholder="09093334344"
                        LabelClassName="text-xs mb-1"
                        className="py-2.5!"
                        inputClassName="px-2!"
                        icon={<Phone className="size-4 text-gray-300" />}
                      />
                      <div className="col-span-2">
                        <Input
                          name="location"
                          label="Current Location & Geo-Constraint *"
                          LabelClassName="text-xs mb-1"
                          className="py-2.5!"
                          placeholder="Alimosho, Lagos state"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200 pt-6">
                <Button className={cn("p-4.5")} variant={"ghost"}>
                  <span>Reset</span>
                </Button>
                <Button
                  type="submit"
                  className={cn("p-4.5")}
                  disabled={isLoading || isPending}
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
