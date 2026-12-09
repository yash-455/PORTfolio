"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Header } from "@/components/header";

const name = "Yash Patel";
const scrambleCharacters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function ScrambleName() {
  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    let frame = 0;
    const totalFrames = 42;
    const interval = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const next = name
        .split("")
        .map((character, index) => {
          if (character === " ") return " ";
          const characterProgress = index / name.length;
          if (characterProgress < progress - 0.08) return character;
          if (characterProgress > progress + 0.08) return "";
          return scrambleCharacters[
            Math.floor(Math.random() * scrambleCharacters.length)
          ];
        })
        .join("");

      setDisplayName(frame >= totalFrames ? name : next);
      if (frame >= totalFrames) window.clearInterval(interval);
    }, 45);

    return () => window.clearInterval(interval);
  }, []);

  return <span aria-label={name}>{displayName}</span>;
}

export function HeroLanding() {
  return (
    <main className="landing-shell">
      <Header />

      <section className="landing-hero">
        <div className="hero-top">
          <div className="hero-copy">
            <p className="hero-statement">
              From pixels to algorithms,
              <br />
              I engineer software built
              <br />
              for real-world impact.
            </p>
            <p className="hero-substatement">
              Building intuitive interfaces, reliable systems, and AI-powered
              applications.
            </p>
          </div>

          <div className="hero-quick-links">
            <Link href="/projects">Explore Projects &rarr;</Link>
            <Link href="/about">About Me &rarr;</Link>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-meta" aria-label="Profile highlights">
            <span>Full-stack engineering</span>
            <i aria-hidden="true" />
            <span>Backend &amp; AI systems</span>
            <i aria-hidden="true" />
            <span>Ahmedabad, IND</span>
            <i aria-hidden="true" />
            <Link href="/contact">Open to work</Link>
          </div>

          <h1 className="hero-name">
            <ScrambleName />
          </h1>
        </div>
      </section>

      <footer className="landing-footer">
        <span>&copy; 2026 Yash Patel</span>
        <div className="landing-socials" aria-label="Social links">
          <a href="https://github.com/yash-455" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/yash-patel-72903839a/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:patelyash8938@gmail.com">Email</a>
        </div>
      </footer>
    </main>
  );
}
