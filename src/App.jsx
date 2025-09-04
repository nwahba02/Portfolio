import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";

// Icons actually used across the page
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  ExternalLink,
  Laptop,
  Moon,
  Sun,
  Command,
  Filter,
  Search,
  Sparkles,
  Wand2,
  PlayCircle,
  PauseCircle,
  Star,
  Cpu,
  Database,
  Globe,
  Figma,
  Rocket,
  Cloud,
  Terminal,
} from "lucide-react";

// shadcn/ui components used
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";

// --- Reusable motion presets ---
const hoverLift = {
  whileHover: { y: -4, scale: 1.01 },
  whileTap: { scale: 0.995 },
  transition: { type: "spring", stiffness: 320, damping: 22, mass: 0.2 },
};

const hoverPop = {
  whileHover: { scale: 1.03 },
  whileTap: { scale: 0.99 },
  transition: { type: "spring", stiffness: 320, damping: 20, mass: 0.15 },
};

// ======== Demo Data (edit freely) ========
const ABOUT = {
  name: "Nathan Wahba",
  role: "Full‑Stack / AI Engineer",
  blurb:
    "Full-stack engineer crafting web apps that scale and AI tools that inspire.",
  location: "Los Angeles, CA",
  email: "nwahba02@gmail.com",
  social: {
    github: "https://github.com/nwahba02",
    linkedin: "https://www.linkedin.com/in/nathan-wahba-7b1006291/",
  },
};

