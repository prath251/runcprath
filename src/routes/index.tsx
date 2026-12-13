import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/pratham_portrait.jpg.asset.json";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { sendContactEmail } from "@/lib/contact-email";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pratham Jadhav — Software Engineer & AI/ML Enthusiast" },
      { name: "description", content: "CSE student at REVA University building intelligent, scalable AI and full-stack applications. Incoming Infrastructure Specialist at Kyndryl." },
      { property: "og:title", content: "Pratham Jadhav — Portfolio" },
      { property: "og:description", content: "Building Intelligent Solutions. Engineering What's Next." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "prathamjadhav25102004@gmail.com";
const GITHUB = "https://github.com/prath251";
const LINKEDIN = "https://www.linkedin.com/in/pratham-jadhav-b0558a285";
const INSTAGRAM = "https://www.instagram.com/runc_pratham/";
const NAV = [["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Career", "career"], ["Contact", "contact"]] as const;

const Icon = {
  github: <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />,
  linkedin: <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />,
  instagram: <path d="M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 3.6c2.7 0 3 0 4.1.06 2.7.12 4 1.4 4.1 4.1.05 1.1.06 1.4.06 4.1s0 3-.06 4.1c-.12 2.7-1.4 4-4.1 4.1-1.1.05-1.4.06-4.1.06s-3 0-4.1-.06c-2.7-.12-4-1.4-4.1-4.1C3.6 15 3.6 14.7 3.6 12s0-3 .06-4.1c.12-2.7 1.4-4 4.1-4.1C8.9 3.6 9.3 3.6 12 3.6ZM12 2c-2.7 0-3.1 0-4.1.06C4.2 2.2 2.2 4.2 2.06 7.9 2 8.9 2 9.3 2 12s0 3.1.06 4.1c.17 3.7 2.2 5.7 5.84 5.84 1 .05 1.4.06 4.1.06s3.1 0 4.1-.06c3.7-.17 5.7-2.2 5.84-5.84.05-1 .06-1.4.06-4.1s0-3.1-.06-4.1C21.8 4.2 19.8 2.2 16.1 2.06 15.1 2 14.7 2 12 2Z" />,
};
type IconName = keyof typeof Icon;
const SOCIALS: [IconName, string, string][] = [["github", GITHUB, "GitHub"], ["linkedin", LINKEDIN, "LinkedIn"], ["instagram", INSTAGRAM, "Instagram"]];

function Social({ className = "" }: { className?: string }) {
  return (
    <div className="flex gap-3">
      {SOCIALS.map(([k, href, label]) => (
        <a key={k} href={href} target="_blank" rel="noreferrer" aria-label={label} className={`grid size-10 place-items-center rounded-full border transition hover:-translate-y-0.5 ${className}`}>
          <svg viewBox="0 0 24 24" className="size-4 fill-current">{Icon[k]}</svg>
        </a>
      ))}
    </div>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function Section({ id, eyebrow, title, children, dark = false }: { id: string; eyebrow: string; title: string; children: ReactNode; dark?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 py-24 md:py-32 ${dark ? "bg-ink text-ink-foreground" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          <h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">{title}</h2>
        </Reveal>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

const SKILLS = [
  ["Programming Languages", "{ }", ["Python", "Java", "SQL"]],
  ["AI & Machine Learning", "◎", ["Machine Learning", "Natural Language Processing", "Large Language Models", "Retrieval-Augmented Generation", "TF-IDF", "OpenCV"]],
  ["Full-Stack Development", "⌘", ["React", "Node.js", "Spring Boot", "MySQL"]],
  ["Cloud & Infrastructure", "☁", ["AWS", "Cloud Computing", "Networking Fundamentals", "IT Infrastructure"]],
] as const;

const PROJECTS = [
  {
    title: "AI Resume Analyzer & Job Recommendation System",
    tag: "AI · Full-Stack",
    desc: "An intelligent resume evaluation and job recommendation platform that analyzes uploaded resumes, extracts relevant information, identifies technical skills, and evaluates compatibility with job descriptions.",
    features: ["Resume parsing & text extraction", "AI-powered resume evaluation", "Skill extraction & gap identification", "Job-match scoring", "Strengths & improvement recommendations", "Interactive analysis dashboard", "Job-description comparison"],
    stack: ["React", "Java", "Spring Boot", "Apache PDFBox", "PostgreSQL", "Groq API / LLM"],
    preview: "resume",
  },
  {
    title: "NeuroWatch",
    tag: "AI-Powered Proctored Examination System",
    desc: "A real-time AI-powered examination monitoring platform designed to improve online examination integrity through computer vision and behavioural monitoring.",
    features: ["Face detection & recognition", "Multiple-face detection", "Gaze monitoring", "Suspicious activity detection", "Tab-switch & clipboard monitoring", "Real-time examination monitoring", "Admin dashboard & activity logs"],
    stack: ["React", "Node.js", "Express.js", "Supabase", "PostgreSQL", "OpenCV", "face-api.js", "Socket.IO"],
    preview: "watch",
  },
] as const;

function Preview({ kind }: { kind: "resume" | "watch" }) {
  if (kind === "resume")
    return (
      <div className="grid h-full grid-cols-[1fr_1.2fr] gap-4 p-6">
        <div className="space-y-2 rounded-xl bg-ink-foreground/5 p-4">
          {[90, 70, 80, 55, 75, 60, 85].map((w, i) => <div key={i} className="h-2 rounded bg-ink-foreground/20" style={{ width: `${w}%` }} />)}
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-4 rounded-xl bg-ink-foreground/5 p-4">
            <div className="grid size-16 place-items-center rounded-full border-4 border-primary text-lg font-bold">86</div>
            <div className="text-xs text-ink-muted">Job match<br /><span className="text-ink-foreground">score</span></div>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-xl bg-ink-foreground/5 p-4">
            {["Java", "SQL", "React", "AWS", "LLM"].map((s) => <span key={s} className="rounded-full bg-primary/25 px-2 py-0.5 text-[10px]">{s}</span>)}
          </div>
        </div>
      </div>
    );
  return (
    <div className="relative grid h-full place-items-center">
      <div className="relative size-40 rounded-2xl border-2 border-primary/70">
        {["-left-1 -top-1 border-l-4 border-t-4", "-right-1 -top-1 border-r-4 border-t-4", "-bottom-1 -left-1 border-b-4 border-l-4", "-bottom-1 -right-1 border-b-4 border-r-4"].map((c) => <span key={c} className={`absolute size-5 border-primary ${c}`} />)}
        <div className="absolute inset-x-6 top-1/2 h-px animate-pulse bg-primary" />
      </div>
      <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ink-foreground/10 px-3 py-1 text-[11px]"><span className="size-2 animate-pulse rounded-full bg-success" />Live monitoring</span>
      <span className="absolute bottom-5 right-5 rounded-full bg-ink-foreground/10 px-3 py-1 text-[11px]">Gaze: centered</span>
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [sending, setSending] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name"), email = get("email"), subject = get("subject"), message = get("message");
    if (!name || !subject || !message) return setStatus({ ok: false, msg: "Please fill in every field." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus({ ok: false, msg: "Please enter a valid email address." });
    setSending(true);
    setStatus(null);
    try {
      await sendContactEmail({ name, email, subject, message });
      setStatus({ ok: true, msg: "Thanks! Your message has been sent." });
      form.reset();
    } catch (error) {
      setStatus({ ok: false, msg: error instanceof Error && error.message.startsWith("Your message") ? error.message : "Your message could not be sent. Please check your connection and try again." });
    } finally {
      setSending(false);
    }
  }
  const field = "w-full rounded-xl border border-ink-border bg-ink-foreground/5 px-4 py-3 text-sm outline-hidden transition placeholder:text-ink-muted focus:border-primary";
  return (
    <form onSubmit={submit} noValidate aria-busy={sending} className="space-y-4 rounded-3xl border border-ink-border bg-ink-foreground/[0.03] p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" aria-label="Name" placeholder="Name" className={field} />
        <input name="email" type="email" aria-label="Email" placeholder="Email" className={field} />
      </div>
      <input name="subject" aria-label="Subject" placeholder="Subject" className={field} />
      <textarea name="message" aria-label="Message" placeholder="Message" rows={5} className={field} />
      <Button type="submit" disabled={sending} className="h-12 w-full rounded-full px-6 text-sm font-semibold">{sending ? "Sending…" : "Send Message"}</Button>
      {status && <p role="status" className={`text-sm ${status.ok ? "text-success" : "text-destructive"}`}>{status.msg}</p>}
    </form>
  );
}

function Index() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    const onScroll = () => document.documentElement.style.setProperty("--sy", String(Math.min(window.scrollY, 900)));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <div className="bg-background p-3 md:p-5">
        <header className="relative overflow-hidden rounded-[2rem] bg-ink text-ink-foreground">
          <nav className="relative z-20 flex items-center justify-between px-6 py-5 md:px-10">
            <a href="#top" className="text-lg font-bold tracking-tight">PJ<span className="text-primary">.</span></a>
            <ul className="hidden gap-1 rounded-full border border-ink-border bg-ink-foreground/5 p-1 backdrop-blur md:flex">
              {NAV.map(([l, id]) => <li key={id}><a href={`#${id}`} className="block rounded-full px-4 py-1.5 text-sm text-ink-muted transition hover:bg-ink-foreground/10 hover:text-ink-foreground">{l}</a></li>)}
            </ul>
            <a href="#contact" className="hidden rounded-full bg-ink-foreground px-4 py-2 text-sm font-semibold text-ink md:block">Hire Me</a>
            <button onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className="md:hidden">
              <svg viewBox="0 0 24 24" className="size-6 stroke-current" fill="none" strokeWidth="2"><path d={menu ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h12M4 17h16"} /></svg>
            </button>
          </nav>
          {menu && (
            <ul className="relative z-20 mx-6 mb-4 space-y-1 rounded-2xl border border-ink-border bg-ink-foreground/5 p-3 md:hidden">
              {NAV.map(([l, id]) => <li key={id}><a onClick={() => setMenu(false)} href={`#${id}`} className="block rounded-xl px-3 py-2 text-sm">{l}</a></li>)}
            </ul>
          )}
          <div id="top" className="relative grid min-h-[calc(100vh-7rem)] items-center gap-10 px-6 pb-16 pt-6 md:grid-cols-[1.1fr_1fr] md:px-14">
            <div className="relative z-10">
              <div className="rise mb-6 flex items-center gap-4">
                <div className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-primary to-ink-muted text-lg font-bold ring-2 ring-ink-border" aria-label="Profile photo placeholder">PJ</div>
                <div>
                  <p className="font-semibold">Pratham Jadhav</p>
                  <p className="text-xs text-ink-muted">CS Engineer · AI/ML · Full-Stack · Cloud</p>
                </div>
              </div>
              <h1 className="rise text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl" style={{ animationDelay: "0.1s" }}>
                Building Intelligent Solutions.
                <span className="block font-medium text-ink-muted">Engineering What's Next.</span>
              </h1>
              <p className="rise mt-6 max-w-lg text-ink-muted" style={{ animationDelay: "0.2s" }}>
                Computer Science Engineering student at REVA University building intelligent, scalable applications with Python, Java, LLMs and RAG.
              </p>
              <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.3s" }}>
                <a href="#projects" className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">Explore My Work</a>
                <a href="#contact" className="rounded-full border-2 border-ink-foreground px-7 py-3 text-sm font-semibold transition hover:bg-ink-foreground hover:text-ink">Get In Touch</a>
              </div>
              <div className="rise mt-10" style={{ animationDelay: "0.4s" }}><Social className="border-ink-border text-ink-muted hover:text-ink-foreground" /></div>
            </div>
            <div className="rise relative mx-auto w-full max-w-md" style={{ animationDelay: "0.2s" }}>
              <div className="hero-photo relative aspect-square w-full">
                <div className="orb absolute inset-0 opacity-80" />
                {[["-left-2 top-6 size-8", "0s"], ["right-0 top-1/4 size-5", "1.2s"], ["bottom-8 left-4 size-4", "2s"], ["-right-3 bottom-1/4 size-10", "0.6s"]].map(([c, d]) => (
                  <span key={c} className={`bubble absolute z-10 rounded-full ${c}`} style={{ animationDelay: d }} />
                ))}
                <div className="blob absolute inset-[9%] overflow-hidden">
                  <img src={portrait.url} alt="Pratham Jadhav" width={577} height={800} className="size-full object-cover object-top" />
                </div>
              </div>
            </div>
          </div>
        </header>
      </div>

      <Section id="about" eyebrow="About Me" title="Curious by nature. Engineer by craft.">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="space-y-5 text-lg text-muted-foreground">
            <p>I'm a Computer Science Engineering student at <span className="font-semibold text-foreground">REVA University, Bengaluru</span>, graduating in 2027, with a focus on Artificial Intelligence, Machine Learning and Full-Stack Development.</p>
            <p>I enjoy solving complex technical problems and exploring where AI, cloud computing, networking and software engineering meet — then turning those ideas into practical products people can use.</p>
            <p>I hold a full-time offer from <span className="font-semibold text-foreground">Kyndryl</span> as an Infrastructure Specialist, and I keep learning across software engineering, AI/ML and cloud.</p>
          </Reveal>
          <Reveal className="grid grid-cols-2 gap-4">
            {[["2027", "Expected graduation"], ["REVA", "University, Bengaluru"], ["AI/ML", "Core focus"], ["Kyndryl", "Full-time offer"]].map(([a, b]) => (
              <div key={a} className="rounded-3xl bg-card p-6 shadow-soft">
                <p className="text-2xl font-bold tracking-tight">{a}</p>
                <p className="mt-1 text-sm text-muted-foreground">{b}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section id="skills" eyebrow="Technical Skills" title="The tools I build with.">
        <div className="grid gap-5 md:grid-cols-2">
          {SKILLS.map(([cat, icon, items]) => (
            <Reveal key={cat} className="rounded-3xl bg-card p-8 shadow-soft transition hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-accent font-bold text-accent-foreground">{icon}</span>
                <h3 className="text-xl font-semibold">{cat}</h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {items.map((s) => <span key={s} className="rounded-full bg-muted px-4 py-1.5 text-sm">{s}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Featured Projects" title="Selected work." dark>
        <div className="space-y-10">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} className="group grid overflow-hidden rounded-[2rem] border border-ink-border bg-ink-foreground/[0.03] md:grid-cols-2">
              <div className={`relative min-h-64 bg-gradient-to-br from-primary/30 via-ink to-ink transition duration-500 group-hover:scale-[1.02] ${i % 2 ? "md:order-2" : ""}`}>
                <Preview kind={p.preview} />
              </div>
              <div className="p-8 md:p-10">
                <p className="text-sm font-medium text-primary">{p.tag}</p>
                <h3 className="mt-2 text-3xl font-bold tracking-tight">{p.title}</h3>
                <p className="mt-4 text-ink-muted">{p.desc}</p>
                <ul className="mt-5 grid gap-1.5 text-sm sm:grid-cols-2">
                  {p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-primary">✓</span>{f}</li>)}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => <span key={s} className="rounded-full border border-ink-border px-3 py-1 text-xs text-ink-muted">{s}</span>)}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={GITHUB} target="_blank" rel="noreferrer" className="rounded-full bg-ink-foreground px-5 py-2.5 text-sm font-semibold text-ink transition hover:opacity-90">View Project</a>
                  <a href={GITHUB} target="_blank" rel="noreferrer" className="rounded-full border border-ink-border px-5 py-2.5 text-sm font-semibold transition hover:bg-ink-foreground/10">GitHub Repository</a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="education" eyebrow="Education & Certifications" title="Always learning.">
        <div className="grid gap-5 md:grid-cols-[1fr_1.3fr]">
          <Reveal className="rounded-3xl bg-card p-8 shadow-soft">
            <p className="text-sm text-muted-foreground">Education</p>
            <h3 className="mt-2 text-2xl font-bold">B.Tech in Computer Science Engineering (CSIT)</h3>
            <p className="mt-2 text-muted-foreground">REVA University, Bengaluru</p>
            <span className="mt-6 inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">Expected 2027</span>
          </Reveal>
          <Reveal className="rounded-3xl bg-card p-8 shadow-soft">
            <p className="text-sm text-muted-foreground">Certifications</p>
            <ol className="mt-4 border-l border-border">
              {["AWS-sponsored Real-World Engineering Management Specialization", "Digital Forensics", "Python for Data Analysis", "Java Programming"].map((c) => (
                <li key={c} className="relative py-3 pl-6 font-medium"><span className="absolute -left-[5px] top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-primary" />{c}</li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section id="career" eyebrow="Career Highlights" title="What's next.">
        <Reveal className="flex flex-col gap-8 rounded-[2rem] bg-card p-8 shadow-soft md:flex-row md:items-center md:p-12">
          <div className="grid size-24 shrink-0 place-items-center rounded-3xl bg-ink text-xl font-bold tracking-tight text-ink-foreground">kyndryl</div>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground"><span className="size-1.5 rounded-full bg-primary" />Selected · Full-Time Offer Received</span>
            <h3 className="mt-3 text-3xl font-bold tracking-tight">Infrastructure Specialist at Kyndryl</h3>
            <p className="mt-3 max-w-2xl text-muted-foreground">Selected for a full-time role at Kyndryl, the world's largest IT infrastructure services provider — an opportunity to work on enterprise technology, IT infrastructure and the systems that keep large organisations running.</p>
          </div>
        </Reveal>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's Build Something Meaningful." dark>
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <p className="max-w-md text-lg text-ink-muted">Recruiters, developers and collaborators — I'd love to hear from you. Drop a message and I'll get back soon.</p>
            <div className="mt-8 space-y-3">
              <a href={`mailto:${EMAIL}`} className="block break-all text-xl font-semibold hover:text-primary">{EMAIL}</a>
              <a href="tel:+919322721080" className="block text-xl font-semibold hover:text-primary">+91 93227 21080</a>
            </div>
            <div className="mt-8"><Social className="border-ink-border text-ink-muted hover:text-ink-foreground" /></div>
          </Reveal>
          <Reveal><ContactForm /></Reveal>
        </div>
      </Section>

      <footer className="border-t border-ink-border bg-ink px-5 py-10 text-ink-muted">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-ink-foreground">Pratham Jadhav</p>
            <p className="text-sm">Designed & Built with Passion · © {new Date().getFullYear()}</p>
          </div>
          <nav className="flex flex-wrap gap-5 text-sm">{NAV.map(([l, id]) => <a key={id} href={`#${id}`} className="hover:text-ink-foreground">{l}</a>)}</nav>
          <Social className="border-ink-border hover:text-ink-foreground" />
        </div>
      </footer>
    </div>
  );
}
