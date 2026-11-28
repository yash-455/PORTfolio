import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project Not Found | Yash Patel",
    };
  }

  return {
    title: `${project.title} — Detailed Overview | Yash Patel`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const liveUrl = project.links?.live ?? project.liveUrl;
  const repoUrl = project.links?.repo ?? project.repoUrl;
  const projectImages =
    project.images && project.images.length > 0
      ? project.images
      : project.image
      ? [project.image]
      : [];

  return (
    <main className="content-shell">
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 md:px-12">
        <section className="pt-12 md:pt-20 pb-24">
          {/* Back Navigation */}
          <div className="mb-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors group"
            >
              <span className="transition-transform group-hover:-translate-x-1" aria-hidden="true">
                &larr;
              </span>
              <span>Back to all projects</span>
            </Link>
          </div>

          {/* Project Header */}
          <header className="mb-14 pb-12 border-b border-border">
            <div className="flex flex-wrap items-center gap-3 text-xs tracking-widest uppercase text-muted font-mono mb-4">
              {project.year && <span>{project.year}</span>}
              {project.year && project.role && <span>&middot;</span>}
              {project.role && <span>{project.role}</span>}
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-foreground tracking-tight mb-4">
              {project.title}
            </h1>

            {project.tagline && (
              <p className="text-xl md:text-2xl text-foreground/80 font-medium mb-6">
                {project.tagline}
              </p>
            )}

            <p className="text-base md:text-lg text-muted max-w-3xl leading-relaxed mb-8">
              {project.summary}
            </p>

            {/* Quick Links Header */}
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground text-background hover:opacity-90 transition-opacity"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span>GitHub Repository &rarr;</span>
                </a>
              )}
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-foreground/[0.05] transition-colors"
                >
                  <span>Live Application &rarr;</span>
                </a>
              )}
            </div>
          </header>

          <div className="space-y-20">
            {/* 1. Problem Statement Section */}
            {project.details?.problemStatement && (
              <section aria-labelledby="problem-statement-heading">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                  <div className="md:col-span-4">
                    <span className="text-xs font-mono tracking-widest uppercase text-muted">01 / Motivation</span>
                    <h2
                      id="problem-statement-heading"
                      className="font-display font-bold text-2xl md:text-3xl tracking-tight text-foreground mt-2"
                    >
                      Problem Statement
                    </h2>
                  </div>
                  <div className="md:col-span-8 space-y-6">
                    <p className="text-base md:text-lg text-foreground/85 leading-relaxed">
                      {project.details.problemStatement}
                    </p>

                    {project.details.problemKeyPoints && (
                      <div className="rounded-xl border border-border bg-foreground/[0.02] p-5 md:p-6">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
                          Key Challenges Addressed
                        </h3>
                        <ul className="space-y-3">
                          {project.details.problemKeyPoints.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-sm md:text-base text-muted">
                              <span className="text-foreground font-mono mt-0.5">&mdash;</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* 2. Architecture & System Design Section */}
            {project.details && (
              <section aria-labelledby="system-design-heading" className="pt-12 border-t border-border">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                  <div className="md:col-span-4">
                    <span className="text-xs font-mono tracking-widest uppercase text-muted">02 / Engineering</span>
                    <h2
                      id="system-design-heading"
                      className="font-display font-bold text-2xl md:text-3xl tracking-tight text-foreground mt-2"
                    >
                      Architecture &amp; System Design
                    </h2>
                  </div>
                  <div className="md:col-span-8 space-y-8">
                    {project.details.systemDesignOverview && (
                      <p className="text-base md:text-lg text-foreground/85 leading-relaxed">
                        {project.details.systemDesignOverview}
                      </p>
                    )}

                    {/* Component Breakdown Cards */}
                    {project.details.systemComponents && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {project.details.systemComponents.map((component) => (
                          <div
                            key={component.title}
                            className="p-5 rounded-xl border border-border bg-foreground/[0.02] flex flex-col"
                          >
                            <h3 className="text-sm font-semibold text-foreground mb-2">
                              {component.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-muted leading-relaxed">
                              {component.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Architectural Flow / ASCII Diagram */}
                    {project.details.architecture && (
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-xs font-mono uppercase tracking-wider text-muted">
                            Component &amp; Data Flow Diagram
                          </h3>
                        </div>
                        <pre className="overflow-x-auto rounded-xl border border-border bg-foreground/[0.02] p-5 text-xs font-mono leading-relaxed text-foreground/90">
                          {project.details.architecture}
                        </pre>
                      </div>
                    )}

                    {/* Key System Features */}
                    {project.details.features && (
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                          Core Functional Capabilities
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {project.details.features.map((feature) => (
                            <div
                              key={feature}
                              className="flex items-start gap-2.5 p-3 rounded-lg border border-border text-xs sm:text-sm text-muted"
                            >
                              <span className="text-foreground" aria-hidden="true">&bull;</span>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* 3. Tech Stack Section */}
            <section aria-labelledby="tech-stack-heading" className="pt-12 border-t border-border">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                <div className="md:col-span-4">
                  <span className="text-xs font-mono tracking-widest uppercase text-muted">03 / Technologies</span>
                  <h2
                    id="tech-stack-heading"
                    className="font-display font-bold text-2xl md:text-3xl tracking-tight text-foreground mt-2"
                  >
                    Tech Stack
                  </h2>
                </div>
                <div className="md:col-span-8 space-y-6">
                  {/* Categorized Breakdown */}
                  {project.details?.techStackCategories && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {project.details.techStackCategories.map((group) => (
                        <div
                          key={group.category}
                          className="p-5 rounded-xl border border-border bg-foreground/[0.02]"
                        >
                          <h3 className="text-xs font-mono uppercase tracking-wider text-muted mb-3">
                            {group.category}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="px-2.5 py-1 rounded-md text-xs font-medium border border-border text-foreground/90 bg-background"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* All Stack Tags */}
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-muted mb-3">
                      Complete Technology Index
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded-full text-xs font-medium border border-border text-foreground bg-foreground/[0.04]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Images of the Project Section */}
            <section aria-labelledby="project-images-heading" className="pt-12 border-t border-border">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                <div className="md:col-span-4">
                  <span className="text-xs font-mono tracking-widest uppercase text-muted">04 / Visuals</span>
                  <h2
                    id="project-images-heading"
                    className="font-display font-bold text-2xl md:text-3xl tracking-tight text-foreground mt-2"
                  >
                    Project Visuals &amp; Diagrams
                  </h2>
                  <p className="text-sm text-muted mt-3">
                    Architectural diagrams, interface workflows, and assistant interfaces.
                  </p>
                </div>
                <div className="md:col-span-8 space-y-8">
                  {projectImages.length > 0 ? (
                    projectImages.map((imgSrc, index) => {
                      const isArch = imgSrc.includes("architecture");
                      const caption = isArch
                        ? "Figure 2: Decoupled end-to-end system design & asynchronous RAG pipeline"
                        : "Figure 1: Trial-Desk legal assistant workspace, document summarizer & Q&A chat";

                      return (
                        <figure key={imgSrc} className="space-y-3">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-neutral-900 shadow-sm">
                            <Image
                              src={imgSrc}
                              alt={`${project.title} Visual ${index + 1}`}
                              fill
                              className="object-contain object-center"
                              sizes="(max-width: 1024px) 100vw, 65vw"
                              priority={index === 0}
                            />
                          </div>
                          <figcaption className="text-xs font-mono text-muted">
                            {caption}
                          </figcaption>
                        </figure>
                      );
                    })
                  ) : (
                    <div className="aspect-[16/10] w-full flex items-center justify-center rounded-xl border border-border text-muted font-mono text-xs">
                      No preview images available.
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 5. GitHub Link & Resources Section */}
            <section aria-labelledby="resources-heading" className="pt-12 border-t border-border">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                <div className="md:col-span-4">
                  <span className="text-xs font-mono tracking-widest uppercase text-muted">05 / Code &amp; Access</span>
                  <h2
                    id="resources-heading"
                    className="font-display font-bold text-2xl md:text-3xl tracking-tight text-foreground mt-2"
                  >
                    Repository &amp; Links
                  </h2>
                </div>
                <div className="md:col-span-8">
                  <div className="p-6 md:p-8 rounded-2xl border border-border bg-foreground/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                      <h3 className="font-display font-bold text-lg text-foreground mb-1">
                        Explore the source code on GitHub
                      </h3>
                      <p className="text-sm text-muted">
                        Review the FastAPI backend implementation, LangChain RAG pipeline, and React client.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {repoUrl && (
                        <a
                          href={repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background font-medium text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
                        >
                          <svg
                            className="w-4 h-4 fill-current"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                            />
                          </svg>
                          <span>View on GitHub &rarr;</span>
                        </a>
                      )}
                      {liveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-foreground text-sm hover:bg-foreground/[0.05] transition-colors whitespace-nowrap"
                        >
                          <span>Live Site &rarr;</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
