import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search,
  Sparkles,
  Menu,
  X,
  Cloud,
  Code2,
  Smartphone,
  Network,
  MapPin,
  Phone,
  Mail,
  Clock,
  Play,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

import classroomVideo from "@/assets/classroom-bg.mp4.asset.json";
import cloudImage from "@/assets/course-cloud.jpg";
import programmingImage from "@/assets/course-programming.jpg";
import appImage from "@/assets/course-app.jpg";
import networkingImage from "@/assets/course-networking.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Global Tech Developers | Learn Cloud, Code & Networking" },
      {
        name: "description",
        content:
          "Global Tech Developers in Mian Channu teaches Cloud Engineering, Programming (C, C#, Python, Visual Basic), App Development and Cisco Networking with hands-on labs.",
      },
      {
        property: "og:title",
        content: "Global Tech Developers | Master the tools that shape the digital world",
      },
      {
        property: "og:description",
        content:
          "Hands-on training in Cloud Engineering, Programming Languages, App Development and Cisco Networking.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const courses = [
  {
    id: "cloud",
    title: "Cloud Engineering",
    icon: Cloud,
    image: cloudImage,
    blurb:
      "Deploy, scale and secure real infrastructure. Learn Linux, virtualization, containers, CI/CD pipelines and cloud cost control on AWS and Azure.",
    tags: ["Linux", "Docker", "AWS", "CI/CD"],
    duration: "4 months",
  },
  {
    id: "programming",
    title: "Programming Languages",
    icon: Code2,
    image: programmingImage,
    blurb:
      "Build a strong logic base with C, then move into C#, Python and Visual Basic. Data structures, OOP and project-driven problem solving.",
    tags: ["C", "C#", "Python", "Visual Basic"],
    duration: "6 months",
  },
  {
    id: "app",
    title: "App Development",
    icon: Smartphone,
    image: appImage,
    blurb:
      "Design and ship real mobile and desktop apps — UI/UX foundations, APIs, local databases, authentication and publishing to app stores.",
    tags: ["UI/UX", "APIs", "Mobile", "Publishing"],
    duration: "5 months",
  },
  {
    id: "networking",
    title: "Cisco Networking",
    icon: Network,
    image: networkingImage,
    blurb:
      "CCNA-aligned training on routing, switching, subnetting, VLANs and network security with hands-on rack and Packet Tracer labs.",
    tags: ["CCNA", "Routing", "VLAN", "Security"],
    duration: "4 months",
  },
];

