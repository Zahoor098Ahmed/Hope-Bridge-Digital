"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides the public header/footer on the admin panel, which has its own layout. */
export function ChromeGate({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (path?.startsWith("/admin")) return null;
  return <>{children}</>;
}
