import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import profileAsset from "@/assets/profile.png.asset.json";
import certificateAsset from "@/assets/AI_Governance_-_UNESCO.pdf.asset.json";
import openaiAsset from "@/assets/OpenAI.pdf.asset.json";
import ibmAsset from "@/assets/AI_Fundamentals_IBM.pdf.asset.json";
import awsAsset from "@/assets/AWS.pdf.asset.json";
import infosysAsset from "@/assets/Infosys_Springbiard_certificate.pdf.asset.json";
import aimlAsset from "@/assets/AIML_certificate.pdf.asset.json";
import qualcommAsset from "@/assets/Qualcomm.pdf.asset.json";

const RESUME_URL = resumeAsset.url;

const PROFILE_URL = profileAsset.url;
const EMAIL = "swarna7d9@gmail.com";
const PHONE = "+91 78658 45293";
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
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const EXPERIENCE = [
  {
    role: "Data Annotator (Freelance)",
    org: "Outlier · Aether & Motorboat Onion Projects",
    place: "Remote",
    period: "Nov 2026 – Present",
    description:
      "Performing data annotation for AI/ML model training on the Aether and Motorboat Onion projects.",
    stack: ["Data Annotation", "AI/ML", "Aether", "Motorboat Onion"],
  },
  {
    role: "Data Annotator (Freelance)",
    org: "Innodata Inc.",
    place: "Remote",
    period: "Aug 2026 – Present",
    description:
      "Supporting Product Data Operations as a Content Evaluator, AI Trainer Specialist, and LLM Benchmarker, alongside data monitoring, entry, analysis, and AI/ML annotation.",
    stack: ["Product Data Operations", "Content Evaluation", "AI Training", "LLM Benchmarking"],
  },
  {
    role: "Software Engineering Intern",
    org: "ZeTheta",
    place: "Remote · Project-based",
    period: "Aug 2026",
    description:
      "Designed distributed fintech systems for transaction processing, reconciliation, fraud detection, and secure Open Banking APIs using Kafka and OAuth 2.0/FAPI.",
    stack: ["System Design", "Database Sharding", "Kafka", "API Gateway", "OAuth 2.0/FAPI"],
  },
  {
    role: "Full Stack Java Development Internship",
    org: "TAP Academy",
    place: "BTM Layout, Bengaluru",
    period: "Jan 2026 – Jun 2026",
    description:
      "Completed a six-month full-stack Java internship building CRUD applications with Java, JDBC, MySQL, and web technologies, applying OOP and exception handling for reliable software.",
    stack: ["Java", "JDBC", "MySQL", "HTML/CSS", "JavaScript"],
  },
];


const SECTION_IDS = NAV.map((n) => n.href.slice(1));

const TYPING_ROLES = ["Developer", "Designer", "Coder"];

