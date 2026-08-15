import { createFileRoute, Link } from "@tanstack/react-router";

import heroImage from "@/assets/hero-modules.jpg";
import cloudNodesImage from "@/assets/cloud-nodes.jpg";
import woodenBlocksImage from "@/assets/wooden-blocks.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CoreSkill Academy | Master Computer Core Skills" },
      {
        name: "description",
        content:
          "Join CoreSkill Academy to master coding, computer science, and digital literacy through hands-on, modular learning designed for students and career builders.",
      },
      {
        property: "og:title",
        content: "CoreSkill Academy | Master Computer Core Skills",
      },
      {
        property: "og:description",
        content:
          "Join CoreSkill Academy to master coding, computer science, and digital literacy through hands-on, modular learning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-accent selection:text-accent-foreground">
      <Navigation />
      <HeroSection />
      <TracksSection />
      <PhilosophySection />
      <CTASection />
      <Footer />
    </div>
  );
}

function Navigation() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-primary grid place-items-center text-primary-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="size-4"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3v3.75a3 3 0 0 1-3 3m-13.5 0h13.5m-13.5 0a3 3 0 0 0-3 3v.75c0 1.245 1.012 2.25 2.25 2.25h13.5c1.245 0 2.25-1.012 2.25-2.25v-.75a3 3 0 0 0-3-3m-13.5 0h13.5"
              />
            </svg>
          </div>
          <span className="font-serif text-lg font-medium tracking-tight">
            CoreSkill
          </span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#tracks"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Curriculum
          </a>
          <a
            href="#philosophy"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Methodology
          </a>
          <a
            href="#enroll"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Outcome
          </a>
        </div>
        <a
          href="#enroll"
          className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground ring-1 ring-primary ring-offset-2 ring-offset-background transition-transform hover:scale-[1.02] focus:ring-2 active:scale-[0.98]"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="mb-6 inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium tracking-wide text-primary uppercase ring-1 ring-primary/10">
            New Semester Open
          </span>
          <h1 className="max-w-[20ch] font-serif text-5xl font-medium leading-none text-foreground lg:text-7xl text-balance">
            Master the tools that shape the <em>digital world</em>.
          </h1>
          <p className="mt-8 max-w-[56ch] text-lg leading-normal text-muted-foreground lg:max-w-[48ch] text-pretty">
            A modular approach to computer science. We break down complex systems
            into satisfying, tactile lessons that click into place.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#tracks"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground pl-2 pr-3 py-2 text-sm font-medium text-background ring-1 ring-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="grid size-7 place-items-center rounded-full bg-background/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="size-4 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M2 8a.75.75 0 0 1 .75-.75h8.69L8.22 4.03a.75.75 0 0 1 1.06-1.06l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06-1.06l3.22-3.22H2.75A.75.75 0 0 1 2 8Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              Explore Modules
            </a>
            <a
              href="#enroll"
              className="inline-flex h-11 items-center justify-center rounded-full bg-secondary px-6 text-sm font-medium text-foreground ring-1 ring-foreground/5 hover:bg-muted transition-colors"
            >
              Book a Tour
            </a>
          </div>
        </div>

        <div className="mt-16 perspective-1000">
          <div className="relative w-full aspect-[2/1] overflow-hidden rounded-[min(1vw,24px)] bg-muted outline-1 -outline-offset-1 outline-foreground/5 rotate-x-2 shadow-2xl">
            <img
              src={heroImage}
              alt="3D floating modular cards representing coding and computer skills"
              className="absolute inset-0 h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function TracksSection() {
  return (
    <section id="tracks" className="py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="font-serif text-3xl font-medium text-foreground lg:text-4xl text-balance">
            Curated Learning Tracks
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-6">
          <div className="md:col-span-4 bg-background p-8 rounded-[min(1vw,16px)] ring-1 ring-foreground/5 flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
            <div>
              <div className="size-10 rounded-lg bg-accent grid place-items-center text-primary mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="size-4 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"
                  />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-medium mb-3">
                Foundations of Logic
              </h3>
              <p className="text-muted-foreground max-w-[40ch] text-pretty">
                The essential building blocks of software engineering, taught
                through visual flow and snapping modules.
              </p>
            </div>
            <div className="mt-8 flex gap-2">
              <span className="px-2 py-1 bg-secondary rounded text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                12 Weeks
              </span>
              <span className="px-2 py-1 bg-secondary rounded text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Beginner
              </span>
            </div>
          </div>

          <div className="md:col-span-2 bg-foreground p-8 rounded-[min(1vw,16px)] text-background flex flex-col justify-between">
            <h3 className="font-serif text-xl font-medium">Cloud Systems</h3>
            <p className="text-muted-foreground/70 text-sm mt-4">
              Master the invisible architecture that powers the modern web.
            </p>
            <div className="mt-6 w-full aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src={cloudNodesImage}
                alt="Abstract 3D nodes connected by light rays representing cloud systems"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="md:col-span-3 bg-accent/30 p-8 rounded-[min(1vw,16px)] ring-1 ring-primary/5">
            <h3 className="font-serif text-xl font-medium text-accent-foreground">
              Interface Design
            </h3>
            <p className="text-accent-foreground/70 text-sm mt-2">
              Bridging the gap between human intuition and digital execution.
            </p>
          </div>

          <div className="md:col-span-3 bg-background p-8 rounded-[min(1vw,16px)] ring-1 ring-foreground/5 flex items-center justify-between">
            <div className="max-w-[20ch]">
              <h3 className="font-serif text-xl font-medium">Data Science</h3>
              <p className="text-muted-foreground text-sm mt-2">
                Turning raw information into actionable narratives.
              </p>
            </div>
            <div className="size-20 rounded-full bg-secondary grid place-items-center shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-muted-foreground"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section id="philosophy" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative w-full aspect-square overflow-hidden rounded-[min(1vw,32px)] bg-secondary outline-1 -outline-offset-1 outline-foreground/5">
              <img
                src={woodenBlocksImage}
                alt="Wooden building blocks etched with code symbols, representing hands-on learning"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 p-6 bg-background rounded-xl ring-1 ring-foreground/5 shadow-xl hidden md:block">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <div className="size-8 rounded-full bg-secondary ring-2 ring-background"></div>
                  <div className="size-8 rounded-full bg-muted ring-2 ring-background"></div>
                  <div className="size-8 rounded-full bg-muted-foreground ring-2 ring-background"></div>
                </div>
                <div className="text-xs font-medium">+24 joining today</div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-serif text-4xl font-medium leading-tight text-foreground text-balance">
              Learning that feels like <em>building</em>, not just studying.
            </h2>
            <div className="mt-8 space-y-8">
              <div className="flex gap-4">
                <div className="shrink-0 size-5 rounded-full bg-primary/10 text-primary grid place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="size-3"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-medium text-foreground">
                    Satisfying Feedback Loops
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground text-pretty">
                    Our workspace provides instant, tactile confirmation when
                    your code logic snaps together correctly.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 size-5 rounded-full bg-primary/10 text-primary grid place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="size-3"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-medium text-foreground">
                    Non-Linear Progression
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground text-pretty">
                    Pick the modules that matter to your career. Build your own
                    custom skill-tree as you go.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section id="enroll" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-[min(2vw,32px)] bg-primary py-16 px-6 text-center text-primary-foreground ring-1 ring-primary">
          <h2 className="font-serif text-4xl font-medium lg:text-5xl text-balance">
            Ready to click into place?
          </h2>
          <p className="mt-6 mx-auto max-w-[48ch] text-lg text-primary-foreground/80 text-pretty">
            Join our cohort of thinkers and makers. Start your first module today
            and see why learning feels different here.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <a
              href="#enroll"
              className="inline-flex items-center justify-center rounded-full bg-background px-8 py-3 text-sm font-medium text-primary ring-1 ring-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Enroll for Spring 2026
            </a>
            <span className="text-xs text-primary-foreground/60 font-medium uppercase tracking-widest">
              No prior experience required
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-border/50 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="size-6 rounded bg-foreground grid place-items-center text-background">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="size-3"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3v3.75a3 3 0 0 1-3 3m-13.5 0h13.5m-13.5 0a3 3 0 0 0-3 3v.75c0 1.245 1.012 2.25 2.25 2.25h13.5c1.245 0 2.25-1.012 2.25-2.25v-.75a3 3 0 0 0-3-3m-13.5 0h13.5"
              />
            </svg>
          </div>
          <span className="font-serif text-sm font-semibold tracking-tight">
            CoreSkill Academy
          </span>
        </div>
        <div className="flex gap-6">
          <a
            href="#"
            className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Terms
          </a>
          <a
            href="#"
            className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </a>
        </div>
        <p className="text-xs text-muted-foreground">
          &copy; 2026 CoreSkill Institute. Built for makers.
        </p>
      </div>
    </footer>
  );
}
