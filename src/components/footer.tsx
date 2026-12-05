"use client";

import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="site-footer w-full max-w-5xl mx-auto px-5 sm:px-8 md:px-12 py-8 md:py-10 mt-auto flex flex-wrap items-center justify-between gap-4 text-sm text-muted border-t border-border">
      <p>© {year ?? 2026} Yash Patel</p>
      <div className="flex gap-6">
        <a href="https://github.com/yash-455" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/yash-patel-72903839a/" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}