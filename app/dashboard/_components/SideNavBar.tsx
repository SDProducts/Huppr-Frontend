"use client";
import Logo from "@/assets/huppr_logo2.png";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Spinner } from "@/components/ui/spinner";
import { navigation } from "@/data/constants";
import { useLogout } from "@/hooks/auth/useAuth";
import { cn } from "@/lib/utils";
import { LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

function SideNavBar() {
  const pathname = usePathname();
  const { mutate: logout, isPending: signingOut } = useLogout();
  return (
    <Sidebar collapsible="icon" className="border-gray-200">
      <SidebarHeader className="h-25 flex items-center justify-center relative">
        <SidebarMenuButton className="">
          <Image
            src={Logo}
            alt="HeyHR"
            loading="eager"
            quality={100}
            className="w-auto h-10 object-contain"
          />
          <div className="text-sm text-gray-500 flex-1">workspace</div>
        </SidebarMenuButton>
        <div className="absolute cursor-pointer -right-4 top-4 z-90 bg-dashboard-background rounded-full border border-gray-200 size-10 flex justify-center items-center overflow-hidden">
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <h4 className="text-gray-400 text-xs font-bold">WORKSPACE</h4>
            <hr className="text-gray-300 w-full" />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.workspace.map((item, i) => (
                <>
                  <SidebarMenuItem key={i}>
                    <Link href={item.path} className={cn("capitalize")}>
                      <SidebarMenuButton
                        className={cn(
                          "capitalize",
                          pathname === item.path
                            ? "bg-primary/5 text-primary font-bold"
                            : "text-gray-700 hover:bg-primary/40 hover:text-white"
                        )}
                      >
                        <item.icon
                          strokeWidth={pathname === item.path ? 2.5 : 1.5}
                          size={18}
                        />
                        {item.label}
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                  {item.subMenu && (
                    <SidebarMenuSub>
                      {item.subMenu.map((sub, i) => (
                        <SidebarMenuSubItem key={i}>
                          <SidebarMenuSubButton className="hover:bg-transparent! hover:border-b rounded-none! border-gray-200">
                            <span>{sub.label}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <h4 className="text-gray-400 text-xs font-bold">SYSTEM</h4>
            <hr className="text-gray-300 w-full" />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.system.map((item, i) => (
                <>
                  <SidebarMenuItem key={i}>
                    <Link href={item.path} className={cn("capitalize")}>
                      <SidebarMenuButton
                        className={cn(
                          "capitalize",
                          pathname === item.path
                            ? "bg-primary/5 text-primary font-bold"
                            : "text-gray-700 hover:bg-primary/40 hover:text-white"
                        )}
                      >
                        <item.icon
                          strokeWidth={pathname === item.path ? 2.5 : 1.5}
                          size={18}
                        />
                        {item.label}
                      </SidebarMenuButton>
                    </Link>
                    {item.subMenu && (
                      <SidebarMenuSub>
                        {item.subMenu.map((sub, i) => (
                          <SidebarMenuSubItem key={i}>
                            <Link href={sub.path}>
                              <SidebarMenuSubButton className="hover:bg-transparent! hover:border-b rounded-none! border-gray-200">
                                <span>{sub.label}</span>
                              </SidebarMenuSubButton>
                            </Link>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                </>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenuButton
          onClick={() => logout()}
          variant={"outline"}
          className={cn(
            "border-red-200! text-red-500 hover:bg-red-200 hover:text-red-500"
          )}
          disabled={signingOut}
        >
          {signingOut ? <Spinner /> : <LogOut />}
          <span>{signingOut ? "Signing" : "Sign"} out</span>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
    // <div className="flex flex-col p-5 gap-0 h-screen justify-between overflow-y-auto scrollbar-hide">
    //   <div className="flex items-center gap-2 px-5">
    //     <Image
    //       src={Logo}
    //       alt="HeyHR"
    //       loading="eager"
    //       quality={100}
    //       className="w-auto h-10"
    //     />
    //     <div className="text-sm text-gray-500 flex-1">workspace</div>
    //   </div>
    //   <div className="w-full py-1.5 h-fit! rounded-2xl">
    //     <nav className="space-y-2 px-5 text-sm">
    //       <div className="flex items-center mt-7 gap-2">
    //         <h4 className="text-gray-400 text-xs font-bold">WORKSPACE</h4>
    //         <hr className="text-gray-300 w-full" />
    //       </div>

    //       {navigation.workspace.map((item, i) => (
    //         <Link
    //           key={i}
    //           href={item.path}
    //           className={`flex gap-2 items-center p-2 rounded-lg capitalize ${
    //             pathname === item.path
    //               ? "bg-primary/5 text-primary font-bold"
    //               : "text-gray-700 hover:bg-primary/40 hover:text-white"
    //           }`}
    //         >
    //           <item.icon
    //             strokeWidth={pathname === item.path ? 2.5 : 1.5}
    //             size={18}
    //           />
    //           {item.label}
    //         </Link>
    //       ))}
    //       <div className="flex items-center mt-7 gap-2">
    //         <h4 className="text-gray-400 text-xs font-bold">SYSTEM</h4>
    //         <hr className="text-gray-300 w-full" />
    //       </div>
    //       {navigation.system.map((item, i) => (
    //         <Link
    //           key={i}
    //           href={item.path}
    //           className={`flex gap-2 items-center p-2 rounded-lg capitalize ${
    //             pathname === item.path
    //               ? "bg-primary/5 text-primary font-bold"
    //               : "text-gray-700 hover:bg-primary/40 hover:text-white"
    //           }`}
    //         >
    //           <item.icon
    //             strokeWidth={pathname === item.path ? 2.5 : 1.5}
    //             size={18}
    //           />
    //           {item.label}
    //         </Link>
    //       ))}

    //       <button
    //         onClick={() => logout()}
    //         className="flex items-center w-full px-7 py-1.75 text-[12px] text-red-500 rounded-xl hover:bg-[#FFE6E6]"
    //       >
    //         <LogOut className="mr-2 w-4 h-4" />
    //         Logout
    //       </button>
    //     </nav>
    //   </div>
    // </div>
  );
}

export default SideNavBar;
