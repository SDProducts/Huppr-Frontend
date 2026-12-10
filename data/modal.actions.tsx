import CompletedProfileSetup from "@/app/candidate/dashboard/_components/create-profile/CompletedProfileSetup";
import Step1 from "@/app/candidate/dashboard/_components/create-profile/Step1";
import Step10 from "@/app/candidate/dashboard/_components/create-profile/Step10";
import Step2 from "@/app/candidate/dashboard/_components/create-profile/Step2";
import Step3 from "@/app/candidate/dashboard/_components/create-profile/Step3";
import Step4 from "@/app/candidate/dashboard/_components/create-profile/Step4";
import Step5 from "@/app/candidate/dashboard/_components/create-profile/Step5";
import Step6 from "@/app/candidate/dashboard/_components/create-profile/Step6";
import Step7 from "@/app/candidate/dashboard/_components/create-profile/Step7";
import Step8 from "@/app/candidate/dashboard/_components/create-profile/Step8";
import Step9 from "@/app/candidate/dashboard/_components/create-profile/Step9";
import { useModal } from "@/context/modal.state";
const modal = useModal.getState();
class ModalActions {
  setUpProfileStep1() {
    modal.openStrong({
      content: <Step1 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-3xl",
    });
  }
  setUpProfileStep2() {
    modal.openStrong({
      content: <Step2 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-3xl",
    });
  }
  setUpProfileStep3() {
    modal.openStrong({
      content: <Step3 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-3xl",
    });
  }
  setUpProfileStep4() {
    modal.openStrong({
      content: <Step4 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-3xl",
    });
  }
  setUpProfileStep5() {
    modal.openStrong({
      content: <Step5 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-3xl",
    });
  }
  setUpProfileStep6() {
    modal.openStrong({
      content: <Step6 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-3xl",
    });
  }
  setUpProfileStep7() {
    modal.openStrong({
      content: <Step7 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-3xl",
    });
  }
  setUpProfileStep8() {
    modal.openStrong({
      content: <Step8 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-5xl",
    });
  }
  setUpProfileStep9() {
    modal.openStrong({
      content: <Step9 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-3xl",
    });
  }
  setUpProfileStep10() {
    modal.openStrong({
      content: <Step10 />,
      bgColor: "bg-slate-100",
      header: (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="flex items-center justify-between gap-7">
              <h2 className="text-2xl font-extrabold flex-1">Create Profile</h2>
            </div>
            <p className="text-sm">Candidate Profile Setup & Ingestion </p>
          </div>
        </div>
      ),
      size: "sm:w-3xl",
    });
  }
  completeProfileSetup() {
    modal.openStrong({
      content: <CompletedProfileSetup />,
      bgColor: "bg-slate-100",
      // header: (
      //   <div className="flex items-center gap-2">
      //     <div className="">
      //       <div className="flex items-center justify-between gap-7">
      //         <h2 className="text-2xl font-extrabold flex-1">All Set</h2>
      //       </div>
      //       <p className="text-sm">
      //         You have successfully completed your profile.
      //       </p>
      //     </div>
      //   </div>
      // ),
      size: "sm:w-xl",
    });
  }
  close() {
    modal.close();
  }
}
export const modalServices = new ModalActions();
