import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  ArrowRight,
  Menu,
  X,
  Moon,
  Sun,
  ExternalLink,
  MapPin,
  GraduationCap,
  Award,
  Code2,
  Cpu,
  Database,
  Globe,
  Wrench,
  Sparkles,
  Brain,
  Send,
} from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { toast } from "sonner";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  {
    icon: Github,
    href: "https://github.com/Gssanthoshkumaar",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://in.linkedin.com/in/gssanthoshkumaar",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:sksanthoshkumaar@gmail.com",
    label: "Email",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mb-14 max-w-2xl"
        >
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-brand-gradient">
            <span className="h-px w-8 bg-brand-gradient" />
            {eyebrow}
          </div>
          <h2 className="text-4xl font-bold sm:text-5xl">{title}</h2>
          {subtitle && <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function Navbar({
  active,
  onToggleTheme,
  theme,
}: {
  active: string;
  onToggleTheme: () => void;
  theme: "dark" | "light";
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/60 bg-background/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="group flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-gradient font-display text-sm font-bold text-brand-foreground shadow-glow">
            S
          </span>
          <span className="hidden font-display text-sm font-semibold sm:inline">
            Santhosh<span className="text-brand-gradient">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active === n.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {n.label}
                {active === n.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-md bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle color theme"
            onClick={onToggleTheme}
            className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card/60 text-muted-foreground transition-colors hover:text-foreground"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="#contact"
            className="hidden rounded-md bg-brand-gradient px-4 py-2 text-sm font-semibold text-brand-foreground shadow-glow transition-transform hover:scale-[1.02] md:inline-flex"
          >
            Let's talk
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card/60 md:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden pt-32 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <div
        className="pointer-events-none absolute left-1/2 top-32 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--brand) 35%, transparent), transparent)" }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-24">
      <div className="flex justify-center mb-10">
  <img
    src="/santhosh.jpeg"
    alt="Santhosh Kumaar"
    className="w-50 h-50 rounded-full border-4 border-cyan-500 shadow-2xl object-cover object-top"
  />
</div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          Open to internships & campus placements
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mx-auto mt-8 max-w-4xl text-center text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl"
        >
          Santhosh Kumaar <span className="text-brand-gradient">G S</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-6 max-w-2xl text-center text-lg text-muted-foreground sm:text-xl"
        >
          Computer Science Engineering Student — building{" "}
          <span className="text-foreground">AI-powered solutions</span>, intelligent software,
          and modern web applications.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-5 py-3 text-sm font-semibold text-brand-foreground shadow-glow transition-transform hover:scale-[1.02]"
          >
            View Projects
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="/santhoshkumaar resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-5 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-accent"
          >
            <Download size={16} />
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact Me
            <ArrowRight size={16} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card/60 text-muted-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand hover:text-foreground"
            >
              <s.icon size={16} />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {[
            { k: "AI/ML", v: "Focus" },
            { k: "Full-Stack", v: "Web Dev" },
            { k: "2", v: "Languages" },
            { k: "PSNA", v: "College" },
          ].map((s) => (
            <div
              key={s.k}
              className="rounded-xl border border-border bg-card/40 p-4 text-center backdrop-blur"
            >
              <div className="font-display text-2xl font-bold text-brand-gradient">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const highlights = [
    { icon: Brain, label: "Artificial Intelligence" },
    { icon: Sparkles, label: "Machine Learning" },
    { icon: Database, label: "Data Science" },
    { icon: Globe, label: "Web Development" },
  ];
  return (
    <Section id="about" eyebrow="About Me" title="Curious engineer, relentless learner.">
      <div className="grid gap-10 md:grid-cols-5">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="md:col-span-3"
        >
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              I'm a Computer Science Engineering student passionate about{" "}
              <span className="text-foreground">Artificial Intelligence, Machine Learning,
              Data Science,</span> and <span className="text-foreground">Web Development</span>.
              I love turning ambiguous, real-world problems into elegant software.
            </p>
            <p>
              From training models that reason over messy factory data to shipping clean,
              accessible web experiences, I focus on building things that are both technically
              rigorous and delightful to use. I'm continuously exploring new frameworks,
              contributing to projects, and sharpening my problem-solving on data structures
              and algorithms.
            </p>
            <p>
              Right now I'm looking for <span className="text-foreground">internships and
              campus placement opportunities</span> where I can contribute to meaningful
              products and grow alongside great engineers.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={16} className="text-brand" />
            Dindigul, Tamil Nadu · India
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="md:col-span-2"
        >
          <div className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Focus Areas
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="group flex items-center gap-3 rounded-xl border border-border/60 bg-background/40 p-3 transition-colors hover:border-brand/60"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-gradient text-brand-foreground">
                    <h.icon size={16} />
                  </span>
                  <span className="text-sm font-medium">{h.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

const SKILL_GROUPS = [
  {
    icon: Code2,
    title: "Programming Languages",
    items: ["C", "C++", "Java", "Python", "SQL"],
  },
  {
    icon: Globe,
    title: "Web Technologies",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "VS Code", "Power BI"],
  },
];

function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="A toolkit built for building."
      subtitle="Languages, frameworks and tools I reach for when turning ideas into shipped software."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {SKILL_GROUPS.map((g, i) => (
          <motion.div
            key={g.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-brand/60 hover:shadow-glow"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "color-mix(in oklab, var(--brand) 55%, transparent)" }}
            />
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-brand-foreground shadow-glow">
                <g.icon size={18} />
              </span>
              <h3 className="text-lg font-semibold">{g.title}</h3>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="rounded-lg border border-border bg-background/60 px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-brand hover:text-foreground"
                >
                  {it}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

type Project = {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

const PROJECTS: Project[] = [
  {
    title: "ForgeNova AI",
    tagline: "Intelligent Factory DNA & Knowledge Preservation Platform",
    description:
      "An AI-powered smart manufacturing platform that captures and preserves institutional factory knowledge, enables predictive maintenance, and delivers intelligent operational insights by fusing AI models with real-time IoT telemetry.",
    tags: ["AI", "IoT", "Predictive Maintenance", "Python", "Manufacturing"],
    github: "#",
    demo: "#",
    featured: true,
  },
];

function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Selected work."
      subtitle="A snapshot of what I've been building. More projects coming soon."
    >
      <div className="space-y-8">
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group grid gap-0 overflow-hidden rounded-3xl border border-border bg-card/50 backdrop-blur transition-all hover:border-brand/60 hover:shadow-glow md:grid-cols-5"
          >
            {/* Image placeholder */}
            <div className="relative overflow-hidden md:col-span-2">
              <div className="aspect-[4/3] h-full w-full bg-brand-gradient/20 md:aspect-auto">
                <div
                  className="grid h-full w-full place-items-center"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--brand) 35%, transparent), transparent 60%), radial-gradient(circle at 70% 70%, color-mix(in oklab, var(--brand-glow) 30%, transparent), transparent 60%)",
                  }}
                >
                  <div className="flex flex-col items-center gap-3 text-center">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-gradient text-brand-foreground shadow-glow">
                      <Cpu size={28} />
                    </div>
                    <div className="font-display text-xs uppercase tracking-[0.25em] text-muted-foreground">
                      Project preview
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 p-8 md:col-span-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-gradient">
                  {p.featured && <Sparkles size={12} />}
                  {p.featured ? "Featured Project" : "Project"}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{p.title}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{p.tagline}</p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {p.github && (
                  <a
                    href={p.github}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-4 py-2 text-sm font-medium transition-colors hover:border-brand hover:text-foreground"
                  >
                    <Github size={14} /> GitHub
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    className="inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-4 py-2 text-sm font-semibold text-brand-foreground shadow-glow transition-transform hover:scale-[1.02]"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}

        {/* Placeholder for future projects */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid place-items-center rounded-3xl border border-dashed border-border bg-card/20 p-12 text-center backdrop-blur"
        >
          <div className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background/60 text-muted-foreground">
            <Sparkles size={18} />
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold">More projects coming soon</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            I'm currently working on new AI, data, and full-stack builds. Follow along on GitHub
            for the latest.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic foundation.">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl border border-border bg-card/50 p-8 backdrop-blur"
      >
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full opacity-40 blur-3xl"
          style={{ background: "color-mix(in oklab, var(--brand) 60%, transparent)" }}
        />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-start">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-brand-foreground shadow-glow">
            <GraduationCap size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold">
                  Bachelor of Engineering — Computer Science Engineering
                </h3>
                <p className="mt-1 text-muted-foreground">
                  PSNA College of Engineering and Technology
                </p>
              </div>
              <div className="text-right text-sm text-muted-foreground">
                <div>Expected Graduation · 2028</div>
                <div className="mt-1">CGPA · 8.73 / 10</div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Data Structures & Algorithms",
                "DBMS",
                "Operating Systems",
                "Machine Learning",
                "Computer Networks",
              ].map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

function Certifications() {
  const certs = [
  {
    title: "Java Programming",
    issuer: "Oracle Academy",
    year: "2025",
  },
  {
    title: "Python Programming",
    issuer: "Cisco Networking Academy",
    year: "2025",
  },
  {
    title: "Hackathon Participant – Smart India Hackathon (SIH) & Intellithon",
    issuer: "National Level Hackathons",
    year: "2025",
  },
];
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Continuous learning."
      subtitle="Courses and credentials that keep my toolkit sharp."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {certs.map((c, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-2xl border border-dashed border-border bg-card/40 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-brand/60 hover:border-solid hover:shadow-glow"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-brand-foreground shadow-glow">
                <Award size={18} />
              </span>
              <span className="text-xs font-medium text-muted-foreground">{c.year}</span>
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold">{c.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-brand-gradient">
              View credential
              <ArrowRight size={12} />
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Thanks! I'll get back to you shortly.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  const items = [
  {
    icon: Mail,
    label: "Email",
    value: "sksanthoshkumaar@gmail.com",
    href: "mailto:sksanthoshkumaar@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8428774807",
    href: "tel:+918428774807",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/gssanthoshkumaar",
    href: "https://in.linkedin.com/in/gssanthoshkumaar",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Gssanthoshkumaar",
    href: "https://github.com/Gssanthoshkumaar",
  },
];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together."
      subtitle="Open to internships, campus placements, and collaboration on interesting problems."
    >
      <div className="grid gap-8 md:grid-cols-5">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-3 md:col-span-2"
        >
          {items.map((it) => (
            <a
              key={it.label}
              href={it.href}
              target={it.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card/50 p-4 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand/60"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-brand-foreground shadow-glow">
                <it.icon size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {it.label}
                </div>
                <div className="truncate text-sm font-medium">{it.value}</div>
              </div>
              <ArrowRight
                size={16}
                className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground"
              />
            </a>
          ))}
        </motion.div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          onSubmit={onSubmit}
          className="rounded-3xl border border-border bg-card/50 p-6 backdrop-blur md:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Name
              </span>
              <input
                name="name"
                required
                maxLength={100}
                className="w-full rounded-lg border border-border bg-background/60 px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Email
              </span>
              <input
                name="email"
                type="email"
                required
                maxLength={255}
                className="w-full rounded-lg border border-border bg-background/60 px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand"
                placeholder="you@company.com"
              />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Message
            </span>
            <textarea
              name="message"
              required
              maxLength={1000}
              rows={5}
              className="w-full resize-none rounded-lg border border-border bg-background/60 px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand"
              placeholder="Tell me about your role, project, or opportunity…"
            />
          </label>
          <button
            type="submit"
            disabled={sending}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-5 py-3 text-sm font-semibold text-brand-foreground shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-70"
          >
            <Send size={16} />
            {sending ? "Sending…" : "Send message"}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © 2026 Santhosh Kumaar G S. All Rights Reserved.
        </p>
        <div className="flex items-center gap-3">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card/60 text-muted-foreground transition-colors hover:border-brand hover:text-foreground"
            >
              <s.icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Portfolio() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });

  return (
    <main className="relative min-h-screen">
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-brand-gradient"
      />
      <Navbar active={active} onToggleTheme={toggle} theme={theme} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}