const SKILLS: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "C++"] },
  {
    group: "Web / Full Stack",
    items: ["React JS", "Node JS", "HTML/CSS", "RESTful APIs", "Java Full Stack"],
  },
  { group: "Databases", items: ["MySQL", "MongoDB", "JDBC"] },
  { group: "AI / ML", items: ["AI/ML Fundamentals", "Generative AI"] },
  { group: "Tools & Version Control", items: ["Git", "GitHub"] },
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
    title: "Recep AI — Full-Stack AI Recipe Platform",
    category: "AI / ML",
    status: "In Progress",
    date: "Jul 2026 – Present",
    description:
      "Full-stack AI recipe platform built with Next.js Server Actions, Clerk authentication and tiered free/pro subscription billing. Google Gemini powers recipe generation from scanned pantry photos, with Arcjet rate limiting, a Prisma + Neon Postgres data layer, MealDB integration and PDF export for saved recipes.",
    stack: ["Next.js", "Gemini", "Clerk", "Prisma", "Neon Postgres", "Arcjet"],
  },
  {

    title: "Virtual Zoo — Capstone Project",
    category: "Web App",
    status: "Completed",
    date: "Apr 2025 – Dec 2025",
    description:
      "Built an immersive virtual zoo with 360° wildlife experiences, RESTful APIs, and interactive quiz modules; authored an IEEE-format peer-reviewed paper on its design, technology, and educational impact.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Pannellum"],
  },
  {
    title: "Auto-Navigated Drone System",
    category: "Systems",
    status: "Completed",
    date: "Apr 2023 – Aug 2023",
    description:
      "Developed autonomous Pixhawk flight modules with ArduPilot and discrete-time PID control. Used NumPy, SciPy, Matplotlib, and MAVLink tools for telemetry, controller tuning, and an FSM-based mission pipeline.",
    stack: ["Python", "ArduPilot", "NumPy", "SciPy", "Matplotlib", "MAVLink", "pymavlink"],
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
    period: "2026",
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

type Certification = {
  name: string;
  issuer: string;
  date?: string;
  certificateUrl?: string;
  verifyUrl?: string;
};

const CERTIFICATIONS: Certification[] = [
  {
    name: "AI Upskilling: Hands-On Development from Model to App",
    issuer: "Qualcomm Technologies, Inc.",
    date: "Issued Aug 11, 2026",
    certificateUrl: qualcommAsset.url,
    verifyUrl: "https://www.credly.com/go/Lwxtna44",
  },
  {
    name: "Agents and Workflows",
    issuer: "OpenAI Academy",
    date: "Issued Jul 14, 2026 · ID q7ovds2w8I",
    certificateUrl: openaiAsset.url,
    verifyUrl: openaiAsset.url,
  },
  {
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "Issued Jul 08, 2026",
    certificateUrl: ibmAsset.url,
    verifyUrl:
      "https://www.credly.com/badges/e357dbbc-6390-4e15-b317-720a1ebe9fc9",
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "Completed Jul 07, 2026",
    certificateUrl: awsAsset.url,
    verifyUrl: awsAsset.url,
  },
  {
    name: "Data Visualization Techniques",
    issuer: "Infosys Springboard",
    date: "Issued Apr 24, 2025",
    certificateUrl: infosysAsset.url,
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    name: "Machine Learning",
    issuer: "Simplilearn",
    date: "Issued Oct 20, 2024 · Cert code 7475497",
    certificateUrl: aimlAsset.url,
    verifyUrl: aimlAsset.url,
  },
  {
    name: "Global MOOC on the Ethics of AI",
    issuer: "UNESCO · LG AI Research · Coursera",
    date: "Completed Aug 10, 2026",
    certificateUrl: certificateAsset.url,
    verifyUrl: "https://coursera.org/verify/AMYW299JB2IR",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Swarnadeep Dutta | Full Stack Software Engineer" },
      {
        name: "description",
        content:
          "Swarnadeep Dutta's portfolio of full-stack software, AI data annotation experience, engineering projects, and research.",
      },
      {
        property: "og:title",
        content: "Swarnadeep Dutta | Full Stack Software Engineer",
      },
      {
        property: "og:description",
        content:
          "Explore Swarnadeep Dutta's full-stack projects, one year of combined experience, technical skills, and IEEE-format research.",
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
  from = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  from?: "up" | "left" | "right" | "scale";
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
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hidden =
    from === "left"
      ? "opacity-0 -translate-x-8"
      : from === "right"
        ? "opacity-0 translate-x-8"
        : from === "scale"
          ? "opacity-0 scale-95"
          : "opacity-0 translate-y-8";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform, opacity, filter",
      }}
      className={`transition-all duration-[900ms] ${
        visible
          ? "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0"
          : `${hidden} blur-[6px]`
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------- Scroll progress bar ---------------- */
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
      <div
        className="h-full origin-left bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-300 shadow-[0_0_14px_rgba(217,70,239,0.7)]"
        style={{ transform: `scaleX(${p})`, transition: "transform 120ms linear" }}
      />
    </div>
  );
}

/* ---------------- Cursor spotlight ---------------- */
function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x - 250}px, ${y - 250}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 -z-10 hidden h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.16),transparent_65%)] blur-2xl md:block"
    />
  );
}

/* ---------------- Scroll spy ---------------- */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/* ---------------- Tilt on hover ---------------- */
function Tilt({
  children,
  className = "",
  max = 8,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-py * max}deg) rotateY(${px * max}deg) scale(1.02)`;
  };
  const reset = () => {
    if (ref.current) {
      ref.current.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
    }
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------- Card with cursor-follow glow ---------------- */
function GlowCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={`group/glow relative ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/glow:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.16), transparent 70%)",
        }}
      />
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

  const activeSection = useActiveSection(SECTION_IDS);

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
      <ScrollProgress />
      <CursorGlow />

      {/* Global ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(236,72,153,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.12),transparent_50%)]" />

        {/* Drifting aurora orbs */}
        <div className="anim-orb absolute -left-32 top-[8%] h-[420px] w-[420px] rounded-full bg-indigo-500/20 blur-[110px]" />
        <div
          className="anim-orb absolute -right-24 top-[35%] h-[380px] w-[380px] rounded-full bg-fuchsia-500/18 blur-[110px]"
          style={{ animationDelay: "-7s", animationDuration: "26s" }}
        />
        <div
          className="anim-orb absolute bottom-[6%] left-[30%] h-[440px] w-[440px] rounded-full bg-cyan-400/14 blur-[120px]"
          style={{ animationDelay: "-14s", animationDuration: "30s" }}
        />

        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse at 50% 0%, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 50% 0%, black 20%, transparent 75%)",
          }}
        />
      </div>

      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "border-b border-white/10 bg-[#070711]/70 py-0 shadow-[0_10px_40px_-20px_rgba(139,92,246,0.7)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="group flex items-center gap-2 text-sm font-semibold tracking-wide"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 text-[13px] font-black text-white shadow-[0_0_25px_rgba(129,140,248,0.55)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(129,140,248,0.85)]">
              SD
            </span>
            <span className="text-gradient-anim hidden bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent sm:inline">
              Swarnadeep Dutta
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 backdrop-blur-xl md:flex">
            {NAV.map((n) => {
              const isActive = activeSection === n.href.slice(1);
              return (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className={`relative block rounded-full px-3 py-1.5 text-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "text-white"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-500/30 via-fuchsia-500/30 to-cyan-400/30 ring-1 ring-inset ring-white/20 transition-all duration-500" />
                    )}
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="shine group relative hidden overflow-hidden rounded-full px-4 py-2 text-sm font-semibold text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 sm:inline-flex"
            >
              <span className="text-gradient-anim absolute inset-0 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 opacity-90 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-0 rounded-full shadow-[0_0_30px_rgba(168,85,247,0.55)] transition-shadow duration-500 group-hover:shadow-[0_0_50px_rgba(168,85,247,0.9)]" />
              <span className="relative flex items-center gap-1.5">
                <DownloadIcon /> Download Resume
              </span>
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition-colors duration-300 hover:bg-white/10 md:hidden"
            >
              <div className="flex flex-col gap-1.5">
                <span
                  className={`h-0.5 w-5 bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "translate-y-2 rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-0.5 w-5 bg-white transition-all duration-300 ${
                    menuOpen ? "scale-x-0 opacity-0" : ""
                  }`}
                />
                <span
                  className={`h-0.5 w-5 bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
            menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          } overflow-hidden border-t border-white/5 bg-[#070711]/90 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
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
                <span className="text-gradient-anim bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                  Swarnadeep
                </span>
              </h1>

              <p className="mt-4 text-2xl font-semibold text-slate-200 sm:text-3xl">
                I&apos;m a{" "}
                <span className="text-gradient-anim bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  {typed}
                </span>
                <span className="ml-1 inline-block h-7 w-[3px] translate-y-1 animate-pulse bg-fuchsia-400 align-middle sm:h-8" />
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
                Full Stack Software Engineer with one year of combined experience across
                software development and AI data annotation, including a six-month Full
                Stack Java internship. Experienced with RESTful APIs, databases, and
                full-stack applications, with an IEEE-format research paper and a strong
                foundation in DS/A, OOP, and system design.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="shine group relative overflow-hidden rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.03]"
                >
                  <span className="text-gradient-anim absolute inset-0 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400" />
                  <span className="absolute inset-0 rounded-full shadow-[0_0_40px_rgba(168,85,247,0.55)] transition-shadow duration-500 group-hover:shadow-[0_0_70px_rgba(168,85,247,0.9)]" />
                  <span className="relative">View Projects</span>
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-fuchsia-400/50 hover:bg-white/10"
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
                  { k: "1 year", v: "Experience" },
                  { k: "4", v: "Major Projects" },
                  { k: "7", v: "Certifications" },
                ].map((s, i) => (
                  <GlowCard
                    key={s.v}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-fuchsia-400/30"
                  >
                    <div
                      className="anim-pop-in"
                      style={{ animationDelay: `${300 + i * 120}ms` }}
                    >
                      <dt className="text-gradient-anim bg-gradient-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-2xl font-black text-transparent">
                        {s.k}
                      </dt>
                      <dd className="mt-1 text-xs text-slate-400">{s.v}</dd>
                    </div>
                  </GlowCard>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={150} from="scale">
            <Tilt className="relative mx-auto w-full max-w-sm" max={10}>
              <div className="anim-float absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-indigo-500/30 via-fuchsia-500/30 to-cyan-400/30 blur-2xl" />
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-3 shadow-[0_20px_80px_-20px_rgba(139,92,246,0.55)] backdrop-blur-xl transition-shadow duration-700 hover:shadow-[0_30px_100px_-20px_rgba(139,92,246,0.85)]">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <div className="absolute inset-0 z-10 bg-gradient-to-br from-indigo-500/20 via-transparent to-fuchsia-500/20 transition-opacity duration-700 group-hover:opacity-40" />
                  <div className="absolute inset-0 z-10 translate-y-full bg-gradient-to-t from-fuchsia-500/25 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                  <img
                    src={PROFILE_URL}
                    alt="Portrait of Swarnadeep Dutta"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    loading="eager"
                  />
                </div>
              </div>
            </Tilt>
          </Reveal>
        </section>

        {/* ABOUT */}
        <Section id="about" eyebrow="About" title="Building solutions that matter">
          <div className="grid gap-8 md:grid-cols-3">
            <Reveal className="md:col-span-2" from="left">
              <GlowCard className="h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 leading-relaxed text-slate-300 backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-fuchsia-400/25">
                <p>
                  Computer Science Engineer with one year of combined hands-on experience
                  and a strong foundation in software development, full-stack engineering,
                  artificial intelligence, and data-driven problem solving. Proficient in Java, Python, C++,
                  JavaScript, Node.js, MongoDB, HTML, CSS, and Database Management
                  Systems. Hands-on experience in frontend development, backend
                  engineering, RESTful API development, database integration, and software
                  design through academic training and project-based implementation. This
                  includes a six-month Full Stack Java internship building CRUD
                  applications and freelance data annotation for AI/ML model training.
                </p>
                <p className="mt-4">
                  Exposure to Generative AI, Large Language Models (LLMs), prompt
                  engineering, and AI-powered application development through coursework
                  and independent learning. Strong understanding of data structures,
                  algorithms, object-oriented programming, software architecture, and
                  system design principles. Recognized for analytical thinking,
                  adaptability, collaborative problem solving, and a continuous commitment
                  to learning emerging technologies.
                </p>
                <p className="mt-4">
                  Seeking opportunities to contribute technical expertise and build
                  scalable, innovative software solutions within dynamic engineering teams.
                </p>
              </GlowCard>
            </Reveal>
            <Reveal delay={120} from="right">
              <ul className="grid gap-3">
                {[
                  { k: "Location", v: LOCATION },
                  { k: "Experience", v: "Outlier · Innodata · ZeTheta · TAP Academy" },
                  { k: "Domain", v: "Full Stack Development" },
                  { k: "Availability", v: "Open for a job" },
                ].map((r) => (
                  <li
                    key={r.k}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-fuchsia-400/40 hover:bg-white/[0.06]"
                  >
                    <span className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-gradient-to-b from-indigo-400 via-fuchsia-400 to-cyan-300 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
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
              <Reveal key={s.group} delay={i * 90} from="scale">
                <GlowCard className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_25px_60px_-30px_rgba(168,85,247,0.9)]">
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-500/30 via-fuchsia-500/20 to-cyan-400/20 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100" />
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-br from-fuchsia-400 to-cyan-400 shadow-[0_0_12px_rgba(217,70,239,0.8)] transition-transform duration-500 group-hover:scale-150" />
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 transition-colors duration-500 group-hover:text-slate-200">
                      {s.group}
                    </h3>
                  </div>
                  <div className="relative mt-4 flex flex-wrap gap-2">
                    {s.items.map((it, j) => (
                      <span
                        key={it}
                        style={{ transitionDelay: `${j * 40}ms` }}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-105 hover:border-fuchsia-400/50 hover:bg-white/10 hover:text-white hover:shadow-[0_0_20px_rgba(217,70,239,0.35)]"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" eyebrow="Experience" title="Where I've worked">
          <div className="grid gap-6 md:grid-cols-2">
            {EXPERIENCE.map((x, i) => (
              <Reveal key={x.org} delay={i * 120} from={i % 2 ? "right" : "left"}>
                <GlowCard className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-fuchsia-400/30 hover:shadow-[0_30px_70px_-35px_rgba(168,85,247,0.95)]">
                  <div className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-fuchsia-400/80 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                  <div className="relative flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="rounded-full bg-white/5 px-2 py-0.5 transition-colors duration-500 group-hover:bg-fuchsia-400/15 group-hover:text-fuchsia-200">
                      {x.period}
                    </span>
                    <span>·</span>
                    <span>{x.place}</span>
                  </div>
                  <h3 className="relative mt-2 text-xl font-bold text-white transition-colors duration-500 group-hover:text-fuchsia-100">
                    {x.role}
                  </h3>
                  <p className="text-gradient-anim relative bg-gradient-to-r from-indigo-300 to-cyan-300 bg-clip-text text-sm font-semibold text-transparent">
                    {x.org}
                  </p>
                  <p className="relative mt-4 text-sm leading-relaxed text-slate-300">
                    {x.description}
                  </p>
                  <div className="relative mt-5 flex flex-wrap gap-1.5">
                    {x.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-slate-300 transition-all duration-500 hover:-translate-y-0.5 hover:border-fuchsia-400/40 hover:text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </GlowCard>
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
                className={`relative overflow-hidden rounded-full border px-4 py-1.5 text-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  filter === f
                    ? "shine border-transparent text-white shadow-[0_0_30px_rgba(168,85,247,0.55)]"
                    : "border-white/10 bg-white/5 text-slate-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
                }`}
              >
                <span
                  className={`text-gradient-anim absolute inset-0 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 transition-opacity duration-500 ${
                    filter === f ? "opacity-100" : "opacity-0"
                  }`}
                />
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>

          <div key={filter} className="grid gap-6 md:grid-cols-2">
            {visibleProjects.map((p, i) => (
              <div
                key={p.title}
                className="anim-pop-in"
                style={{ animationDelay: `${i * 110}ms` }}
              >
                <GlowCard className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_30px_70px_-35px_rgba(168,85,247,0.95)]">
                  <div className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-fuchsia-400/80 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="rounded-full bg-white/5 px-2 py-0.5 transition-colors duration-500 group-hover:bg-fuchsia-400/15 group-hover:text-fuchsia-200">
                          {p.category}
                        </span>
                        <span>·</span>
                        <span>{p.date}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-white transition-colors duration-500 group-hover:text-fuchsia-100">
                        {p.title}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 transition-shadow duration-500 group-hover:shadow-[0_0_18px_rgba(52,211,153,0.4)]">
                      {p.status}
                    </span>
                  </div>
                  <p className="relative mt-4 text-sm leading-relaxed text-slate-300">
                    {p.description}
                  </p>
                  <div className="relative mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-slate-300 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        </Section>

        {/* EDUCATION */}
        <Section id="education" eyebrow="Education" title="Academic journey">
          <div className="relative">
            <div className="absolute left-3 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-fuchsia-400/60 via-indigo-400/40 to-transparent md:left-1/2" />
            <div className="space-y-8">
              {EDUCATION.map((e, i) => (
                <Reveal key={e.degree} delay={i * 120} from={i % 2 ? "right" : "left"}>
                  <div
                    className={`group relative md:grid md:grid-cols-2 md:gap-10 ${
                      i % 2 ? "md:[&>*:first-child]:col-start-2" : ""
                    }`}
                  >
                    <div className="pl-10 md:pl-0 md:pr-10 md:text-right">
                      <div className="inline-block rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-fuchsia-400/35 group-hover:shadow-[0_25px_60px_-35px_rgba(217,70,239,0.9)]">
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
                    <span className="absolute left-0 top-4 grid h-6 w-6 place-items-center rounded-full border border-white/15 bg-[#070711] shadow-[0_0_20px_rgba(168,85,247,0.6)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 group-hover:shadow-[0_0_32px_rgba(168,85,247,0.95)] md:left-1/2 md:-translate-x-1/2">
                      <span className="absolute h-6 w-6 animate-ping rounded-full bg-fuchsia-400/20" />
                      <span className="relative h-2 w-2 rounded-full bg-gradient-to-br from-fuchsia-400 to-cyan-400" />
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
              <Reveal key={c.name} delay={i * 80} from="scale">
                <GlowCard className="group flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-fuchsia-400/35 hover:shadow-[0_25px_55px_-35px_rgba(217,70,239,0.9)]">
                  <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 text-white shadow-[0_0_25px_rgba(168,85,247,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-6 group-hover:scale-110">
                    <BadgeIcon />
                  </div>
                  <div className="relative min-w-0">
                    {c.certificateUrl ? (
                      <a
                        href={c.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-semibold text-white transition-colors hover:text-fuchsia-200"
                      >
                        {c.name}
                      </a>
                    ) : (
                      <h3 className="text-sm font-semibold text-white">{c.name}</h3>
                    )}
                    <p className="mt-0.5 text-xs text-slate-400">{c.issuer}</p>
                    {c.date && <p className="mt-1 text-[11px] text-slate-500">{c.date}</p>}
                    {c.verifyUrl && (
                      <a
                        href={c.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-cyan-300 transition-colors hover:text-white"
                      >
                        Verify credential <span aria-hidden>↗</span>
                      </a>
                    )}
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <section className="my-24">
          <Reveal from="scale">
            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 p-10 text-center backdrop-blur-xl transition-shadow duration-700 hover:shadow-[0_40px_120px_-50px_rgba(168,85,247,0.9)] sm:p-16">
              <div className="text-gradient-anim absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/15 to-cyan-400/20" />
              <div className="anim-orb absolute -left-24 -top-24 -z-10 h-64 w-64 rounded-full bg-fuchsia-500/30 blur-3xl" />
              <div
                className="anim-orb absolute -bottom-24 -right-24 -z-10 h-64 w-64 rounded-full bg-cyan-400/30 blur-3xl"
                style={{ animationDelay: "-9s" }}
              />
              <h2 className="mx-auto max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">
                Open to work in{" "}
                <span className="text-gradient-anim bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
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
                  className="shine relative overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#070711] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.04] hover:shadow-[0_18px_40px_-18px_rgba(255,255,255,0.7)]"
                >
                  Let&apos;s Talk
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-fuchsia-400/50 hover:bg-white/10"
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
            <Reveal from="left">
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
                  icon={<PhoneIcon />}
                  label="Phone"
                  value={PHONE}
                  href={`tel:${PHONE.replace(/\s/g, "")}`}
                />
                <ContactRow icon={<PinIcon />} label="Location" value={LOCATION} />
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

            <Reveal delay={120} from="right">
              <form
                onSubmit={onSubmit}
                className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:border-fuchsia-400/30 focus-within:shadow-[0_30px_80px_-45px_rgba(217,70,239,0.9)]"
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
                  className="shine group relative w-full overflow-hidden rounded-xl py-3 text-sm font-semibold text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span className="text-gradient-anim absolute inset-0 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400" />
                  <span className="absolute inset-0 rounded-xl shadow-[0_0_35px_rgba(168,85,247,0.55)] transition-shadow duration-500 group-hover:shadow-[0_0_60px_rgba(168,85,247,0.9)]" />
                  <span
                    key={sent ? "sent" : "idle"}
                    className="anim-pop-in relative inline-block"
                  >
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

      {/* Back to top */}
      <a
        href="#top"
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-50 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-fuchsia-400/60 hover:shadow-[0_0_30px_rgba(217,70,239,0.55)] ${
          scrolled
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg
          {...iconProps}
          width={18}
          height={18}
          className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
      </a>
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
        <div className="group/head mb-10 flex items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-fuchsia-300/80">
              <span className="h-px w-6 bg-gradient-to-r from-transparent to-fuchsia-400/70" />
              {eyebrow}
            </div>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              <span className="text-gradient-anim bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                {title}
              </span>
            </h2>
          </div>
          <div className="hidden h-px flex-1 origin-right scale-x-100 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:block" />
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
  const isExternal = href?.startsWith("http") ?? false;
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
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className="block"
    >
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
function PhoneIcon() {
  return (
    <svg {...iconProps}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.78 2.03z" />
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
