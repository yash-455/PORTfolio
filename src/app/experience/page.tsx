export const metadata = {
  title: "Experience | Yash Patel",
  description: "A short timeline of Yash Patel's professional experience.",
};

export default function Experience() {
  return (
    <main className="content-shell">
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 md:px-12">
        <section className="pt-16 md:pt-24 pb-24">
          <div className="mb-16">
            <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tight text-foreground">
              A short timeline.
            </h1>
          </div>

          <div className="flex items-center gap-3 mb-8 text-sm font-medium">
            <span className="h-2.5 w-2.5 rounded-full bg-foreground" aria-hidden="true" />
            <span>Open to work</span>
          </div>

          <div className="relative pl-7 md:pl-12">
            <div className="absolute left-2.5 md:left-5 top-6 bottom-8 w-px bg-border" aria-hidden="true" />
            <div className="absolute left-0.5 md:left-3.5 top-4 h-5 w-5 rounded-full border-4 border-background bg-foreground shadow-[0_0_0_1px_var(--border)]" aria-hidden="true" />

            <article className="relative rounded-2xl border border-border bg-foreground/[0.03] p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8">
              <div className="lg:col-span-3 text-sm text-muted font-mono">
                <span>3 months</span>
              </div>

              <header className="lg:col-span-4">
                <h2 className="font-display font-bold text-xl md:text-2xl text-foreground tracking-tight">
                  Backend Developer Intern
                </h2>
                <p className="text-muted mt-2">TechNishal</p>
              </header>

              <p className="lg:col-span-5 text-sm md:text-base text-muted leading-relaxed">
                Built FastAPI endpoints for a RAG-based project, contributing to its document summarization and chatbot features.
              </p>
            </article>
          </div>

          <section className="mt-24 pt-16 border-t border-border">
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight text-foreground">
              Backend Developer Intern
            </h2>

            <article className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              <header className="md:col-span-4">
                <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-foreground">
                  TechNishal
                </h3>
                <p className="text-xs tracking-widest uppercase text-muted font-mono mt-6">
                  On-site internship &middot; 3 months
                </p>
                <div className="flex flex-wrap gap-2 mt-6 text-xs">
                  {["Python", "FastAPI"].map((item) => (
                    <span key={item} className="px-2.5 py-1 rounded-md border border-border text-muted">
                      {item}
                    </span>
                  ))}
                </div>
              </header>

              <div className="md:col-span-8">
                <p className="text-base md:text-lg text-foreground/80 leading-relaxed mb-6">
                  Contributed to the backend of a retrieval-augmented generation (RAG) application by building FastAPI endpoints and working on its document summarization and chatbot features.
                </p>
                <ul className="space-y-3 text-base md:text-lg text-muted leading-relaxed">
                  <li>Built FastAPI endpoints for a RAG-based project.</li>
                  <li>Worked on the document summarization feature.</li>
                  <li>Worked on the chatbot feature.</li>
                </ul>
              </div>
            </article>
          </section>
        </section>
      </div>
    </main>
  );
}