const SKILLS = [
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Java",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "C++",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  {
    name: "HTML5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "Flask",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
  },
  {
    name: "FastAPI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  {
    name: "TailwindCSS",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSDKn3vA2YUbXzN0ZC3gALWJ08gJN-Drl15w&s",
  },
  {
    name: "GitHub",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  {
    name: "AWS",
    icon: "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/aws-color.png",
  },
  {
    name: "Linux",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  {
    name: "OpenCV",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  },
  {
    name: "PyTorch",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
  },
];

const TAGS = [
  "Full‑Stack",
  "Backend",
  "Frontend",
  "AI/ML",
  "Computer Vision",
  "Security",
  "DevOps",
  "Open Source",
];

const PROJECTS = [
  {
    id: "vfxb",
    title: "VFXB — AI Video Editor",
    description:
      "Web app where users upload a clip and trigger AI-powered edits via prompts or buttons. Built with React + Vite, Node, and GPU tasks.",
    highlights: [
      "Realtime UI",
      "Socket events",
      "Clip trimming",
      "Prompt actions",
    ],
    tech: ["React", "Vite", "Node", "WebSockets", "Tailwind", "Framer Motion"],
    links: {
      live: "https://vfxb.com/",
      repo: "https://github.com/Video-FX-Bot/VFXB-App-Frontend",
    },
    featured: true,
    tags: ["Frontend", "AI/ML"],
    cover:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "stories",
    title: "Transcribble — Story Platform",
    description:
      "A writing website where users log in, write stories, follow, like, and reply. Flask backend, MySQL, auth, and content moderation.",
    highlights: [
      "Auth & sessions",
      "CSRF & rate limit",
      "AI word generator",
      "A/B analytics",
    ],
    tech: ["Flask", "MySQL", "Render", "Tailwind", "HTMX"],
    links: {
      live: "https://transcribble.onrender.com/about",
      repo: "https://github.com/nwahba02/Senior-Project",
    },
    tags: ["Full‑Stack", "Security"],
    cover:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "soccer-ai",
    title: "Soccer Vision — Object Detection",
    description:
      "Computer vision pipeline using YOLO + OpenCV to detect players/ball and draw analytics overlays in real time.",
    highlights: ["YOLOv8", "Tracking", "Heatmaps", "Export clips"],
    tech: ["Python", "YOLO", "OpenCV", "NumPy"],
    links: { live: "", repo: "https://github.com/AlexChakmakian/GameVisionAI" },
    tags: ["AI/ML", "Computer Vision"],
    cover:
      "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "voting",
    title: "BallotBox — Java Voting System",
    description:
      "JavaFX UI + MySQL backend with encryption and auditable trail. Polls for 6 offices and real-time results.",
    highlights: ["JavaFX UI", "DB schema", "Encryption", "Audit trail"],
    tech: ["Java", "JavaFX", "MySQL"],
    links: { live: "", repo: "https://github.com/nwahba02/VotingSystem" },
    tags: ["Backend", "Frontend"],
    cover:
      "https://fedsoc.org/cdn-cgi/image/fit=scale-down,width=1690,format=jpeg/https://fedsoc-cms-public.s3.amazonaws.com/Blog/ballot%20box%20stock%201000x563.jpg",
  },
  {
    id: "hotel-reservation",
    title: "Asylum Hotel — Hotel Reservation System",
    description:
      "Java-based desktop application designed to streamline hotel management and booking operations.",
    highlights: ["JavaFX UI", "DB schema", "Encryption", "Audit trail"],
    tech: ["Java", "JavaFX", "MySQL"],
    links: { live: "", repo: "https://github.com/josegodinez25/Bit-by-Bit" },
    tags: ["Backend", "Frontend"],
    cover:
      "https://t4.ftcdn.net/jpg/06/21/74/61/360_F_621746136_cpERQbdlHAgwlt2ymz23UstFjbRzfDiw.jpg",
  },
];

const EXPERIENCE = [
  {
    company: "EVU",
    role: "Full‑Stack Developer",
    period: "2025",
    items: [
      "Developed robust RESTful APIs and integrate third-party APIs for seamless data exchange",
      "Designed and developed responsive web applications from concept to deployment using modern front-end and back-end technologies",
      "Integrated AI models to automatically edit user-submitted video files for platforms like TikTok, Instagram, and Twitter",
    ],
  },
  {
    company: "Freelance",
    role: "Web Developer",
    period: "2024 — 2025",
    items: [
      "Designed and built responsive websites for small businesses, delivering modern UI/UX with optimized performance and SEO best practices.",
      "https://www.mayawahbatherapy.com/",
      "https://thegreenolivebarandgrill.com/",
    ],
  },
  {
    company: "Enders Gate",
    role: "QA Engineering Intern",
    period: "2024",
    items: [
      "Designed and executed test cases for core gameplay features, UI flows, and multiplayer interactions to identify bugs before release.",
      "Reported and tracked reproducible defects in Jira with detailed steps, screenshots, and video captures to assist developers in debugging.",
      "Collaborated with designers and engineers to validate balance, performance, and user experience across game builds and platforms.",
    ],
  },
  {
    company: "Catena",
    role: "Software Engineer",
    period: "2024",
    items: [
      "Parsed and processed raw .xml files using Python to extract structured data for backend integration",
      "Transformed XML content into usable formats (e.g., JSON, SQL entries) for database insertion and application logic",
    ],
  },
];

const CONTACT_PRESETS = [
  {
    label: "General intro",
    body: "Hey Nathan — loved your portfolio. Let's chat about a full‑stack role!",
  },
  {
    label: "Freelance project",
    body: "Hi Nathan, we need help shipping a secure MVP quickly. Are you available this month?",
  },
  {
    label: "Speaking invite",
    body: "We'd love you to speak about building AI tools safely. Interested?",
  },
];

// ======== Utilities ========
const useTheme = () => {
  const [theme, setTheme] = useState(
    typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light"
  );
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, [theme]);
  return { theme, setTheme };
};

const formatTag = (t) => t.replace(/\//g, " / ");

// ======== Components ========
function Nav() {
  const links = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <nav className="sticky top-4 z-50 mx-auto max-w-6xl px-4">
      <div className="backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-900/60 bg-white/70 dark:bg-neutral-900/70 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <a href="#" className="font-semibold text-lg">
            Nathan.dev
          </a>

          <div className="hidden gap-6 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm text-neutral-700 hover:text-black dark:text-neutral-300 dark:hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-current transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      className="rounded-xl"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </Button>
  );
}

