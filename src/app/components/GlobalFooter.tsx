"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function GlobalFooter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // The homepage renders its footer inside its own scroll container.
  if (pathname === "/") return null;
  return <>{children}</>;
}
