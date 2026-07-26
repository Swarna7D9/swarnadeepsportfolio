import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import resumeAsset from "@/assets/resume.pdf.asset.json";



const RESUME_URL =
  "https://drive.google.com/file/d/1MHKwwM49_XiFvmGoWTalkhruNiUE0snV/view?usp=sharing";
const PROFILE_URL =
  "https://image2url.com/r2/default/images/1770663295027-d00c485a-4a57-414a-82ad-10d320bfc24d.png";
const EMAIL = "swarna7d9@gmail.com";
const LOCATION = "Bengaluru, Karnataka, India";

const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/swarnadeep-dutta-6a8ba6256/",
  github: "https://github.com/Swarna7D9",
  hackerrank:
    "https://www.hackerrank.com/contests/presidency-a-product-batch/challenges",
};

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const TYPING_ROLES = ["Developer", "Designer", "Coder"];

const SKILLS: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["HTML", "CSS", "React JS"] },
  { group: "Backend", items: ["Python", "Java", "Node.js"] },
  { group: "Databases", items: ["MySQL", "MongoDB", "JDBC"] },
  { group: "Tools", items: ["Git", "GitHub"] },
  { group: "AI Tools", items: ["ChatGPT", "OpenAI", "Generative AI"] },
];

type Project = {
  title: string;
  category: "Web App" | "AI / ML" | "Systems";
  status: string;
  date: string;
  description: string;
  stack: string[];
  live?: string;
  github?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Virtual Zoo — Biorealm",
    category: "Web App",
    status: "Completed",
    date: "Apr 2025 – Dec 2025",
    description:
      "Full-stack immersive virtual zoo delivering 360° panoramic wildlife experiences with hierarchical JSON schemas, RESTful APIs, and event-driven interactive quiz modules. Backed by an IEEE-format peer-reviewed research paper.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Pannellum"],
  },
  {
    title: "Auto-Navigated Drone System",
    category: "Systems",
    status: "Completed",
    date: "Apr 2023 – Aug 2023",
    description:
      "Autonomous flight modules on Pixhawk with ArduPilot using discrete-time PID controllers to minimize cross-track error. Telemetry and real-time flight monitoring with a modular FSM-based mission pipeline.",
    stack: ["Python", "NumPy", "SciPy", "MAVLink", "pymavlink"],
  },
  {
    title: "Smart Traffic Management System",
    category: "AI / ML",
    status: "Completed",
    date: "Apr 2022 – Jun 2022",
    description:
      "Adaptive traffic-signal controller in C that dynamically adjusts timing from real-time vehicle density using OpenCV image preprocessing and congestion-scoring logic for responsive signal control.",
    stack: ["C", "OpenCV", "Computer Vision"],
  },
];

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    org: "Presidency University",
    place: "Bengaluru, Karnataka",
    period: "Expected 2026",
    detail: "CGPA: 8.23 / 10",
  },
  {
    degree: "Class XII (CBSE)",
    org: "Delhi Public School",
    place: "Siliguri, India",
    period: "2022",
    detail: "Percentage: 86%",
  },
  {
    degree: "Class X (ICSE)",
    org: "Don Bosco School",
    place: "Siliguri, India",
    period: "2020",
    detail: "Percentage: 96%",
  },
];