const sidebarSections = [
  {
    label: "Get Started",
    items: ["Why Global Tech Developers", "How classes run", "Admission process"],
  },
  {
    label: "Courses",
    items: ["Cloud Engineering", "Programming Languages", "App Development", "Cisco Networking"],
  },
  {
    label: "Practice",
    items: ["Try it Yourself", "Weekly Quiz", "Lab Projects"],
  },
];

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <nav
        aria-label="Main"
        className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 lg:flex lg:justify-between"
      >
        <a href="#top" className="flex min-w-0 items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">
            GT
          </span>
          <span className="truncate font-display text-base font-bold sm:text-lg">
            Global Tech <span className="text-primary">Developers</span>
          </span>
        </a>

        <div className="hidden flex-1 items-center gap-3 px-6 lg:flex">
          <label className="relative w-full max-w-sm">
            <span className="sr-only">Search courses</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              placeholder="Search courses, labs, topics…"
              className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <a href="#courses" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Courses
          </a>
          <a href="#practice" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Practice
          </a>
          <a href="#contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Contact
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            Upgrade to Premium
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-surface px-4 py-4 lg:hidden">
          <label className="relative mb-3 block">
            <span className="sr-only">Search courses</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              placeholder="Search courses…"
              className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          <div className="flex flex-col gap-1">
            {["Courses", "Practice", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-primary"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              Upgrade to Premium
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src={classroomVideo.url}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      {/* Light overlay so the foreground stays readable */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-background/65 [background-image:radial-gradient(60%_50%_at_50%_20%,color-mix(in_oklab,var(--color-primary)_22%,transparent),transparent_70%)]"
      />

      <div className="mx-auto max-w-5xl px-4 py-24 text-center sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-medium tracking-wide text-primary backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Admissions open — Mian Channu Campus
        </span>

        <h1 className="perspective-1000 mt-6">
          <span className="text-3d animate-float block font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Global Tech
          </span>
          <span className="text-3d animate-float mt-1 block font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-primary sm:text-6xl lg:text-7xl">
            Developers
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl font-display text-lg font-medium text-foreground/90 sm:text-2xl">
          Master the tools that shape the digital world
        </p>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
          Practical, lab-driven training in cloud, code, apps and networks — taught by
          engineers, built for real careers.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#courses"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            Explore Courses <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#practice"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/70 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary"
          >
            <Play className="h-4 w-4" aria-hidden="true" /> Try it Yourself
          </a>
        </div>

        <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["1,200+", "Students trained"],
            ["4", "Career tracks"],
            ["94%", "Course completion"],
            ["100%", "Hands-on labs"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-xl border border-border bg-surface/70 p-4 backdrop-blur"
            >
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-2xl font-bold text-primary">{value}</dd>
              <dd className="mt-1 text-xs text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Courses() {
  return (
    <section id="courses" className="mx-auto max-w-7xl px-4 py-20">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Our programs</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Courses we provide</h2>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Every track is structured module by module: theory, guided labs, a graded project
          and interview preparation.
        </p>
      </div>

      <div className="perspective-1000 mt-12 grid gap-6 sm:grid-cols-2">
        {courses.map((course) => {
          const Icon = course.icon;
          return (
            <article
              key={course.id}
              className="card-3d group overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={course.image}
                  alt={`${course.title} course illustration`}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"
                />
                <span className="absolute right-3 top-3 rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[11px] text-primary backdrop-blur">
                  {course.duration}
                </span>
              </div>
              <div className="p-6">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="truncate text-xl font-semibold">{course.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {course.blurb}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {course.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  Enroll now <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const quiz = {
  question: "Which command lists all running Docker containers?",
  options: ["docker ps", "docker run", "docker build", "docker pull"],
  answer: "docker ps",
};

function Practice() {
  const [code, setCode] = useState(
    'name = "Global Tech Developers"\nfor i in range(3):\n    print(f"{i + 1}. Welcome to {name}")',
  );
  const [output, setOutput] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);

  const run = () => {
    const lines: string[] = [];
    const nameMatch = code.match(/name\s*=\s*["'](.+?)["']/);
    const rangeMatch = code.match(/range\((\d+)\)/);
    const name = nameMatch?.[1] ?? "Global Tech Developers";
    const count = Math.min(Number(rangeMatch?.[1] ?? 3), 10);
    for (let i = 0; i < count; i += 1) lines.push(`${i + 1}. Welcome to ${name}`);
    setOutput(lines);
  };

  return (
    <section id="practice" className="border-y border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="rounded-2xl border border-border bg-sidebar p-4" aria-label="Course navigation">
            {sidebarSections.map((section) => (
              <div key={section.label} className="mb-5 last:mb-0">
                <p className="px-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {section.label}
                </p>
                <ul className="mt-2 space-y-1">
                  {section.items.map((item) => (
                    <li key={item}>
                      <a
                        href="#practice"
                        className="block rounded-lg px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>

          <div className="min-w-0 space-y-8">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Learn by doing</h2>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Write code, run it instantly, then test your understanding — the same loop
                our students use in every class.
              </p>
            </div>

            {/* Try it Yourself */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-3">
                <h3 className="truncate text-sm font-semibold">Try it Yourself — Python</h3>
                <button
                  type="button"
                  onClick={run}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-success px-4 py-2 text-xs font-bold text-success-foreground transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" /> Run
                </button>
              </div>
              <div className="grid lg:grid-cols-2">
                <label className="block border-b border-border lg:border-b-0 lg:border-r">
                  <span className="sr-only">Code editor</span>
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck={false}
                    rows={8}
                    className="w-full resize-none bg-background p-4 font-mono text-[13px] leading-relaxed text-foreground focus:outline-none focus:ring-2 focus:ring-inset focus:ring-ring"
                  />
                </label>
                <div className="bg-background/60 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    Output
                  </p>
                  <pre className="mt-3 whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-success">
                    {output.length ? output.join("\n") : "// Press Run to see the result"}
                  </pre>
                </div>
              </div>
            </div>

            {/* Quiz */}
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                Quick quiz
              </p>
              <h3 className="mt-2 text-lg font-semibold">{quiz.question}</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {quiz.options.map((option) => {
                  const isPicked = picked === option;
                  const isCorrect = option === quiz.answer;
                  const state = !isPicked
                    ? "border-border bg-background hover:border-primary"
                    : isCorrect
                      ? "border-success bg-success/15 text-success"
                      : "border-destructive bg-destructive/15 text-destructive";
                  return (
                    <li key={option}>
                      <button
                        type="button"
                        onClick={() => setPicked(option)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg border px-4 py-3 text-left font-mono text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-ring ${state}`}
                      >
                        <span className="truncate">{option}</span>
                        {isPicked && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">
                {picked
                  ? picked === quiz.answer
                    ? "Correct — `docker ps` lists running containers."
                    : "Not quite. Try again — think about listing processes."
                  : "Pick an answer to check yourself."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Visit us</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Get in touch</h2>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Walk into the campus or message us — admissions team replies the same day.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="space-y-4">
          {[
            {
              icon: MapPin,
              label: "Campus address",
              value: "Mian Channu, 58000, District Khanewal, Punjab, Pakistan",
              href: "https://www.google.com/maps/search/?api=1&query=Mian+Channu+58000+District+Khanewal",
            },
            {
              icon: Phone,
              label: "Phone / WhatsApp",
              value: "+92 318 4759649",
              href: "tel:+923184759649",
            },
            {
              icon: Mail,
              label: "Email",
              value: "info@globaltechdevelopers.com",
              href: "mailto:info@globaltechdevelopers.com",
            },
            {
              icon: Clock,
              label: "Class timings",
              value: "Mon – Sat, 9:00 AM – 9:00 PM",
            },
          ].map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
                {href ? (
                  <a href={href} className="mt-1 block font-medium text-foreground hover:text-primary">
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 font-medium text-foreground">{value}</p>
                )}
              </div>
            </div>
          ))}

          <a
            href="https://wa.me/923184759649"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Message us on WhatsApp
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <iframe
            title="Global Tech Developers location — Mian Channu, District Khanewal"
            src="https://www.google.com/maps?q=Mian%20Channu%2C%2058000%2C%20District%20Khanewal&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[320px] w-full border-0 lg:h-full lg:min-h-[460px]"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold">
            Global Tech <span className="text-primary">Developers</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Master the tools that shape the digital world.
          </p>
        </div>
        <nav aria-label="Courses" className="text-sm">
          <p className="font-semibold">Courses</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            {courses.map((c) => (
              <li key={c.id}>
                <a href="#courses" className="hover:text-primary">
                  {c.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <p className="font-semibold">Contact</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li>Mian Channu, 58000, District Khanewal</li>
            <li>
              <a href="tel:+923184759649" className="hover:text-primary">
                +92 318 4759649
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Global Tech Developers. All rights reserved.
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Courses />
        <Practice />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
