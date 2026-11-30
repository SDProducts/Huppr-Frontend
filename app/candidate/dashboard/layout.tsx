import SideNavBar from "@/app/candidate/dashboard/_components/SideNavBar";
import { Breadcrumb } from "@/components/global/Breadcrumb";
import React from "react";
interface Prop {
  children: React.ReactNode;
}

export default function layout({ children }: Prop) {
  return (
    <div className="fixed inset-0 z-50 flex h-screen w-screen bg-slate-100 px-10">
      {/* Sidebar */}
      <aside className="hidden w-65 bg-transparent md:flex flex-col">
        <SideNavBar />
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto md:mb-0 py-0 sm:py-5 px-2 md:px-0 scrollbar-hide">
        <div className="py-2 px-2 sm:px-6">
          <div className="py-4">
            <Breadcrumb />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
