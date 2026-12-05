"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const activeItem = navItems.find((item) => item.href === pathname);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileNavId = useId();

  return (
    <div className="site-header w-full border-b border-border">
      <header className="w-full max-w-5xl mx-auto px-5 sm:px-8 md:px-12 py-4 md:py-10 lg:py-12 flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-display font-bold text-lg sm:text-xl tracking-tight text-foreground hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
        >
          yash patel
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-sm"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap transition-colors ${
                activeItem?.name === item.name
                  ? "text-foreground font-medium underline decoration-foreground decoration-2 underline-offset-8"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <a
            className="resume-button whitespace-nowrap shrink-0"
            href="/Yash_Patel_Resume.pdf"
            download
          >
            <Download size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>
          <ThemeToggle />
        </nav>

        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <a
            className="resume-button whitespace-nowrap"
            href="/Yash_Patel_Resume.pdf"
            download
          >
            <Download size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileNavId}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="text-muted hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10 w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <nav
          id={mobileNavId}
          aria-label="Mobile"
          className="md:hidden border-t border-border w-full max-w-5xl mx-auto px-5 sm:px-8 py-3 flex flex-col gap-1 text-sm"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] px-2 rounded-lg flex items-center transition-colors ${
                activeItem?.name === item.name
                  ? "text-foreground font-medium bg-foreground/[0.05]"
                  : "text-muted hover:text-foreground hover:bg-foreground/[0.03]"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
