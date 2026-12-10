"use client";
import Logo from "@/assets/huppr_logo2.png";
import { PageLoader } from "@/components/global/PageLoader";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { useLogout } from "@/hooks/auth/useAuth";
import { useGetMyProfile } from "@/hooks/job seeker/useJobs";
import { cn, getInitials } from "@/lib/utils";
import {
  FileText,
  Loader2,
  LogOut,
  MessageCircleMore,
  Settings,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const { data, isLoading } = useGetMyProfile();
  const { mutate: logout, isPending } = useLogout();
  function render() {
    if (isLoading) {
      return <PageLoader text="Setting up your profile" />;
    }
    return null;
  }
  const fullname = `${data?.data.firstName || "Incomplete"} ${
    data?.data.lastName || "profile"
  }`;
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
\                "
              >
                <div className="size-8 bg-white text-xs p-1 flex justify-center items-center rounded-full border-2 border-slate-200">
                  {getInitials(fullname)}
                </div>
                <div className="text-left">
                  <div className="text-sm">{fullname}</div>
                </div>
              </NavigationMenuTrigger>
              <NavigationMenuContent className={cn("")}>
                <div className="w-70">
                  <div className="bg-gray-100 h-50 rounded-md p-4 flex flex-col gap-2 justify-center items-center">
                    <Avatar className="size-15! bg-white" size="xl">
                      <AvatarFallback>{getInitials(fullname)}</AvatarFallback>
                    </Avatar>
                    <div className="text-center">
                      <div className="font-semibold">{fullname}</div>
                      <div className="text-xs">
                        {data?.data.headline || "Job seeker"}
                      </div>
                    </div>
                  </div>
                  <ul className=" p-2 text-sm font-medium">
                    <Link
                      href={"/dashboard/teams"}
                      className="p-2 flex items-center gap-1 text-gray-700 hover:border-b border-gray-200"
                    >
                      <User className="size-4" />
                      <div className="">My Profile</div>
                    </Link>
                    <Link
                      href={"/dashboard/teams"}
                      className="p-2 flex items-center gap-1 text-gray-700 hover:border-b border-gray-200"
                    >
                      <MessageCircleMore className="size-4" />
                      <div className="">Messages</div>
                    </Link>
                    <Link
                      href={"/dashboard/teams"}
                      className="p-2 flex items-center gap-1 text-gray-700 hover:border-b border-gray-200"
                    >
                      <FileText className="size-4" />
                      <div className="">My Applications</div>
                    </Link>
                    <Link
                      href={"/dashboard/teams"}
                      className="p-2 flex items-center gap-1 text-gray-700 hover:border-b border-gray-200"
                    >
                      <Settings className="size-4" />
                      <div className="">Settings</div>
                    </Link>
                    <Button
                      variant={"destructive"}
                      className="p-4 w-full mt-4"
                      onClick={() => logout()}
                      disabled={isPending || isLoading}
                    >
                      {isPending ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <LogOut className="size-4" />
                      )}
                      <span className="">
                        {isPending ? "Logging out" : "Logout"}
                      </span>
                    </Button>
                  </ul>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}
