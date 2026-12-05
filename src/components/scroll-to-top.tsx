"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export function ScrollToTop() {
  const pathname = usePathname();

  React.useEffect(() => {
    // Prevent browser from restoring scroll position automatically
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  React.useLayoutEffect(() => {
    // Scroll window to top immediately on route change
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // Also reset scroll on documentElement and body in case of overflow handling
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Reset any internal scrollable containers (like .content-shell)
    const scrollContainers = document.querySelectorAll<HTMLElement>(
      ".content-shell, main, [data-slot='page-transition']"
    );
    scrollContainers.forEach((el) => {
      el.scrollTop = 0;
    });
  }, [pathname]);

  return null;
}
