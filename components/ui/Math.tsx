"use client";

import katex from "katex";
import { useMemo } from "react";
import { cn } from "@/lib/cn";

export function Math({ tex, block = false, className }: { tex: string; block?: boolean; className?: string }) {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: "ignore",
        output: "html",
      }),
    [tex, block],
  );
  return <span className={cn(block ? "block" : "inline-block align-middle", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

export default Math;
