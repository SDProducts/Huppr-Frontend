"use client";
import Logo from "@/assets/huppr_logo2.png";
import { PageLoader } from "@/components/global/PageLoader";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { useGetMyProfile } from "@/hooks/job seeker/useJobs";
import { cn, getInitials } from "@/lib/utils";
import { FileText, MessageCircleMore, Settings, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const { data, isLoading } = useGetMyProfile();
  function render() {
    if (isLoading) {
      return <PageLoader text="Getting Profile" />;
    }
    return null;
  }
  return (
    <header className="w-full py-3">
      {render()}
      <div className="flex items-center justify-between">
        <div className="relative">
          <Image src={Logo} alt="huppr" className="w-auto h-10" />
        </div>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem className={cn("cursor-pointer")}>
              <NavigationMenuTrigger
                className="
                  bg-transparent
                  px-3 h-12
                  font-medium
                  gap-1
                "
              >
                <div className="size-10 p-1 flex justify-center items-center rounded-full border border-slate-200">
                  {getInitials("Aisha Bello")}
                </div>
                <div className="text-left">
                  <div className="text-base">Aisha Bello</div>
                  <div className="text-xs text-gray-500">Job Seeker</div>
                </div>
              </NavigationMenuTrigger>
              <NavigationMenuContent className={cn("")}>
                <ul className="w-50 p-2 text-sm font-medium divide-y divide-slate-200">
                  <Link
                    href={"/dashboard/teams"}
                    className="p-2 flex items-center gap-2 text-gray-700 hover:text-primary hover:bg-primary/5"
                  >
                    <User className="size-4" />
                    <div className="">My Profile</div>
                  </Link>
                  <Link
                    href={"/dashboard/teams"}
                    className="p-2 flex items-center gap-1 text-gray-700 hover:text-primary hover:bg-primary/5"
                  >
                    <MessageCircleMore className="size-4" />
                    <div className="">Messages</div>
                  </Link>
                  <Link
                    href={"/dashboard/teams"}
                    className="p-2 flex items-center gap-1 text-gray-700 hover:text-primary hover:bg-primary/5"
                  >
                    <FileText className="size-4" />
                    <div className="">My Applications</div>
                  </Link>
                  <Link
                    href={"/dashboard/teams"}
                    className="p-2 flex items-center gap-1 text-gray-700 hover:text-primary hover:bg-primary/5"
                  >
                    <Settings className="size-4" />
                    <div className="">Settings</div>
                  </Link>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}
