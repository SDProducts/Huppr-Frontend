"use client";
import { Button } from "@/components/ui/button";
import { modalServices } from "@/data/modal.actions";
import { cn } from "@/lib/utils";
import {
  Bell,
  BriefcaseBusiness,
  Check,
  CircleArrowOutUpRight,
  FileText,
  Puzzle,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CompletedProfileSetup() {
  const router = useRouter();
  function completedSetup() {
    modalServices.close();
    router.push(`/candidate/dashboard/jobs`);
  }
  return (
    <div className={cn("flex flex-col gap-10 sm:p-4")}>
      <div className="">
        <p>Your have successfully completed your profile.</p>
        <h2 className="font-extrabold text-4xl capitalize">
          Find your <b className="text-primary">dream</b> Job
        </h2>
      </div>
      <div className="relative h-70 bg-radial from-primary/50 via-transparent via-40% to-transparent">
        <div className="flex rounded-md items-center gap-2 bg-white shadow-sm z-99 px-2 py-0.5 absolute top-0.5 left-0">
          <div className="size-7 flex items-center justify-center bg-primary/5 rounded-sm">
            <FileText className="size-4" />
          </div>
          <div className="">
            <div className="font-semibold text-sm">Apply for jobs</div>
            <div className="text-xs text-gray-500">in one click</div>
          </div>
        </div>
        <div className="flex rounded-md items-center gap-2 bg-white shadow-sm z-99 px-2 py-0.5 absolute top-12 right-0">
          <div className="size-7 flex items-center justify-center bg-green-500 rounded-full">
            <Check className="size-4 text-white" strokeWidth={4} />
          </div>
          <div className="">
            <div className="font-semibold text-sm">Application submited</div>
            <div className="text-xs text-gray-500">in one click</div>
          </div>
        </div>
        <div className="flex rounded-md items-center gap-2 bg-white shadow-sm z-99 px-2 py-0.5 absolute top-30 left-0">
          <div className="size-7 flex items-center justify-center bg-primary/5 rounded-sm">
            <BriefcaseBusiness className="size-4" />
          </div>
          <div className="">
            <div className="font-semibold text-sm">Track your applications</div>
            <div className="text-xs text-gray-500">in one click</div>
          </div>
        </div>
        <div className="flex rounded-md items-center gap-2 bg-white shadow-sm z-99 px-2 py-0.5 absolute bottom-0 left-20">
          <div className="size-7 flex items-center justify-center bg-primary/5 rounded-sm">
            <Bell className="size-4" />
          </div>
          <div className="">
            <div className="font-semibold text-sm">Get job alerts</div>
            <div className="text-xs text-gray-500">for relevant roles</div>
          </div>
        </div>
        <div className="flex rounded-md items-center gap-2 bg-white shadow-sm z-99 px-2 py-0.5 absolute bottom-15 right-25">
          <div className="size-7 flex items-center justify-center bg-primary/5 rounded-sm">
            <Puzzle className="size-4" />
          </div>
          <div className="">
            <div className="font-semibold text-sm">Discover opportunities</div>
            <div className="text-xs text-gray-500">that match your skills</div>
          </div>
        </div>
        <Image
          src={"/3d-render-afro.png"}
          fill
          alt="3d-afro-man"
          className="object-contain"
        />
      </div>
      <div className="w-full flex justify-end">
        <Button
          onClick={completedSetup}
          className={cn("px-8 py-4.5 text-base rounded-full gap-3")}
        >
          <span>Browse jobs</span>
          <CircleArrowOutUpRight className="size-5" />
        </Button>
      </div>
    </div>
  );
}
