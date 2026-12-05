import Header from "@/app/candidate/dashboard/_components/Header";
import SideNavBar from "@/app/candidate/dashboard/_components/SideNavBar";
import React from "react";
interface Prop {
  children: React.ReactNode;
}

export default function layout({ children }: Prop) {
  return (
    <div className="fixed inset-0 z-50 h-screen w-screen bg-slate-100 px-10">
      <Header />
      <div className="flex gap-5 items-start">
        <div className="hidden w-65 bg-transparent md:flex flex-col">
          <SideNavBar />
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto h-[90vh] py-3 scrollbar-hide">
          {children}
        </div>
      </div>
    </div>
  );
}
