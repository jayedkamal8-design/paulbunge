"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TabItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
}

export function Tabs({
  items,
  active,
  onChange,
  className,
  size = "md",
}: {
  items: TabItem[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <div role="tablist" className={cn("flex items-center gap-1 rounded-xl border border-line bg-surface-2/70 p-1", className)}>
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => onChange(item.id)}
            className={cn(
              "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg font-medium transition-colors",
              size === "sm" ? "h-8 px-2.5 text-[12px]" : "h-9 px-3 text-[13px]",
              isActive ? "bg-surface text-ink shadow-soft" : "text-muted hover:text-ink",
            )}
          >
            {item.icon}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
