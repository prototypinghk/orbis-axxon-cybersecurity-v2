"use client";

import { cn } from "@/lib/utils";

/**
 * Renders the uploaded Orbis Digital Services wordmark (white).
 * Asset lives in /public/brand/orbis-logo.svg.
 */
export function OrbisLogo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/orbis-logo.png"
      alt="Orbis Digital Services"
      draggable={false}
      className={cn("h-full w-auto select-none", className)}
    />
  );
}
