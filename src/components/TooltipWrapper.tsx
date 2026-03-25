"use client";

import React, { useState } from "react";
import { HelpCircle } from "lucide-react";

interface TooltipWrapperProps {
  title: string;
  content: string;
  source?: string;
  children: React.ReactNode;
}

export default function TooltipWrapper({ title, content, source, children }: TooltipWrapperProps) {
  const [show, setShow] = useState(false);
  
  return (
    <div 
      className="relative flex items-center gap-1.5 cursor-pointer"
      onMouseEnter={() => setShow(true)} 
      onMouseLeave={() => setShow(false)}
      onClick={() => setShow(!show)}
    >
      {children}
      <HelpCircle className="h-4 w-4 text-slate-400 cursor-help hover:text-white transition-colors" />
      
      {show && (
        <div className="absolute z-50 bottom-full left-0 md:left-1/2 md:-translate-x-1/2 mb-3 w-72 p-4 bg-slate-800 text-sm text-slate-300 border border-slate-700/80 rounded-xl shadow-2xl backdrop-blur-md flex flex-col gap-2">
          <p className="font-semibold text-blue-400 leading-none">{title}</p>
          <p className="leading-snug">{content}</p>
          {source && (
            <div className="mt-1 pt-2 border-t border-slate-700/80 text-xs text-slate-400 font-medium tracking-wide">
              출처: {source}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
