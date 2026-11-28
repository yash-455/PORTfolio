"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2"/><path d="M12 20v2"/>
    <path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/>
    <path d="M2 12h2"/><path d="M20 12h2"/>
    <path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
  </svg>
);

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-10 h-10" />;

  const isDark = resolvedTheme === "dark";
  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = isDark ? "light" : "dark";
    const viewTransitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => ViewTransition;
    };

    if (!viewTransitionDocument.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    const root = document.documentElement;
    const { clientX, clientY } = event;
    const radius = Math.hypot(
      Math.max(clientX, window.innerWidth - clientX),
      Math.max(clientY, window.innerHeight - clientY),
    );

    root.style.setProperty("--theme-transition-x", `${clientX}px`);
    root.style.setProperty("--theme-transition-y", `${clientY}px`);
    root.style.setProperty("--theme-transition-radius", `${radius}px`);
    root.setAttribute("data-theme-transition", "");

    const transition = viewTransitionDocument.startViewTransition.call(document, () => {
      flushSync(() => setTheme(nextTheme));
    });

    void transition.finished.finally(() => {
      root.removeAttribute("data-theme-transition");
      root.style.removeProperty("--theme-transition-x");
      root.style.removeProperty("--theme-transition-y");
      root.style.removeProperty("--theme-transition-radius");
    });
  };

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggleTheme}
      className="text-muted hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10 w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
    >
      {isDark ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}