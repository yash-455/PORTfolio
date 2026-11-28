"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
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

  return (
    <div className="site-header w-full border-b border-border">
      <header className="w-full max-w-5xl mx-auto px-6 sm:px-8 md:px-12 py-10 md:py-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-display font-bold text-xl tracking-tight text-foreground hover:opacity-70 transition-opacity"
        >
          yash patel
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors ${
                activeItem?.name === item.name
                  ? "text-foreground font-medium underline decoration-foreground decoration-2 underline-offset-8"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <a className="resume-button" href="/Yash_Patel_Resume.pdf" download>
            <Download size={14} aria-hidden="true" />
            Resume
          </a>
          <ThemeToggle />
        </nav>
      </header>
    </div>
  );
}