function Hero() {
  return (
    <section className="mx-auto mt-8 max-w-6xl px-4">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        {/* LEFT SIDE (text) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <Sparkles size={14} className="text-amber-500" />
            Open to opportunities
          </div>
          <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
            Hi, I'm{" "}
            <span className="bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent">
              {ABOUT.name}
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-neutral-600 dark:text-neutral-300">
            {ABOUT.blurb}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <motion.div {...hoverPop}>
              <Button asChild className="px-6 py-3 h-12">
                <a href="#projects" className="flex items-center gap-2">
                  <Rocket size={18} />
                  <span>Explore Projects</span>
                </a>
              </Button>
            </motion.div>

            <motion.div {...hoverPop}>
              <Button variant="outline" asChild className="px-6 py-3 h-12">
                <a href="#contact" className="flex items-center gap-2">
                  <Mail size={18} />
                  <span>Contact</span>
                </a>
              </Button>
            </motion.div>

            <motion.div {...hoverPop}>
              <Button variant="secondary" asChild className="px-6 py-3 h-12">
                <a
                  href="/Nathan Wahba Resume.pdf"
                  download
                  className="flex items-center gap-2"
                >
                  <Download size={18} />
                  <span>Resume</span>
                </a>
              </Button>
            </motion.div>
          </div>

          <div className="mt-4 flex gap-3">
            <IconLink href={ABOUT.social.github} label="GitHub">
              <Github size={18} />
            </IconLink>
            <IconLink href={ABOUT.social.linkedin} label="LinkedIn">
              <Linkedin size={18} />
            </IconLink>
            <IconLink href={`mailto:${ABOUT.email}`} label="Email">
              <Mail size={18} />
            </IconLink>
          </div>
        </motion.div>

        {/* RIGHT SIDE (cool image) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-indigo-500/30 via-fuchsia-500/30 to-rose-500/30 blur-2xl" />
            <motion.div {...hoverLift}>
              <Card className="relative rounded-3xl">
                <CardContent className="p-0">
                  <div className="aspect-[5/3] w-full overflow-hidden rounded-3xl">
                    <img
                      src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop"
                      alt="Cool tech workspace"
                      className="h-full w-full object-cover rounded-3xl"
                      loading="eager"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function IconLink({ href, label, children }) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      {...hoverPop}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-700 shadow-sm transition hover:text-black dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:text-white"
    >
      {children}
    </motion.a>
  );
}

function Skills() {
  return (
    <section id="skills" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Skills</h2>
      </div>

      <motion.div {...hoverLift}>
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {SKILLS.map((s) => (
                <motion.div
                  key={s.name}
                  {...hoverLift}
                  className="group flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3 shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 p-1.5 dark:bg-neutral-800">
                    <img
                      src={s.icon}
                      alt={s.name}
                      className="h-6 w-6 object-contain"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.opacity = "0";
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium">{s.name}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}

function iconForTag(tag) {
  switch (tag) {
    case "AI/ML":
      return <Cpu size={14} />;
    case "Computer Vision":
      return <Globe size={14} />;
    case "Full‑Stack":
      return <Cloud size={14} />;
    case "Backend":
      return <Database size={14} />;
    case "Frontend":
      return <Laptop size={14} />;
    case "Security":
      return <ShieldIcon />;
    case "DevOps":
      return <Terminal size={14} />;
    case "Open Source":
      return <Star size={14} />;
    default:
      return <Sparkles size={14} />;
  }
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="currentColor">
      <path d="M12 2l7 4v6c0 5-3.5 9.5-7 10-3.5-.5-7-5-7-10V6l7-4z" />
    </svg>
  );
}

function Projects() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return PROJECTS.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  const toggleFilter = (tag) => {
    const next = new Set(filters);
    if (next.has(tag)) next.delete(tag);
    else next.add(tag);
    setFilters(next);
  };

  return (
    <section id="projects" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Projects</h2>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 opacity-60"
            size={16}
          />
          <Input
            className="pl-7 w-56"
            placeholder="Search projects"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((p) => (
          <motion.div
            key={p.id}
            {...hoverLift}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden flex flex-col h-full min-h-[420px]">
              <div className="relative">
                <motion.img
                  src={p.cover}
                  alt="cover"
                  className="h-44 w-full object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                />
                {p.featured && (
                  <Badge className="absolute left-3 top-3 bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500 text-white">
                    Featured
                  </Badge>
                )}
              </div>

              <CardHeader>
                <CardTitle>{p.title}</CardTitle>
              </CardHeader>

              <CardContent className="flex flex-col flex-1 space-y-3">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <motion.div key={t} {...hoverLift}>
                      <Badge variant="secondary">{t}</Badge>
                    </motion.div>
                  ))}
                </div>

                {/* 🔽 Buttons at the bottom */}
                <div className="flex gap-2 mt-auto pt-3">
                  {p.links.repo && (
                    <motion.div {...hoverPop}>
                      <Button asChild variant="outline" className="flex-1">
                        <a href={p.links.repo} target="_blank" rel="noreferrer">
                          Source
                        </a>
                      </Button>
                    </motion.div>
                  )}
                  {p.links.live && (
                    <motion.div {...hoverPop}>
                      <Button asChild className="flex-1">
                        <a href={p.links.live} target="_blank" rel="noreferrer">
                          Live Demo
                        </a>
                      </Button>
                    </motion.div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProjectDialog({ project, onClose }) {
  const [playing, setPlaying] = useState(true);
  if (!project) return null;
  return (
    <AnimatePresence>
      <Dialog open={!!project}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{project.title}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl">
              <img
                src={project.cover}
                className="h-56 w-full object-cover"
                alt="cover"
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm text-neutral-600 dark:text-neutral-300">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Badge key={t} variant="secondary">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                {project.links.live && (
                  <motion.div {...hoverPop}>
                    <Button asChild>
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo
                      </a>
                    </Button>
                  </motion.div>
                )}

                {project.links.repo && (
                  <motion.div {...hoverPop}>
                    <Button asChild variant="outline">
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Source
                      </a>
                    </Button>
                  </motion.div>
                )}
              </div>

              <div className="pt-2 text-xs opacity-70">
                Press{" "}
                <kbd className="rounded bg-neutral-200 px-1 dark:bg-neutral-800">
                  Esc
                </kbd>{" "}
                to close
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </AnimatePresence>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto mt-20 max-w-6xl px-4">
      <h2 className="mb-6 text-2xl font-bold">Experience</h2>
      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
        <div className="space-y-6">
          {EXPERIENCE.map((e, i) => (
            <div key={i} className="relative pl-12">
              <div className="absolute left-4 top-2 h-3 w-3 rounded-full bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500 shadow" />
              <motion.div {...hoverLift}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        {e.role} — {e.company}
                      </span>
                      <Badge variant="secondary">{e.period}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
                      {e.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const items = [
    {
      label: "Email",
      href: `mailto:${ABOUT.email}`,
      caption: ABOUT.email,
      icon: <Mail size={18} />,
    },
    {
      label: "LinkedIn",
      href: ABOUT.social.linkedin,
      caption: "Connect on LinkedIn",
      icon: <Linkedin size={18} />,
    },
    {
      label: "GitHub",
      href: ABOUT.social.github,
      caption: "View my repositories",
      icon: <Github size={18} />,
    },
  ];

  return (
    <section id="contact" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Contact</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <motion.div key={it.label} {...hoverLift}>
            <Card className="h-full">
              <CardContent className="p-5">
                <a
                  href={it.href}
                  target={it.href.startsWith("http") ? "_blank" : undefined}
                  rel={it.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group block"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-neutral-200 bg-white text-neutral-700 transition group-hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                      {it.icon}
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{it.label}</div>
                      <div className="text-xs text-neutral-600 group-hover:underline dark:text-neutral-400">
                        {it.caption}
                      </div>
                    </div>
                    <ArrowRight
                      size={16}
                      className="ms-auto opacity-0 transition group-hover:opacity-100"
                    />
                  </div>
                </a>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto mt-12 max-w-6xl px-4 text-center text-sm text-neutral-500 dark:text-neutral-400">
      Built with <strong>React</strong>, <strong>Tailwind</strong>,{" "}
      <strong>shadcn/ui</strong>, and <strong>Framer Motion</strong> · ©{" "}
      {new Date().getFullYear()} {ABOUT.name}
    </footer>
  );
}

function CommandPalette({ open, onClose }) {
  const inputRef = useRef(null);
  const [q, setQ] = useState("");
  const items = [
    { label: "Go to About", href: "#about" },
    { label: "Go to Skills", href: "#skills" },
    { label: "Go to Projects", href: "#projects" },
    { label: "Go to Experience", href: "#experience" },
    { label: "Go to Contact", href: "#contact" },
  ];
  const results = items.filter((i) =>
    i.label.toLowerCase().includes(q.toLowerCase())
  );
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] grid place-items-start">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative mx-auto mt-24 w-full max-w-lg">
        <Card className="overflow-hidden">
          <div className="relative">
            <motion.img
              src={p.cover}
              alt="cover"
              className="h-44 w-full object-cover"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            />
            {p.featured && (
              <Badge className="absolute left-3 top-3 bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500 text-white">
                Featured
              </Badge>
            )}
          </div>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{p.title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-neutral-600 dark:text-neutral-300">
              {p.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <motion.div key={t} {...hoverLift}>
                  <Badge variant="secondary">{t}</Badge>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {p.highlights.map((h) => (
                <motion.div
                  key={h}
                  {...hoverLift}
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs dark:border-neutral-800"
                >
                  <Wand2 size={14} /> {h}
                </motion.div>
              ))}
            </div>
            {/* ✅ Buttons here instead of "Show more" */}
            <div className="flex gap-2">
              {p.links.repo && (
                <motion.div {...hoverPop}>
                  <Button asChild variant="outline">
                    <a href={p.links.repo} target="_blank" rel="noreferrer">
                      Source
                    </a>
                  </Button>
                </motion.div>
              )}
              {p.links.live && (
                <motion.div {...hoverPop}>
                  <Button asChild>
                    <a href={p.links.live} target="_blank" rel="noreferrer">
                      Live Demo
                    </a>
                  </Button>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function KeyboardShortcuts() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      } else if (open && e.key === "Escape") {
        setOpen(false);
      }
      // quick section jumps: g then key
      if (e.key.toLowerCase() === "g") {
        const onNext = (ee) => {
          const map = {
            a: "#about",
            s: "#skills",
            p: "#projects",
            e: "#experience",
            c: "#contact",
          };
          const href = map[ee.key.toLowerCase()];
          if (href) {
            window.location.hash = href;
          }
          window.removeEventListener("keydown", onNext);
        };
        window.addEventListener("keydown", onNext, { once: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return <CommandPalette open={open} onClose={() => setOpen(false)} />;
}

function About() {
  return (
    <section id="about" className="mx-auto mt-12 max-w-6xl px-4">
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div {...hoverLift} className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-neutral-700 dark:text-neutral-300">
                I’m a Computer Science graduate from California State University
                Northridge, passionate about full-stack development, backend
                systems, and computer vision. I have hands-on experience in
                building full-stack web applications, designing relational
                databases in MySQL, developing RESTful APIs, and implementing AI
                models like YOLO for object detection. I’m actively seeking a
                Software Engineering Intern or Entry-Level Developer role where
                I can apply my skills and grow in a teamoriented environment.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary">Los Angeles</Badge>
                <Badge variant="secondary">Open to Full‑Time</Badge>
                <Badge variant="secondary">Freelance OK</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div {...hoverLift}>
          <Card>
            <CardHeader>
              <CardTitle>Quick Facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-lg">•</span>
                Fluent in Python, Java, C++, JavaScript, and TypeScript
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">•</span>
                Built design systems with Tailwind + shadcn/ui
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">•</span>
                MySQL schema design with foreign keys + indexes
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">•</span>
                REST APIs with Flask, FastAPI, and Express
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">•</span>
                Bug reports written with reproducible steps and expected vs
                actual
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

// ======== Root App ========
export default function PortfolioSite() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased dark:bg-neutral-950 dark:text-white">
      <GradientBackground />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}

function GradientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute -top-32 left-1/2 h-64 w-[70vw] -translate-x-1/2 rounded-[100%] bg-gradient-to-tr from-indigo-500/20 via-fuchsia-500/20 to-rose-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-64 w-64 translate-x-1/3 translate-y-1/3 rounded-full bg-gradient-to-tr from-amber-300/20 to-pink-300/20 blur-2xl" />
    </div>
  );
}
