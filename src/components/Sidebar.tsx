"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, LayoutDashboard, Share2, ServerCrash } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "핵심 거시 지표 (Overview)", shortLabel: "거시 지표", href: "/", icon: LayoutDashboard },
    { name: "내부 뇌관 점검 (Distress)", shortLabel: "뇌관 점검", href: "/distress", icon: ServerCrash },
    { name: "지표간 상관관계 (Correlation)", shortLabel: "상관관계", href: "/correlation", icon: Share2 },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex inset-y-0 left-0 z-50 w-64 flex-col border-r border-[#1e293b]/60 bg-[#0a0e17]/95 backdrop-blur-xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-blue-500" />
            <span className="text-xl font-bold tracking-tight text-slate-100">Macro<span className="text-blue-500">Sense</span></span>
          </div>
        </div>
        
        <nav className="flex-1 space-y-2 px-4 py-6 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">대시보드 메뉴</div>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link key={link.href} href={link.href} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors", isActive ? "bg-blue-500/10 text-blue-400" : "text-slate-400 hover:bg-white/5 hover:text-slate-100")}>
                <Icon className="h-5 w-5" />
                <span className="font-medium inline-block truncate">{link.name}</span>
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-[#1e293b]/80 bg-[#0a0e17]/95 backdrop-blur-xl pb-safe">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className={cn("flex flex-col items-center justify-center pt-3 pb-2 flex-1 gap-1.5 transition-colors", isActive ? "text-blue-400" : "text-slate-500 hover:text-slate-300")}>
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium leading-none">{link.shortLabel}</span>
            </Link>
          )
        })}
      </nav>
    </>
  );
}
