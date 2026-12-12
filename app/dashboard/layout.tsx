import { HeaderMenu } from "@/app/dashboard/_components/Header";
import SideNavBar from "@/app/dashboard/_components/SideNavBar";
import { Breadcrumb } from "@/components/global/Breadcrumb";
import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
interface Prop {
  children: React.ReactNode;
}
const dashboardlayout: React.FC<Prop> = ({ children }) => {
  return (
    <SidebarProvider className="bg-dashboard-background">
      <SideNavBar />
      <main className="w-full">
        <HeaderMenu />
        <div className="p-4">
          <div className="py-4">
            <Breadcrumb />
          </div>

          {children}
        </div>
      </main>
    </SidebarProvider>

    // <div className="fixed inset-0 z-50 flex h-screen w-screen bg-dashboard-background">
    //   {/* Sidebar */}
    //   <aside className="hidden w-75 bg-transparent text-adron-black md:flex flex-col border-r border-gray-200">
    //     <SideNavBar />
    //   </aside>

    //   {/* Main Content */}
    //   <div className="flex-1 overflow-y-auto md:mb-0 py-0 sm:py-5 px-2 md:px-0 scrollbar-hide">
    //     <HeaderMenu />
    //     <div className="py-2 px-2 sm:px-6">
    //       <div className="py-4">
    //         <Breadcrumb />
    //       </div>
    //       {children}
    //     </div>
    //   </div>
    // </div>
  );
};

export default dashboardlayout;
