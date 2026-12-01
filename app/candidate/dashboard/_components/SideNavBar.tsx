"use client";
import { navigation } from "@/data/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideNavBar() {
  const pathname = usePathname();
  return (
    <div className="flex flex-col justify-center h-full">
      {navigation.candidate.map((c, i) => (
        <Link
          href={c.path}
          className={cn(
            "flex items-start gap-2 rounded-lg py-2 px-4",
            pathname === c.path
              ? "text-primary bg-primary/5 border border-primary/15"
              : ""
          )}
          key={i}
        >
          <div
            className={cn(
              "size-8 flex items-center justify-center rounded-sm",
              c.accent
            )}
          >
            <c.icon className="size-5" />
          </div>
          <div className="flex-1">
            <div
              className={cn(
                "text-sm",
                pathname === c.path ? "font-extrabold" : ""
              )}
            >
              {c.label}
            </div>
            <p
              className={cn(
                "text-xs leading-[1.1] text-slate-400",
                pathname === c.path && "text-primary/70"
              )}
            >
              {c.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
