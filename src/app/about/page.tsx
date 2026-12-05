import type { Metadata } from "next";
import Link from "next/link";
import {
  aboutProfileFacts,
  certifications,
  currentlySummary,
  education,
  focusPillars,
  publication,
  skillGroups,
} from "@/data/about";

export const metadata: Metadata = {
  title: "About | Yash Patel",
  description:
    "About Yash Patel — Computer Engineering student (2022–2026) focused on Python backend systems, applied GenAI/RAG applications, and digital media.",
};

export default function About() {
  return (
    <main className="content-shell">
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="pt-16 md:pt-24 pb-24">
          <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight text-foreground mb-12">
            About
          </h1>

          <div className="text-muted leading-relaxed max-w-3xl mb-14 text-lg md:text-xl space-y-6">
            <p>
              I am a software developer specializing in robust object-oriented
              architecture, modular Python and FastAPI backend services, and
              clean REST API integration. I explore the intersection of data and
              intelligent systems—building applied LLM and RAG workflows such as
              document summarization and grounded conversational assistants.
            </p>
            <p>
              Alongside engineering, I am completing my Bachelor of Engineering
              in Computer Engineering and have published research on Explainable
              AI and neural network fairness. Beyond code, I have a strong
              interest in digital media, actively practicing video editing,
              kinetic cuts, and automotive cinematography.
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-border py-8 mb-16">
            {aboutProfileFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs uppercase tracking-widest text-muted font-mono mb-2">
                  {fact.label}
                </dt>
                <dd className="text-sm md:text-base text-foreground font-medium leading-snug">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <section className="mb-16">
            <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-6">
              Currently
            </h2>
            <div className="rounded-2xl border border-border bg-foreground/[0.03] p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 text-sm font-medium text-foreground mb-3">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-foreground shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight text-foreground">
                    {currentlySummary.headline}
                  </h3>
                </div>
                <p className="text-base text-muted leading-relaxed">
                  {currentlySummary.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0 text-sm">
                <a
                  href={`mailto:${currentlySummary.email}`}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-foreground text-background font-medium hover:opacity-90 transition-opacity"
                >
                  {currentlySummary.email}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-border text-foreground hover:bg-foreground/[0.05] transition-colors"
                >
                  Contact page &rarr;
                </Link>
              </div>
            </div>
          </section>

          <section className="border-t border-border pt-14 mb-16">
            <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-10">
              How I Build
            </h2>
            <ul
              role="list"
              className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
            >
              {focusPillars.map((pillar) => (
                <li key={pillar.title} className="space-y-3">
                  <h3 className="font-display font-bold text-xl text-foreground tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-border pt-14 mb-16">
            <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-10">
              Technical Stack
            </h2>
            <div className="space-y-8">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <h3 className="text-sm font-mono text-muted md:col-span-4 pt-1">
                    {group.category}
                  </h3>
                  <ul
                    role="list"
                    className="md:col-span-8 flex flex-wrap gap-2"
                  >
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="px-3 py-1 rounded-full text-xs font-medium border border-border text-foreground/85 bg-black/[0.02] dark:bg-white/[0.04]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-border pt-14 mb-16">
            <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-10">
              Education
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
              <span className="text-sm font-mono text-muted md:col-span-3">
                {education.period}
              </span>
              <div className="md:col-span-9">
                <h3 className="font-display font-bold text-xl md:text-2xl text-foreground tracking-tight">
                  {education.degree}
                </h3>
                <p className="text-base text-muted mt-2">
                  {education.institution} &middot; {education.location}
                </p>
              </div>
            </div>
          </section>

          <section className="border-t border-border pt-14 mb-16">
            <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-10">
              Research &amp; Publication
            </h2>
            <article className="rounded-2xl border border-border bg-foreground/[0.03] p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
              <span className="text-sm font-mono text-muted md:col-span-3">
                {publication.year}
              </span>
              <div className="md:col-span-9 space-y-3">
                <h3 className="font-display font-bold text-xl md:text-2xl text-foreground tracking-tight leading-snug">
                  {publication.title}
                </h3>
                <p className="text-sm font-mono text-muted">
                  {publication.venue}
                </p>
                <p className="text-base text-muted leading-relaxed">
                  {publication.summary}
                </p>
              </div>
            </article>
          </section>

          <section className="border-t border-border pt-14 mb-16">
            <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-10">
              Certifications
            </h2>
            <ul role="list" className="divide-y divide-border">
              {certifications.map((cert) => (
                <li
                  key={`${cert.name}-${cert.year}`}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                >
                  <div>
                    <h3 className="text-base md:text-lg font-medium text-foreground">
                      {cert.name}
                    </h3>
                    <p className="text-sm text-muted">{cert.issuer}</p>
                  </div>
                  <span className="text-sm font-mono text-muted shrink-0">
                    {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-border pt-14">
            <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-8">
              Beyond Engineering
            </h2>
            <p className="text-base md:text-lg text-muted max-w-3xl leading-relaxed mb-10">
              Outside of backend architecture and AI workflows, I spend time
              behind the lens and on the timeline—learning automotive
              cinematography, pacing, and kinetic video cuts. Crafting a sharp
              edit and designing a clean API share the same discipline: knowing
              what to keep, what to cut, and how every transition feels.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium pt-2">
              <Link
                href="/projects"
                className="text-foreground underline decoration-foreground underline-offset-4 hover:opacity-75 transition-opacity"
              >
                Explore Projects &rarr;
              </Link>
              <Link
                href="/contact"
                className="text-muted hover:text-foreground underline decoration-border hover:decoration-foreground underline-offset-4 transition-colors"
              >
                Get in Touch &rarr;
              </Link>
              <a
                href="/Yash_Patel_Resume.pdf"
                download
                className="text-muted hover:text-foreground underline decoration-border hover:decoration-foreground underline-offset-4 transition-colors"
              >
                Download Resume &rarr;
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
