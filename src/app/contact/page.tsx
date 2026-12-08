import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact | Yash Patel",
  description:
    "Get in touch with Yash Patel about software development opportunities.",
};

export default function Contact() {
  return (
    <main className="content-shell">
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 md:px-12">
        <section className="pt-16 md:pt-24 pb-24">
          <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight text-foreground mb-8">
            Let&apos;s connect
          </h1>

          <p className="text-lg md:text-xl text-muted max-w-xl mb-12 leading-relaxed">
            I am currently open for new opportunities. Whether you have a
            question or just want to say hi, send a message below or reach out
            directly.
          </p>

          <div className="mb-16">
            <ContactForm />
          </div>

          <div className="border-t border-border pt-12">
            <ul className="flex flex-col gap-6 sm:gap-8 text-lg sm:text-2xl md:text-3xl font-display font-bold">
              <li>
                <a
                  href="mailto:patelyash8938@gmail.com"
                  className="text-foreground hover:opacity-60 transition-opacity flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6 group break-all sm:break-normal"
                >
                  <span className="text-xs md:text-sm font-sans tracking-widest uppercase text-muted group-hover:text-foreground sm:w-24 shrink-0">
                    Email
                  </span>
                  <span>patelyash8938@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/yash-455"
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground hover:opacity-60 transition-opacity flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6 group"
                >
                  <span className="text-xs md:text-sm font-sans tracking-widest uppercase text-muted group-hover:text-foreground sm:w-24 shrink-0">
                    GitHub
                  </span>
                  <span>@yash-455</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/yash-patel-72903839a/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground hover:opacity-60 transition-opacity flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6 group break-all sm:break-normal"
                >
                  <span className="text-xs md:text-sm font-sans tracking-widest uppercase text-muted group-hover:text-foreground sm:w-24 shrink-0">
                    LinkedIn
                  </span>
                  <span>in/yash-patel-72903839a</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
