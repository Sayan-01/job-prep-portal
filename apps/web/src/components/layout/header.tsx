"use client";

import { usePathname } from "next/navigation";
import { ChevronRight, Search, Bell, User } from "lucide-react";
import { cn } from "@/lib/utils";

import { Settings as SettingsIcon } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const paths = pathname.split("/").filter(Boolean);

  return (
    <header className="h-16 border-b flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mr-4">
        {paths.map((path, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 capitalize"
          >
            {idx > 0 && <ChevronRight size={14} />}
            <span className={cn("font-medium", idx === paths.length - 1 ? "text-foreground" : "")}>{path.replace("-", " ")}</span>
          </div>
        ))}
      </div>

      <div className="flex-1 max-w-xl mx-8 hidden sm:flex items-center relative">
        <Search
          className="absolute left-3 text-muted-foreground pointer-events-none"
          size={18}
        />
        <input
          type="text"
          placeholder="Search for jobs, candidates, resume results..."
          className="w-full bg-muted/50 border rounded-xl py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
        />
      </div>

      <div className="flex items-center gap-3">
        <button className="w-10 h-10 rounded-xl hover:bg-muted transition-colors flex items-center justify-center relative">
          <Bell
            size={20}
            className="text-muted-foreground"
          />
          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-primary rounded-full" />
        </button>
        <button className="w-10 h-10 rounded-xl hover:bg-muted transition-colors flex items-center justify-center text-muted-foreground">
          <SettingsIcon size={20} />
        </button>
        <div className="h-4 w-px bg-border mx-2" />
        <button className="flex items-center gap-2 pr-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <User size={18} />
          </div>
        </button>
      </div>
    </header>
  );
}