const CERTIFICATIONS = [
  { name: "Agents and Workflows", issuer: "OpenAI" },
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM" },
  { name: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services" },
  { name: "Data Visualisation Techniques", issuer: "Infosys SpringBoard" },
  { name: "AI & ML Using Python", issuer: "Simplilearn" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Swarnadeep Dutta — Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Swarnadeep Dutta — Full Stack Developer building web apps, autonomous systems, and AI-driven experiences.",
      },
      {
        property: "og:title",
        content: "Swarnadeep Dutta — Full Stack Developer",
      },
      {
        property: "og:description",
        content:
          "Full Stack Developer portfolio: projects, skills, and experience across React, Java, Python, and MongoDB.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

/* ---------------- Typing hook ---------------- */
function useTypedText(words: string[], typeSpeed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    const done = !del && text === current;
    const cleared = del && text === "";
    const delay = done ? pause : cleared ? 300 : del ? typeSpeed / 2 : typeSpeed;

    const t = setTimeout(() => {
      if (done) setDel(true);
      else if (cleared) {
        setDel(false);
        setI((n) => n + 1);
      } else {
        setText(
          del ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1),
        );
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, del, i, words, typeSpeed, pause]);

  return text;
}

/* ---------------- Reveal-on-scroll ---------------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------- Page ---------------- */
function Portfolio() {
  const typed = useTypedText(TYPING_ROLES);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  const filters = ["All", "Web App", "AI / ML", "Systems"] as const;
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visibleProjects = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070711] text-slate-100 antialiased">
      {/* Global ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(236,72,153,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.12),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#070711]/70 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="group flex items-center gap-2 text-sm font-semibold tracking-wide"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 text-[13px] font-black text-white shadow-[0_0_25px_rgba(129,140,248,0.55)] transition-transform group-hover:scale-105">
              SD
            </span>
            <span className="hidden bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent sm:inline">
              Swarnadeep Dutta
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 backdrop-blur-xl md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="rounded-full px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="group relative hidden overflow-hidden rounded-full px-4 py-2 text-sm font-semibold text-white sm:inline-flex"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 opacity-90 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-0 rounded-full shadow-[0_0_30px_rgba(168,85,247,0.55)] transition-shadow group-hover:shadow-[0_0_45px_rgba(168,85,247,0.85)]" />
              <span className="relative flex items-center gap-1.5">
                <DownloadIcon /> Download Resume
              </span>
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 md:hidden"
            >
              <div className="flex flex-col gap-1.5">
                <span
                  className={`h-0.5 w-5 bg-white transition-transform ${
                    menuOpen ? "translate-y-2 rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-0.5 w-5 bg-white transition-opacity ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`h-0.5 w-5 bg-white transition-transform ${
                    menuOpen ? "-translate-y-2 -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className={`md:hidden ${
            menuOpen ? "max-h-96" : "max-h-0"
          } overflow-hidden border-t border-white/5 bg-[#070711]/90 backdrop-blur-xl transition-[max-height] duration-300`}
        >
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-slate-200 hover:bg-white/5"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block rounded-lg bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 px-3 py-2 text-center font-semibold text-white"
              >
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-5 pt-28 sm:px-8">
        {/* HERO */}
        <section className="relative grid items-center gap-12 py-16 md:grid-cols-[1.15fr_.85fr] md:py-24">
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 backdrop-blur-xl">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to work · Bengaluru
              </span>

              <h1 className="mt-5 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                  Swarnadeep
                </span>
              </h1>

              <p className="mt-4 text-2xl font-semibold text-slate-200 sm:text-3xl">
                I&apos;m a{" "}
                <span className="bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  {typed}
                </span>
                <span className="ml-1 inline-block h-7 w-[3px] translate-y-1 animate-pulse bg-fuchsia-400 align-middle sm:h-8" />
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
                Full Stack Software Engineer with hands-on experience across frontend,
                backend, RESTful APIs, and databases. 6-month Full Stack Java internship,
                published IEEE-format research, and a strong foundation in DS/A, OOP, and
                system design.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group relative overflow-hidden rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400" />
                  <span className="absolute inset-0 rounded-full shadow-[0_0_40px_rgba(168,85,247,0.55)] transition-shadow group-hover:shadow-[0_0_60px_rgba(168,85,247,0.85)]" />
                  <span className="relative">View Projects</span>
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition-colors hover:bg-white/10"
                >
                  Contact Me
                </a>
                <div className="ml-1 flex items-center gap-2">
                  <SocialIcon href={SOCIALS.github} label="GitHub">
                    <GithubIcon />
                  </SocialIcon>
                  <SocialIcon href={SOCIALS.linkedin} label="LinkedIn">
                    <LinkedinIcon />
                  </SocialIcon>
                  <SocialIcon href={SOCIALS.hackerrank} label="HackerRank">
                    <CodeIcon />
                  </SocialIcon>
                </div>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
                {[
                  { k: "6mo", v: "Internship" },
                  { k: "3+", v: "Major Projects" },
                  { k: "5", v: "Certifications" },
                ].map((s) => (
                  <div
                    key={s.v}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl"
                  >
                    <dt className="bg-gradient-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-2xl font-black text-transparent">
                      {s.k}
                    </dt>
                    <dd className="mt-1 text-xs text-slate-400">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-indigo-500/30 via-fuchsia-500/30 to-cyan-400/30 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl shadow-[0_20px_80px_-20px_rgba(139,92,246,0.55)]">
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-fuchsia-500/20" />
                  <img
                    src={PROFILE_URL}
                    alt="Portrait of Swarnadeep Dutta"
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#070711]/80 px-4 py-1.5 text-xs text-slate-300 backdrop-blur-xl">
                  Full Stack Developer · Bengaluru
                </div>
              </div>
              {/* floating chips */}
              <FloatChip
                className="left-[-1rem] top-6 sm:left-[-2rem]"
                label="React"
              />
              <FloatChip
                className="right-[-1rem] top-24 sm:right-[-2rem]"
                label="Java"
                delay="1s"
              />
              <FloatChip
                className="left-4 bottom-[-1rem] sm:left-8"
                label="MongoDB"
                delay="1.6s"
              />
            </div>
          </Reveal>
        </section>

        {/* ABOUT */}
        <Section id="about" eyebrow="About" title="Ideas into shipped software">
          <div className="grid gap-8 md:grid-cols-3">
            <Reveal className="md:col-span-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 leading-relaxed text-slate-300 backdrop-blur-xl">
                <p>
                  A final-year Computer Science &amp; Engineering student at Presidency
                  University, Bangalore, with a passion for software development, data
                  analytics, AI/ML, and autonomous systems. I enjoy transforming ideas
                  into real-world solutions through clean code, data-driven thinking, and
                  hands-on experimentation.
                </p>
                <p className="mt-4">
                  Well-versed in Python, Java, HTML, and CSS with practical experience in
                  DBMS and MongoDB. Strong foundation in problem solving, adaptability,
                  and teamwork. Explored Generative AI, LLMs, and prompt engineering
                  during my 7th semester.
                </p>
                <p className="mt-4">
                  Published an IEEE-format peer-reviewed research paper detailing the
                  Virtual Zoo platform&apos;s design framework, technical stack, and
                  educational impact.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <ul className="grid gap-3">
                {[
                  { k: "Location", v: LOCATION },
                  { k: "Experience", v: "6 months · TAP Academy" },
                  { k: "Domain", v: "Full Stack Development" },
                  { k: "Availability", v: "Open for a job" },
                ].map((r) => (
                  <li
                    key={r.k}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl transition-transform hover:-translate-y-0.5"
                  >
                    <div className="text-xs uppercase tracking-widest text-slate-500">
                      {r.k}
                    </div>
                    <div className="mt-1 text-sm text-slate-200">{r.v}</div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills" eyebrow="Skills" title="Tools I build with">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s, i) => (
              <Reveal key={s.group} delay={i * 80}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-white/20">
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-500/30 via-fuchsia-500/20 to-cyan-400/20 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400">
                    {s.group}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <span
                        key={it}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 transition-colors hover:border-fuchsia-400/40 hover:text-white"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" eyebrow="Projects" title="Selected work">
          <div className="mb-8 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-all ${
                  filter === f
                    ? "border-transparent bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 text-white shadow-[0_0_25px_rgba(168,85,247,0.5)]"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {visibleProjects.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-white/20">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="rounded-full bg-white/5 px-2 py-0.5">
                          {p.category}
                        </span>
                        <span>·</span>
                        <span>{p.date}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-white">{p.title}</h3>
                    </div>
                    <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {p.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* EDUCATION */}
        <Section id="education" eyebrow="Education" title="Academic journey">
          <div className="relative">
            <div className="absolute left-3 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-fuchsia-400/60 via-indigo-400/40 to-transparent md:left-1/2" />
            <div className="space-y-8">
              {EDUCATION.map((e, i) => (
                <Reveal key={e.degree} delay={i * 90}>
                  <div
                    className={`relative md:grid md:grid-cols-2 md:gap-10 ${
                      i % 2 ? "md:[&>*:first-child]:col-start-2" : ""
                    }`}
                  >
                    <div className="pl-10 md:pl-0 md:pr-10 md:text-right">
                      <div className="inline-block rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
                        <div className="text-xs uppercase tracking-widest text-fuchsia-300">
                          {e.period}
                        </div>
                        <h3 className="mt-1 text-lg font-semibold text-white">
                          {e.degree}
                        </h3>
                        <p className="text-sm text-slate-300">{e.org}</p>
                        <p className="text-xs text-slate-500">{e.place}</p>
                        <p className="mt-2 text-sm text-slate-300">{e.detail}</p>
                      </div>
                    </div>
                    <span className="absolute left-0 top-4 grid h-6 w-6 place-items-center rounded-full border border-white/15 bg-[#070711] shadow-[0_0_20px_rgba(168,85,247,0.6)] md:left-1/2 md:-translate-x-1/2">
                      <span className="h-2 w-2 rounded-full bg-gradient-to-br from-fuchsia-400 to-cyan-400" />
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        {/* CERTIFICATIONS */}
        <Section
          id="certifications"
          eyebrow="Certifications"
          title="Continuous learning"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={c.name} delay={i * 70}>
                <div className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-white/20">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 text-white shadow-[0_0_25px_rgba(168,85,247,0.45)]">
                    <BadgeIcon />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white">{c.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">{c.issuer}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <section className="my-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 p-10 text-center backdrop-blur-xl sm:p-16">
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/15 to-cyan-400/20" />
              <div className="absolute -left-24 -top-24 -z-10 h-64 w-64 rounded-full bg-fuchsia-500/30 blur-3xl" />
              <div className="absolute -right-24 -bottom-24 -z-10 h-64 w-64 rounded-full bg-cyan-400/30 blur-3xl" />
              <h2 className="mx-auto max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">
                Open to work in{" "}
                <span className="bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                  technical domains
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-300">
                Looking for entry-level roles, internships, or graduate opportunities
                where I can build meaningful software.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="#contact"
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#070711] transition-transform hover:scale-[1.03]"
                >
                  Let&apos;s Talk
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl hover:bg-white/10"
                >
                  <DownloadIcon /> Download Resume
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        {/* CONTACT */}
        <Section id="contact" eyebrow="Contact" title="Get in touch">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="space-y-4">
                <p className="text-slate-300">
                  Have a project, role, or idea in mind? Drop a message and I&apos;ll get
                  back to you.
                </p>
                <ContactRow
                  icon={<MailIcon />}
                  label="Email"
                  value={EMAIL}
                  href={`mailto:${EMAIL}`}
                />
                <ContactRow
                  icon={<PinIcon />}
                  label="Location"
                  value={LOCATION}
                />
                <ContactRow
                  icon={<LinkedinIcon />}
                  label="LinkedIn"
                  value="swarnadeep-dutta"
                  href={SOCIALS.linkedin}
                />
                <ContactRow
                  icon={<GithubIcon />}
                  label="GitHub"
                  value="Swarna7D9"
                  href={SOCIALS.github}
                />
              </div>
            </Reveal>

            <Reveal delay={120}>
              <form
                onSubmit={onSubmit}
                className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
              >
                <Field
                  label="Name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="Your name"
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  placeholder="you@example.com"
                />
                <Field
                  label="Message"
                  textarea
                  value={form.message}
                  onChange={(v) => setForm({ ...form, message: v })}
                  placeholder="Tell me a bit about what you're building..."
                />
                <button
                  type="submit"
                  className="group relative w-full overflow-hidden rounded-xl py-3 text-sm font-semibold text-white"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400" />
                  <span className="absolute inset-0 rounded-xl shadow-[0_0_35px_rgba(168,85,247,0.55)] transition-shadow group-hover:shadow-[0_0_55px_rgba(168,85,247,0.85)]" />
                  <span className="relative">
                    {sent ? "Message Sent ✓" : "Send Message"}
                  </span>
                </button>
              </form>
            </Reveal>
          </div>
        </Section>
      </main>

      {/* FOOTER */}
      <footer className="mt-16 border-t border-white/10 bg-[#050510]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Swarnadeep Dutta. Crafted with React & Tailwind.
          </p>
          <div className="flex items-center gap-2">
            <SocialIcon href={SOCIALS.github} label="GitHub">
              <GithubIcon />
            </SocialIcon>
            <SocialIcon href={SOCIALS.linkedin} label="LinkedIn">
              <LinkedinIcon />
            </SocialIcon>
            <SocialIcon href={SOCIALS.hackerrank} label="HackerRank">
              <CodeIcon />
            </SocialIcon>
            <a
              href={`mailto:${EMAIL}`}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-fuchsia-400/50 hover:text-white"
              aria-label="Email"
            >
              <MailIcon />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------------- Small building blocks ---------------- */

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-20">
      <Reveal>
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-fuchsia-300/80">
              {eyebrow}
            </div>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                {title}
              </span>
            </h2>
          </div>
          <div className="hidden h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent sm:block" />
        </div>
      </Reveal>
      {children}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
}) {
  const cls =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none backdrop-blur-xl transition-all focus:border-fuchsia-400/60 focus:shadow-[0_0_0_4px_rgba(217,70,239,0.12)]";
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-slate-400">
        {label}
      </span>
      {textarea ? (
        <textarea
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cls}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cls}
        />
      )}
    </label>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-fuchsia-400/40">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 text-white shadow-[0_0_25px_rgba(168,85,247,0.45)]">
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-slate-500">{label}</div>
        <div className="text-sm text-slate-200">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="block">
      {inner}
    </a>
  ) : (
    inner
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-fuchsia-400/50 hover:text-white hover:shadow-[0_0_20px_rgba(217,70,239,0.35)]"
    >
      {children}
    </a>
  );
}

function FloatChip({
  className,
  label,
  delay = "0s",
}: {
  className?: string;
  label: string;
  delay?: string;
}) {
  return (
    <div
      className={`absolute rounded-2xl border border-white/10 bg-white/[0.08] px-3 py-2 text-xs font-semibold text-white backdrop-blur-xl shadow-[0_10px_40px_-10px_rgba(139,92,246,0.6)] ${className}`}
      style={{
        animation: `float 4.5s ease-in-out ${delay} infinite`,
      }}
    >
      <style>{`@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}`}</style>
      {label}
    </div>
  );
}

/* --------- Icons (inline SVG, currentColor) --------- */
const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
function DownloadIcon() {
  return (
    <svg {...iconProps}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
function GithubIcon() {
  return (
    <svg {...iconProps}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}
function LinkedinIcon() {
  return (
    <svg {...iconProps}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
function CodeIcon() {
  return (
    <svg {...iconProps}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg {...iconProps}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function BadgeIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5" />
    </svg>
  );
}
